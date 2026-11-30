import { readFile, access } from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { srcsetCandidates } from "./urls.mjs";

const dist = path.resolve(import.meta.dirname, "../dist");
const { routes } = JSON.parse(await readFile(path.join(dist, "build.json")));
const documents = new Map();
for (const route of [...routes, "404.html"]) {
  const filename = route === "404.html" ? route : route + "index.html";
  const html = await readFile(path.join(dist, filename), "utf8");
  assert.equal((html.match(/<h1\b/g) || []).length, 1, filename + " needs one h1");
  assert(html.includes('id="main"'));
  assert(!/<base\b/i.test(html), "A fixed base defeats portable page-relative URLs");
  assert(!/\{\{(?:publicUrl|mcpUrl|callbackUrl)\}\}/.test(html), "Unresolved product placeholder");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, "Duplicate anchor");
  documents.set(route, html);
}

for (const mount of ["/", "/switchboard-site/"]) {
  let links = 0;
  for (const [route, html] of documents) {
    const documentUrl = new URL(`https://portable.test${mount}${route}`);
    for (const [, attribute, , raw] of html.matchAll(/\b(href|src|srcset)=(["'])(.*?)\2/g)) {
      const values = attribute === "srcset" ? srcsetCandidates(raw).map(c => c.url) : [raw];
      for (const value of values) {
        assert(!value.startsWith("/"), `Root-relative ${attribute} in ${route}: ${value}`);
        const resolved = new URL(value.replaceAll("&amp;", "&"), documentUrl);
        if (resolved.origin !== documentUrl.origin) continue;
        assert(resolved.pathname.startsWith(mount), `Link escaped ${mount}: ${route} → ${value}`);
        let target = decodeURIComponent(resolved.pathname.slice(mount.length));
        if (!target || target.endsWith("/")) target += "index.html";
        await access(path.join(dist, target));
        if (resolved.hash && attribute === "href") {
          const targetHtml = await readFile(path.join(dist, target), "utf8");
          assert(targetHtml.includes(`id="${decodeURIComponent(resolved.hash.slice(1))}"`), `Missing anchor: ${route} → ${value}`);
        }
        links++;
      }
    }
  }
  console.log(`Verified identical artifact: ${routes.length} routes plus 404; ${links} internal links, images and anchors at ${mount}`);
}
