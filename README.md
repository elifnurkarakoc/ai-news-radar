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

**Last updated:** Dec 13, 2026, 1:10 PM UTC · **Last 24 hours:** 13 items

## AI (11)

### Hacker News (9)

- [OpenAI reportedly sees major revenue slowdown](https://www.wsj.com/tech/ai/openai-financials-show-just-how-much-it-has-riding-on-new-model-launches-e6b6ac98) · 183 points · [discussion](https://news.ycombinator.com/item?id=50869544)
- [OpenAI claims a proof of Schanuel's conjecture \[pdf\]](https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) · 120 points · [discussion](https://news.ycombinator.com/item?id=50869920)
- [Claude Ultra Plan now only 10x Pro](https://claude.com/pricing) · 64 points · [discussion](https://news.ycombinator.com/item?id=50869666)
- [AI has cracked Russia's doomsday radio, the most famous numbers station](https://100toolkit.com/blog/uvb-76/) · 55 points · [discussion](https://news.ycombinator.com/item?id=50869673)
- [Search smuggling: AI rigs its research to prove its point](https://www.danshapiro.com/blog/2026/12/search-smuggling/) · 662 points · [discussion](https://news.ycombinator.com/item?id=50863065)
- [Show HN: AI Era: an open timeline of artificial intelligence since 1700](https://eraofai.org/) · 95 points · [discussion](https://news.ycombinator.com/item?id=50861666)
- [Ask HN: Why doesn't Anthropic ship a software factory?](https://news.ycombinator.com/item?id=50859956) · 73 points
- [AI is about to bestow income inequality we've never seen before](https://www.theguardian.com/technology/2026/dec/11/ai-income-inequality-economy) · 66 points · [discussion](https://news.ycombinator.com/item?id=50860283)
- [Anthropic employees using newfound wealth to build sprawling doomsday compounds](https://www.the-express.com/news/us-news/221359/anthropic-employees-wealth-doomsday-compounds) · 53 points · [discussion](https://news.ycombinator.com/item?id=50868206)

### Simon Willison's Weblog (2)

- [Sign in with Bluesky for Datasette, plus an introduction to Datasette permissions (Advent Day 12)](https://simonwillison.net/2026/Dec/12/sign-in-with-bluesky/)
- [datasette-auth-atproto 0.1](https://simonwillison.net/2026/Dec/12/datasette-auth-atproto/)

## Frontend (2)

### DEV Community (2)

- [🌈 7 𝐂𝐫𝐞𝐚𝐭𝐢𝐯𝐞 𝐂𝐒𝐒 𝐀𝐫𝐭 🎨❤](https://dev.to/startupcafe/7-1g8j) · 55 reactions
- [My two DEV badges won’t stop fighting 🥺 Which one is YOUR favourite?](https://dev.to/akhourianmolkumar/my-two-dev-badges-wont-stop-fighting-which-one-is-your-favourite-1g3k) · 55 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 5 items |
| Lobsters | ✅ 5 items |
| Simon Willison's Weblog | ✅ 25 items |
| Hugging Face Blog | ✅ 13 items |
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
