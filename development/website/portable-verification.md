# One artifact at two mount points

30 November 2026, TDR-27. Thomas requested the same site output at the GitHub Pages project path and the custom-domain root. This fix follows the existing flawless-ui-ux product context and preserves the content, layout and interactions. It changes URL generation, preview mounting and verification. Publication and hosting changes await independent review.

## Implementation

Authoring URLs such as `/docs/peering/` and `/assets/style.css` remain logical site-root references in templates and Markdown. At page serialization, `scripts/urls.mjs` converts `href`, `src` and each `srcset` candidate to a reference relative to that HTML document. For example, the macOS guide emits `../../../assets/style.css`, `../../peering/` and `../../../` for the stylesheet, Peering and homepage. Same-document fragments and external latest-release links retain their meaning. This applies to header/footer, sidebar, guide cross-links, favicon, CSS, script, screenshots, responsive sources and full-size image links.

Absolute canonical links, sitemap and robots metadata intentionally describe one preferred host, configured by `SITE_ORIGIN`/`SITE_BASE_PATH`. They are not runtime navigation dependencies. The reviewed publication must select the preferred HTTPS canonical origin/base. No `<base>` element, hostname detection, client-side router or redirect rewrite is used for the generated pages.

CI now builds once, checks the artifact against both mounts and uploads it without a second build. The checker resolves every relative internal reference and fragment from the actual containing route, rather than ignoring non-root URLs. `PREVIEW_BASE_PATH` mounts the existing artifact independently from canonical metadata.

## Verification

- `npm ci && npm run build && npm run check`: 6 tests passed; the same 13 routes plus `404.html` passed **395 internal link/image/anchor checks per mount** at `/` and `/switchboard-site/`. Regression cases cover deeply nested guides, root navigation, fragments, queries, single/double quotes and multiple responsive-image candidates with descriptors.
- Built **once**, then started two loopback preview servers pointing to the same `dist/`. SHA-256 manifests for all **32 artifact files** matched before and after both mounts. The browser harness never invokes a build. See `evidence/portable-browser.json`.
- Chrome **158.0.8127.88**, 390px and 1440px at both mounts: **52 route/viewport checks** across all 13 routes. Direct nested guide requests returned 200, stylesheet application was observed, every image decoded, favicon/CSS/script requests succeeded, and no horizontal document overflow or script errors occurred. Responsive Peering screenshots selected mobile and desktop sources at the intended widths. Eight axe WCAG 2.2 AA-tagged audits passed on home and Peering; this is not full accessibility conformance.
- Passed keyboard skip link activation, home → Peering, contents disclosure/focus/fragment navigation, direct macOS/Windows guides, evergreen CTA destinations/focus, deep guide → Docs → home, registry search/query reload, code copy and exact license download at **both** mounts. Homepage captures at each viewport were byte-identical between mounts and visually inspected. Layout, contrast and visible controls remain consistent with the reviewed design.
- Both GitHub latest-release URLs returned 200 after redirect to macOS `switchboard-macos-v0.6.1` and Windows `v0.4.1`. The desktop architecture/installer guidance was preserved.

Local commands use the installed Node 26.8.1 and Chrome; CI targets Node 24. Preview servers and browser processes were collected and stopped before handoff. The standalone browser harness is attached to the issue for reproduction with Playwright and axe installed in a separate QA directory; those packages are not site build dependencies.

These portability checks cover generated routes, including direct `404.html`; an arbitrary unknown nested URL can have a different relative document base when a static host serves its fallback. That fallback behavior is not established by the valid-route checks above. Non-Chrome browser and assistive-technology checks remain open, along with the previously recorded live Microsoft/native Reminders coverage gaps.

## Live hosting findings

`evidence/portable-hosting.json` records the read-only checks at the stated timestamp:

- Pages is Actions-based with custom domain `swibo.app`, `html_url: http://swibo.app/`, and HTTPS enforcement **false**.
- `https://tader.github.io/switchboard-site/` returns **301 → `http://swibo.app/`**.
- `https://tader.github.io/switchboard-site/docs/peering/` returns **301 → `http://swibo.app/docs/peering/`**. The route is preserved but the project prefix is removed. With the custom domain enabled, the GitHub URL redirects rather than serving an independent copy.
- `http://swibo.app/` returns 200 from the existing deployment. `/docs/peering/` there is still 404: the merged peering update remains unpublished.
- `https://swibo.app/` fails verified TLS with **`ERR_TLS_CERT_ALTNAME_INVALID`**. The certificate's alternative names do not include `swibo.app`. Curl also reports a hostname mismatch. This supersedes the previous day's expired-certificate observation; no working custom-domain HTTPS response is claimed.

No DNS, Pages configuration, HTTPS setting or production deployment was changed. Mika owns independent review, certificate/HTTPS coordination and subsequent publication/live verification. Relative navigation addresses portability; it cannot fix certificate issuance or GitHub's redirect policy. Recheck those live facts before publishing.
