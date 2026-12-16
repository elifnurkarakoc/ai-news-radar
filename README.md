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

**Last updated:** Dec 16, 2026, 5:51 AM UTC · **Last 24 hours:** 59 items

## AI (54)

### Hacker News (19)

- [Go Contributions in the LLM Era](https://go.dev/blog/llm-era) · 381 points · [discussion](https://news.ycombinator.com/item?id=50905666)
- [Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) · 318 points · [discussion](https://news.ycombinator.com/item?id=50911482)
- [The Anthropic and OpenAI SDKs blew up my Go binary size by 75 MB](https://jo3-l.dev/posts/chonky-sdk/) · 187 points · [discussion](https://news.ycombinator.com/item?id=50906767)
- [AI was cheap until we couldn't work without it](https://www.thepricer.org/ai-was-cheap-until-we-couldnt-work-without-it/) · 155 points · [discussion](https://news.ycombinator.com/item?id=50911359)
- [ChatGPT: Chat, Work and Codex now share usage limits](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · 146 points · [discussion](https://news.ycombinator.com/item?id=50906936)
- [AI attack tools are making margin calls on tech debt](https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/) · 90 points · [discussion](https://news.ycombinator.com/item?id=50914441)
- [Beal's Conjecture has been solved by OpenAI \[pdf\]](https://raw.githubusercontent.com/openai/math/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf) · 90 points · [discussion](https://news.ycombinator.com/item?id=50905945)
- [Way faster lossless compression with LLMs](https://blog.voyageai.com/2026/12/15/way-faster-lossless-compression-with-llms/) · 84 points · [discussion](https://news.ycombinator.com/item?id=50913660)
- [HarnessKG: Evolving Hypergraph Memory for LLM Context Engineering](https://arxiv.org/abs/2612.19018) · 53 points · [discussion](https://news.ycombinator.com/item?id=50906326)
- [DeepSeek-v4.1-Flash-1214](https://api-docs.deepseek.com/zh-cn/updates/) · 2157 points · [discussion](https://news.ycombinator.com/item?id=50889013)
- [Ask HN: How do you deal with AI anxiety?](https://news.ycombinator.com/item?id=50890747) · 627 points
- [Gemini Agent](https://gemini.google/overview/agent/) · 533 points · [discussion](https://news.ycombinator.com/item?id=50893169)
- [Wait till AI turns its attention to papers in the humanities and social sciences](https://twitter.com/paulg/status/2132515722815316160) · 193 points · [discussion](https://news.ycombinator.com/item?id=50894420)
- [DeepSeek v4.1 Flash 1214 after an hour of use](https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214) · 175 points · [discussion](https://news.ycombinator.com/item?id=50890044)
- [LLM Memory Calculator](https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/) · 118 points · [discussion](https://news.ycombinator.com/item?id=50891904)
- [Verification of the Alpöge–Anonymous–Claude Lean Proofs](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) · 105 points · [discussion](https://news.ycombinator.com/item?id=50899093)
- [DeepSeek-v4.1-Flash-1214 weights are out](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) · 79 points · [discussion](https://news.ycombinator.com/item?id=50888693)
- [Radio ga ga replaces screens with analog dials and e-ink display for AI audio](https://www.designboom.com/technology/radio-ga-ga-smartphone-screens-analog-dials-e-ink-display-ai-audio/) · 72 points · [discussion](https://news.ycombinator.com/item?id=50888828)
- [Brazil's Nubank will provide an MCP server for AI agents](https://nu-mcp.nubank.com.br/?lang=en) · 53 points · [discussion](https://news.ycombinator.com/item?id=50899739)

### Lobsters (1)

- [It's Not Wasted Data: Difference in Training Data for Humans vs. AI](https://www.namtao.com/it-s-not-wasted-data) · 6 points · [discussion](https://lobste.rs/s/wpcr2x/it_s_not_wasted_data_difference_training)

### Simon Willison's Weblog (8)

- [Using Fly Sprites as a sandboxed code execution environment for Datasette Agent (Advent Day 15)](https://simonwillison.net/2026/Dec/15/fly-sprites-datasette-agent/)
- [datasette-agent-sandbox-sprites 0.1a0](https://simonwillison.net/2026/Dec/15/datasette-agent-sandbox-sprites/)
- [datasette-agent-sandbox 0.1a0](https://simonwillison.net/2026/Dec/15/datasette-agent-sandbox/)
- [datasette-secrets 0.3a1](https://simonwillison.net/2026/Dec/15/datasette-secrets/)
- [Ask HN: How do I stop getting dumber](https://simonwillison.net/2026/Dec/15/hn-50906511/)
- [Refactoring tables in Datasette with "extract columns" (Datasette Advent Day 14)](https://simonwillison.net/2026/Dec/14/refactoring-tables/)
- [Quoting Sarah Drasner](https://simonwillison.net/2026/Dec/14/sarah-drasner/)
- [sqlite-utils 4.4](https://simonwillison.net/2026/Dec/14/sqlite-utils/)

### Hugging Face Blog (6)

- [NVIDIA Kumo-Labs Tabular Language Prediction Model Brings Tabular In-Context Learning to LLMs](https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model)
- [Ash drives a real robot arm from an 8 GB Jetson, with skills learned in simulation](https://huggingface.co/blog/MultiverseComputingCAI/ash-on-a-real-robot-arm)
- [Building Robust and Domain-Adapted Tabular Foundation Models](https://huggingface.co/blog/ibm-research/rad-tfm)
- [Introducing Diffusers.js: local image, video and music generation in your browser](https://huggingface.co/blog/diffusersjs)
- [Phonon gets smaller: open-sourcing three Text-to-Speech models from 12 MB to 22 MB](https://huggingface.co/blog/phonon-small)
- [Programmatic Inference: Compiling Requests into Self-Verifying Programs](https://huggingface.co/blog/ibm-research/programmatic-inference)

### arXiv (20)

- [An Evidence-Constrained Multi-Agent Framework Driven by LLM for Auditable Mechanical Design with Closed-Loop Design-Analysis Verification](https://arxiv.org/abs/2612.22966)
- [Artificial Intelligence for Predicting Patient Reported Outcome Measures (PROMs) Scores from Free Text: A Proof-of-Concept Study with the EuroQol-5D-3L and Transformer Models](https://arxiv.org/abs/2612.23052)
- [SkillRefiner: Offline Skill Refinement from Historical Agent Traces](https://arxiv.org/abs/2612.22969)
- [PACE: Progress-Aware Curriculum from Execution Feedback for Agentic Reinforcement Learning](https://arxiv.org/abs/2612.23090)
- [Beyond Getting It Done: Decoupling What Agents Achieve from How They See and Act](https://arxiv.org/abs/2612.22981)
- [Validate, Diagnose, Distill: Meaning-First Evaluation of LLM Text Simplification for Accessible Psychosocial Counselling](https://arxiv.org/abs/2612.23275)
- [Let Solvers Reason and Models Understand: Proof-Obligation-Guided Bridging](https://arxiv.org/abs/2612.22994)
- [A Benchmark for Long-Horizon Reasoning with Dispute Resolution](https://arxiv.org/abs/2612.23283)
- [Chain-of-Thought Reliance does not Guarantee Monitorability](https://arxiv.org/abs/2612.22997)
- [Mind the Gap: A Diagnostic Study of Hybrid ICD Coding](https://arxiv.org/abs/2612.23415)
- [Is It Culture or Numbers? Disentangling Cultural Bias from Numerical Fragility in LLM Mathematical Reasoning](https://arxiv.org/abs/2612.19048)
- [The Correlation Mirage: Benchmark Dependence Collapses for Top-Performing LLMs](https://arxiv.org/abs/2612.19047)
- [The Last Mile of Model Safety: Targeted Model Repair](https://arxiv.org/abs/2612.19057)
- [HOJO-ASR Technical Report](https://arxiv.org/abs/2612.19049)
- [CloudGym: Can AI Agents Manage Shared Cloud Infrastructure?](https://arxiv.org/abs/2612.19067)
- [Future-Context Requirements for Streaming Accent Conversion: A Controlled Study Using Causal Phone Translation](https://arxiv.org/abs/2612.19050)
- [ProSGS: Spatiotemporal Turbulence Generation via Probabilistic Subgrid-Scale Closure](https://arxiv.org/abs/2612.19157)
- [Source inversion: finding sources through internal language-model representations](https://arxiv.org/abs/2612.19088)
- [Position: A Blueprint for the Reflect-Abstract-Integrate Architecture for Agent Self-Evolution from Production Failures](https://arxiv.org/abs/2612.19200)
- [RuqLM: What Scales in a Small Arabic Language Model? Surface Form and Lexical Diversity Saturate, Entity Persistence Scales](https://arxiv.org/abs/2612.19103)

## Frontend (5)

### Hacker News (1)

- [Recalculating How We Use WebAssembly](https://sarah.dev/blog/recalculating-how-we-use-webassembly/) · 119 points · [discussion](https://news.ycombinator.com/item?id=50891531)

### Smashing Magazine (1)

- [Debugging Mobile Applications On Real Devices](https://smashingmagazine.com/2026/12/debugging-mobile-applications-real-devices/)

### DEV Community (3)

- [Show DEV: Building RepoChronology — Interactive Architecture Graphs, Guided Spotlights & Live Sandboxes (PART: 2)](https://dev.to/necoz/show-dev-building-repochronology-interactive-architecture-graphs-guided-spotlights-live-1n79) · 28 reactions
- [Works as Designed: Discarding Too Much of a CSS Rule](https://dev.to/ingosteinke/works-as-designed-discarding-too-much-of-a-css-rule-3e3o) · 27 reactions
- [Spider Diorama: let's face our inner fears!](https://dev.to/pengeszikra/spider-diorama-lets-face-our-inner-fears-2fda) · 24 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 9 items |
| Lobsters | ✅ 2 items |
| Simon Willison's Weblog | ✅ 24 items |
| Hugging Face Blog | ✅ 13 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 3 items |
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
