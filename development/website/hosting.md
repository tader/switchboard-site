# Separate repository: publish after migration review

The public site now lives in `tader/switchboard-site`, independently of core. Production is `https://tader.github.io/switchboard-site/`, with origin `https://tader.github.io` and base path `/switchboard-site/`. Thomas requested the separate repository after the reviewed core PR had merged. No website deployment was dispatched from core; its briefly enabled Pages configuration has been disabled.

Mika coordinates focused independent review of the migration PR and core cleanup PR before publication. Both repositories remain unpublished during that review.

## Deployment after review

1. Review the root layout, updated project base path and workflows in the separate repository. Accept and merge its reviewed PR using normal CI gates.
2. Enable Actions-based Pages for `tader/switchboard-site`; keep the default project URL and no custom domain.
3. Configure the `github-pages` environment with the required independent reviewers and restrict deployment to main. Set `SITE_PUBLICATION_APPROVED=true` only after focused migration review passes.
4. Dispatch `site-deploy.yml` on main with the full reviewed merge SHA, origin `https://tader.github.io` and base `/switchboard-site/`. The build checks that SHA is on main and uses its committed registry snapshot.
5. Approve the protected environment deployment after confirming the independent review evidence and exact source revision.
6. Verify live HTTPS, homepage, all direct guides, plugin directory/search, every image including responsive sources, the MIT text/download, and 404 behavior. Record the deployed SHA and result on TDR-27 before acceptance.

The build workflow uses this repository's root package and `dist/`; it has no dependency on a neighboring core checkout. Daily and manual registry refreshes upload candidates only. A failed refresh cannot change the live site. Reviewed snapshot changes must be committed before publication.

For a content regression, redeploy the previous reviewed SHA with the same origin/base. Domain changes remain configurable and are outside this delivery. Do not republish the site from the core repository.

## Licensing

Core's root MIT license and core/web package metadata remain in `tader/switchboard`. This repository carries the same MIT notice for the extracted website code. Its license page links the core source license and serves a local plain-text copy. Third-party notices and package licenses remain intact. Public plugin licensing is tracked separately in TDR-28.
