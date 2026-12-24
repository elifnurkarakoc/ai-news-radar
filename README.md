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

**Last updated:** Dec 24, 2026, 5:52 AM UTC · **Last 24 hours:** 44 items

## AI (41)

### Hacker News (19)

- [Nvidia Nemotron Dory2.0 4B: looped 4B competitive with Gemma 4 26B, Qwen 3.6 35B](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF) · 89 points · [discussion](https://news.ycombinator.com/item?id=51031390)
- [Claude 5.6 kills guaranteed JSON outputs and bills you when it fails](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html) · 564 points · [discussion](https://news.ycombinator.com/item?id=51022703)
- [Show HN: Inferrax – Rust and Metal 4.1 LLM engine running 95B MoE in 23 GiB](https://github.com/erfanzar/inferrex) · 287 points · [discussion](https://news.ycombinator.com/item?id=51022963)
- [Show HN: Tracking HN sentiment on AI labs and their models](https://www.adriankrebs.ch/hn-lab-sentiment/) · 283 points · [discussion](https://news.ycombinator.com/item?id=51026332)
- [Tell HN: OpenAI is nerfing their models too, even with Daybreak](https://news.ycombinator.com/item?id=51027707) · 234 points
- [Tell HN: Anthropic doesn't need you forever](https://news.ycombinator.com/item?id=51025030) · 231 points
- [The great AI freakout is coming](https://www.fortressofdoors.com/the-great-ai-freakout-is-coming/) · 164 points · [discussion](https://news.ycombinator.com/item?id=51022760)
- [Auditors Got a Peek Inside Anthropic. They Came Away Spooked](https://www.theatlantic.com/technology/2026/12/metr-anthropic-audit/689943/) · 127 points · [discussion](https://news.ycombinator.com/item?id=51027369)
- [Making sense of Anthropic's crypto dump](https://symbolic.software/blog/2026-12-23-anthropic-crypto-dump/) · 108 points · [discussion](https://news.ycombinator.com/item?id=51022452)
- [OpenAI also becomes unusable – what next?](https://news.ycombinator.com/item?id=51025085) · 90 points
- [Firecracker vs. GVisor for AI Agent Sandboxes](https://e2b.dev/resources/firecracker-vs-gvisor-for-ai-agent-sandboxes) · 79 points · [discussion](https://news.ycombinator.com/item?id=51028083)
- [No human or AI has collected our security bounty yet](https://blog.okturtles.org/2026/12/chelonia-bounty/) · 62 points · [discussion](https://news.ycombinator.com/item?id=51026753)
- [Anthropic's "shadow company" of AI agents](https://the-decoder.com/anthropics-shadow-company-of-ai-agents-shows-just-how-weird-the-future-of-work-could-get/) · 62 points · [discussion](https://news.ycombinator.com/item?id=51028795)
- [Is the booming of 2nd hand GPU market a sign that AI demand is stalling?](https://gpumart.com/listings) · 57 points · [discussion](https://news.ycombinator.com/item?id=51027798)
- [Tell HN: Claude Is Stopping My Everything](https://news.ycombinator.com/item?id=51019938) · 719 points
- [Ask HN: Will "AI Safety and Guardrails" ultimately lead us to a dystopia?](https://news.ycombinator.com/item?id=51020354) · 225 points
- [Independent Assessment of Anthropic’s Agent Control and Monitoring Systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) · 159 points · [discussion](https://news.ycombinator.com/item?id=51019266)
- [Andreessen Horowitz has invested in 'nudify' apps and sex chatbots](https://www.ft.com/content/0efebbc8-b889-4637-b25b-957761dfde03) · 129 points · [discussion](https://news.ycombinator.com/item?id=51018766)
- [Ask HN: What is your experience with DeepSeek harness?](https://news.ycombinator.com/item?id=51021542) · 52 points

### Simon Willison's Weblog (2)

- [Datasette Edit (Datasette Advent Day 23)](https://simonwillison.net/2026/Dec/23/datasette-edit/)
- [Quoting Boris Cherny](https://simonwillison.net/2026/Dec/23/boris-cherny/)

### arXiv (20)

- [(Why) Are AI Models Dishonest?](https://arxiv.org/abs/2612.37768)
- [Decision Assistants](https://arxiv.org/abs/2612.37771)
- [Production Engineering Benchmark (PEB): Grading AI Agents on Live Production Systems](https://arxiv.org/abs/2612.37838)
- [Evaluating Language Instruction Adherence in Open-Weight LLMs for Indic Languages](https://arxiv.org/abs/2612.37846)
- [The Narrative Supply Chain: Scoping Behavioral Safety Evidence Across LLM Training, Distillation, and Deployment Handoffs](https://arxiv.org/abs/2612.37840)
- [Generating Data for Evidence-Grounded Scientific Question Answering](https://arxiv.org/abs/2612.37856)
- [MathStack-DE: A Natural-Language and Symbolic Mathematics Corpus with Executable Grading](https://arxiv.org/abs/2612.37875)
- [HausaPref: Toward LLM Alignment in Hausa with a Native-Speaker Preference Dataset](https://arxiv.org/abs/2612.37883)
- [Rethinking Abstraction in AI](https://arxiv.org/abs/2612.37879)
- [Efficient Assertion Judgment Needs More than a Good Detector: A Measurement Audit of Budget-Constrained Agentic Verification](https://arxiv.org/abs/2612.37895)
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

## Frontend (3)

### DEV Community (3)

- [is-kit Reached 300 Stars ⭐🎉 100+ Stars in Just One Month?!](https://dev.to/necoz/is-kit-reached-300-stars-100-stars-in-just-one-month-31oe) · 43 reactions
- [Show DEV: Forxé Cozy Cabin (PART 5) — Full-Page `/gift` Snowglobe & Christmas Card Studio 🎄🎁](https://dev.to/necoz/show-dev-forxe-cozy-cabin-part-5-full-page-gift-snowglobe-christmas-card-studio-40jn) · 36 reactions
- [React ref is null but the element is in the DOM?](https://dev.to/shubhradev/react-ref-is-null-but-the-element-is-in-the-dom-110p) · 33 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 19 items |
| Lobsters | ✅ 2 items |
| Simon Willison's Weblog | ✅ 23 items |
| Hugging Face Blog | ✅ 5 items |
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
