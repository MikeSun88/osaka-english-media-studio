// Osaka English Media Studio — MOCK AI layer.
//
// ⚠️ MOCK MODE: there is no live AI model behind this yet. This module is a
// deterministic, rule-based stand-in so the whole product can be demoed and
// tested before the AWS account exists (signup week of Dec 21, 2026).
// The real version swaps `generatePost()` for a call to a model endpoint
// (planned: Amazon Bedrock via an Amplify backend function) behind the exact
// same interface. Every result carries `provider: "mock"` and the UI shows a
// MOCK MODE badge. Mock output must never be presented as live AI output.
//
// Design rules carried over from the real business:
//  - Never invent prices, times, or menu items: numbers found in the
//    Japanese source are preserved verbatim; anything unknown stays a
//    bracketed placeholder the shop owner fills in.
//  - Plain, warm English a tourist can act on.

export const PROVIDER = "mock";

// Common Osaka shop phrases -> natural English. Longest match wins.
const PHRASES = [
  ["本日も元気に営業中", "We're open and ready for you today"],
  ["営業中", "Now open"],
  ["定休日", "Closed on"],
  ["数量限定", "Limited quantity — when it's gone, it's gone"],
  ["期間限定", "Limited time only"],
  ["新メニュー", "New on the menu"],
  ["おすすめ", "Our recommendation"],
  ["人気No.1", "Our No. 1 bestseller"],
  ["人気ナンバーワン", "Our No. 1 bestseller"],
  ["手作り", "Handmade"],
  ["自家製", "House-made"],
  ["焼きたて", "Fresh out of the oven"],
  ["揚げたて", "Freshly fried"],
  ["たこ焼き", "takoyaki (octopus balls)"],
  ["お好み焼き", "okonomiyaki (savory pancake)"],
  ["串カツ", "kushikatsu (deep-fried skewers)"],
  ["ラーメン", "ramen"],
  ["うどん", "udon noodles"],
  ["抹茶", "matcha"],
  ["かき氷", "kakigori shaved ice"],
  ["予約受付中", "Now taking reservations"],
  ["ご予約はDMから", "Book by DM"],
  ["テイクアウトOK", "Takeout available"],
  ["テイクアウトできます", "Takeout available"],
  ["英語メニューあります", "English menu available"],
  ["外国人のお客様大歓迎", "International guests very welcome"],
  ["ご来店お待ちしております", "We look forward to seeing you"],
  ["ぜひお越しください", "Come and try it"],
  ["ありがとうございます", "Thank you"],
];

const CATEGORY_TAGS = {
  takoyaki: ["#Takoyaki", "#OsakaFood", "#DotonboriEats"],
  ramen: ["#Ramen", "#OsakaRamen", "#NoodleLover"],
  cafe: ["#OsakaCafe", "#CafeHopping", "#MatchaLover"],
  izakaya: ["#Izakaya", "#OsakaNightlife", "#JapaneseFood"],
  sweets: ["#OsakaSweets", "#JapaneseSweets", "#DessertLover"],
  shop: ["#OsakaShopping", "#MadeInJapan", "#OsakaSouvenirs"],
  generic: ["#OsakaEats", "#VisitOsaka", "#JapanTravel"],
};

const AREA_TAGS = {
  dotonbori: "#Dotonbori",
  shinsaibashi: "#Shinsaibashi",
  namba: "#Namba",
  kuromon: "#KuromonMarket",
  shinsekai: "#Shinsekai",
  umeda: "#Umeda",
  nakazakicho: "#Nakazakicho",
  osaka: "#Osaka",
};

function extractFacts(text) {
  const prices = [...text.matchAll(/[¥￥]\s?[\d,]+|\d[\d,]*\s?円/g)].map((m) =>
    m[0].replace(/円$/, "").trim().startsWith("¥") || m[0].includes("￥")
      ? m[0].replace(/\s/g, "").replace("￥", "¥")
      : "¥" + m[0].replace(/[円\s]/g, "")
  );
  const times = [...text.matchAll(/\d{1,2}:\d{2}\s?[〜~-]\s?\d{1,2}:\d{2}|\d{1,2}時(?:半)?(?:から|まで|オープン|開店)?/g)].map(
    (m) => m[0]
  );
  return { prices: [...new Set(prices)], times: [...new Set(times)] };
}

/**
 * Turn a Japanese shop caption into a ready English Instagram post.
 * Mock implementation: phrase mapping + fact preservation + template.
 */
export function generatePost({ captionJa = "", category = "generic", area = "osaka", shopName = "" } = {}) {
  const source = captionJa.trim();
  if (!source) {
    return { provider: PROVIDER, ok: false, error: "Paste a Japanese caption first." };
  }

  const matched = [];
  let working = source;
  for (const [ja, en] of [...PHRASES].sort((a, b) => b[0].length - a[0].length)) {
    if (working.includes(ja)) {
      matched.push(en);
      working = working.split(ja).join(" ");
    }
  }
  const { prices, times } = extractFacts(source);

  const lines = [];
  if (shopName.trim()) lines.push(`📍 ${shopName.trim()} — Osaka`);
  if (matched.length) {
    lines.push(matched.map((s) => s[0].toUpperCase() + s.slice(1)).join(". ") + ".");
  } else {
    lines.push("[English version of your caption — live AI writes this in the real version]");
  }
  if (prices.length) lines.push(`💴 ${prices.join(" / ")}`);
  if (times.length) lines.push(`🕐 ${times.join(" / ")}`);
  lines.push("Save this for your Osaka trip 📌");

  const tags = [
    ...(CATEGORY_TAGS[category] || CATEGORY_TAGS.generic),
    AREA_TAGS[area] || AREA_TAGS.osaka,
    "#OsakaJapan",
    "#JapanTrip",
  ];

  return {
    provider: PROVIDER,
    ok: true,
    post: lines.join("\n"),
    hashtags: [...new Set(tags)],
    factsPreserved: { prices, times },
    note: "MOCK output (rule-based demo). Live AI replaces this layer after AWS signup.",
  };
}

/**
 * Build a simple English booking/info page for a shop as standalone HTML.
 * Pure template — works today, no AI needed; live version can polish copy.
 */
export function generateBookingPage({ shopName = "", category = "generic", area = "osaka", hours = "", closedDays = "", bookingNote = "", highlights = "" } = {}) {
  const name = shopName.trim() || "[Your shop name]";
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const areaLabel = (AREA_TAGS[area] || "#Osaka").slice(1);
  const highlightItems = highlights
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => `      <li>${esc(s)}</li>`)
    .join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} — ${esc(areaLabel)}, Osaka | English info & booking</title>
<style>
  body{font-family:system-ui,sans-serif;margin:0;background:#fff8f0;color:#222}
  main{max-width:560px;margin:0 auto;padding:24px 20px 48px}
  h1{font-size:28px;margin:8px 0 4px}
  .area{color:#b3541e;font-weight:600}
  .card{background:#fff;border:1px solid #f0ddc8;border-radius:14px;padding:16px;margin:16px 0}
  .cta{display:block;text-align:center;background:#e4572e;color:#fff;font-weight:700;
       padding:14px;border-radius:12px;text-decoration:none}
  footer{font-size:12px;color:#888;text-align:center;margin-top:24px}
</style>
</head>
<body>
<main>
  <p class="area">📍 ${esc(areaLabel)}, Osaka, Japan</p>
  <h1>${esc(name)}</h1>
  <p>International guests very welcome. English menu available.</p>
  <div class="card">
    <h2>Opening hours</h2>
    <p>${esc(hours || "[Add opening hours]")}</p>
    <p>Closed: ${esc(closedDays || "[Add closed days]")}</p>
  </div>
  ${highlightItems ? `<div class="card">\n    <h2>Don't miss</h2>\n    <ul>\n${highlightItems}\n    </ul>\n  </div>` : ""}
  <div class="card">
    <h2>How to book</h2>
    <p>${esc(bookingNote || "Send us a DM on Instagram with your name, date, time, and number of people. We reply in English.")}</p>
  </div>
  <a class="cta" href="#">Book / message us</a>
  <footer>English page by Osaka English Media Studio (demo)</footer>
</main>
</body>
</html>`;

  return { provider: PROVIDER, ok: true, html, note: "Template-generated page. Download and host anywhere, or publish via Amplify." };
}

export const SAMPLES = [
  {
    label: "Takoyaki shop (Dotonbori)",
    captionJa: "本日も元気に営業中！人気No.1のたこ焼き、8個入り¥600。数量限定です。ご来店お待ちしております",
    category: "takoyaki",
    area: "dotonbori",
    shopName: "Takoya Sample",
  },
  {
    label: "Matcha cafe (Nakazakicho)",
    captionJa: "新メニュー！自家製抹茶かき氷 ¥1,200。英語メニューあります。外国人のお客様大歓迎",
    category: "cafe",
    area: "nakazakicho",
    shopName: "Cafe Sample",
  },
  {
    label: "Izakaya (Shinsekai)",
    captionJa: "串カツおすすめ！予約受付中、ご予約はDMから。17:00〜23:00営業中、定休日は火曜日",
    category: "izakaya",
    area: "shinsekai",
    shopName: "Izakaya Sample",
  },
];
