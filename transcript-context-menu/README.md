# Transcript Context Menu

Adds a **Copy transcript** item to the right-click menu on YouTube video links. It copies the video's full transcript to the clipboard as plain text. It does not open any tab or page.

## How to use

1. Right-click a YouTube video thumbnail or title (home page, subscriptions, search results, a channel page), or a YouTube video link on any other site.
2. Choose **Copy transcript**.
3. Wait for the "Copied N words to the clipboard" notification (usually 1–2 seconds).
4. Paste the transcript where you need it.

If the copy fails, the notification tells you why (for example, "This video has no transcript").

## How it works

1. It reads the video ID from the link (`youtube.com/watch?v=…`, `youtube.com/shorts/…` or `youtu.be/…`). On YouTube, the hover preview player covers the thumbnail, so the add-on also looks for a video link under the cursor.
2. It asks YouTube's player API for the list of caption tracks.
3. It picks a track:
   - a manually written track in the video's spoken language, if one exists;
   - otherwise the auto-generated track;
   - if the video has no auto-generated track, the first available track.
4. It downloads that track, joins the lines into one block of text, and copies it to the clipboard.

The add-on talks only to `youtube.com`. It does not use other sites.

## Install

Follow the general steps in the [main README](../README.md#install-an-add-on).

### Optional: put the item at the top of the menu

Zen adds extension items near the bottom of the right-click menu. An add-on cannot change that, but a Zen style file can:

1. In `about:config`, make sure `toolkit.legacyUserProfileCustomizations.stylesheets` is `true` (Zen sets it by default).
2. Open `about:support`, find **Profile Folder**, and click **Open in Finder**.
3. Copy [`userChrome.css`](userChrome.css) into the `chrome` folder there. If a `userChrome.css` already exists, append the contents instead.
4. Restart Zen.

When you install it, Zen asks for these permissions:

| Permission | Why |
|------------|-----|
| Access your data for youtube.com | To download the caption tracks. |
| Input data to the clipboard | To copy the transcript. |
| Display notifications | To show "Copied" or the error. |

## Limitations

- Without the optional `userChrome.css`, the item is near the bottom of the menu, just above **Inspect**.
- The text has no timestamps and no line breaks.
- It uses an unofficial YouTube API. If YouTube changes it, the copy fails with an error notification and the code in [`transcript.js`](transcript.js) needs an update.
- Videos that need sign-in (age-restricted, members-only, private) usually fail.
- If nothing is copied and no notification appears, open `about:debugging#/runtime/this-firefox`, click **Inspect** next to this add-on, and read the error in the **Console** tab.

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Add-on definition and permissions. |
| `background.js` | Shows the menu item only on YouTube videos, copies the text, and shows the notification. |
| `content.js` | Runs on YouTube pages. Finds the video link under the cursor when you right-click. |
| `transcript.js` | Gets the transcript text for a video link. |
| `userChrome.css` | Optional Zen style that moves the item to the top of the menu. It is not packed into the `.xpi`. |
| `test.js` | Self-check against live YouTube: `node test.js`. It is not packed into the `.xpi`. |
