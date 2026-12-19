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

**Last updated:** Dec 19, 2026, 4:55 AM UTC · **Last 24 hours:** 38 items

## AI (37)

### Hacker News (16)

- [Three bugs in Anthropic's verified Rattle parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/) · 379 points · [discussion](https://news.ycombinator.com/item?id=50958822)
- [Expanding our safeguards on AI research](https://www.anthropic.com/news/expanding-safeguards-ai-research) · 190 points · [discussion](https://news.ycombinator.com/item?id=50960304)
- [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) · 497 points · [discussion](https://news.ycombinator.com/item?id=50953587)
- [Anthropic's Rattle Language](https://github.com/anthropics/rattle) · 464 points · [discussion](https://news.ycombinator.com/item?id=50953345)
- [GPT‑Live‑1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2/) · 344 points · [discussion](https://news.ycombinator.com/item?id=50953208)
- [I resigned from Google today. I ran the AI interpretability team for 3 years](https://twitter.com/NeelNanda5/status/2134011578966216936) · 120 points · [discussion](https://news.ycombinator.com/item?id=50956920)
- [Ask HN: What is the point of LICENCE in the AI age?](https://news.ycombinator.com/item?id=50954030) · 99 points
- [Show HN: 107.9 tok/s on one RTX 3090 with Mistral 5 Nano (95B) (chonk.cpp)](https://github.com/V3sr/chonk.cpp) · 91 points · [discussion](https://news.ycombinator.com/item?id=50956530)
- [Major US retailers pull AI chatbot toys after troubling consumer tests](https://apnews.com/article/toys-artificial-intelligence-chatbots-amazon-walmart-136f07eec327f3bedce3e30873ad2bfc) · 84 points · [discussion](https://news.ycombinator.com/item?id=50955160)
- [Gemini Helium](https://docs.cloud.google.com/gemini/platform/models/gemini/helium) · 82 points · [discussion](https://news.ycombinator.com/item?id=50953462)
- [When the U.S. Military Implemented AI, Civilian Deaths Rose](https://theintercept.com/2026/11/18/ai-strikes-project-maven-civilian-deaths/) · 68 points · [discussion](https://news.ycombinator.com/item?id=50949205)
- [Open-source ~30 MB Go alternative to OpenAI Skydive](https://github.com/web-casa/divemakeup) · 154 points · [discussion](https://news.ycombinator.com/item?id=50947359)
- [Lies, Damned Lies, and AI Benchmarks](https://hamel.dev/blog/posts/benchmarks/) · 133 points · [discussion](https://news.ycombinator.com/item?id=50948647)
- [What Should Students of Machine Learning Still Learn?](https://arxiv.org/abs/2612.28743) · 51 points · [discussion](https://news.ycombinator.com/item?id=50948271)
- [AI companies said the quiet part out loud](https://coryalthoff.com/essays/ai-companies-finally-said-the-quiet-part-out-loud) · 130 points · [discussion](https://news.ycombinator.com/item?id=50943084)
- [Show HN: My DeepSeek Harness Plugins: Kanban, Handoff, Sidecar, YAML Workflows](https://lukstei.com/dsh-plugins/) · 55 points · [discussion](https://news.ycombinator.com/item?id=50943885)

### Simon Willison's Weblog (9)

- [datasette-import-from-url 0.1a1](https://simonwillison.net/2026/Dec/18/datasette-import-from-url/)
- [datasette-open-data-search 0.1a0](https://simonwillison.net/2026/Dec/18/datasette-open-data-search/)
- [ijson-pyodide 3.6.0.post1](https://simonwillison.net/2026/Dec/18/ijson-pyodide/)
- [datasette-unsafe-root-for-all 0.1a0](https://simonwillison.net/2026/Dec/18/datasette-unsafe-root-for-all/)
- [Search open data portals and import data into Datasette (Datasette Advent Day 18)](https://simonwillison.net/2026/Dec/18/search-open-data-portals/)
- [Quoting Hang Xu](https://simonwillison.net/2026/Dec/18/hang-xu/)
- [llm-openai-via-codex 0.1a1](https://simonwillison.net/2026/Dec/18/llm-openai-via-codex/)
- [Quoting Gilad Edelman](https://simonwillison.net/2026/Dec/18/gilad-edelman/)
- [UK mountains in the Grand Canyon](https://simonwillison.net/2026/Dec/17/fits-in-grand-canyon/)

### Hugging Face Blog (2)

- [The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level](https://huggingface.co/blog/qwen4-harness-adapters)
- [Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Why the Prompt Language Matters](https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts)

### arXiv (10)

- [A probability-anchored method for second-stage adjudication of suspected duplicate reports in pharmacovigilance: algorithm development and validation](https://arxiv.org/abs/2612.27260)
- [CWAGraph: Retrieving What Was Never Explicitly Identified in Graph-Based RAG](https://arxiv.org/abs/2612.27273)
- [Reliable Activation Steering under Sampling](https://arxiv.org/abs/2612.27282)
- [MinervaE: Training an Open-Source Multilingual MoE with Two Pivot Languages](https://arxiv.org/abs/2612.27322)
- [From Assistants to Coworkers: AI Agents in the Enterprise](https://arxiv.org/abs/2612.27320)
- [Toward Living Surveys: A Typed Relation Graph for Generating and Updating Literature Reviews](https://arxiv.org/abs/2612.27329)
- [Agent Arena: Large-Scale Randomized Controlled Trials for AI Evaluation](https://arxiv.org/abs/2612.27331)
- [Leveraging Similar Patient Context from Longitudinal EHRs to Enhance LLM Clinical Prediction](https://arxiv.org/abs/2612.27409)
- [Experience Is Not Evidence: Toward Evidence-Governed Memory for Clinical Diagnostic Agents](https://arxiv.org/abs/2612.27408)
- [Tool Use and Reasoning are Key to Weight Space Programming with Open-Weight LLMs](https://arxiv.org/abs/2612.27474)

## Frontend (1)

### DEV Community (1)

- [Frontend JavaScript: Hello World](https://dev.to/steve45/frontend-javascript-hello-world-53m5) · 39 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 14 items |
| Lobsters | ✅ 2 items |
| Simon Willison's Weblog | ✅ 29 items |
| Hugging Face Blog | ✅ 12 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 2 items |
| Frontend Focus | ✅ 1 item |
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
