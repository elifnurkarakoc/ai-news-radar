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

**Last updated:** Dec 28, 2026, 5:58 AM UTC · **Last 24 hours:** 19 items

## AI (19)

### Hacker News (16)

- [Anthropic engineer confirms putting a trojan in Claude Desktop](https://twitter.com/addyosmani/status/2137276318526148657) · 732 points · [discussion](https://news.ycombinator.com/item?id=51080837)
- [Anthropic trying to hide submissions on HN wrt kill authority for Claude](https://news.ycombinator.com/item?id=51080871) · 286 points
- [Anthropic engineer: "Claude should be allowed to kill in some circumstances"](https://twitter.com/nicodalporto/status/2137242152950452287) · 205 points · [discussion](https://news.ycombinator.com/item?id=51079241)
- [Anthropic Employee: Claude 'Should Be Allowed to Kill in Some Circumstances'](https://kotaku.com/anthropic-employee-says-that-claude-should-be-allowed-to-kill-in-some-circumstances-2001013934) · 151 points · [discussion](https://news.ycombinator.com/item?id=51080089)
- [Anthropic engineer argues Claude should have conditional lethal authority](https://www.zerohedge.com/ai/elite-do-not-need-be-human-anthropic-engineer-says-claude-should-be-allowed-kill-then-deletes) · 150 points · [discussion](https://news.ycombinator.com/item?id=51079731)
- [AI in 2050: Three obsessions and a utopia](https://royalsociety.org/opinions/2026/12/ai-in-2050-three-obsessions-and-a-utopia/) · 84 points · [discussion](https://news.ycombinator.com/item?id=51079804)
- [US AI Compute to More Than Quintuple by 2028](https://www.apollo.com/wealth/insights-news/insights/daily-spark/us-ai-compute-to-more-than-quintuple-by-2028) · 68 points · [discussion](https://news.ycombinator.com/item?id=51078365)
- [Researchers use RH lean formalization to leap frog Qwens's math abilities](https://arxiv.org/abs/2612.32252) · 64 points · [discussion](https://news.ycombinator.com/item?id=51080492)
- [Running neural nets in Super Mario Bros. via arbitrary code execution](https://echo.ls/smb1-ace/) · 63 points · [discussion](https://news.ycombinator.com/item?id=51079811)
- [Nvidia's AI chips use 6–9% of world EUV capacity, up from 1% in 2023](https://epoch.ai/data-insights/nvidia-euv-capacity-share) · 305 points · [discussion](https://news.ycombinator.com/item?id=51073598)
- [Dedicated Cryptanalysis Safeguards for Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) · 160 points · [discussion](https://news.ycombinator.com/item?id=51074534)
- [Things AI won't do in 2027](https://arnoldkling.substack.com/p/25-things-ai-wont-do-in-2027) · 92 points · [discussion](https://news.ycombinator.com/item?id=51077159)
- [AI debt insurance cost surges to record level](https://www.ft.com/content/919bc3ef-13a5-41d0-8871-afe4666240de) · 91 points · [discussion](https://news.ycombinator.com/item?id=51077249)
- [Japan's word of the year is 'gyurareru', a term for losing your job to AI](https://www.nippon.com/en/articles/-/58275) · 169 points · [discussion](https://news.ycombinator.com/item?id=51072023)
- [Intel GPU D270: Software Ready for Evolving AI Models](https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/gpu-d270-frontier-ai-models.html) · 72 points · [discussion](https://news.ycombinator.com/item?id=51070459)
- [Ask HN: How Would AI Smell?](https://news.ycombinator.com/item?id=51069669) · 69 points

### Simon Willison's Weblog (3)

- [Publishing Git repos with a static site generator](https://simonwillison.net/2026/Dec/27/git-repos-static/)
- [Endings and Beginnings](https://simonwillison.net/2026/Dec/27/endings-and-beginnings/)
- [You Can't Force People to Fix Things: An Interview with Colin Percival](https://simonwillison.net/2026/Dec/27/hn-51072289/)

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 14 items |
| Lobsters | ✅ 4 items |
| Simon Willison's Weblog | ✅ 17 items |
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
