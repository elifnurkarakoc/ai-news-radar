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

**Last updated:** Dec 20, 2026, 4:44 AM UTC · **Last 24 hours:** 21 items

## AI (21)

### Hacker News (15)

- [Don't pay Claude API rates](https://lukasschwab.me/blog/gen/dont-pay-claude-api-rates.html) · 570 points · [discussion](https://news.ycombinator.com/item?id=50971112)
- [Cancel Claude and Keep AI Research Open](https://dumpclaude.com/) · 243 points · [discussion](https://news.ycombinator.com/item?id=50970379)
- [Claudnt: A chatbot that refuses every request](https://www.daniellitt.com/research-preview/) · 176 points · [discussion](https://news.ycombinator.com/item?id=50972693)
- [Cheapest/Fastest Uncensored DeepSeek v4.1 1214 Flash – 812 token/s](https://compute.cheap/models/deepseek-v4-1-flash) · 85 points · [discussion](https://news.ycombinator.com/item?id=50972876)
- [OpenAI's proof of the rank conjecture of Birch and Swinnerton-Dyer for EC over ℚ](https://github.com/openai/math/tree/82134501e62799757b9ca899d24403885c3dd1bf/preprints/The-rank-conjecture-of-Birch-and-Swinnerton-Dyer-for-elliptic-curves-over-Q-December-19-2026) · 83 points · [discussion](https://news.ycombinator.com/item?id=50972351)
- [Manifold Open-Sources Chicane to Help Defend Against AI-Powered Attacks](https://www.manifold.security/blog/chicane-open-source-web-decoy) · 76 points · [discussion](https://news.ycombinator.com/item?id=50967788)
- [Linux in the Land of LLMs \[video\]](https://www.youtube.com/watch?v=YGoV73qx12c) · 74 points · [discussion](https://news.ycombinator.com/item?id=50966500)
- [Young people fear AI taking their jobs. Mounting evidence suggests they're right](https://www.reuters.com/business/world-at-work/young-people-fear-ai-is-taking-their-jobs-mounting-evidence-suggests-theyre-2026-12-19/) · 61 points · [discussion](https://news.ycombinator.com/item?id=50969502)
- [Why Anthropic is in panic now](https://twitter.com/AryehDubois/status/2134304218479788331) · 50 points · [discussion](https://news.ycombinator.com/item?id=50966878)
- [Claude Conjectures copies unpublished results, and presents them as its own](https://twitter.com/Jwestrob/status/2133940936669581496) · 72 points · [discussion](https://news.ycombinator.com/item?id=50964415)
- [Anthropic is becoming one of the greatest threats to scientific freedom](https://twitter.com/mark_k/status/2134189805395120497) · 570 points · [discussion](https://news.ycombinator.com/item?id=50965083)
- [Former employees say OpenAI and Anthropic prioritized winning over safety](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety) · 170 points · [discussion](https://news.ycombinator.com/item?id=50964854)
- [Mitnc – MIT for everyone except Anthropic license](https://github.com/the-shop/mitnc) · 170 points · [discussion](https://news.ycombinator.com/item?id=50966598)
- [Three bugs in Anthropic's verified Rattle parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/) · 379 points · [discussion](https://news.ycombinator.com/item?id=50958822)
- [Expanding our safeguards on AI research](https://www.anthropic.com/news/expanding-safeguards-ai-research) · 190 points · [discussion](https://news.ycombinator.com/item?id=50960304)

### Simon Willison's Weblog (6)

- [How datasette.io (and the Datasette advent calendar) are built on top of Datasette (Advent Day 19)](https://simonwillison.net/2026/Dec/19/datasette-io/)
- [Quoting Maciej Cegłowski](https://simonwillison.net/2026/Dec/19/maciej-ceglowski/)
- [datasette-import-from-url 0.1a1](https://simonwillison.net/2026/Dec/18/datasette-import-from-url/)
- [datasette-open-data-search 0.1a0](https://simonwillison.net/2026/Dec/18/datasette-open-data-search/)
- [ijson-pyodide 3.6.0.post1](https://simonwillison.net/2026/Dec/18/ijson-pyodide/)
- [datasette-unsafe-root-for-all 0.1a0](https://simonwillison.net/2026/Dec/18/datasette-unsafe-root-for-all/)

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 13 items |
| Lobsters | ✅ 1 item |
| Simon Willison's Weblog | ✅ 29 items |
| Hugging Face Blog | ✅ 12 items |
| arXiv | ✅ 0 items |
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
