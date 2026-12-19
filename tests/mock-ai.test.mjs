import { test } from "node:test";
import assert from "node:assert/strict";
import { generatePost, generateBookingPage, SAMPLES } from "../src/mock-ai.js";

test("mock post preserves price and labels provider", () => {
  const r = generatePost(SAMPLES[0]);
  assert.equal(r.ok, true);
  assert.equal(r.provider, "mock");
  assert.match(r.post, /¥600/);
  assert.match(r.post, /takoyaki/i);
  assert.ok(r.hashtags.includes("#Dotonbori"));
  assert.match(r.note, /MOCK/);
});

test("mock post preserves time range and yen amounts written as 円", () => {
  const r = generatePost(SAMPLES[2]);
  assert.match(r.post, /17:00〜23:00/);
  const r2 = generatePost({ captionJa: "抹茶かき氷 1200円です", category: "cafe", area: "umeda" });
  assert.match(r2.post, /¥1200/);
  assert.ok(r2.hashtags.includes("#Umeda"));
});

test("empty caption is a clean error, not a crash", () => {
  const r = generatePost({ captionJa: "  " });
  assert.equal(r.ok, false);
});

test("unknown caption never invents facts", () => {
  const r = generatePost({ captionJa: "今日はいい天気ですね" });
  assert.equal(r.ok, true);
  assert.doesNotMatch(r.post, /¥/);
  assert.match(r.post, /live AI writes this/);
});

test("booking page contains shop facts and escapes HTML", () => {
  const r = generateBookingPage({
    shopName: "Takoya <Sample>",
    area: "dotonbori",
    hours: "11:00–22:00",
    closedDays: "Tuesdays",
    highlights: "No. 1 takoyaki — ¥600\nEnglish menu",
  });
  assert.equal(r.provider, "mock");
  assert.match(r.html, /Takoya &lt;Sample&gt;/);
  assert.match(r.html, /11:00–22:00/);
  assert.match(r.html, /Dotonbori, Osaka/);
  assert.match(r.html, /¥600/);
});
