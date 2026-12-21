---
title: Install with Docker Compose
route: docs/install/docker-compose/
description: Run Switchboard with Docker Compose and update by changing the image tag.
---

# Install with Docker Compose

Use Docker Desktop or Docker Engine with the Compose plugin. The same two files work on amd64 and arm64.

## Download the Compose files

In an empty folder, download [`compose.yaml`](https://raw.githubusercontent.com/tader/switchboard/main/distribution/compose/compose.yaml) and [`.env.example`](https://raw.githubusercontent.com/tader/switchboard/main/distribution/compose/.env.example), then copy `.env.example` to `.env`.

```sh
curl -fsSLO https://raw.githubusercontent.com/tader/switchboard/main/distribution/compose/compose.yaml
curl -fsSLO https://raw.githubusercontent.com/tader/switchboard/main/distribution/compose/.env.example
cp .env.example .env
```

## Start the stack

Run these commands in the same folder.

```sh
docker compose up -d
docker compose logs switchboard
```

Open the one-time link in the logs to set the administrator password. Keep the link private. By default, the console is available only on the Docker host at `http://127.0.0.1:8770`.

## Update Switchboard

By default, `SWITCHBOARD_IMAGE` in `.env` uses the [latest stable release](https://github.com/tader/switchboard/releases/latest). To pin a version, replace `latest` with a [release number](https://github.com/tader/switchboard/releases) without the leading `v`.

Back up your data, then pull the image and restart Switchboard.

```sh
docker compose pull switchboard
docker compose up -d switchboard
```

## Data and remote access

The named `app-data` volume contains the database, encryption key, installed plugins and plugin state. `docker compose down` preserves data. Do not use `docker compose down -v` unless you intend to delete the installation. Keep independent off-host backups.

For remote access, configure a TLS reverse proxy and set `SWITCHBOARD_PUBLIC_URL` in `.env` to its HTTPS origin. Do not expose the initial setup casually.

## Activity output previews

Automatic preview storage starts with version `0.25.0-alpha.8`. The [Compose bundle for this prerelease](https://github.com/tader/switchboard/releases/download/v0.25.0-alpha.8/switchboard-compose-0.25.0-alpha.8.tar.gz) includes `compose.yaml` and a matching `.env` for a fresh installation.

Switchboard prepares a separate named volume for encrypted previews. If you override the volume list, keep your existing `/data` mount and include `activity-previews:/activity-previews`. Check **Admin → Activity retention** after startup. The default retention period is four hours.

Exclude the preview volume from backups. Stop the app before restoring data. Restarts keep unexpired previews. If a restore or interrupted write leaves the database and preview volume out of sync, Switchboard discards the old previews and resumes capture according to your saved setting.

## Next: connect GitHub

[Install the GitHub plugin and verify access](/docs/github/).
