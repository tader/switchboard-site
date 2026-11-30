import path from "node:path";

// Logical root URLs are authoring conveniences. Published URLs are relative to
// the containing HTML file, independent of the site's eventual mount point.
export function pageRelativeUrl(value, route) {
  if (!value.startsWith("/") || value.startsWith("//")) return value;
  const [, pathname, suffix] = value.match(/^([^?#]*)(.*)$/);
  const directory = route.endsWith("/") ? route : path.posix.dirname(route);
  let relative = path.posix.relative(directory, pathname.slice(1));
  if (!relative) relative = "./";
  else if (pathname.endsWith("/")) relative += "/";
  return relative + suffix;
}

export function srcsetCandidates(value) {
  return value.split(",").map(candidate => {
    const [, url, descriptor] = candidate.trim().match(/^(\S+)(.*)$/);
    return { url, descriptor };
  });
}

export function pageRelativeHtml(html, route) {
  return html.replace(/\b(href|src|srcset)=(["'])(.*?)\2/g,
    (_, attribute, quote, value) => {
      const relative = attribute === "srcset"
        ? srcsetCandidates(value).map(({ url, descriptor }) => pageRelativeUrl(url, route) + descriptor).join(", ")
        : pageRelativeUrl(value, route);
      return `${attribute}=${quote}${relative}${quote}`;
    });
}
