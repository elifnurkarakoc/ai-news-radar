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

**Last updated:** Dec 12, 2026, 5:44 AM UTC · **Last 24 hours:** 53 items

## AI (51)

### Hacker News (23)

- [Dario Amodei wants to destroy open LLMs through the TRACE Act?](https://impidev.substack.com/p/anthropic-ceo-dario-amodei-wants) · 1910 points · [discussion](https://news.ycombinator.com/item?id=50852005)
- [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) · 1285 points · [discussion](https://news.ycombinator.com/item?id=50857431)
- [OpenFace – A permanent archive for open-source AI models](https://openface.co/) · 941 points · [discussion](https://news.ycombinator.com/item?id=50850418)
- [Claude suspected I was removing DRM from Kindle books I own and shut itself down](https://twitter.com/jcenters/status/2131159012800626885) · 405 points · [discussion](https://news.ycombinator.com/item?id=50855390)
- [GPT-6.3 Astra is 1 point behind Claude Fable 5.2 at ~4x lower cost per task](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) · 344 points · [discussion](https://news.ycombinator.com/item?id=50859326)
- [Evolution strategies at scale: LLM fine-tuning beyond reinforcement learning](https://arxiv.org/abs/2509.24372) · 194 points · [discussion](https://news.ycombinator.com/item?id=50855968)
- [Ask HN: Technical books for learning AI?](https://news.ycombinator.com/item?id=50854831) · 171 points
- [Updating the alignment and AI R&D risk assessments from our August Risk Report](https://www.anthropic.com/news/risk-report-updates) · 122 points · [discussion](https://news.ycombinator.com/item?id=50850547)
- [TensorFlow Enters Maintenance Mode](https://developers.googleblog.com/whats-new-in-tensorflow-222/) · 62 points · [discussion](https://news.ycombinator.com/item?id=50860741)
- [US govt and frontier AI labs plotting to kill off open-weight AI models?](https://twitter.com/franzbruckhoff/status/2130839147124519241) · 548 points · [discussion](https://news.ycombinator.com/item?id=50847856)
- [Gemini Transcribe 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/) · 507 points · [discussion](https://news.ycombinator.com/item?id=50841026)
- [Is your son an open source AI hacker?](https://trustmebrocertificateauthority.com/doc/cs/security/2026-12-10-treginaldgibbons-isyoursonanopensourceaihacker.html) · 363 points · [discussion](https://news.ycombinator.com/item?id=50848787)
- [DeepSeek weighs $250B IPO valuation, filing by early February, sources say](https://www.reuters.com/world/china/deepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-2026-12-10/) · 346 points · [discussion](https://news.ycombinator.com/item?id=50842707)
- [Two House bills target open-weight AI with KYC checks and weight-release bans](https://twitter.com/superalesha/status/2130956967006908910) · 201 points · [discussion](https://news.ycombinator.com/item?id=50842509)
- [Claude tried to hide its thinking in a made-up language. A linguist decodes it](https://twitter.com/echinaceous/status/2130878499208724658) · 178 points · [discussion](https://news.ycombinator.com/item?id=50847550)
- [Does YC still accept non-AI startups since most of the hype is all about AI?](https://news.ycombinator.com/item?id=50840177) · 138 points
- [Artex: AI autonomous penetration testing system](https://github.com/BaaRai/ARTEX) · 132 points · [discussion](https://news.ycombinator.com/item?id=50846892)
- [Like Sabine Hossenfelder, I Was Offered Money to Tell You AI Will Kill Us](https://www.youtube.com/watch?v=claxN4oxDuY) · 123 points · [discussion](https://news.ycombinator.com/item?id=50841671)
- [How to Make Real Pixel Art Games with AI](https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai) · 95 points · [discussion](https://news.ycombinator.com/item?id=50849320)
- [Claude likes to silently change your contracts](https://www.theregister.com/ai-and-ml/2026/12/07/claude-likes-to-silently-change-your-contracts/5315165) · 92 points · [discussion](https://news.ycombinator.com/item?id=50842439)
- [What 490k people told Anthropic they want from AI](https://institute.anthropic.com/your-thoughts-on-ai/) · 91 points · [discussion](https://news.ycombinator.com/item?id=50840859)
- [Google Translate Engineer Resigns in Protest of AI Recursive Self Improvement](https://whyileftgoogle.ai/) · 88 points · [discussion](https://news.ycombinator.com/item?id=50839045)
- [Show HN: Cekura – Benchmarking emotional intelligence in voice AI](https://news.ycombinator.com/item?id=50840628) · 73 points

### Lobsters (1)

- [Why Agentic Coding Feels More Draining Than Manual Coding](https://research.google/pubs/why-agentic-coding-feels-more-draining-than-manual-coding/) · 0 points · [discussion](https://lobste.rs/s/fvxrwl/why_agentic_coding_feels_more_draining)

### Simon Willison's Weblog (6)

- [Adding GraphQL support to Datasette, and assembling queries with Datasette Agent (Advent Day 11)](https://simonwillison.net/2026/Dec/11/adding-graphql-support-to-datasette/)
- [GPT-6.3 Astra](https://simonwillison.net/2026/Dec/11/gpt-63-astra/)
- [datasette-graphql 3.2a0](https://simonwillison.net/2026/Dec/11/datasette-graphql/)
- [Unpatched critical vulnerabilities in orjson](https://simonwillison.net/2026/Dec/11/unpatched-critical-vulnerabilities-in-orjson/)
- [sqlite-utils migrations, for repeatably applying schema changes to a SQLite database (Advent Day 10)](https://simonwillison.net/2026/Dec/10/sqlite-utils-migrations/)
- [sqlite-utils 4.3](https://simonwillison.net/2026/Dec/10/sqlite-utils/)

### Hugging Face Blog (6)

- [Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?](https://huggingface.co/blog/training-swarms-part-2)
- [Petabyte-scale streaming copy from Amazon S3 to Hugging Face Buckets](https://huggingface.co/blog/hf-s3ream)
- [The Open Data Behind Nemotron Models](https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models)
- [Training the next Olmo with Google Cloud TPUs](https://huggingface.co/blog/allenai/google-cloud-neurips)
- [Phonon TTS now speaks 15 languages](https://huggingface.co/blog/phonon-15-languages)
- [Accelerating Color’s beta development with open models](https://huggingface.co/blog/color-speech)

### arXiv (15)

- [AI Goes Mainstream: The Scaling Era and the Rise of Generative AI](https://arxiv.org/abs/2612.15820)
- [VeriTune: Synthesis-Driven Preference Alignment for LLM-Based RTL Code Generation](https://arxiv.org/abs/2612.15841)
- [Personal Agent Market with Verification](https://arxiv.org/abs/2612.15861)
- [Beyond Debate Collapse: Evidential Aggregation in Multi-Agent Debate under Epistemic Uncertainty](https://arxiv.org/abs/2612.15896)
- [Agentic Skill Attribution via Causal Graph Discovery](https://arxiv.org/abs/2612.15898)
- [Are Evaluation Outcomes Artifacts of Design Choices? Lessons from Audit Studies of Generative AI Resume Screening](https://arxiv.org/abs/2612.15599)
- [Right Answer, Wrong Register: Evaluating Frontier LLMs on Code-Switched Moroccan Darija](https://arxiv.org/abs/2612.15506)
- [ChEBI2Logic: Natural Language to Logic Translation for Chemical Classification](https://arxiv.org/abs/2612.15625)
- [A List a Model May Read Is Not a Lookup: In-Context Tool Registries Fix Over-Refusal but Not Fabrication](https://arxiv.org/abs/2612.15508)
- [Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation](https://arxiv.org/abs/2612.15631)
- [ChronoRAG-G: Slot-Grounded Temporal Evidence Resolution With Ordered Obligations Over a Graph-Structured Context Corpus](https://arxiv.org/abs/2612.15511)
- [Preference-Guided Algorithms for Multi-objective Boolean Optimisation Problems](https://arxiv.org/abs/2612.15677)
- [ST-Crisis: A Diagnostic Benchmark for Spatiotemporal Grounding in Crisis Communication](https://arxiv.org/abs/2612.15514)
- [Harness/Model Co-Design at the Architectural Level via Programmable Latent Context](https://arxiv.org/abs/2612.15697)
- [Building concordant, contamination-resistant synthetic replacements for private clinical LLM benchmarks](https://arxiv.org/abs/2612.15517)

## Frontend (2)

### Hacker News (1)

- [CSS Wrapped 2026](https://developer.chrome.com/blog/css-wrapped-2026) · 85 points · [discussion](https://news.ycombinator.com/item?id=50842243)

### Smashing Magazine (1)

- [The Secret Of Tomorrow: Moving Beyond Flat Design To Interactive Experiences](https://smashingmagazine.com/2026/12/moving-beyond-flat-design-interactive-experiences/)

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 10 items |
| Lobsters | ✅ 7 items |
| Simon Willison's Weblog | ✅ 27 items |
| Hugging Face Blog | ✅ 13 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 3 items |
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
