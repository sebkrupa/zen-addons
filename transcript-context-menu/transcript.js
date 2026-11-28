// Fetches a YouTube transcript as plain text. No tab is opened.

// Returns null for anything that is not a YouTube video link.
function videoIdFrom(url) {
  let u;
  try { u = new URL(url); } catch { return null; }
  if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
  if (!/(^|\.)youtube\.com$/.test(u.hostname)) return null;
  if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] || null;
  return u.pathname === "/watch" ? u.searchParams.get("v") : null;
}

// The ANDROID client returns caption URLs that work without a PO token (web client URLs often return empty).
async function captionTracks(videoId) {
  // No cookies: the signed-in web session can make YouTube refuse the ANDROID client request.
  const res = await fetch("https://www.youtube.com/youtubei/v1/player?prettyPrint=false", {
    method: "POST",
    credentials: "omit",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      context: { client: { clientName: "ANDROID", clientVersion: "20.10.38" } },
      videoId
    })
  });
  if (!res.ok) throw new Error(`YouTube player request failed (${res.status})`);
  const data = await res.json();
  return data.captions?.playerCaptionsTracklistRenderer?.captionTracks ?? [];
}

// Prefer a manual track in the video's spoken language (the auto-generated track tells us which), else the auto one.
function pickTrack(tracks) {
  const auto = tracks.find(t => t.kind === "asr");
  if (!auto) return tracks[0];
  const lang = auto.languageCode.split("-")[0];
  return tracks.find(t => t.kind !== "asr" && t.languageCode.split("-")[0] === lang) ?? auto;
}

function decode(s) {
  return s
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

// srv3 XML: one <p> per caption line, auto tracks wrap words in <s>.
function srv3ToText(xml) {
  return [...xml.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)]
    .map(m => decode(m[1]).replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join(" ");
}

async function fetchTranscript(url) {
  const videoId = videoIdFrom(url);
  if (!videoId) throw new Error("No video ID in this link");
  const track = pickTrack(await captionTracks(videoId));
  if (!track) throw new Error("This video has no transcript");
  const u = new URL(track.baseUrl);
  u.searchParams.set("fmt", "srv3");
  const xml = await (await fetch(u, { credentials: "omit" })).text();
  const text = srv3ToText(xml);
  if (!text) throw new Error("YouTube returned an empty transcript");
  return text;
}

if (typeof module !== "undefined") module.exports = { videoIdFrom, pickTrack, srv3ToText, fetchTranscript };
