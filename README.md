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

**Last updated:** Jan 2, 2027, 5:52 AM UTC · **Last 24 hours:** 36 items

## AI (34)

### Hacker News (15)

- [Ask HN: What tools are you using to avoid AI lock in?](https://news.ycombinator.com/item?id=51147014) · 430 points
- [Detecting speech without AI in just 18 KiB of C](https://arxiv.org/abs/2612.49265) · 191 points · [discussion](https://news.ycombinator.com/item?id=51152038)
- [2026 in LLMs: The year of tools in a loop](https://simonwillison.net/2027/Jan/1/2026-in-llms/) · 145 points · [discussion](https://news.ycombinator.com/item?id=51154827)
- [Anthropic says it 'unintentionally' sent chat and location data to a third party](https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift) · 65 points · [discussion](https://news.ycombinator.com/item?id=51149095)
- [Tell HN: You can't ever change your Anthropic email](https://news.ycombinator.com/item?id=51145835) · 389 points
- [Silicon Valley's obsession with AI looks a lot like religion (2024)](https://thereader.mitpress.mit.edu/silicon-valleys-obsession-with-ai-looks-a-lot-like-religion/) · 360 points · [discussion](https://news.ycombinator.com/item?id=51147543)
- [The frustrations of Show HN in the AI age](https://timjansen.id/p/feed/post/21) · 182 points · [discussion](https://news.ycombinator.com/item?id=51147905)
- [Ask HN: What career will you switch to when AI replaces developers?](https://news.ycombinator.com/item?id=51146328) · 172 points
- [Newer Claude seems more willing to implement user tracking](https://www.lesswrong.com/posts/3YpwxujY8wJmrtRgo/newer-claude-seems-more-willing-to-implement-user-tracking) · 131 points · [discussion](https://news.ycombinator.com/item?id=51148557)
- [Claude Shannon: Scientific Aspects of Juggling (1993) \[pdf\]](https://www.jonglage.net/theorie/notation/siteswap-avancee/refs/Claude%20Shannon%20-%20Scientific%20Aspects%20of%20Juggling.pdf) · 69 points · [discussion](https://news.ycombinator.com/item?id=51139410)
- [Crusader Kings III and AI Use](https://forum.paradoxplaza.com/forum/threads/crusader-kings-iii-and-ai-use.1954809/) · 67 points · [discussion](https://news.ycombinator.com/item?id=51148392)
- [Ask HN: Good alternatives to Claude?](https://news.ycombinator.com/item?id=51139409) · 261 points
- [AI isn't out of control. Its CEOs are](https://broligarchy.substack.com/p/ai-isnt-out-of-control-its-ceos-are) · 156 points · [discussion](https://news.ycombinator.com/item?id=51141318)
- [Ask HN: What explains Anthropic's recent string of unpopular decisions?](https://news.ycombinator.com/item?id=51140488) · 117 points
- [Three low-cost models scored above Claude Opus 5.5 on 28 coding tasks](https://pathguided.com/reports/workhorses) · 60 points · [discussion](https://news.ycombinator.com/item?id=51141956)

### Lobsters (1)

- [Doing more with less in the age of AI](https://www.paulox.net/2027/01/01/doing-more-with-less-in-the-age-of-ai/) · 3 points · [discussion](https://lobste.rs/s/uhjlwk/doing_more_with_less_age_ai)

### Simon Willison's Weblog (3)

- [Quoting Ben Collins](https://simonwillison.net/2027/Jan/1/ben-collins/)
- [unkernel](https://simonwillison.net/2026/Dec/31/unkernel/)
- [Grok 5 and River-1-Base](https://simonwillison.net/2026/Dec/31/grok-5-river-1/)

### arXiv (15)

- [Artifact-Driven Metadata Schema Development: A Human-in-the-Loop Methodology with Multimodal LLMs](https://arxiv.org/abs/2612.49306)
- [Rigorous Knowledge and Efficient Queries for Trustworthy AI, Proceedings of the 5th Workshop on Logic and Practice of Programming (LPOP)](https://arxiv.org/abs/2612.49312)
- [Assayer: Aggressive Compilation, Conservative Release for Tool-Using LLM Agents on Edge Devices](https://arxiv.org/abs/2612.49335)
- [Does a Benchmark Auditor Beat Flagging Everything? Pricing Defects in Evaluation Environments by Expected Loss](https://arxiv.org/abs/2612.49351)
- [Discovering Covert Group-Conditional Behavior in LLMs](https://arxiv.org/abs/2612.49353)
- [SLMCoach: Context-Adaptive LM-Head Caching with Cross-Turn Reuse for Efficient Small Language Model Inference](https://arxiv.org/abs/2612.49216)
- [Do Structured Rationale Prompts Improve Probability Estimates? A Retrospective Metaculus Study](https://arxiv.org/abs/2612.49225)
- [An Agent-Native Compliance Database: Verifiable Records, Erasure and Oversight for AI Agents under the EU AI Act, DORA and GDPR](https://arxiv.org/abs/2612.49247)
- [TokenDSP: Training-Free Prompt Compression via Spectral Residual and Information-Theoretic Analysis of Token Embeddings](https://arxiv.org/abs/2612.49230)
- [Akili: Recognition of Prior Exposure Under Bounded Language Model Memory](https://arxiv.org/abs/2612.49257)
- [CIMA: Toolkit for Circuit Investigation and Model Analysis](https://arxiv.org/abs/2612.49266)
- [Model-dependent effects of scientific investigation protocols on large language model agents evaluating fungal electrical patterns](https://arxiv.org/abs/2612.49295)
- [Self-Critic Reinforcement Learning: Learning to Critique Transfers to Generation](https://arxiv.org/abs/2612.49345)
- [On the reliability of introspective self-reports in language models](https://arxiv.org/abs/2612.49305)
- [How Questions Shape the Formation and Use of Inferences in Large Language Models](https://arxiv.org/abs/2612.49349)

## Frontend (2)

### Smashing Magazine (1)

- [New Year, New Horizons (January 2027 Wallpapers Edition)](https://smashingmagazine.com/2026/12/desktop-wallpaper-calendars-january-2027/)

### DEV Community (1)

- [Show DEV: Forxé Cozy Cabin (PART 7) — Schrödinger's Secret Santa Quantum Gift Box 🎄🎁](https://dev.to/necoz/show-dev-forxe-cozy-cabin-part-7-schrodingers-secret-santa-quantum-gift-box-1835) · 47 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 10 items |
| Lobsters | ✅ 8 items |
| Simon Willison's Weblog | ✅ 11 items |
| Hugging Face Blog | ✅ 1 item |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 2 items |
| Frontend Focus | ✅ 0 items |
| DEV Community | ✅ 3 items |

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
