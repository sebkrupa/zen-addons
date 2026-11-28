const MENU = "copy-transcript";
let target = null;

browser.menus.create({ id: MENU, title: "Copy transcript", contexts: ["all"], visible: false });

// Show the item only when the right-click was on a YouTube video (a link, or a thumbnail under the preview player).
browser.menus.onShown.addListener(async (info, tab) => {
  target = videoIdFrom(info.linkUrl) ? info.linkUrl : null;
  if (!target && /youtube\.com/.test(info.pageUrl ?? "")) {
    target = await browser.tabs.sendMessage(tab.id, "last-video-link", { frameId: info.frameId }).catch(() => null);
  }
  await browser.menus.update(MENU, { visible: !!target });
  browser.menus.refresh();
});

function notify(message) {
  browser.notifications.create({ type: "basic", title: "Transcript", message });
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw new Error("the clipboard write was blocked");
  }
}

browser.menus.onClicked.addListener(async info => {
  if (info.menuItemId !== MENU || !target) return;
  try {
    const text = await fetchTranscript(target);
    await copy(text);
    notify(`Copied ${text.split(/\s+/).length} words to the clipboard.`);
  } catch (e) {
    console.error("Copy transcript failed:", e);
    notify(`Could not copy the transcript: ${e.message}`);
  }
});
