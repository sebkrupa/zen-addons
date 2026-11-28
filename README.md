# zen-addons

Small personal extensions for [Zen Browser](https://zen-browser.app) (Firefox-based). Each add-on lives in its own folder and is a plain WebExtension (Manifest V2, no build step).

Each add-on folder has its own `README.md`. It explains what the add-on does, how to use it, and any install steps that differ from the general steps below.

## Add-ons

| Add-on | Summary |
|--------|---------|
| [Transcript Context Menu](transcript-context-menu/README.md) | Right-click a YouTube video link and choose **Copy transcript** to copy the video's transcript to the clipboard, without opening the video. |

## Zen settings for installing these add-ons

These add-ons are not signed by Mozilla. Zen blocks unsigned add-ons by default, so change these settings first.

1. Open `about:config` and accept the warning.
2. Set `xpinstall.signatures.required` to `false`. This allows unsigned add-ons to be installed permanently.
3. Restart Zen.

Security note: with `xpinstall.signatures.required` set to `false`, Zen will also accept any other unsigned add-on. Install `.xpi` files only from sources you trust.

If Zen still refuses unsigned add-ons after these steps, use the temporary method below.

## Install an add-on

### Permanent (needs the settings above)

1. Open `about:addons`, click the gear icon, choose **Install Add-on From File…**, and select the add-on's file in [`dist/`](dist) (for example `dist/transcript-context-menu.xpi`).
2. When Zen asks, allow the add-on to run in private windows if you need it there.

### Temporary (no settings needed, good for development)

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and select the add-on's `manifest.json`.

Zen removes temporary add-ons when it restarts. After you edit a file, click **Reload** on the same page.

## Update an add-on

1. Increase `version` in the add-on's `manifest.json`.
2. Run `./build.sh`. It packs every add-on folder into `dist/<folder>.xpi`.
3. Install the new `.xpi` again. Zen replaces the old version because the `gecko.id` stays the same.

## Add a new add-on

1. Create a new folder with a `manifest.json`.
2. Give it a unique `browser_specific_settings.gecko.id` (for example `name@local`).
3. Add a `README.md` to the folder: what the add-on does, how to use it, and any install steps that differ from this README.
4. Add a row with a one-line summary to the table above.
5. Run `./build.sh` and commit the new file in `dist/`.
