# Invariant — Research & Sources

The audit trail behind the product. Compiled June 2026 from three parallel research passes, each cross-checking contested claims against 2-3 independent sources. Every claim carries a confidence label. This is the "sources document" that sits alongside the build so the numbers and science can be checked before anything goes into a slide or an app.

**Confidence labels**
- **Established** — mainstream science, or a literal shared mechanism across domains. Lean on it.
- **Emerging** — active, serious research, real but unsettled. A lens, not a forecast.
- **Analogy** — a faithful metaphor, not a shared mechanism. Useful for seeing the shape; do not push the math.
- **Pseudoscience** — fails the test of units plus falsifiability. Excluded from the product.

---

## 1. The thesis, and the one line that decides everything

The starting intuition is correct: the second law of thermodynamics, the one that says ordered things fall apart without energy, genuinely describes a marriage or a codebase as well as a cooling cup of coffee. That intuition has a serious scientific spine. It also sits one step from a cliff.

**The test that does all the work:** is there a measurable, quantified physical quantity (units, an equation, a way to be wrong), or just a borrowed noun? Real physics answers. Every pseudoscience in section 5 cannot. The whole credibility of this product is staying on the right side of that test, and printing where each law stops applying.

The recurring failure mode across the whole field is almost never a fully fake idea. It is a real mechanism whose **domain of validity gets quietly dropped**: entropy (isolated → open systems), the observer effect (apparatus → consciousness), resonance (oscillator → human body), natural selection (descriptive → normative). The boundary is where the insight actually lives.

---

## 2. The science: physics → mind and systems

### Thermodynamics in living systems (the solid core)
- **Open-system entropy.** Living things and organisations hold their low-entropy order by importing free energy and exporting entropy. Total entropy still rises; no law is broken. **Established.** *Schrodinger, What is Life? (1944); Prigogine, Nobel Lecture (1977).*
  - Two corrections to carry: Schrodinger's "negentropy" is deprecated, the correct term is **free energy**; and a messy desk is **not** literally thermodynamics (moving objects barely change entropy), so the "everything decays" line is a metaphor for open systems, not the law.
- **First law in metabolism.** "Calories in / calories out" is literally the first law applied to the body. **Established.** The one place the first law operates non-metaphorically on a person.
- **Organisations as dissipative structures.** Taken seriously as a management lens (Gemmill & Smith 1985), but there is no entropy in joules-per-kelvin for a company. **Analogy / Speculative.**

### The brain as an inference engine
- **Predictive processing.** The cortex is a hierarchical generative model: predictions flow down, only errors flow up, weighted by precision (attention). Perception is "controlled hallucination." Strongly supported in its core; the exact canonical implementation is contested. **Established → Emerging.** *Clark, Whatever Next? (2013); Hohwy (2013).*
- **The Free Energy Principle (Friston).** Anything that persists minimises variational free energy (an information-theoretic bound on surprise). Influential, not pseudoscience, but the grand version is **Emerging-to-Speculative** and, by its authors' own admission, not directly falsifiable. *MIT Open Encyclopedia of Cognitive Science.*
  - **Critical trap:** Friston's mathematically-defined "free energy" shares only the *word* with Freud's discredited "psychic energy." Do not let one borrow credibility from the other. And variational free energy is **not** thermodynamic free energy; it is a formal analogue.

### Computational psychiatry (real field, early clinic)
- **Psychosis = aberrant precision-weighting.** The flagship result: conditioned hallucinations induced and modelled in humans (Powers, Mathys & Corlett, *Science* 2017). Hierarchical: weak low-level priors, over-strong high-level priors. **Emerging, strongest application.**
- **Depression = overly negative priors + biased updating.** The negativity is supported; the "higher prior precision" sub-claim *failed* a direct test (Feldmann 2023). **Emerging / Speculative.**
- **Allostatic load (Barrett, McEwen).** The brain runs a predictive "body budget"; depression reframed as a body in chronic energy deficit. **Emerging**, neuroanatomically grounded. *Barrett et al., Annual Review of Clinical Psychology (2021).*
- **Learned helplessness, reversed.** The original authors flipped their own 50-year-old theory: passivity is the *default* response to prolonged stress; what is *learned* is control (the vmPFC detecting controllability and inhibiting the default). **Established (modern statement).** *Maier & Seligman, Psychological Review (2016).* This is one of the most useful and least-known findings for the product.

### Tipping points and networks
- **Critical slowing down.** Near a tipping point, systems recover from knocks more slowly (rising variance and autocorrelation). **Established** as general theory. *Scheffer et al., Nature (2009).*
  - **Honesty flag:** individual-level prediction of a depressive episode is **weak**. The best within-person test caught only ~33% of relapses with real false-alarm rates (Smit et al., *Clinical Psychological Science* 2025). Sell it as a prompt to check in, never as a forecast.
- **Network theory of psychopathology (Borsboom).** Disorders as symptom networks with feedback loops and hysteresis, rather than a hidden "disease" causing symptoms. Network *analysis* is **Established**; the strong causal/individual claim is **Emerging-to-Speculative.**

### Cybernetics and control
- **Negative feedback / homeostasis** (Wiener 1948; Cannon 1932): **Established.** The grammar every mood-regulation model is written in.
- **Allostasis** (Sterling & Eyer; McEwen): stability through *change*, predictive regulation, with allostatic load as the wear cost. **Established concept, Emerging precise model.**
- **Carver & Scheier control theory of affect:** feelings track the *rate* of progress toward a goal, not the size of the gap. **Established framework.**

---

## 3. The law catalog (cross-domain)

This was the original 15-law research seed, each with its boundary. The **shipped catalog has since grown to 35 laws plus 27 convergent teachings**; the app itself is now the source of truth for the catalog, and teaching citations live in [teachings-sources.md](teachings-sources.md). The table below is kept as the founding set, with the later additions summarised under it.

| # | Law | Domain | Confidence | Boundary (where it breaks) |
|---|-----|--------|-----------|----------------------------|
| 1 | The Second Law (entropy) | Thermodynamics | Established | Messy desk isn't literal entropy; open systems can build order indefinitely |
| 2 | Activation energy | Chemistry | Analogy | A shape, not a mechanism; doesn't explain *why* you avoid |
| 3 | Homeostasis | Control theory | Established | Set points can move; some systems have no stabiliser and run away |
| 4 | Feedback loops | Systems | Established | Nothing amplifies forever; spotting the loop isn't the lever |
| 5 | Critical slowing down | Complexity | Emerging | Individual prediction is weak (~33% sensitivity); false alarms |
| 6 | Allostatic load | Neuroscience | Emerging | Not all fatigue is allostatic; points at chronic, not acute |
| 7 | Compounding | Mathematics | Established | Needs retention; skills decay; messy domains are bumpy |
| 8 | Regression to the mean | Statistics | Established | Only where luck is in the mix; we invent causal stories |
| 9 | Goodhart's Law | Economics | Established | Not every target corrupts; failure is the proxy gap |
| 10 | Local optima | Computer science | Analogy | Down doesn't guarantee a higher peak; local may be fine |
| 11 | Antifragility | Risk | Analogy | Most things are fragile; pop use is unfalsifiable |
| 12 | Law of the minimum (constraints) | Operations | Established | Constraints move; can be more than one |
| 13 | Hysteresis | Physics | Analogy | Not permanent; "path dependence" is overused |
| 14 | Predictive processing (priors) | Neuroscience | Emerging | Priors bias perception, they don't *manifest* events |
| 15 | Learned helplessness, corrected | Psychology | Established | Clinical extrapolation is a model; not "try harder" |

**Added since this seed.** v2 grew the set to 26 (Newton's three laws of motion, the 1st and 3rd laws of thermodynamics, natural selection, carrying capacity, emergence, network effects, power laws, the Lindy effect). v3 (2026-06-22) closed a behavioural-economics gap a real-problem stress-test exposed, adding 9: the **Sunk Cost Trap** (Arkes & Blumer 1985), **Loss Aversion** (Kahneman & Tversky 1979), **Present Bias / hyperbolic discounting** (Ainslie 1975; Laibson 1997), **Diminishing Returns** (the marginalists, 1870s), **The Hedonic Treadmill** (Brickman & Campbell 1971), **Social Comparison** (Festinger 1954), **Parkinson's Law** (1955), **The Cost of No Slack / queueing** (Erlang 1909; Little 1961), and the **Tragedy of the Commons** (Hardin 1968; Ostrom 1990). Still avoided as mechanisms: anything using *energy / vibration / frequency / quantum / entropy* mystically.

---

## 4. Competitive landscape (the short version)

Full detail in [STRATEGY.md](STRATEGY.md). The headline findings:

- **The "describe a problem → AI matches a model" mechanic already shipped** (an indie SaaS, Oct 2025, ~$9-19/mo) and the builder is **already pivoting to a vertical** (new managers). Read the pivot as: the generic horizontal version monetises poorly. Being first is gone; being most credible and best-built is open.
- **The entire high-traffic top of the market is static content** with zero matching: Farnam Street (newsletter ~1M, the category anchor, ~10x everyone), ModelThinkers (400+ models), Untools, James Clear, Super Thinking, Notion templates. Do not compete on catalog size; it is a commodity at $0-20.
- **"Universal laws / laws of life" as software is genuinely empty** (verified null result) and more emotionally resonant than the dry "cognitive biases" framing.
- **The real competitor is free ChatGPT.** ~29% of ChatGPT usage is already "practical guidance" (OpenAI/NBER, Sept 2025). You cannot win on "AI gives advice." You win on structure, citations, anti-sycophancy, a vocabulary users keep, and saying where the model breaks.
- **The money in the adjacent category** goes to dead-simple paywall apps (Monkey Taps' affirmation apps, ~$7M/yr each), not depth. So "demonstrates engineering depth" and "makes real money" can point in different directions. Build portfolio-first.

---

## 5. The pseudoscience line (what the product refuses to do)

All fail the same test: they borrow a quantity that has units and equations (energy, frequency, entropy, a quantum amplitude), strip the math, and stretch the bare word past any claim physics makes.

- **Law of Attraction / "thoughts have a frequency."** No mechanism with units; unfalsifiable; victim-blaming tail. **Pseudoscience.**
- **Quantum manifestation / "consciousness collapses the wavefunction."** The QM "observer" is any physical interaction, not a mind; decoherence destroys macroscopic superposition almost instantly; the no-communication theorem forbids the channel. **Pseudoscience.**
- **Penrose-Hameroff Orch-OR.** Treat *fairly*: a real, testable, widely-criticised fringe hypothesis from a Nobel physicist, not nonsense. The decoherence objection (Tegmark 2000) is the serious one. **Speculative**, not in the Law-of-Attraction bucket.
- **"528 Hz heals DNA" / Solfeggio frequencies.** Numerology; the Hz unit didn't exist in antiquity; no effect beyond placebo. Music therapy is real and works through mood/arousal, not mystical resonance. **Pseudoscience** (the frequency-healing claims).
- **Entropy-as-mysticism** ("raising consciousness lowers your entropy"). Category error; entropy has units and microstates, "your consciousness" has neither; also misstates the second law (you are an open system). **Pseudoscience.** Do not overcorrect into "entropy and life are unrelated," which is also wrong.

---

## 6. Credibility guardrails (build rules)

1. Demand units and a falsifiable prediction before calling anything "physics."
2. Separate literal mechanism from analogy, and label it on the page.
3. Keep the confidence gradient visible; never flatten Established / Emerging / Analogy.
4. Never sell individual-level prediction of mood or illness as settled.
5. Be fair to the speculative-but-serious middle (Orch-OR); do not lump it with woo.
6. Watch the specific traps: Friston's "free energy" vs Freud's "psychic energy"; "negentropy" is deprecated; variational ≠ thermodynamic free energy; the psychosis-priors story is hierarchical; do not overcorrect entropy.
7. Anchor every empirical claim to a primary, dated source; when scientists disagree, cite both poles.

---

## 7. Key sources

Thermodynamics & life: Schrodinger, *What is Life?* (1944); Prigogine, Nobel Lecture (1977); Gemmill & Smith, *Human Relations* (1985). Predictive brain: Clark, *Whatever Next?* (2013); Friston, *A Free Energy Principle for a Particular Physics* (2019); MIT Open Encyclopedia of Cognitive Science. Computational psychiatry: Powers, Mathys & Corlett, *Science* (2017); Kube et al. (2022) & Feldmann et al. (2023) on depression; Barrett et al., *Annual Review of Clinical Psychology* (2021); Maier & Seligman, *Psychological Review* (2016); Carhart-Harris, *The Entropic Brain* (2014). Tipping points & networks: Scheffer et al., *Nature* (2009); van de Leemput et al., *PNAS* (2014); Smit et al., *Clinical Psychological Science* (2025); Borsboom, *World Psychiatry* (2017); Cramer et al., *PLOS ONE* (2016). Cybernetics: Wiener, *Cybernetics* (1948); Cannon, *The Wisdom of the Body* (1932); Ashby (1956). Cross-domain models & lineage: Munger, *Poor Charlie's Almanack*; Kahneman, *Thinking, Fast and Slow* (2011); Taleb, *Antifragile* (2012); Clauset, Shalizi & Newman (2009) on power laws; Lindenfors et al. (2021) on Dunbar's number; Levitt & List (2011) on Hawthorne; Centola et al., *Science* (2018) on the 25% tipping threshold. Market: OpenAI/NBER ChatGPT usage (2025); RevenueCat State of Subscription Apps (2025); first-party pricing pages cited in STRATEGY.md.
