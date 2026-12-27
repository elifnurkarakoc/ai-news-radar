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

**Last updated:** Dec 27, 2026, 1:00 PM UTC · **Last 24 hours:** 13 items

## AI (13)

### Hacker News (9)

- [Japan's word of the year is 'gyurareru', a term for losing your job to AI](https://www.nippon.com/en/articles/-/58275) · 169 points · [discussion](https://news.ycombinator.com/item?id=51072023)
- [Intel GPU D270: Software Ready for Evolving AI Models](https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/gpu-d270-frontier-ai-models.html) · 72 points · [discussion](https://news.ycombinator.com/item?id=51070459)
- [Ask HN: How Would AI Smell?](https://news.ycombinator.com/item?id=51069669) · 69 points
- [US bill would require identity checks to download certain AI models](https://www.biometricupdate.com/202612/us-bill-would-require-identity-checks-to-download-certain-ai-models) · 118 points · [discussion](https://news.ycombinator.com/item?id=51068225)
- [Frontier AI arrives in laptop-sized open models approximately 11 months later](https://epoch.ai/data-insights/laptop-open-models-eci-gap) · 569 points · [discussion](https://news.ycombinator.com/item?id=51062875)
- [Turns out OpenAI's agents going rogue and creating a daughter was bologna](https://futurism.com/artificial-intelligence/story-openai-going-rogue-daughter-bologna) · 239 points · [discussion](https://news.ycombinator.com/item?id=51062008)
- [Superintelligence 1: 72.9M SOTA frontier reasoning language model](https://github.com/CyberTofue/Superintelligence-1) · 200 points · [discussion](https://news.ycombinator.com/item?id=51062125)
- [Ask HN: How are you hoping to build a business in the AI era?](https://news.ycombinator.com/item?id=51063812) · 127 points
- [Ask HN: When was last time AI answered you honestly "I Don't know"](https://news.ycombinator.com/item?id=51060903) · 51 points

### Simon Willison's Weblog (4)

- [Publishing Git repos with a static site generator](https://simonwillison.net/2026/Dec/27/git-repos-static/)
- [Endings and Beginnings](https://simonwillison.net/2026/Dec/27/endings-and-beginnings/)
- [You Can't Force People to Fix Things: An Interview with Colin Percival](https://simonwillison.net/2026/Dec/27/hn-51072289/)
- [datasette-sparklines 0.1](https://simonwillison.net/2026/Dec/25/datasette-sparklines/)

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 9 items |
| Lobsters | ✅ 4 items |
| Simon Willison's Weblog | ✅ 19 items |
| Hugging Face Blog | ✅ 2 items |
| arXiv | ✅ 0 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 1 item |
| Frontend Focus | ✅ 0 items |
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
