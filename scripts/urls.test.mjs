import { test } from "node:test";
import assert from "node:assert/strict";
import { pageRelativeHtml, pageRelativeUrl } from "./urls.mjs";

test("deep guide references resolve inside either mount without rebuilding", () => {
  for (const mount of ["/", "/switchboard-site/"]) {
    const document = new URL(`https://example.test${mount}docs/install/macos/`);
    for (const target of ["/", "/assets/style.css", "/docs/peering/#7-stop-sharing", "/plugins/?q=mail", "/license.txt"]) {
      const relative = pageRelativeUrl(target, "docs/install/macos/");
      assert(!relative.startsWith("/"));
      assert.equal(new URL(relative, document).href, `https://example.test${mount}${target.slice(1)}`);
    }
  }
});

test("HTML rewriting covers both quote styles, srcset descriptors and nested figures", () => {
  assert.equal(pageRelativeHtml(`<link href="/assets/favicon.svg"><img src='/assets/a.png' srcset="/assets/a.png 1x, /assets/b.png 2x"><a href="/docs/peering/#offline">Read</a>`, "docs/peering/"),
    `<link href="../../assets/favicon.svg"><img src='../../assets/a.png' srcset="../../assets/a.png 1x, ../../assets/b.png 2x"><a href="./#offline">Read</a>`);
});

test("home and 404 file resolve from the site root; external and fragment URLs retain meaning", () => {
  for (const route of ["", "404.html"]) {
    assert.equal(pageRelativeUrl("/", route), "./");
    assert.equal(pageRelativeUrl("/docs/", route), "docs/");
  }
  for (const value of ["#main", "?q=mail", "https://github.com/tader/switchboard-macos/releases/latest", "//example.com/image.png", "mailto:demo@example.com"])
    assert.equal(pageRelativeUrl(value, "docs/peering/"), value);
});
