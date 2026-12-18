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

**Last updated:** Dec 18, 2026, 5:02 AM UTC · **Last 24 hours:** 36 items

## AI (32)

### Hacker News (11)

- [AI companies said the quiet part out loud](https://coryalthoff.com/essays/ai-companies-finally-said-the-quiet-part-out-loud) · 130 points · [discussion](https://news.ycombinator.com/item?id=50943084)
- [Show HN: My DeepSeek Harness Plugins: Kanban, Handoff, Sidecar, YAML Workflows](https://lukstei.com/dsh-plugins/) · 55 points · [discussion](https://news.ycombinator.com/item?id=50943885)
- [Mistral 5 Nano and Flash](https://mistral.ai/news/mistral-5/) · 607 points · [discussion](https://news.ycombinator.com/item?id=50940325)
- [Claude Conjectures](https://www.anthropic.com/conjectures) · 383 points · [discussion](https://news.ycombinator.com/item?id=50938868)
- [Google suspended our whole GCP project on a suspected Gemini terms violation](https://canarics.com/blog/google-suspended-our-gcp-project) · 366 points · [discussion](https://news.ycombinator.com/item?id=50938539)
- [Mistral 5 Flash and Nano](https://huggingnews.com/ai/mistral-ai-releases-mistral-5-flash-and-nano-models-with-1m-context-wind-ad8fdff7) · 305 points · [discussion](https://news.ycombinator.com/item?id=50937919)
- [New Mistral Model](https://twitter.com/MistralAI/status/2133584867233268201) · 124 points · [discussion](https://news.ycombinator.com/item?id=50937281)
- [If AI takes all the jobs, what will people do all day?](https://www.economist.com/interactive/christmas-specials/2026/12/17/if-ai-takes-all-the-jobs-what-will-people-do-all-day) · 88 points · [discussion](https://news.ycombinator.com/item?id=50935626)
- [Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) · 80 points · [discussion](https://news.ycombinator.com/item?id=50939643)
- [Condemn Alpöge and Anthropic's anti-scientific behavior](https://proofsandprompts.com/2026/12/16/condemn-alpoge-and-anthropics-anti-scientific-behavior/) · 276 points · [discussion](https://news.ycombinator.com/item?id=50930674)
- [Show HN: I'm 80 and built a wisdom playground with AI](https://wisdomtable.ai/) · 213 points · [discussion](https://news.ycombinator.com/item?id=50927560)

### Simon Willison's Weblog (6)

- [Quoting Gilad Edelman](https://simonwillison.net/2026/Dec/18/gilad-edelman/)
- [UK mountains in the Grand Canyon](https://simonwillison.net/2026/Dec/17/fits-in-grand-canyon/)
- [Datasette Paper, collaborative markdown documents inside of Datasette (Datasette Advent Day 17)](https://simonwillison.net/2026/Dec/17/datasette-paper/)
- [datasette-enrichments-re2 0.2a0](https://simonwillison.net/2026/Dec/17/datasette-enrichments-re2/)
- [re2-pyodide v1.1.20261208](https://simonwillison.net/2026/Dec/17/re2-pyodide/)
- [Datasette Enrichments (Datasette Advent Day 16)](https://simonwillison.net/2026/Dec/16/datasette-enrichments/)

### Hugging Face Blog (5)

- [Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Why the Prompt Language Matters](https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts)
- [Adding segmentation and text-free pointing to vLLM for Molmo 3](https://huggingface.co/blog/allenai/molmo3-vllm)
- [Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch](https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2)
- [Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness](https://huggingface.co/blog/mapping-evaluation-ecosystem)
- [SmolSwarm: learning to collaborate through self-distillation](https://huggingface.co/blog/smolswarm)

### arXiv (10)

- [RSIGraph: A Recursively Self-Improving Planner for Scalable Graph Reasoning](https://arxiv.org/abs/2612.25152)
- [TRIDENT: Post-Selection Evidence Accountability for Token-Efficient RAG](https://arxiv.org/abs/2612.25259)
- [Calibrating Agentic LLMs for Clinical Prediction](https://arxiv.org/abs/2612.25160)
- [CulTURLU: Learning Turkish Culture, Keeping General Skills](https://arxiv.org/abs/2612.25428)
- [Does Performance on Educational Tasks Depend on LLMs' Math Ability?](https://arxiv.org/abs/2612.25177)
- [Temporal Accuracy Changes and Prompt Sensitivity in Zero-Shot LLM Classifiers](https://arxiv.org/abs/2612.25438)
- [A Self-Improving Rubric-Generation Agent for Machine Learning Paper Reproduction](https://arxiv.org/abs/2612.25198)
- [Auditing Recall of Named Entity Recognition Systems via Representative Sentence Sampling](https://arxiv.org/abs/2612.25443)
- [AIDE: End-to-end agentic AI for inverse structural design of stretchable electronics](https://arxiv.org/abs/2612.25217)
- [When Agreement Breaks: How LLMs Handle Competing Nouns in Center Embedding](https://arxiv.org/abs/2612.25450)

## Frontend (4)

### Lobsters (1)

- [MiroTalk LK: self-hosted video meetings on LiveKit, in TypeScript with no build step](https://dev.to/miroslavpejic85/i-open-sourced-mirotalk-lk-self-hosted-video-meetings-on-livekit-in-strict-typescript-with-no-jm1) · 0 points · [discussion](https://lobste.rs/s/uouzyx/mirotalk_lk_self_hosted_video_meetings_on)

### Smashing Magazine (1)

- [The Accessibility Debt Of Vibe Coding](https://smashingmagazine.com/2026/12/accessibility-debt-vibe-coding/)

### DEV Community (2)

- [🎄 Merry Christmas in Advance – Pure CSS Art ✨](https://dev.to/startupcafe/merry-christmas-in-advance-pure-css-art-90c) · 62 reactions
- [Show DEV: Forxé Cozy Cabin (PART 3) — 10-Day Advent Wall Calendar & Transistor Radio Mixer 🎄📻](https://dev.to/necoz/show-dev-forxe-cozy-cabin-part-3-10-day-advent-wall-calendar-transistor-radio-mixer-31c8) · 30 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 9 items |
| Lobsters | ✅ 2 items |
| Simon Willison's Weblog | ✅ 26 items |
| Hugging Face Blog | ✅ 11 items |
| arXiv | ✅ 0 items |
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
