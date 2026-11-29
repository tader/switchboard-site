# Screenshot provenance

The original PNGs below are unaltered browser captures of a real disposable Switchboard instance on macOS 27.2 arm64, core 0.17.1 at `d1e089ff2db5aef6250082306a6745b0a1926cc5`, Chrome, viewport 1440 × 960, device scale 1, light theme. Tight captures are made with Playwright's screenshot clip at capture time. No UI or response was painted over. No setup URL, credential, private account/repository or personal avatar is published. Full frames were inspected before selecting the public clips.

| Public asset | Route / region | Size | Placement and meaning |
| --- | --- | --- | --- |
| `connections.png` | `/connections`, main content | 1216 × 400 | Home opening: a configured demo connection in the real console |
| `console.png` | `/console`, request/response area | 895 × 600 | Home call example: actual successful JSONPlaceholder `/posts/1` read with synthetic public data |
| `community.png` | `/admin/plugins`, Community filtered to GitHub | 1216 × 440 | GitHub install guide: real official listing and Install action |
| `github-rate-limit.png` | `/console`, response area for `/rate_limit` | 445 × 420 | GitHub guide: actual authenticated limit, remaining, reset and successful status; transient quota values are illustrative |

Alt text and adjacent captions are in the HTML templates/Markdown. Every screenshot has a full-size link and intrinsic dimensions. Command text and verification outcomes remain in HTML. The home demo is the authoring guide's public no-auth service, rather than a personal GitHub account. Native first-run captures remain an explicit review follow-up.

## Independent-review correction

Community was recaptured before GitHub installation on a new disposable instance; the visible state is **Available**, with its row-level Install action. The caption identifies the narrow download icon. New responsive sources are `community-mobile.png` (358 × 89, actual table at a 390 × 844 viewport) and `connections-mobile.png` (390 × 460, actual mobile Connections view). The mobile images and corrected full frames were visually inspected. Both remain unaltered captures of the actual console; no controls or status were painted over.

## Peering controls

`peer-sharing.png` (880 × 438) and `peer-sharing-mobile.png` (358 × 602) capture the real Sharing dialog in a two-instance demo. `peer-source.png` (512 × 506) and `peer-source-mobile.png` (358 × 506) capture the destination's real source selector with its received source selected and marked `peer`. Captured with Playwright's dialog screenshot at viewports 1100 × 900 and 390 × 844; unaltered, device scale 1, light theme, Chrome on macOS 27.2 arm64.

Both isolated instances used core 0.17.1 at `8016a75` (application/server/web/test trees identical to main `9645828`) and the maintained `credential-provider-test` 1.0.0 fixture. The fixture supplies synthetic API credentials to a local synthetic HTTP upstream; no Microsoft browser session, mailbox or personal Reminders data was used. Captions identify the fixture and explain that Microsoft's corresponding selector label is **Authentication connection**. The fixture's generic label is **Source**. These are actual controls and actual grants, not screenshots of a completed Microsoft setup. Desktop and mobile captures were inspected for legibility and secrets before copying into public assets. Test instances and data were removed after completion.
