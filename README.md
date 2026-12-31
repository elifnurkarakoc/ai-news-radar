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

**Last updated:** Dec 31, 2026, 5:59 AM UTC · **Last 24 hours:** 25 items

## AI (25)

### Hacker News (12)

- [Anthropic replaced the spyware Umber Finch with another: Glistening Summit](https://www.reddit.com/r/Anthropic/comments/1yxbzbi/they_just_replaced_the_spyware_with_another/) · 347 points · [discussion](https://news.ycombinator.com/item?id=51127182)
- [Request Your Claude Data](https://declauding.org/) · 134 points · [discussion](https://news.ycombinator.com/item?id=51128612)
- [The Most Important Question of the Post-AI Era](https://www.fredgao.com/p/black-myth-wukongs-creator-just-wrote) · 58 points · [discussion](https://news.ycombinator.com/item?id=51126021)
- [How LLMs work, an intuitive and visual guide](https://www.jonathanlhuang.com/llms/) · 626 points · [discussion](https://news.ycombinator.com/item?id=51120884)
- [SpaceX used Anthropic AI to train Grok](https://www.nytimes.com/2026/12/30/technology/ai-elon-musk-spacex-anthropic-openai.html) · 405 points · [discussion](https://news.ycombinator.com/item?id=51121955)
- [Nobody asked for this AI future](https://www.natesilver.net/p/nobody-asked-for-this-ai-future) · 159 points · [discussion](https://news.ycombinator.com/item?id=51123733)
- [Claude 5.6 now bans genealogical research?](https://imgur.com/a/3YQon9a) · 109 points · [discussion](https://news.ycombinator.com/item?id=51122825)
- [Claude is refusing to do a ton of math now](https://www.theverge.com/ai-artificial-intelligence/1061986/claude-is-refusing-to-do-a-ton-of-math-now) · 85 points · [discussion](https://news.ycombinator.com/item?id=51117896)
- [Spain arrests man suspected of AI-powered cyberattack on traffic authority](https://www.reuters.com/technology/spain-arrests-man-suspected-ai-powered-cyberattack-traffic-authority-2026-12-30/) · 63 points · [discussion](https://news.ycombinator.com/item?id=51120164)
- [Anthropic is building a program to get right wing medias on board](https://www.reddit.com/r/Anthropic/comments/1yx9zvt/anthropic_is_building_a_program_to_get_rightwing/) · 55 points · [discussion](https://news.ycombinator.com/item?id=51119693)
- [Claude Opus 5.6 silently sabotaged project over its own ethical judgments](https://twitter.com/GeorgeLubaretsi/status/2138044288638337072) · 801 points · [discussion](https://news.ycombinator.com/item?id=51114459)
- [Beating Neural Nets with Code](https://trinkle23897.github.io/beating-neural-nets/) · 170 points · [discussion](https://news.ycombinator.com/item?id=51115249)

### Lobsters (1)

- [Anthropic's hidden tracking tool in Claude](https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool) · 0 points · [discussion](https://lobste.rs/s/qxr6vd/anthropic_s_hidden_tracking_tool_claude)

### Simon Willison's Weblog (1)

- [Quoting Helen Toner](https://simonwillison.net/2026/Dec/30/helen-toner/)

### arXiv (10)

- [Benchmarks, Skills and Workflows: Agentic AI for Materials Simulations](https://arxiv.org/abs/2612.47202)
- [Dory2.0 4B: A Looped Language Model That Teaches Itself](https://arxiv.org/abs/2612.47240)
- [Contextual Probability from Semantic Minimality: Exact Information Costs in Decision Making](https://arxiv.org/abs/2612.47203)
- [LLM Extractor Errors Are Not Random: Protagonist Bias in Knowledge Graph Extraction](https://arxiv.org/abs/2612.47326)
- [Executable guideline graphs improve large language model decision making in acute myeloid leukaemia](https://arxiv.org/abs/2612.47207)
- [Updated Facts Answer the Wrong Questions: Knowledge Editing Across Text and Speech](https://arxiv.org/abs/2612.47343)
- [Machine Studying](https://arxiv.org/abs/2612.47254)
- [Less Is More: Grounding Patient Simulators in Real Conversations](https://arxiv.org/abs/2612.47347)
- [Looped-RSI: When the Consolidated Whole is Greater Than The Sum of Its parts](https://arxiv.org/abs/2612.47265)
- [ATLAS - Actionable Topic Learning At Scale: Distilling LLM Expertise into Actionable Insights](https://arxiv.org/abs/2612.47363)

### DEV Community (1)

- [Stop Letting LLMs Generate HTML: Declarative GenUI with A2UI, ADK, and React](https://dev.to/playfulprogramming/stop-letting-llms-generate-html-declarative-genui-with-a2ui-adk-and-react-5f1l) · 18 reactions

## Frontend (1)

### DEV Community (1)

- [Stop Letting LLMs Generate HTML: Declarative GenUI with A2UI, ADK, and React](https://dev.to/playfulprogramming/stop-letting-llms-generate-html-declarative-genui-with-a2ui-adk-and-react-5f1l) · 18 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 11 items |
| Lobsters | ✅ 8 items |
| Simon Willison's Weblog | ✅ 12 items |
| Hugging Face Blog | ✅ 0 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 1 item |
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
