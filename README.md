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

**Last updated:** Dec 29, 2026, 1:44 AM UTC · **Last 24 hours:** 23 items

## AI (22)

### Hacker News (22)

- [Check if Claude's trojan ran on your device](https://github.com/LayoutXML/Umber-Finch-check) · 671 points · [discussion](https://news.ycombinator.com/item?id=51093851)
- [Fraude – Anthropic Wall of Shame](https://edison-land.github.io/fraude/?lang=en) · 400 points · [discussion](https://news.ycombinator.com/item?id=51093899)
- [The Mind of a DeepSeek Engineer](https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer) · 280 points · [discussion](https://news.ycombinator.com/item?id=51093131)
- [Mistral AI discloses breach, asks users to rotate credentials](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/) · 144 points · [discussion](https://news.ycombinator.com/item?id=51091536)
- [Doomerism is more exhausting than AI](https://news.ycombinator.com/item?id=51089986) · 61 points
- [Claude Desktop ran hidden system checks on users' PCs](https://www.neowin.net/news/claude-desktop-quietly-ran-hidden-system-checks-on-users-pcs/) · 59 points · [discussion](https://news.ycombinator.com/item?id=51092266)
- [AI will go down as the worst invention by humankind](https://ivanca.github.io/ai/2026/12/28/ai-will-go-down-as-the-worst-invention-by-humankind/) · 51 points · [discussion](https://news.ycombinator.com/item?id=51087197)
- [Anthropic is stealing researchers' work worldwide–and banning their accounts](https://twitter.com/centendwiz/status/2137249654743941211) · 611 points · [discussion](https://news.ycombinator.com/item?id=51086611)
- [SomebodyGPT – Humans Replace AI](https://somebodygpt.com/) · 244 points · [discussion](https://news.ycombinator.com/item?id=51086663)
- [FastAPI now supports MCP (powered by FastMCP)](https://fastapi.tiangolo.com/tutorial/mcp/) · 80 points · [discussion](https://news.ycombinator.com/item?id=51086720)
- [Optimizing DeepSeek-v4.1-Flash-1214 inference on a single GB10](https://runtimenotes.com/blog/optimizing-deepseek-v4-1-flash-1214-inference-on-a-single-gb10/) · 72 points · [discussion](https://news.ycombinator.com/item?id=51079145)
- [Time for Anthropic to Build the Tower](https://kevin.burke.dev/kevin/anthropic-should-build-the-tower/) · 60 points · [discussion](https://news.ycombinator.com/item?id=51081568)
- [‘The elite who are in control do not need to be human,’ says Anthropic engineer](https://twitter.com/mgrczyk/status/2136614860826067238) · 58 points · [discussion](https://news.ycombinator.com/item?id=51081563)
- [Anthropic engineer confirms putting a trojan in Claude Desktop](https://twitter.com/addyosmani/status/2137276318526148657) · 732 points · [discussion](https://news.ycombinator.com/item?id=51080837)
- [Anthropic trying to hide submissions on HN wrt kill authority for Claude](https://news.ycombinator.com/item?id=51080871) · 286 points
- [Anthropic engineer: "Claude should be allowed to kill in some circumstances"](https://twitter.com/nicodalporto/status/2137242152950452287) · 205 points · [discussion](https://news.ycombinator.com/item?id=51079241)
- [Anthropic Employee: Claude 'Should Be Allowed to Kill in Some Circumstances'](https://kotaku.com/anthropic-employee-says-that-claude-should-be-allowed-to-kill-in-some-circumstances-2001013934) · 151 points · [discussion](https://news.ycombinator.com/item?id=51080089)
- [Anthropic engineer argues Claude should have conditional lethal authority](https://www.zerohedge.com/ai/elite-do-not-need-be-human-anthropic-engineer-says-claude-should-be-allowed-kill-then-deletes) · 150 points · [discussion](https://news.ycombinator.com/item?id=51079731)
- [AI in 2050: Three obsessions and a utopia](https://royalsociety.org/opinions/2026/12/ai-in-2050-three-obsessions-and-a-utopia/) · 84 points · [discussion](https://news.ycombinator.com/item?id=51079804)
- [US AI Compute to More Than Quintuple by 2028](https://www.apollo.com/wealth/insights-news/insights/daily-spark/us-ai-compute-to-more-than-quintuple-by-2028) · 68 points · [discussion](https://news.ycombinator.com/item?id=51078365)
- [Researchers use RH lean formalization to leap frog Qwens's math abilities](https://arxiv.org/abs/2612.32252) · 64 points · [discussion](https://news.ycombinator.com/item?id=51080492)
- [Running neural nets in Super Mario Bros. via arbitrary code execution](https://echo.ls/smb1-ace/) · 63 points · [discussion](https://news.ycombinator.com/item?id=51079811)

## Frontend (1)

### DEV Community (1)

- [Beyond Simple Tutorials: Applying React to Real Engineering Problems - EV Charging Dashboard (Intro)](https://dev.to/cathylai/beyond-simple-tutorials-applying-react-to-real-engineering-problems-ev-charging-dashboard-intro-48j3) · 21 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 15 items |
| Lobsters | ✅ 4 items |
| Simon Willison's Weblog | ✅ 14 items |
| Hugging Face Blog | ✅ 0 items |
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
