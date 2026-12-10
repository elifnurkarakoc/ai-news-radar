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

**Last updated:** Dec 10, 2026, 2:16 PM UTC · **Last 24 hours:** 52 items

## AI (49)

### Hacker News (15)

- [A bill to provide for federal oversight of frontier AI \[pdf\]](https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf) · 387 points · [discussion](https://news.ycombinator.com/item?id=50833479)
- [How much water and electricity does AI use?](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) · 248 points · [discussion](https://news.ycombinator.com/item?id=50828791)
- [Anthropic announces Explore, a Claude artifacts app store](https://claude.com/resources/articles/explore-artifacts) · 150 points · [discussion](https://news.ycombinator.com/item?id=50829443)
- [Qwen-SVG](https://github.com/QwenLM/Qwen-SVG) · 129 points · [discussion](https://news.ycombinator.com/item?id=50837516)
- [ChatGPT flattering a 17-year-old for fantasizing about carrying out a shooting](https://bsky.app/profile/lexmcmenamin.com/post/3n4asozutyc2l) · 95 points · [discussion](https://news.ycombinator.com/item?id=50828710)
- [Unbricking six Google WiFi pucks for $7, by rubberducking Claude past every wall](https://ollyconn.com/2026/05/27/unbricking-six-google-wifi-pucks/) · 95 points · [discussion](https://news.ycombinator.com/item?id=50835309)
- [Google AI Ultra plan in eligible coding agents](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/) · 93 points · [discussion](https://news.ycombinator.com/item?id=50830140)
- [AI's water use is colossal – scientists are now revealing just how big](https://www.nature.com/articles/d41586-026-04017-8) · 57 points · [discussion](https://news.ycombinator.com/item?id=50824941)
- [Simplefold2: Efficient Biomolecular Co-Folding with Transformers](https://github.com/apple-aiml-research/ml-simplefold) · 53 points · [discussion](https://news.ycombinator.com/item?id=50834275)
- [Why are we taking AI executives seriously?](https://news.ycombinator.com/item?id=50822944) · 676 points
- [Theta – A foundation model trained on neural network weights directly](https://weightspacelabs.ai/theta/) · 387 points · [discussion](https://news.ycombinator.com/item?id=50823377)
- [Anthropic tries to block Claude from being used to crack security systems](https://www.bbc.com/news/articles/cmg46px4gee7o) · 159 points · [discussion](https://news.ycombinator.com/item?id=50825328)
- [Americans sour on Nvidia CEO Huang, skeptical of AI, Reuters/Ipsos poll finds](https://www.reuters.com/world/americans-sour-nvidia-ceo-huang-skeptical-ai-reutersipsos-poll-finds-2026-12-09/) · 107 points · [discussion](https://news.ycombinator.com/item?id=50823054)
- [Kimi K3.1 Pro performs comparably to Claude Mythos 5 on our new cyber ranges](https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges) · 85 points · [discussion](https://news.ycombinator.com/item?id=50826435)
- [Our policy now prohibits using Claude to research ways to break cryptography](https://www.anthropic.com/legal/aup) · 55 points · [discussion](https://news.ycombinator.com/item?id=50819079)

### Simon Willison's Weblog (9)

- [Quoting Claude Model 4](https://simonwillison.net/2026/Dec/10/claude-model-4/)
- [PSF Fundraiser campaign for 2026](https://simonwillison.net/2026/Dec/10/donate/)
- [Running local LLMs like Qwen inside Datasette to analyze data and build custom apps (Advent Day 9)](https://simonwillison.net/2026/Dec/9/running-local-llms/)
- [datasette-llama-server-mac 1.1.1a0](https://simonwillison.net/2026/Dec/9/datasette-llama-server-mac/)
- [datasette-llama-server 0.1a0](https://simonwillison.net/2026/Dec/9/datasette-llama-server/)
- [datasette 1.0a48](https://simonwillison.net/2026/Dec/9/datasette/)
- [dbshare.town publishes SQLite databases via AT Protocol and Bluesky](https://simonwillison.net/2026/Dec/9/dbshare-town/)
- [datasette 0.65.7](https://simonwillison.net/2026/Dec/8/datasette/)
- [Datasette release notes to Markdown](https://simonwillison.net/2026/Dec/7/datasette-release-notes/)

### Hugging Face Blog (5)

- [QVAC TranscribePsy2: More Accurate Multilingual Speech Recognition, from Phone to GPU](https://huggingface.co/blog/qvac/transcribepsy2)
- [Open, Standardized Reporting for the EU AI Office’s Harmful Manipulation Evaluations](https://huggingface.co/blog/evaleval-eu-ai-office)
- [What You Can Build in 24 Hours with Small Language Models on a Lenovo ThinkStation PGX (NVIDIA GB10)](https://huggingface.co/blog/Dharma-AI/lenovo-nvidia-hackathon-thinkstation-pgx)
- [Agents That Wake Up: How CUGA Listens, Acts and Reports Back](https://huggingface.co/blog/ibm-research/cuga-agents-that-wake-up)
- [Can Your Agent's Memory Find the Answer? Introducing recall-eval](https://huggingface.co/blog/recall-eval)

### arXiv (20)

- [A Controlled Benchmark of NeuralSound and Moises for Two-Stem Music Source Separation](https://arxiv.org/abs/2612.13797)
- [FineSum: Compact LLM Adaptation for Enterprise Issue Summarization and KB Retrieval](https://arxiv.org/abs/2612.13750)
- [Human Understanding at Machine Speed: A Decision Model of Research Comprehension, with Conditional Bounds and Simulations](https://arxiv.org/abs/2612.13798)
- [Large language models' biased associations towards people with HIV](https://arxiv.org/abs/2612.13754)
- [SDGYM Benchmarking generative relational models for synthetic data generation](https://arxiv.org/abs/2612.13814)
- [Dial2Lang: Distilling Linguistic Memory for Emergent Language and Zero-Shot Transfer with LLMs](https://arxiv.org/abs/2612.13755)
- [Myla: Maximizing Yield on Lean Hardware for Resource-Constrained MoE Inference](https://arxiv.org/abs/2612.13878)
- [SeaMem: Structured Evidence Access for Long-Term Agent Memory](https://arxiv.org/abs/2612.13756)
- [git-signoff: Bringing Human Accountability Back to Agent-Powered Research](https://arxiv.org/abs/2612.13894)
- [Reflections of Human Mathematical Cognition in NLP Corpora and Large Language Models](https://arxiv.org/abs/2612.13889)
- [Trustworthy LLMs for Healthcare: Benchmarking Clinical Safety, Empathy, and Sycophancy](https://arxiv.org/abs/2612.11759)
- [Reflex-Guard: A Low-Latency Guardrail for LLM Prompt Safety Using Dense Semantic Embeddings](https://arxiv.org/abs/2612.11742)
- [Agent-Driven RTL Optimization Under Constrained Interaction: An Evidence-Audited Study of Candidate Evaluation and Physical-Design Outcomes](https://arxiv.org/abs/2612.11765)
- [Does an Agent Reason in Language? Lessons from Adult Lesions for Evaluation](https://arxiv.org/abs/2612.11743)
- [Graph-Grounded Multimodal Agent for Trustworthy Power-Line Operations and Maintenance](https://arxiv.org/abs/2612.11766)
- [Where Decisions End and Generation Begins: Discriminative Decision Primitives for Medical Agents](https://arxiv.org/abs/2612.11744)
- [Decomposing Where IC3 Gets Stuck with LLM Agents for Hardware Model Checking](https://arxiv.org/abs/2612.11771)
- [Decision Models on Bengali: Accuracy, Calibration and Robustness to Romanization](https://arxiv.org/abs/2612.11745)
- [Learning When to Release, Revise, or Escalate Language Model Decisions with CRDO-AC Architecture](https://arxiv.org/abs/2612.11820)
- [IMPACT: Measuring Conditional Workflow Responses to Single-Span Model Substitution in Stateful LLM Agents](https://arxiv.org/abs/2612.11747)

## Frontend (3)

### Smashing Magazine (1)

- [Meet Maturing Design Systems, A Brand-New Smashing Book](https://smashingmagazine.com/2026/12/maturing-design-systems-pre-release/)

### Frontend Focus (1)

- [33 CSS and UI features Chrome shipped in 2026](https://frontendfoc.us/issues/770)

### DEV Community (1)

- [React 19 use(): Why 103 Fetch Requests Never Left Suspense](https://dev.to/shubhradev/react-19-use-why-103-fetch-requests-never-left-suspense-3ld1) · 32 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 14 items |
| Lobsters | ✅ 6 items |
| Simon Willison's Weblog | ✅ 26 items |
| Hugging Face Blog | ✅ 10 items |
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
