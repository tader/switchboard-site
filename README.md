# Switchboard public site

Independent static build. No Switchboard server, visitor token or API is required.

```sh
npm ci
npm run build
npm run check
npm run preview
```

Build once: internal navigation, favicon, stylesheet, script, screenshots and responsive sources use page-relative URLs. The same `dist/` works at `/` and `/switchboard-site/`, including direct nested guides. `npm run check` resolves every internal reference and fragment at both mount points without rebuilding.

`SITE_ORIGIN` defaults to `https://tader.github.io` and `SITE_BASE_PATH` to `/switchboard-site/`. These select the preferred absolute canonical URLs, sitemap and robots metadata; they do not prefix runtime navigation or assets. Set them to the chosen public HTTPS hostname and canonical mount before a reviewed publication. They identify one preferred location even when the artifact is served elsewhere. Base paths require leading and trailing slashes. `dist/` is disposable output; each guide has its own HTML route.

Preview either mount without rebuilding: `PREVIEW_BASE_PATH=/ npm run preview` or `PREVIEW_BASE_PATH=/switchboard-site/ npm run preview`. `PORT` selects a different port when running both concurrently. Without the override, preview uses the canonical base recorded in `build.json`.

Edit articles in `content/`. Public registry entries are text-escaped and rendered in HTML before optional client-side filtering. The script preserves `?q=` and offers no-match recovery. Initial-letter icons avoid third-party image requests. Refresh with `npm run refresh`: it resolves official registry main to one SHA, validates schema v1, then atomically replaces the snapshot only after success. An optional `GH_TOKEN` raises API limits; no token enters output.

CI builds once on site changes and checks that identical artifact at both root and project paths. A daily/on-demand job refreshes a candidate artifact. The reviewed source snapshot remains the last known good until a maintainer reviews and commits the new snapshot. The UI shows provenance and warns after two days. No scheduled job deploys publicly. To accept a candidate, run refresh locally, review the diff, commit the snapshot, and request a reviewed deployment.

GitHub Pages hosting is approved; publication remains gated on independent review. See `development/website/hosting.md` for the protected environment, deployment and rollback steps. The core is MIT licensed; the site renders and links the root `LICENSE`. Plugin licenses are checked per repository.

The reviewed site was extracted from `tader/switchboard` commit `e58e9cefb35f5dad0081ca3ebf2fd553574fca89`. It builds from this repository alone. Core code, its MIT license and core package metadata remain in `tader/switchboard`. Historical evidence under `development/website/` records the earlier core-hosted proposal; `development/website/migration.md` and the current hosting guide describe the separate-repository target.
