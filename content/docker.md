---
title: Install with Docker Compose
route: docs/install/docker-compose/
description: Run Switchboard with Docker Compose and update by changing the image tag.
---

# Install with Docker Compose

You need Docker Engine with the Compose plugin, or Docker Desktop. The Compose setup runs only the Switchboard application; it does not install an updater or require Docker socket access.

## Download a release bundle

Download the latest release bundle from [Switchboard releases](https://github.com/tader/switchboard/releases). Extract it into a folder Docker can access. The bundle includes a `.env` file with the matching image tag. Keep the `.env` file beside `compose.yaml`.

## Start the stack

The default configuration binds port 8770 to host loopback only.

```sh
docker compose up -d
docker compose logs switchboard
```

Open the one-time setup link in the application logs. Create the first administrator username and password. The local console is at `http://127.0.0.1:8770`. Keep setup links private.

## Update Switchboard

Change `SWITCHBOARD_IMAGE` in `.env` to the version you want, then pull and recreate the application:

```dotenv
SWITCHBOARD_IMAGE=ghcr.io/tader/switchboard:1.2.3
```

```sh
docker compose pull switchboard
docker compose up -d switchboard
```

Check [Switchboard releases](https://github.com/tader/switchboard/releases) for available versions. The web console does not check or install container updates; changing the tag in `.env` from the Docker host is the update mechanism. Back up your data before updating.

## Data and remote access

The named `app-data` volume contains the database, encryption key, installed plugins and plugin state. `docker compose down` preserves data. Do not use `docker compose down -v` unless you intend to delete the installation. Keep independent off-host backups.

For remote access, configure a TLS reverse proxy and set `SWITCHBOARD_PUBLIC_URL` in `.env` to its HTTPS origin. Do not expose the initial setup casually.

## Activity output previews

Switchboard prepares a separate named volume for encrypted previews. If you override the volume list, keep your existing `/data` mount and include `activity-previews:/activity-previews`. Check **Admin → Activity retention** after startup. The default retention period is four hours.

Exclude the preview volume from backups. Stop the app before restoring data. Restarts keep unexpired previews. If a restore or interrupted write leaves the database and preview volume out of sync, Switchboard discards the old previews and resumes capture according to your saved setting.

## Next: connect GitHub

[Install the GitHub plugin and verify access](/docs/github/).
