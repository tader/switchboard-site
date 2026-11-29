# Separate repository migration

Thomas requested a separate public site repository at 2026-11-29 14:10:07 UTC. The selected destination is `tader/switchboard-site`, with the default Pages URL `https://tader.github.io/switchboard-site/`. This supersedes the core-hosted publication target.

## Exact previous state

Core PR #75 merged normally at **14:09:41 UTC**, before the new request, as `504f131a9c9e505887af5d234eea371358931e92`. Its head remained the independently reviewed `e58e9cefb35f5dad0081ca3ebf2fd553574fca89`. The reviewed site, license, package metadata and publication workflows matched the resulting main tree.

Actions-based Pages was briefly enabled on core, then disabled as soon as publication was paused. The publication variable was never set, no `site-deploy.yml` run was dispatched, and no site artifact was deployed. The auto-created unused environment has no deployment to approve. No custom domain or DNS was changed.

## Proposed smallest cleanup

The core cleanup PR deletes only `site/`, `development/website/` and the two `site-*.yml` workflows. It does not revert #75 wholesale: root MIT licensing, core/web package metadata, product code and all other workflows remain. Historical evidence and records are retained in Git history and copied here. The cleanup PR stays draft for review; no history rewrite or forced push is used.

## Extraction and intentional differences

The source is exactly reviewed core commit `e58e9ce`. Tracked `site/` files move to this repository root, the two site workflows retain their filenames, and `development/website/` retains the prior evidence. Only tracked files were extracted; no dependency folders, server data or local configuration were copied.

- Package, lockfile, Markdown guides, registry snapshot, JavaScript, CSS, icons and PNGs retain the reviewed content. The README explains the standalone commands and new target.
- The builder defaults to `/switchboard-site/` and reads this repository's own `LICENSE`; it no longer needs the neighboring core license file. The license page explicitly links core's MIT license.
- Workflow cache/package paths and artifact paths now use the repository root and `dist/`. Production origin/base match the new repository. Check CI applies to every PR and main change in this dedicated repository.
- The deploy workflow remains manual and requires a publication approval variable, a reviewed SHA on main and a protected environment. Pages and that approval are not enabled in this repository before migration review.

`evidence/migration-file-integrity.json` records file-level correspondence to the reviewed source. Current verification is separate from historical records whose `/switchboard/` URLs describe the earlier artifact. Native and other previously recorded platform coverage gaps remain explicit; this migration does not change the application itself.

## Review and publication ownership

Mika routes focused independent review of both PRs: verify extraction integrity, root build/workflow paths, `/switchboard-site/` direct routes, source and MIT links, and core cleanup scope. Only after that review should the separate repository be published using `hosting.md`. The core cleanup must preserve licensing and must not re-enable core Pages.

## Local verification

The standalone `npm ci`, build, three registry tests and all 340 internal link/asset/anchor checks passed at `/switchboard-site/`. The browser run exercised all 12 routes at five widths (60 route/width samples), 24 axe audits, image decoding, keyboard menu, search/reload/clear, copy/focus, the install-to-authoring path and 404 handling on the new project path. See `evidence/browser-migration.json`. File integrity checks found 36 of 43 migrated source files byte-identical; the seven differences are the builder, README, two workflows, hosting guide and two historical-record notices. All public guides, scripts other than the builder, styles, registry content and product images are unchanged from the reviewed commit.

The core cleanup is deletion-only within the three website paths. The root license and core/web package metadata were explicitly checked to have no diff from the merged main commit. Publication remains paused for the focused migration review.
