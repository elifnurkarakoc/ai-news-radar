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

**Last updated:** Dec 17, 2026, 12:50 PM UTC · **Last 24 hours:** 41 items

## AI (35)

### Hacker News (19)

- [Condemn Alpöge and Anthropic's anti-scientific behavior](https://proofsandprompts.com/2026/12/16/condemn-alpoge-and-anthropics-anti-scientific-behavior/) · 276 points · [discussion](https://news.ycombinator.com/item?id=50930674)
- [Show HN: I'm 80 and built a wisdom playground with AI](https://wisdomtable.ai/) · 213 points · [discussion](https://news.ycombinator.com/item?id=50927560)
- [Allstate has been attacked almost continuously by AI tools](https://www.allstate.com/serviceupdate) · 394 points · [discussion](https://news.ycombinator.com/item?id=50921788)
- [AI undermines decades of research on effective problem solving](https://www.fast.ai/posts/2026-12-09-problem-finding/) · 339 points · [discussion](https://news.ycombinator.com/item?id=50921804)
- [New DeepSeek Flash beats Sonnet 5.5 and GPT-6 Astra on our coding benchmark](https://www.requesty.ai/blog/deepseek-v4-1-flash-1214-coding-benchmark) · 205 points · [discussion](https://news.ycombinator.com/item?id=50922254)
- [Gemini Live 1 and Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) · 202 points · [discussion](https://news.ycombinator.com/item?id=50925298)
- [$799-a-month water heater uses two RTX 4090s to heat your shower and run AI](https://www.techspot.com/news/114988-799-month-water-heater-uses-two-rtx-4090s.html) · 189 points · [discussion](https://news.ycombinator.com/item?id=50921838)
- [Ask HN: Why is there such glee for AI subsuming humanity?](https://news.ycombinator.com/item?id=50922488) · 133 points
- [Further theorems beyond the 41 dropped by Alpöge–Anon–Claude](https://math.mit.edu/~drew/alpoge-anon-claude/further/index.html) · 121 points · [discussion](https://news.ycombinator.com/item?id=50924467)
- [Why I believe Anthropic is not trustworthy](https://mrinank.substack.com/p/why-i-believe-anthropic-is-not-trustworthy) · 121 points · [discussion](https://news.ycombinator.com/item?id=50922761)
- [I don't want your goddamn Claude output](https://news.ycombinator.com/item?id=50927814) · 100 points
- [LoomNano: Three tiny transformers you can train from scratch](https://github.com/kaicianflone/LoomNano) · 81 points · [discussion](https://news.ycombinator.com/item?id=50922922)
- [10 years after "stop training radiologists", AI fails 81-93% of full CT reports](https://radaibench.org/articles/why-impressive-radiology-ai-scores-fall-apart-on-real-ct-reports/) · 541 points · [discussion](https://news.ycombinator.com/item?id=50917761)
- [Gemini Titanium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) · 177 points · [discussion](https://news.ycombinator.com/item?id=50921547)
- [Google to pay $1B, let schools opt out of AI mode in FTC settlement](https://www.reuters.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-ftc-settlement-2026-12-16/) · 147 points · [discussion](https://news.ycombinator.com/item?id=50921426)
- [Opensky – Open-source alternative to OpenAI Skydive](https://github.com/saadkamal/opensky) · 114 points · [discussion](https://news.ycombinator.com/item?id=50920909)
- [New DeepSeek Flash gains 12 points on the Artificial Analysis Coding Agent Index](https://twitter.com/ArtificialAnlys/status/2133008110524805444) · 104 points · [discussion](https://news.ycombinator.com/item?id=50916885)
- [Can AI models think creatively? Scientists fed them fake universes to find out](https://www.simonsfoundation.org/news/can-ai-models-think-creatively-scientists-fed-them-fake-universes-to-find-out/) · 84 points · [discussion](https://news.ycombinator.com/item?id=50913292)
- [OpenAI: Dynamic Weird Machine Programming](https://openai.com/index/dynamic-weird-machine-programming/) · 51 points · [discussion](https://news.ycombinator.com/item?id=50919046)

### Simon Willison's Weblog (4)

- [Datasette Enrichments (Datasette Advent Day 16)](https://simonwillison.net/2026/Dec/16/datasette-enrichments/)
- [xkcd 3338: Internet Friends](https://simonwillison.net/2026/Dec/16/xkcd-3338-internet-friends/)
- [California Brown Pelican](https://simonwillison.net/2026/Dec/16/sighting-420517649/)
- [datasette 1.0a49](https://simonwillison.net/2026/Dec/16/datasette/)

### Hugging Face Blog (2)

- [Hugging Face Memo Series](https://huggingface.co/blog/huggingface/hugging-face-memo-series-security)
- [tokenizers v1.0.0: Faster. Correct. Everywhere.](https://huggingface.co/blog/tokenizers-v1-release)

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

## Frontend (6)

### Lobsters (1)

- [MiroTalk LK: self-hosted video meetings on LiveKit, in TypeScript with no build step](https://dev.to/miroslavpejic85/i-open-sourced-mirotalk-lk-self-hosted-video-meetings-on-livekit-in-strict-typescript-with-no-jm1) · 0 points · [discussion](https://lobste.rs/s/uouzyx/mirotalk_lk_self_hosted_video_meetings_on)

### Frontend Focus (1)

- [The story of frontend development in 2026](https://frontendfoc.us/issues/771)

### DEV Community (4)

- [🎄 Merry Christmas in Advance – Pure CSS Art ✨](https://dev.to/startupcafe/merry-christmas-in-advance-pure-css-art-90c) · 62 reactions
- [Show DEV: Forxé Cozy Cabin (PART 3) — 10-Day Advent Wall Calendar & Transistor Radio Mixer 🎄📻](https://dev.to/necoz/show-dev-forxe-cozy-cabin-part-3-10-day-advent-wall-calendar-transistor-radio-mixer-31c8) · 30 reactions
- [React 19 ViewTransition Not Animating? I Counted the Calls](https://dev.to/shubhradev/react-19-viewtransition-not-animating-i-counted-the-calls-1iip) · 33 reactions
- [SneakPeek: New update rolling in to Forxe Cozy Cabin in a few hours!](https://dev.to/necoz/sneakpeek-new-update-rolling-in-to-forxe-cozy-cabin-in-a-few-hours-4l8c) · 27 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 15 items |
| Lobsters | ✅ 2 items |
| Simon Willison's Weblog | ✅ 23 items |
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
