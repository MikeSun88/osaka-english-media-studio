# Osaka English Media Studio

Paste a Japanese caption → get a ready English Instagram post, hashtags, and a
simple English booking page. Built for Osaka shops that lose international
tourists to the language barrier.

Entry for the AWS Amplify **“Amplify Your Ideas”** challenge,
category **#commercial-potential**. Deadline: **Sat Jan 16, 2027, 4:59 PM JST**
(Jan 15, 11:59 PM Pacific).

> ⚠️ **MOCK MODE.** There is no live AI model behind this yet. AWS free
> account created 2026-12-19; Amplify deploy in progress. `src/mock-ai.js` is a deterministic, rule-based
> stand-in (phrase mapping + exact price/time preservation) so the full
> product can be demoed and tested today. Every result is labelled
> `provider: "mock"` and the UI shows a MOCK MODE badge. The live version
> swaps `generatePost()` for a model call (planned: Amazon Bedrock through an
> Amplify backend function) behind the same interface.

## Why this is a real product, not a demo idea

Osaka welcomes millions of international visitors, but most small shops post
only in Japanese, so tourists scroll past. English-content agencies charge
¥100,000–¥500,000+/month. This studio is the tooling behind a real Osaka
service (trial ¥15,000 / standard ¥30,000 per month): the owner pastes what
they already wrote and gets tourist-ready English in seconds — with prices and
times preserved exactly, never invented.

## Run it locally (no signup, no keys, no cost)

```bash
cd aws-osaka-media-studio
python3 -m http.server 8000
# open http://localhost:8000
```

Pick a sample shop, or paste any Japanese caption, choose category + area,
and press **Make my English post**. Then build the booking page and download
it as a standalone HTML file.

## Tests

```bash
node --test tests/mock-ai.test.mjs
```

Covers price/time preservation, hashtag generation, empty-input handling,
no-invented-facts behaviour, and booking-page HTML escaping.

## Project layout

```
index.html            Studio UI (static, phone-first)
src/app.js            UI wiring
src/mock-ai.js        MOCK AI layer — swap point for the live model
src/styles.css        Styles
tests/mock-ai.test.mjs
amplify.yml           Amplify Hosting build spec (static, no build step)
docs/article-draft.md     500+ word submission article (draft)
docs/video-script.md      Under-3-minute demo video script (draft)
docs/submission-checklist.md
```

## Deploy steps

AWS free account + zero-spend alert done 2026-12-19. Sequence:

1. **Erick creates the accounts himself** (passwords via secure entry, never
   in chat): AWS account + builder.aws.com (Builder Center) profile. A
   credit/debit card is required on file even for free tier — Erick approves
   before adding it. Turn on **billing alerts** immediately (e.g. $1 / $5).
2. **Install the Amplify skill** from the AWS Agent Toolkit and keep proof
   (screenshot/recording) — the challenge requires evidence the skill was
   installed and used to build the app.
3. Push this folder to a new GitHub repo (public, with this README).
4. In the Amplify console: **Host a web app → connect the GitHub repo**.
   `amplify.yml` already declares a static deploy of `index.html` + `src/`.
   Confirm the public Amplify URL loads and the MOCK badge is visible.
5. **Connect the live model**: add an Amplify backend function that calls
   Amazon Bedrock; point `generatePost()` at it; keep the mock as an offline
   fallback and keep the provider label honest in the UI. Verify model
   access/pricing in-region before enabling; expected demo cost is cents and
   Erick approves any spend first.
6. Re-test on the live URL (samples + a fresh caption), then record the demo
   video from `docs/video-script.md` and finalise `docs/article-draft.md`.
7. Submit before **Jan 16, 2027, 4:59 PM JST** with category tag
   **#commercial-potential**; keep the app live at its public URL through
   judging (winners announced week of Feb 22).

Expected running cost: **$0** on Amplify free tier for a static site at demo
traffic; live-model calls are per-request and expected to be cents. Billing
alerts stay on regardless.

## Honesty rules baked into the product

- Prices/times from the Japanese source are preserved verbatim; unknown facts
  stay bracketed placeholders. The tool never invents a price.
- Mock output is always labelled mock, in the UI and in every result object.
- This app is a different product from the Bittensor “Osaka English
  Concierge” (different name, different features: post studio + booking page
  vs. tourist Q&A), keeping both entries original.
