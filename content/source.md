---
title: Run from source
route: docs/install/source/
description: Build the Switchboard web console and start the server with npm start.
---

# Run from source

Install **Node.js 24**, npm and Git. The server runs TypeScript directly using Node’s type stripping. Build the web console before the first start.

## Clone and build

```sh
git clone https://github.com/tader/switchboard.git
cd switchboard
npm ci
npm --prefix web ci
npm --prefix web run build
```

## Start a local instance

These POSIX shell commands use an explicit data folder and bind only to loopback:

```sh
export SWITCHBOARD_HOST=127.0.0.1
export SWITCHBOARD_PORT=8770
export SWITCHBOARD_PUBLIC_URL=http://127.0.0.1:8770
export SWITCHBOARD_DATA_DIR="$HOME/.local/share/switchboard"
npm start
```

In PowerShell, set the same variables using `$env:SWITCHBOARD_HOST = '127.0.0.1'` and the equivalent assignments, choosing a persistent local data folder.

Keep the terminal open while using the server. On first start it prints a one-time setup link, valid for 24 hours. Open it, create an administrator username and password, then open `http://127.0.0.1:8770`. You should see Connections. Do not publish the setup link or logs containing it.

**Optional GitHub rate-limit fallback.** If GitHub rate-limits **Plugins → Community**, create a [fine-grained personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens). For public plugins, choose **Public repositories** and leave permissions at their read-only defaults. No extra permissions are needed.

Stop the server with Ctrl+C. In the same terminal, run this instead of `npm start` (requires Bash). Paste the token at the hidden prompt and press Enter. The value stays out of shell history and command arguments.

```bash
bash -c '
  read -rsp "GitHub token: " SWITCHBOARD_PLUGIN_INSTALL_GITHUB_TOKEN || exit 1
  echo
  export SWITCHBOARD_PLUGIN_INSTALL_GITHUB_TOKEN
  npm start
'
```

The server reads the token at startup. Restart to change or remove it. In automatic mode, Switchboard tries anonymous access first. It retries rate-limited GitHub API requests with this token only for catalog browsing and new installs, including previews and dependencies. Plugin and server updates never use it.

For private plugins or authenticated plugin updates, select a [GitHub connection](/docs/github/) with read access to the repository, or set `SWITCHBOARD_GITHUB_TOKEN` at startup for server-wide plugin access. Automatic mode tries that broader token before saved connections on access failures. An explicit connection takes precedence over both tokens. Neither creates a GitHub service connection.

## Verify and maintain

A successful start prints `Switchboard listening` and serves the built console. Stop with Ctrl+C. Restart prints a new setup link when no administrator can sign in. If the console is missing, repeat the web dependency install and build. If Node cannot run `.ts` files or `node:sqlite`, check `node --version` and use Node 24.

Back up the entire data folder, including the database and encryption key. A source process is not automatically supervised; use your operating system’s service manager for unattended operation. Review the [configuration reference](https://github.com/tader/switchboard#configuration) before exposing a server beyond loopback.

## Next: connect GitHub

[Install the GitHub plugin and verify access](/docs/github/).
