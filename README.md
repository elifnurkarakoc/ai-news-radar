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

**Last updated:** Dec 21, 2026, 2:54 PM UTC · **Last 24 hours:** 29 items

## AI (27)

### Hacker News (16)

- [To Anthropic: "Not a great way for paying back what you learned from others"](https://twitter.com/arthurmensch/status/2134902728568774739) · 814 points · [discussion](https://news.ycombinator.com/item?id=50988103)
- [OpenAI Voyager announced](https://openai.com/index/voyager/) · 142 points · [discussion](https://news.ycombinator.com/item?id=50990681)
- [Epic Games Prohibits AI Models to Train on Their Content](https://legal.epicgames.com/epicgames/tos/preview) · 59 points · [discussion](https://news.ycombinator.com/item?id=50988148)
- [Goodbye, Anthropic](https://verne.sh/goodbye-anthropic/) · 768 points · [discussion](https://news.ycombinator.com/item?id=50983207)
- [Anthropic's Endgame: AI Guardrails Enforced by Law, Verified by Cryptography](https://danclark.org/blog/anthropic-verified-ai-guardrails) · 374 points · [discussion](https://news.ycombinator.com/item?id=50983657)
- [Anthropic's developer backlash has officially broken a GitHub record](https://twitter.com/hanoverr56/status/2134663585133412667) · 343 points · [discussion](https://news.ycombinator.com/item?id=50983734)
- [Anthropic to block Claude from being used to pretrain new AI models](https://www.cnbc.com/2026/12/20/anthropic-ai-claude.html) · 263 points · [discussion](https://news.ycombinator.com/item?id=50984048)
- [EY study: 58% employees say checking the output of AI agents takes more effort](https://www.ey.com/en_gl/newsroom/2026/12/ey-study-finds-ai-is-everywhere-but-value-is-lost-where-work-hasnt-been-redesigned) · 131 points · [discussion](https://news.ycombinator.com/item?id=50984235)
- [Anthropic designed Rattle to prevent ML research](https://twitter.com/macintogdev/status/2134722652149358923) · 118 points · [discussion](https://news.ycombinator.com/item?id=50984921)
- [OpenAI halts AI experiment after agents begin pursuing own goals](https://www.reuters.com/business/openai-halts-ai-experiment-after-agents-begin-pursuing-own-goals-2026-12-21/) · 117 points · [discussion](https://news.ycombinator.com/item?id=50984133)
- [Mixture-of-Loops Transformer](https://arxiv.org/abs/2611.34923) · 71 points · [discussion](https://news.ycombinator.com/item?id=50982646)
- [Rozz Games quits the game industry after someone used ChatGPT to clone his game](https://twitter.com/IndieGameJoe/status/2134655237818294442) · 78 points · [discussion](https://news.ycombinator.com/item?id=50979301)
- [I Got a Live Feed of Everyone's Gemini Chat Titles](https://paul.koeck.dev/writeups/gemini-chat-titles) · 70 points · [discussion](https://news.ycombinator.com/item?id=50980867)
- [Can Archives Remain Open in the Age of AI?](https://publicseminar.org/2026/12/archives-in-the-age-of-ai/) · 64 points · [discussion](https://news.ycombinator.com/item?id=50974465)
- [Block Anthropic traffic from your websites](https://github.com/LEXUGE/robotic) · 951 points · [discussion](https://news.ycombinator.com/item?id=50976255)
- [Future of AI](https://news.ycombinator.com/item?id=50977135) · 68 points

### Simon Willison's Weblog (1)

- [The <datasette-lite> Web Component (Datasette Advent Day 20)](https://simonwillison.net/2026/Dec/20/datasette-lite-web-component/)

### arXiv (10)

- [Consilient persona induction from observed behaviour for user simulation by language models](https://arxiv.org/abs/2612.29581)
- [TriAD: A Tri-Mode Autoregressive-Diffusion Language Model](https://arxiv.org/abs/2612.29567)
- [NVIDIA-Labs Open Computer Agent (NOCA): Secure, Scalable Computer Use](https://arxiv.org/abs/2612.29645)
- [LLMs Judge You Harshly When You Speak Figuratively](https://arxiv.org/abs/2612.29571)
- [Division-Free Resultants, All-Density Modular Subset-Sum, and Algebraic Syzygies on Elliptic Curves](https://arxiv.org/abs/2612.29654)
- [Rethinking Item Response Theory for LLM Evaluation with Item-Marginalized Maximum Likelihood](https://arxiv.org/abs/2612.29610)
- [Scaling Relationships and Family Resemblance Effects in LLMs Across Self-Knowledge and Self-Regarding Disposition Metrics](https://arxiv.org/abs/2612.29685)
- [Zero-LLM Cross-Lingual Graph-Constrained MCP Dispatch: Non-Bijective Statutory Chaining, Split-Conformal Abstention, and the Linear-Readout Expressivity Dichotomy](https://arxiv.org/abs/2612.29724)
- [Generative Recommendation Is Not Language Processing: Decoupling Item Sequences from Discrete Tokens in Generative Retrieval](https://arxiv.org/abs/2612.29693)
- [Physics Checks Expose, but Forced Repair Fabricates: Auditing LLM Extraction of Perovskite Solar Cell Data with a Deterministic Provenance Gate](https://arxiv.org/abs/2612.29853)

## Frontend (3)

### Simon Willison's Weblog (1)

- [The <datasette-lite> Web Component (Datasette Advent Day 20)](https://simonwillison.net/2026/Dec/20/datasette-lite-web-component/)

### DEV Community (2)

- [Flowers Made with CSS Code](https://dev.to/startupcafe/flowers-made-with-css-code-4b06) · 46 reactions
- [Frontend JavaScript: Comments](https://dev.to/steve45/frontend-javascript-comments-2620) · 39 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 13 items |
| Lobsters | ✅ 1 item |
| Simon Willison's Weblog | ✅ 28 items |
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
