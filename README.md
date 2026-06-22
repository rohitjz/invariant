# Invariant

**[Live demo →](https://rohitjz.github.io/invariant/)**

Describe a problem in plain words and watch the universal law most likely running underneath it light up on a galaxy map: the mechanism, **where it breaks**, and two or three concrete moves. Grounded in real science, honest about the limits. The anti-horoscope.

> *"My team keeps missing deadlines and adding people hasn't helped"* → **Law of the Minimum.** Growth is capped by the scarcest input, not the total. Effort poured anywhere but the constraint is wasted.

## What it is

A force-directed map of 62 nodes you can pan, zoom, and search:

- **35 laws** across four families (energy & matter, life & regulation, systems & dynamics, number & chance). Real, transferable principles, each cited to its source and labelled by confidence: **Established**, **Emerging**, or **Analogy**. The set spans physics and biology through the behavioural economics of everyday decisions (sunk cost, loss aversion, present bias, the hedonic treadmill, social comparison).
- **27 teachings** from the Bhagavad Gita, Stoicism, the Tao, Buddhism, Confucianism, and more, rendered as a separate **Tradition** class (hollow nodes, their own region). A teaching earns a node only when it structurally rhymes with a law already on the map.

The second part is the interesting one. The same invariant, found twice: once by a scientist measuring a system, once by a sage watching people for three thousand years. Open **Learned Helplessness** and you see the lab result *and* the Gita's nishkama karma *and* Epictetus on control, all pointing at one mechanism. The convergence is the feature.

## The one rule

Every entry ships with a **"where it breaks."** A tool that never tells you when it is wrong is a tool you cannot trust. Teachings get the parallel line, **"where it's misread."** That boundary is the whole product, and it is the line pseudoscience never draws.

## Engineering notes

- **One self-contained `index.html`.** No build, no framework, no CDN, no runtime dependencies. The force-directed graph, convex-hull cluster regions, pan/zoom, and animation are hand-coded on a canvas.
- **Client-side matching.** Your problem text is matched to a law on your device against a curated, cited catalog. Nothing leaves the page for the keyword path.
- **Optional AI, with the key kept server-side.** When keywords miss, the app can fall back to semantic matching, and any law can be re-written for your exact words. Those calls go through a small **Cloudflare Worker** ([`ai-proxy/`](ai-proxy/)) that holds the Azure OpenAI key as a secret and enforces an origin allowlist, a per-day rate cap, and a token ceiling. The key is never in this HTML, so the site is safe to host publicly.
- **Sourcing rigor.** Every teaching's verse and translator was verified against primary and scholarly sources. The full citation audit, including the two attributions the first draft got wrong, is in [`teachings-sources.md`](teachings-sources.md).

## Run it locally

Open `index.html` in any browser. For the AI features, browsers block `file://` network calls, so serve it:

```bash
python3 -m http.server 8744
# then open http://127.0.0.1:8744/index.html
```

The map, the catalog, keyword matching, the guided journeys, and the convergence view all work with no AI at all.

## Documentation

- [`RESEARCH.md`](RESEARCH.md) — the science, the catalog, the line between real and pseudoscience, fully sourced and confidence-labelled.
- [`teachings-sources.md`](teachings-sources.md) — every teaching's text, chapter, verse, and translator, plus the corrections log.
- [`ai-proxy/`](ai-proxy/) — the Cloudflare Worker that keeps the API key off the public page.

## A note on what this is not

Invariant is a tool for thinking, not therapy or medical advice. The laws are lenses, not verdicts. All models are wrong; some are useful. If you are in real distress, talk to a person, not a website.
