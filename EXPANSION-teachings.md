# Expansion plan: teachings alongside laws

> **Status: SHIPPED (2026-06-21).** v1 built into `index.html`: 14 teachings as a separate "Tradition" class (hollow parchment nodes, own dashed region), 19 convergence edges, the Both/Laws/Teachings filter, the bidirectional drawer (teaching shows its law; law shows "sages who found this too"), and the "Where the sages and the science agree" journey. Every verse and translator was web-verified; the citation audit and corrections are in `teachings-sources.md`. The plan below is the original design doc, kept for the reasoning. Not yet built: the LLM-judge convergence eval (Phase 4) and any RAG.

Bringing in the Bhagavad Gita, Stoicism, the Tao, and other wisdom, without turning Invariant into the horoscope-with-physics it was built to avoid.

## The one decision everything hangs on

The product's whole moat is **mechanism, not mysticism**: cite real science, label confidence, print where each law breaks. A scripture node is the single biggest threat to that moat. Add it naively ("the Gita is a law of life") and a Farnam-Street-grade reader bounces in two seconds.

So we do not add teachings as more laws. We add them as a **different class of knowing**, and we make the *relationship between the two classes* the feature:

> **The same invariant, found twice. Once by a scientist measuring a system, once by a sage watching people for three thousand years. When they point at the same structure, that convergence is worth more than either alone.**

That thesis is defensible, it is genuinely interesting, and nobody else is doing it with an honesty layer. It turns the biggest risk into the differentiator. A teaching earns its place on the map only when it *rhymes with a mechanism we can name*. No convergence, no node.

## What a teaching is, and is not

- **It is** a durable, widely-attested heuristic from a named tradition and source, that survived by Lindy and converges with a law in the catalog.
- **It is not** presented as falsifiable, as physics, or as "the universe's law." It is a lens humans arrived at by observation, stated honestly as such.

This means teachings get their **own epistemic label**, separate from the science axis (Established / Emerging / Analogy):

- **Tradition** — attested in a named text/lineage, durable, not falsifiable. The honesty line shifts from "where the science breaks" to **"where this teaching is contested, mistranslated, or misused."**

Every teaching node carries: the **source** (text, chapter and verse, translator), the **tradition**, the **closest law it converges with** (a real edge on the graph), **where it is commonly misread**, and **how to practise it**. Same rigor as a law, different columns.

## The first set (v1): ~14 teachings, each welded to a law

Authoring rule: exact source, a reputable translation named, and a one-line note on the standard misreading. The cross-link is the point.

| Teaching | Source | Converges with (law) | The honest note (where it's misread) |
|---|---|---|---|
| **Nishkama karma** — act, but not for the fruits | Bhagavad Gita 2.47 | Goodhart's Law + Learned Helplessness, corrected | Misread as fatalism. It is the opposite: full effort, detached from the *metric*, not from the work. |
| **Samatva** — equanimity in success and failure | Gita 2.48 | Regression to the Mean + Homeostasis | Not numbness. It is refusing to over-read a single extreme outcome. |
| **Svadharma** — your own work, done imperfectly, beats another's done well | Gita 3.35 | Local Optima + Comparative advantage | Misused to defend caste/fatalism. Keep it to "run your own race, not a copied one." |
| **Dichotomy of control** | Epictetus, *Enchiridion* 1 | Learned Helplessness, corrected | Not passivity. Find the one controllable variable and act on it. |
| **Amor fati** — love what happens | Marcus Aurelius / Nietzsche | Antifragility | Not resignation. Use the shock; gain from disorder rather than merely enduring it. |
| **Premeditatio malorum** — rehearse the bad | Seneca, *Letters* | Pre-mortem + Antifragility (via negativa) | Not anxiety. A capped-downside rehearsal, then let it go. |
| **The view from above** | Marcus Aurelius | Emergence + scale | A perspective practice, not a claim about the cosmos. |
| **Wu wei** — effortless action, do not force the river | Tao Te Ching 8, 43 | Principle of least action + Action and Reaction | Not laziness. Stop pushing against the system's grain; find the low-resistance path. |
| **The uncarved block (pu)** — keep potential open | Tao Te Ching 28 | Local Optima (explore before you commit) | Not anti-skill. Avoid optimising too early into one shape. |
| **Anicca** — impermanence | Buddhist canon (Dhammapada) | The Second Law (entropy) | The structural twin of "order is not free." Everything composed decays. |
| **The second arrow** — pain is given, suffering is added | SN 36.6 | Predictive Processing (priors) | The first arrow is the event; the second is the story your prior tells about it. |
| **Beginner's mind (shoshin)** | Suzuki, *Zen Mind* | Predictive Processing (loosening strong priors) | Not ignorance. Deliberately down-weighting a confident prior to see again. |
| **"This too shall pass"** | Persian/Sufi; Ecclesiastes | Regression to the Mean + Critical Slowing Down | A base rate, not a guarantee. Extremes mostly normalise. |
| **Memento mori / "nothing new under the sun"** | Ecclesiastes 1; Stoic | The Lindy Effect + carrying capacity | Filters the durable from the hyped. Not nihilism. |

A few cross-links land on the *same* law from different traditions (Gita 2.47, Epictetus, and Buddhism all touch control and outcome). That is the strongest possible signal, and the map should show it: three teachings, three traditions, one mechanism. That picture is the product.

## What changes in the app

1. **A distinct node class, visually unmistakable.** Teachings render as **hollow / ringed nodes** in a warm parchment-gold, never the filled family colours. You can tell a falsifiable law from a teaching at a glance, on the map and in the list.
2. **A fifth region, or a halo.** Two options to prototype:
   - (a) A separate **"Teachings & traditions"** cluster off to one side, with strong cross-edges into the four science clusters. The map then literally reads "science here, wisdom there, wired together."
   - (b) Each teaching floats **next to the law it rhymes with**, edge drawn. More intimate, busier.
   Recommendation: start with (a). It makes the convergence thesis legible.
3. **A filter: Laws / Teachings / Both.** Default Both. Lets a skeptic hide teachings entirely and still have the rigorous tool.
4. **The teaching drawer template:** source + translator, tradition, the teaching in plain words, **"the mechanism it rhymes with"** (links to the law, which carries the falsifiable science), **"where it's misread,"** and **"how to practise."**
5. **A new journey: "Where the sages and the science agree."** Walks problem-relevant pairs: the law, then its convergent teaching, then the move that follows from both.
6. **The Method overlay** gains a short section: *two classes of knowing, why we keep them separate, and why the overlap is the point.* This is the credibility statement that lets you ship this at all.
7. **Naming stays.** "Invariant" already means "a pattern that holds under transformation." A pattern two different lenses both find is the most invariant thing there is. The tagline can widen: *the patterns that hold, whether a scientist or a sage found them first.*

## Sourcing rigor (your data-validation rules, applied hard)

Sacred and ancient texts are *more* prone to cherry-picking and mistranslation than market stats, so:

- Cite **chapter and verse and translator** for every teaching. The Gita's 2.47 reads very differently across translators; name the one you used.
- Add the **standard misreading** to every entry (the table's last column). This is the teaching equivalent of "where it breaks," and it is what keeps this honest.
- Flag **internal disagreement** where it exists (karma yoga vs renunciation; Stoic fate vs agency).
- Do **not flatten** a sacred text to a life-hack. State plainly that the node captures one applicable pattern, not the whole of the teaching.
- Treat traditions with respect and accuracy; a sloppy or disrespectful rendering is both wrong and reputationally fatal.

## Risks and how we hold the line

| Risk | Mitigation |
|---|---|
| Reads as woo | Teachings are a clearly separate, labelled class; each must converge with a named mechanism or it does not ship. |
| Mistranslation / cherry-pick | Translator cited; "where it's misread" mandatory; scholarly disagreement flagged. |
| Cultural insensitivity | Accurate sourcing; no flattening of sacred texts; acknowledge depth beyond the heuristic. |
| Dilutes the science moat | Science stays the spine; Laws/Teachings/Both filter lets the rigorous tool stand alone. |
| Forced convergences | An explicit bar: the rhyme must be structural, not vibes. An LLM-judge eval scores convergence quality and rejects the weak ones. |
| Endless scope | Curate by Lindy: only durable, widely-attested teachings, ~14 to start, quality over count. |

## The portfolio-depth payoff

This is the most AI-engineering-rich version of the product. For a user's problem, retrieval surfaces **both** the mechanism (a falsifiable law) **and** its convergent teaching, each with sources and honesty labels, and an **evaluation harness scores whether the convergence is real** (structural) or forced (cherry-picked). That is knowledge-grounded retrieval + structured output + a genuine eval, which is exactly the bar you set: not an API wrapper, a defensible system.

## Phasing

- **Phase 0 — Framing (half a day).** Lock the convergence thesis, the "Tradition" label, the separate-class decision. This doc is most of it.
- **Phase 1 — Content (the real work).** Author the ~14 teachings with full sourcing and cross-links to existing laws. A `deck-data-sources`-style companion listing every text, verse, and translator.
- **Phase 2 — UX.** Hollow node class, the fifth cluster (option a), the Laws/Teachings/Both filter, the teaching drawer template, the convergence journey.
- **Phase 3 — Rigor + Method.** Sourcing/misreading review; Method overlay update explaining the two classes.
- **Phase 4 — AI (optional).** Convergence-aware retrieval and an LLM-judge eval for convergence quality, through the same Worker proxy.

## My honest read

Do it, with the convergence framing and the separate class, not as "more laws." The version where the Gita sits next to Goodhart and a line shows *why a sixteenth-century verse and a twentieth-century economist found the same trap* is genuinely original and hard to dismiss. The version where ancient wisdom is relabelled as universal law is the exact thing this product exists to be better than. The honesty layer is not a constraint here; it is the entire reason this can work.
