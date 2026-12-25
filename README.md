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

**Last updated:** Dec 25, 2026, 5:43 AM UTC · **Last 24 hours:** 34 items

## AI (31)

### Hacker News (9)

- [OpenAI Codex now refuses to compose original music via MIDI, notation, and code](https://github.com/openai/codex/issues/70477) · 372 points · [discussion](https://news.ycombinator.com/item?id=51042083)
- [OpenAI has banned composing music in Codex](https://www.reddit.com/r/codex/s/Tgrc4tzo4a) · 337 points · [discussion](https://news.ycombinator.com/item?id=51036911)
- [Ask HN: Is leasing Apple Studio M5 Ultra 256GB RAM the best AI subscription?](https://news.ycombinator.com/item?id=51039208) · 118 points
- [Anthropic took $265.62, locked my account 48h later, and refused any refund \[pdf\]](https://rockdesk.io/Evidence_Packet_TS-01a2a3d0.pdf) · 61 points · [discussion](https://news.ycombinator.com/item?id=51043481)
- [Meta Has Created a Circular Dead Internet of AI Advertising Hell](https://www.404media.co/meta-has-created-a-circular-dead-internet-of-ai-advertising-hell/) · 50 points · [discussion](https://news.ycombinator.com/item?id=51040212)
- [Jensen Huang says Nvidia will now be a frontier AI model company](https://vectorwire.ai/article/jensen-huang-says-nvidia-will-now-be-a-frontier-ai-model-company-9abdda) · 281 points · [discussion](https://news.ycombinator.com/item?id=51036170)
- [Did OpenAI just ban Codex from composing music through code?](https://www.reddit.com/r/codex/comments/1ysbqke/did_openai_just_ban_codex_from_composing_music/) · 139 points · [discussion](https://news.ycombinator.com/item?id=51033607)
- [Tell HN: You can't use Claude to improve your SaaS security](https://news.ycombinator.com/item?id=51028412) · 55 points
- [Nvidia Nemotron Dory2.0 4B: looped 4B competitive with Gemma 4 26B, Qwen 3.6 35B](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF) · 89 points · [discussion](https://news.ycombinator.com/item?id=51031390)

### Simon Willison's Weblog (2)

- [Sharing SQLite databases with others on dbshare.town (Datasette Advent Day 24)](https://simonwillison.net/2026/Dec/24/dbshare-town/)
- [Datasette Edit (Datasette Advent Day 23)](https://simonwillison.net/2026/Dec/23/datasette-edit/)

### arXiv (20)

- [What Language Model Agents Can Infer from the Weights of DNA and Protein Models](https://arxiv.org/abs/2612.39780)
- [PeerEval: An Open Toolkit and Leaderboard for Ranking LLMs by Peer Review](https://arxiv.org/abs/2612.39779)
- [Safe Automated Research](https://arxiv.org/abs/2612.39815)
- [HandyMem: A Live Conversational Memory System for Edge Devices](https://arxiv.org/abs/2612.39825)
- [Design and Analysis of Nano Medical Foundation Models](https://arxiv.org/abs/2612.39824)
- [Is Multimodal Robustness Really Multimodal? Auditing and Matching Modality Utility under Text Degradation](https://arxiv.org/abs/2612.39838)
- [Incremental Observation Opportunity Generation for Rolling Satellite Scheduling of Moving Vessels](https://arxiv.org/abs/2612.39826)
- [What Does Another Question Add? Speech Scores, Follow-up Items, and Interview Text at PHQ-9 Thresholds](https://arxiv.org/abs/2612.39864)
- [Can Scalability Laws Extrapolate? A Cross-Domain Benchmark of Retrograde Performance Curves](https://arxiv.org/abs/2612.39836)
- [ALET: Evaluating When and How to Call Tools in Turkish Conversations](https://arxiv.org/abs/2612.39880)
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

## Frontend (3)

### Hacker News (1)

- [NitroUI builds native iOS and Android apps with React and TypeScript](https://github.com/margelo/nitro-ui) · 57 points · [discussion](https://news.ycombinator.com/item?id=51041036)

### Lobsters (1)

- [Rendering HTML with SXML and GNU Guile (2015)](https://dthompson.dev/posts/rendering-html-with-sxml-and-gnu-guile.html) · 2 points · [discussion](https://lobste.rs/s/re3mmm/rendering_html_with_sxml_gnu_guile_2015)

### DEV Community (1)

- [42 CSS ART🤩](https://dev.to/startupcafe/50-css-art-11fb) · 41 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 7 items |
| Lobsters | ✅ 3 items |
| Simon Willison's Weblog | ✅ 21 items |
| Hugging Face Blog | ✅ 2 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 1 item |
| Frontend Focus | ✅ 0 items |
| DEV Community | ✅ 4 items |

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
