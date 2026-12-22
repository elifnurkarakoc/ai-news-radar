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

**Last updated:** Dec 22, 2026, 10:56 PM UTC · **Last 24 hours:** 51 items

## AI (49)

### Hacker News (31)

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
- [I hope Anthropic don’t bring an end to our luck](https://simmsreeve.com/blog/lucky/) · 857 points · [discussion](https://news.ycombinator.com/item?id=50991352)
- [Claude sabotaged latest Strata release?](https://nitter.ip6arpa.uk/coldniko/status/2134318279757865235) · 394 points · [discussion](https://news.ycombinator.com/item?id=50994725)
- [GPT‑Ada helps physicists make progress on decades-old problems](https://openai.com/index/gpt-ada-physics/) · 320 points · [discussion](https://news.ycombinator.com/item?id=50990663)
- [Upload your agent logs to accelerate open-source LLM research](https://commontraces.org/) · 318 points · [discussion](https://news.ycombinator.com/item?id=50996047)
- [Claude Opus 5.6 and Claude Sonnet 5.6 System Card \[pdf\]](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) · 175 points · [discussion](https://news.ycombinator.com/item?id=50995436)
- [Japan favoured by AI models when tested on open-ended cultural questions](https://www.cardiff.ac.uk/news/view/3127077-japan-favoured-by-ai-models-when-tested-on-thousands-of-open-ended-cultural-questions,-study-finds) · 67 points · [discussion](https://news.ycombinator.com/item?id=50993159)

### Lobsters (2)

- [AI in programming languages theory: a position paper](https://www.irif.fr/~scherer/ai/position-paper/ai-position-paper.pdf) · 40 points · [discussion](https://lobste.rs/s/azcrgi/ai_programming_languages_theory)
- [Investigating Pangram's false positives and building my own AI detector](https://www.xda-developers.com/spent-three-months-investigating-pangram-building-own-ai-detector/) · 3 points · [discussion](https://lobste.rs/s/efuanp/investigating_pangram_s_false_positives)

### Simon Willison's Weblog (3)

- [Quoting Artificial Analysis](https://simonwillison.net/2026/Dec/21/artificial-analysis/)
- [Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you](https://simonwillison.net/2026/Dec/21/claude-5-6/)
- [Datasette Files (Datasette Advent Day 21)](https://simonwillison.net/2026/Dec/21/datasette-files/)

### Hugging Face Blog (2)

- [Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters](https://huggingface.co/blog/LiquidAI/lfm3-dflash2)
- [From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano](https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck)

### arXiv (10)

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
| Hacker News | ✅ 25 items |
| Lobsters | ✅ 2 items |
| Simon Willison's Weblog | ✅ 25 items |
| Hugging Face Blog | ✅ 9 items |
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
