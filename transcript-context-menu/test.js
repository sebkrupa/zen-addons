// Self-check against live YouTube: node transcript-context-menu/test.js
const assert = require("assert");
const t = require("./transcript.js");

assert.strictEqual(t.videoIdFrom("https://www.youtube.com/watch?v=abc&t=5"), "abc");
assert.strictEqual(t.videoIdFrom("https://youtu.be/abc?si=x"), "abc");
assert.strictEqual(t.videoIdFrom("https://www.youtube.com/shorts/abc"), "abc");
assert.strictEqual(t.srv3ToText('<p t="1">We&#39;re <s>no</s>\nstrangers &amp; love</p><p t="2"> </p>'), "We're no strangers & love");
assert.deepStrictEqual(t.pickTrack([{ languageCode: "de" }, { languageCode: "en-US" }, { languageCode: "en", kind: "asr" }]), { languageCode: "en-US" });

t.fetchTranscript("https://www.youtube.com/watch?v=dQw4w9WgXcQ").then(text => {
  assert.ok(text.includes("Never gonna give you up"), text.slice(0, 200));
  console.log("ok:", text.slice(0, 120));
});
assert.strictEqual(t.videoIdFrom(undefined), null);
assert.strictEqual(t.videoIdFrom("https://www.youtube.com/@channel"), null);
assert.strictEqual(t.videoIdFrom("https://example.com/watch?v=abc"), null);
