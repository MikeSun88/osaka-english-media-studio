# Article draft — Osaka English Media Studio (500+ words)

Status: DRAFT prepared Dec 2026, before AWS signup. Finalise after the app is
live on Amplify: insert the public URL, confirm the Amplify-skill proof
details, and update the running-cost paragraph with real numbers.
Category tag: #commercial-potential

---

## The problem I could see from my train window

I live in Osaka, Japan, and I work in Umeda, one of the city's busiest
districts. Every day I watch international tourists walk past small,
family-run shops — takoyaki stands, matcha cafés, tiny izakaya — and keep
walking. The food inside is often the best in the neighbourhood. The problem
is not quality. The problem is that the shop's Instagram, menu, and booking
information exist only in Japanese, so a visitor who cannot read Japanese
scrolls past online and walks past in person.

This is not a small gap. Osaka welcomes millions of international visitors a
year, and the shops best placed to serve them — independent, characterful,
affordable — are exactly the ones with no English presence. I checked what
help costs: inbound-marketing agencies in Japan charge ¥100,000 to
¥500,000 or more per month for English content. A six-seat takoyaki shop
cannot pay that. Freelancers are cheaper but inconsistent, and the owner
still has to brief them, approve drafts, and manage posting. So most owners
do nothing, and the tourists eat somewhere with an English sign instead.

## What I built

Osaka English Media Studio is the tool behind a real service I am launching
for Osaka shops: English Instagram content at ¥15,000 for a trial pack and
¥30,000 per month standard — roughly a tenth of agency pricing. The studio
is where that service gets produced. A shop owner pastes the Japanese caption
they already wrote, picks their category and neighbourhood, and gets back a
ready-to-post English caption with hashtags tuned to how tourists actually
search — #Dotonbori, #OsakaEats, #KuromonMarket. One more form turns the
shop's hours, closed days, and highlights into a simple English booking page
they can link from their profile, so a tourist who finds them can actually
reserve a table.

Two design rules matter more than any feature. First, never invent facts:
prices and opening times from the Japanese source are preserved exactly, and
anything unknown stays a bracketed placeholder for the owner to fill in. An
AI that hallucinates a price or an opening hour destroys a small shop's trust
in one afternoon. Second, honesty about the AI itself: while the live model
is being connected, the studio runs a clearly labelled mock layer, and the
interface says so. Small businesses deserve tools that do not oversell
themselves.

## The “aha” moment

My aha moment was realising the caption already exists. Owners are not
blocked by creativity — they post in Japanese every day. They are blocked by
translation, formatting, and the fear of getting English wrong in public. So
the product is not “generate content from nothing”; it is “transform what you
already wrote into the English version your future customers can act on.”
That reframing cut the product down to one paste box and one button, which
is exactly what a busy owner will actually use between customers.

## How Amplify fits

The studio is a static web app hosted on AWS Amplify: no servers to babysit,
a public URL I can put in a DM to a shop owner, and free-tier hosting that
keeps a pre-revenue service at zero running cost. The AI layer is isolated
behind one small interface, so connecting a live model through an Amplify
backend function is a swap, not a rewrite — and the mock layer remains as an
offline fallback and a test fixture. Building with the Amplify skill in the
AWS Agent Toolkit kept the deploy configuration honest and minimal: one
`amplify.yml`, no build step, nothing to break at 2 a.m.

## Lessons and running cost

Three lessons so far. One: constrain the AI before you connect it — the
fact-preservation rules were written and unit-tested against the mock layer
first, so the live model inherits guardrails instead of inventing behaviour.
Two: label your demos; a MOCK MODE badge costs nothing and buys credibility
with judges and customers alike. Three: build for the customer you already
have. Every sample in the studio is a real Osaka shop archetype from my
outreach list, which kept the product grounded.

Running cost today is $0: static hosting on the Amplify free tier, no
database, no always-on compute. When the live model connects, cost becomes
per-request inference, expected to be cents per post at demo volume, with
billing alerts set from day one. That cost shape is the commercial point:
at ¥30,000 per client per month, even a handful of shops makes this a real
business, and the studio is how one person serves them all.
