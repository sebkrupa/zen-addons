// YouTube's hover preview player covers the thumbnail, so the right-click target is often not the link.
// Look at every element under the cursor and remember the first video link.
const VIDEO_LINK = 'a[href*="/watch?v="], a[href*="/shorts/"]';
let lastLink = null;

document.addEventListener("contextmenu", e => {
  lastLink = null;
  for (const el of document.elementsFromPoint(e.clientX, e.clientY)) {
    const a = el.closest(VIDEO_LINK);
    if (a) { lastLink = a.href; break; }
  }
}, true);

browser.runtime.onMessage.addListener(msg => {
  if (msg === "last-video-link") return Promise.resolve(lastLink);
});
