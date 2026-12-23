# Dev Radar

🌐 **Site:** [https://elifnurkarakoc.github.io/ai-news-radar/](https://elifnurkarakoc.github.io/ai-news-radar/)

An automated digest of AI and frontend news from Hacker News, Lobsters, arXiv, the Hugging Face blog, Simon Willison's Weblog, the React blog, Smashing Magazine, Frontend Focus and DEV Community, updated every 6 hours by GitHub Actions.

<a href="https://elifnurkarakoc.github.io/ai-news-radar/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
    <img alt="Dev Radar website: searchable news feed with topic, time range and source filters" src="docs/screenshot-light.png" width="600">
  </picture>
</a>

<details>
<summary><strong>Features</strong></summary>

- **Nine sources, two topics:** AI and frontend news, sorted into topics by keyword rules. A story can belong to both.
- **Noise filters:** Hacker News stories need at least 50 points and DEV Community posts at least 15 reactions.
- **No repeats:** links are normalized (tracking parameters, `www.` and trailing slashes removed) and remembered for 30 days.
- **Fully automated:** GitHub Actions collects the news every 6 hours, commits it and redeploys the site.
- **Daily archive:** every run is saved as Markdown in `archive/` and as JSON in `data/`.
- **Website:** search (press `/`), last 24 hours, 7 days or everything, topic and source filters, light and dark themes.
- **Shareable topic links:** the selected topic is kept in the URL, for example `?topic=frontend`.
- **No API keys:** it uses only public feeds and APIs.

</details>

**Last updated:** Dec 23, 2026, 1:33 PM UTC · **Last 24 hours:** 67 items

## AI (65)

### Hacker News (36)

- [Tell HN: Claude Is Stopping My Everything](https://news.ycombinator.com/item?id=51019938) · 719 points
- [Ask HN: Will "AI Safety and Guardrails" ultimately lead us to a dystopia?](https://news.ycombinator.com/item?id=51020354) · 225 points
- [Independent Assessment of Anthropic’s Agent Control and Monitoring Systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) · 159 points · [discussion](https://news.ycombinator.com/item?id=51019266)
- [Andreessen Horowitz has invested in 'nudify' apps and sex chatbots](https://www.ft.com/content/0efebbc8-b889-4637-b25b-957761dfde03) · 129 points · [discussion](https://news.ycombinator.com/item?id=51018766)
- [Ask HN: What is your experience with DeepSeek harness?](https://news.ycombinator.com/item?id=51021542) · 52 points
- [Cloudflare's Responsible AI page stops saying they don't train LLMs on your data](https://news.ycombinator.com/item?id=51016411) · 322 points
- [Mistral launching new Max-Tier: $1.8k in Vibe usage](https://mistral.ai/pricing/) · 229 points · [discussion](https://news.ycombinator.com/item?id=51014479)
- [Ask HN: AI Labs, are there adults in the room?](https://news.ycombinator.com/item?id=51017485) · 71 points
- [An update on OpenAI's approach to safety cases](https://openai.com/index/openai-safety-cases-update/) · 68 points · [discussion](https://news.ycombinator.com/item?id=51015090)
- [Making AI represent knowledge more accurately using less space](https://arxiv.org/abs/2612.32595) · 65 points · [discussion](https://news.ycombinator.com/item?id=51013783)
- [Anthropic bans user for asking about CEO's wife's ties to Jeffrey Epstein](https://twitter.com/VaibhavLab/status/2134883562709303615) · 55 points · [discussion](https://news.ycombinator.com/item?id=51013961)
- [Mistral Discovery: Frontier AI in the hands of scientists](https://mistral.ai/news/mistral-discovery/) · 1163 points · [discussion](https://news.ycombinator.com/item?id=51008586)
- [Claude Opus 5.6 requires data retention by default](https://claude.com/changelog/claude-opus-5-6-data-retention) · 599 points · [discussion](https://news.ycombinator.com/item?id=51009951)
- [Ask HN: Are you going to stop using Claude at work?](https://news.ycombinator.com/item?id=51010756) · 456 points
- [Anthropic is speedrunning the "trust" problem](https://news.ycombinator.com/item?id=51010557) · 231 points
- [Rattle, Anthropic's new language: 70% from open source, under 6% net-new code?](https://www.garygitton.com/notes/rattle-lineage-audit) · 230 points · [discussion](https://news.ycombinator.com/item?id=51010508)
- [I do not consent to be governed by AI corporations](https://humanparadox.org/i-do-not-consent-to-be-governed-by-ai-corporations/) · 177 points · [discussion](https://news.ycombinator.com/item?id=51011848)
- [AI is worse for the climate than previously known](https://skepticalscience.com/ai-worse-for-climate.html) · 164 points · [discussion](https://news.ycombinator.com/item?id=51013474)
- [Google got Gemini back to the frontier](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/) · 138 points · [discussion](https://news.ycombinator.com/item?id=51012173)
- [Anthropic's Crypto-Notes](https://github.com/anthropics/crypto-notes) · 112 points · [discussion](https://news.ycombinator.com/item?id=51012335)
- [A Language Model Built by Hand](https://www.vals.ai/research/hand-built-language-model) · 94 points · [discussion](https://news.ycombinator.com/item?id=51005287)
- [US hospitals are pushing AI. Nurses say it makes everything worse](https://www.theguardian.com/technology/2026/dec/22/hospitals-ai-nurses-concerns) · 78 points · [discussion](https://news.ycombinator.com/item?id=51008187)
- [Please Stop Talking to Me with AI](https://www.404media.co/please-stop-talking-to-me-with-ai/) · 73 points · [discussion](https://news.ycombinator.com/item?id=51006986)
- [Does software architecture still matter when AI writes all the code?](https://rex.mindmeld360.com/blog/does-software-architecture-still-matter-when-ai-writes-all-the-code) · 58 points · [discussion](https://news.ycombinator.com/item?id=51004292)
- [Andrej Karpathy has deleted his post announcing he joined Anthropic](https://twitter.com/alexmichael/status/2135050860703129608) · 54 points · [discussion](https://news.ycombinator.com/item?id=51007925)
- [Claude won't finish an XSS audit on my own website without “Defense Access”](https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27) · 1023 points · [discussion](https://news.ycombinator.com/item?id=51002442)
- [DeepSeek prices may be causing Anthropic to influence government regulations](https://mutable.cc/blog/deepseek-is-crushing-anthropic/) · 871 points · [discussion](https://news.ycombinator.com/item?id=51000839)
- [I'm canceling my Anthropic Max subscription](https://news.ycombinator.com/item?id=51002983) · 704 points
- [Ask HN: Where did you move to from Claude Code](https://news.ycombinator.com/item?id=51002896) · 640 points
- [Ask HN: Any way we could have an additional, non-AI frontpage?](https://news.ycombinator.com/item?id=51004044) · 630 points
- [Anthropic and Opus 5.6 safeguards block researching your own family tree](https://news.ycombinator.com/item?id=51000903) · 614 points
- [Sitting Congress members have ties to Anthropic](https://kevinnbass.github.io/anthropic-network-money-congress/) · 264 points · [discussion](https://news.ycombinator.com/item?id=51001448)
- [Show HN: Pi, Claude Code and OpenCode plugin that switches when you hit refusals](https://github.com/day50-dev/unrefuse) · 107 points · [discussion](https://news.ycombinator.com/item?id=51001491)
- [IACR Board Statement on AI and the Future of Open Cryptographic Research](https://iacr.org/policy/ai_statement.html) · 101 points · [discussion](https://news.ycombinator.com/item?id=50998800)
- [With models later than Claude 5.5, structured outputs might never match schema](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/output-that-never-matches) · 56 points · [discussion](https://news.ycombinator.com/item?id=51000342)
- [Anthropic Just Exposed the Whole AI Shitshow \[video\]](https://www.youtube.com/watch?v=-x8V1sE9WLc) · 51 points · [discussion](https://news.ycombinator.com/item?id=50996897)

### Lobsters (2)

- [AI in programming languages theory: a position paper](https://www.irif.fr/~scherer/ai/position-paper/ai-position-paper.pdf) · 40 points · [discussion](https://lobste.rs/s/azcrgi/ai_programming_languages_theory)
- [Investigating Pangram's false positives and building my own AI detector](https://www.xda-developers.com/spent-three-months-investigating-pangram-building-own-ai-detector/) · 3 points · [discussion](https://lobste.rs/s/efuanp/investigating_pangram_s_false_positives)

### Simon Willison's Weblog (6)

- [Quoting Boris Cherny](https://simonwillison.net/2026/Dec/23/boris-cherny/)
- [Using OpenTelemetry Traces in Datasette to fix slow SQL (Datasette Advent Day 22)](https://simonwillison.net/2026/Dec/22/opentelemetry-traces/)
- [datasette-export-database 0.3a3](https://simonwillison.net/2026/Dec/22/datasette-export-database/)
- [llm-anthropic 0.32](https://simonwillison.net/2026/Dec/22/llm-anthropic/)
- [asgi-gzip 0.4](https://simonwillison.net/2026/Dec/22/asgi-gzip/)
- [Fetching and streaming user-provided URLs with safehttpx](https://simonwillison.net/2026/Dec/21/safehttpx-evaluation/)

### arXiv (20)

- [Artificial Intelligence in Wargaming and the Future of Operational Planning](https://arxiv.org/abs/2612.35591)
- [MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction](https://arxiv.org/abs/2612.35593)
- [CoPack-Agents: Zero-Swap Memory Reclamation and Phase-Aware KV Scheduling for Co-Located AI Agents](https://arxiv.org/abs/2612.35695)
- [What the Weights Say and What the Model Knows](https://arxiv.org/abs/2612.35664)
- [HERMES: A Pre-trained Foundation Model for Intraday Forecasting](https://arxiv.org/abs/2612.35709)
- [Tools Inside-Out: Improving Post-Training of Large Language Models for Function Calling](https://arxiv.org/abs/2612.35696)
- [Three-Arm Evaluation of the CliniAtlas Agentic Harness on the Full 525-Case HealthBench Professional Benchmark](https://arxiv.org/abs/2612.35713)
- [Not All Safety Failures Are Alike: Dissecting Cross-Lingual Refusal Behavior](https://arxiv.org/abs/2612.35721)
- [FinMAS: Evaluating Indirect Prompt Injection in Financial Multi-Agent Systems](https://arxiv.org/abs/2612.35728)
- [From rules to prompts: a preliminary evaluation of a local large language model pipeline for evidence retrieval in patient-safety incident review](https://arxiv.org/abs/2612.35723)
- [AI-resistance of materials science: the ch\\^ateau fort in the AI era](https://arxiv.org/abs/2612.31364)
- [Automating a Systematic Review of Large Language Models in Ophthalmology Using LLM Agents](https://arxiv.org/abs/2612.31549)
- [Better Reviews, Busier Area Chairs: Why a Little Human Judgment Matters in AI-Assisted Review](https://arxiv.org/abs/2612.31382)
- [Search-Budget Parity Auditing for AutoResearch in Recommender Systems](https://arxiv.org/abs/2612.31572)
- [DeskEval-Slides: A Production-Aligned, Fine-Grained Benchmark for AI Presentation Generation](https://arxiv.org/abs/2612.31455)
- [Models Quote, Code Verifies, Humans Judge: Lessons for AI-Assisted Peer Review](https://arxiv.org/abs/2612.31590)
- [AI Harms: Taxonomy, Dataset and Real-World Map](https://arxiv.org/abs/2612.31466)
- [A Problem-Level View of Perturbation Robustness Prediction in Reasoning Models](https://arxiv.org/abs/2612.31614)
- [Directed open-endedness: a framework for inhabitable stories](https://arxiv.org/abs/2612.31511)
- [Scaling Up While Scaling Down: Enabling Coordination for Teams of Smaller Open-Weight Agents](https://arxiv.org/abs/2612.31619)

### Smashing Magazine (1)

- [Designing AI Recommendations Users Can Own](https://smashingmagazine.com/2026/12/designing-ai-recommendations-users-can-own/)

## Frontend (3)

### Smashing Magazine (1)

- [Designing AI Recommendations Users Can Own](https://smashingmagazine.com/2026/12/designing-ai-recommendations-users-can-own/)

### DEV Community (2)

- [Show DEV: Forxé Cozy Cabin (PART 3) — 10-Day Advent Wall Calendar & Transistor Radio Mixer 🎄](https://dev.to/startupcafe/show-dev-forxe-cozy-cabin-part-3-10-day-advent-wall-calendar-transistor-radio-mixer-3502) · 26 reactions
- [Next.js vs React: Rendering, Routing & Data Fetching Compared](https://dev.to/wpwebinfotech/nextjs-vs-react-rendering-routing-data-fetching-compared-4gjb) · 17 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 23 items |
| Lobsters | ✅ 2 items |
| Simon Willison's Weblog | ✅ 28 items |
| Hugging Face Blog | ✅ 7 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 2 items |
| Frontend Focus | ✅ 0 items |
| DEV Community | ✅ 5 items |

## Setup

Requires [Node.js](https://nodejs.org/) 24 or later. No API keys are needed.

### Collect the news

```sh
git clone https://github.com/elifnurkarakoc/ai-news-radar.git
cd ai-news-radar
npm install
npm start          # fetches all sources and rewrites README.md, archive/ and data/
```

Run the checks with `npm test` and `npm run typecheck`.

### Run the site locally

```sh
cd site
npm install
npm run dev        # copies data/ into the site and starts the Vite dev server
```

`npm run build` writes a production build to `site/dist/`.

### Run it on your own fork

1. Fork the repository.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. In **Settings → Actions → General**, give workflows **Read and write permissions**.
4. Set `siteUrl` in `src/config.ts` to your Pages URL.
5. Run the **Update news** workflow from the **Actions** tab, or wait for its schedule (every 6 hours).

---

📚 [Full archive](archive/README.md)
