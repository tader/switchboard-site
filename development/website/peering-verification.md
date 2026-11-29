# Peering and evergreen downloads

Implementation follows the UI Designer's approved TDR-27 handoff and Thomas's additional Apple Reminders request. Publication remains gated on independent review. The existing production site is unchanged until that review and a separate deployment.

## Delivered

- Homepage feature immediately after How it works, retaining the original hero actions. Its ordered HTML sequence explains laptop browser sign-in, explicitly approved credential transfer, and direct server-to-Microsoft requests. The Apple Reminders example explains remote execution on an online Mac.
- `/docs/peering/`, discoverable from home, the Docs index, sidebar and Getting Started. The main walkthrough uses Microsoft Authentication → Outlook Mail, with pairing, receiving-user access, separate sharing grants, trust boundaries, least-privilege read selection, verification, offline behavior, revocation and recovery. Reminders has its own ordinary-sharing example.
- Both desktop guides lead with `/releases/latest` CTAs. Architecture selection, macOS ZIP installation, Windows unsigned-installer/portable guidance and runtime recovery remain. Versioned asset filenames are labeled packaging examples. GitHub resolves the stable page on click; no website rebuild is needed for routine releases. Maintainers must revisit guidance if packaging or system/runtime requirements change.
- Four genuine, unaltered demo captures of core sharing/source controls, with responsive mobile sources. Both public captions identify the synthetic fixture; these are not evidence of a live Microsoft mailbox setup. See `screenshots.md`.

## Source and versions

- Core 0.17.1 at `8016a752bc508e9cc19c3bb9b8d0160229dfeec7`; `git diff --exit-code HEAD origin/main -- server web test docs/guides/peers.md` confirms the exercised application, UI, tests and guide equal current main `9645828224e6a2fb0d84ab8a6cf8a995e92be26a`. Peer protocol 3.
- Microsoft plugins at `4de66c7b86da6c4268c2e3159a4d0040cdea9427`: Microsoft Authentication 1.3.1, Microsoft helper 1.4.0, Outlook Mail 1.4.1. Checked maintained web-authentication guide, source/provider consumer, field labels, read scope and API audience selection. UI calls the field **Authentication connection**; the synthetic fixture calls it **Source**. Outlook's default is broader than **Read email**, so the guide explicitly changes it.
- macOS plugins at `dce2ecb2e15176ccc113299c45e646c1678f7257`, Apple Reminders 1.2.0. Checked setup guide, native helper's full-access/fallback paths, `Info.plist`, plugin's Darwin availability and `/lists` operation. This uses EventKit Reminders permission, not Mail Automation permission, and runs in the logged-in user's macOS session.
- Node 24.22.3 for product checks; macOS 27.2 arm64; Chrome for rendered checks. Site uses its locked `marked` dependency.

## Product checks

`node --disable-warning=ExperimentalWarning --test test/credential-providers.test.ts test/peer.test.ts` in core: **2 passed**. These start real isolated processes and a synthetic local upstream, covering ordinary sharing, receiving-user access, provider credential isolation, grants, cached use across disconnection/restart, and delivered unsharing. No owner's running instance was changed.

An extended disposable run of the maintained credential-provider test additionally verified that an unauthorized destination user cannot select or consume the source, captured the actual controls, and forced an upstream 401 **after disabling the peer**, then verified successful fixture credential renewal. It passed. This proves the tested core/fixture behavior separately from Microsoft's live provider behavior. `evidence/peering-product.json` lists its assertions and gaps. Temporary data and both test processes were removed.

Apple Reminders: `node --test test/apple-reminders.test.ts test/reminders-compatibility.test.js`: **4 passed**. Compiled the real EventKit helper with the maintained `buildHelper` and Foundation/EventKit frameworks; did not execute it or trigger a privacy prompt. This verifies helper build prerequisites, not privacy approval or real Reminders access.

Microsoft: `node --test --test-name-pattern='expired Microsoft|Outlook forces|forced retry only|HTTP renewal|Outlook resource' test/authentication.test.js`: **8 passed**. These mock provider responses to verify rotation persistence, audience-specific renewal, reuse of a reconnected source, interactive fallback ordering, and offline renewal fallback only for `peer_offline` (permission, account mismatch and cancellation errors must not use that fallback). They do not contact Microsoft or open a browser.

## Release verification

Both evergreen URLs returned **HTTP 200 after redirect** on 29 November 2026. GitHub release metadata confirmed both promised architectures:

- macOS `/releases/latest` → `switchboard-macos-v0.6.1`, assets `Switchboard-0.6.1-arm64.zip`, `Switchboard-0.6.1-x86_64.zip`.
- Windows `/releases/latest` → `v0.4.1`, x64 and ARM64 `unsigned-Setup.exe` and `unsigned-Portable.zip` assets.

Verified redirects with `curl -sSL -o /dev/null -w '%{http_code} %{url_effective}'` and actual assets through `gh api repos/tader/<app>/releases/latest`. No version-pinned download or release-tag link remains as a primary CTA.

## Website checks

`npm ci`, production build and check passed: **13 routes plus 404**, **395 internal links/assets/anchors**, and 3 catalog tests. The domain-root override and production `/switchboard-site/` builds were both checked. No workflow or deployment configuration changed.

Chrome **158.0.8127.88** checked all 13 routes at 320, 390, 768, 1024 and 1440 CSS px: **65 route/viewport samples**, image decoding and one-H1 checks, no document overflow, plus **26 axe WCAG 2.2 AA-tagged audits** (320/1440). See `evidence/peering-matrix.json`.

Expanded-text testing found overflow from long authentication terms in the new diagram and guide. Added intrinsic word wrapping to guide articles and the diagram, and bounded narrow-screen diagram padding. After the fixes, the four affected pages passed all five widths again: **20 samples and 8 additional axe audits**, plus 320px/200% text with expanded line/letter/word/paragraph spacing. No clipping or page overflow remained. Code examples retain their own scrollable region.

Keyboard/pointer checks passed home → Peering, mobile contents opening/focus/anchor activation, documentation disclosure/current page, both download CTA destinations and visible focus, skip link activation, copy feedback/focus, plugin search/clear/reload, the existing install → GitHub → MCP → authoring journey and custom 404. No script errors. See `evidence/peering-browser-final.json`.

Inspected rendered desktop/mobile peering feature, guide shell and actual fixture captures. Normal diagram text contrasts are 15.55:1 and 6.78:1 on its actual background; indigo is 6.94:1 there. New download buttons have 7.90:1 white-on-indigo contrast. Automated scans and these targeted checks do not establish full accessibility conformance or a screen-reader pass.

## Unobserved native/provider steps

No dedicated demo Microsoft account or mailbox was available. Live browser sign-in/MFA, an actual Outlook read, real Microsoft cached HTTP renewal while offline, provider-required interactive recovery and provider session revocation remain untested. The guide is source-verified for those steps; the local fixture is explicitly distinguished. No private browser profile, token or mailbox was reused. Native Reminders privacy approval, a real Reminders read over the peer, sleep/wake recovery and a public HTTPS/WebSocket reverse proxy were not exercised. Non-Chrome and assistive-technology coverage remain outstanding. Independent review must assess these limits before publishing; no live end-to-end provider pass is claimed.
