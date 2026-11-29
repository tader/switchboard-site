---
title: Install on Windows
route: docs/install/windows/
description: Install the Switchboard Windows 11 tray app on x64 or ARM64.
---

# Install on Windows

You need **Windows 11**, on x64 or ARM64. The tray app downloads a prepared server runtime; WSL, Docker, Node and a separate .NET installation are not required.

## Download the installer

<p><a class="button primary" href="https://github.com/tader/switchboard-windows/releases/latest">Download the latest Windows release</a></p>

GitHub resolves this stable link to the latest published release when you open it; routine releases need no website rebuild. Check **Settings → System → About → System type**. Under the release's **Assets**, choose the **x64** installer for an x64-based PC or **ARM64** for an ARM-based PC, ending in `Setup.exe`.

Packaging checked with release **0.4.1**: `Switchboard-0.4.1-win-x64-unsigned-Setup.exe` and `Switchboard-0.4.1-win-arm64-unsigned-Setup.exe`. New releases change the version in these filenames; follow their release notes if packaging or system requirements change.

These public installers are **unsigned**. Windows may show an unknown-publisher warning, and organizational policy may block them. Confirm the source and follow your organization’s software policy. The release also offers portable ZIPs.

## Set up your server

1. Install and open the app matching your PC’s architecture.
2. Choose **Set Up Switchboard**. The app downloads and verifies a compatible stable server runtime, then opens account setup in your browser.
3. Create your administrator username and password in the browser.
4. Left-click the tray icon to open the server. Connections should be available at `http://127.0.0.1:8770`.

Core release **0.17.1** publishes Windows x64 and ARM64 runtime archives and manifests using managed-upgrade protocol 1. They are separate from the tray app installer and are fetched by the app.

Data defaults to `%LOCALAPPDATA%\Switchboard\Data`; updater state, runtimes and backups use the sibling `Updater` folder. Closing Settings leaves the tray app running. Use the tray menu to stop or quit it.

## If setup does not finish

Use **Show Logs** and inspect the runtime download error. Confirm the [core release](https://github.com/tader/switchboard/releases/latest) contains a matching `runtime-win32-x64.json` or `runtime-win32-arm64.json` and archive. Retry once publication is complete. Under Advanced, use **Reinstall Selected Release** if the runtime is damaged. Preserve data and updater folders when an unresolved recovery journal is reported.

For an occupied port, use a free port or stop your existing server. Never delete lease databases to bypass ownership checks. An optional GitHub token under **Settings → General** can raise release-listing limits; it is separate from a service connection.

[Maintained Windows instructions](https://github.com/tader/switchboard-windows#readme)

## Next: connect GitHub

[Install the GitHub plugin and verify access](/docs/github/). If you prefer a container, use the [Compose guide](/docs/install/docker-compose/).
