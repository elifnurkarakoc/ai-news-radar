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

**Last updated:** Dec 29, 2026, 2:53 PM UTC · **Last 24 hours:** 39 items

## AI (34)

### Hacker News (24)

- [Removing a fraud prevention test from Claude](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude) · 916 points · [discussion](https://news.ycombinator.com/item?id=51097445)
- [Every "rogue AI" incident was prompted to go rogue](https://emeraldbook.org/news/dec-2526-2/) · 403 points · [discussion](https://news.ycombinator.com/item?id=51098769)
- [Sony updates PlayStation privacy policy with AI rules users can't opt out of](https://www.notebookcheck.net/New-PlayStation-Privacy-Policy-lets-Sony-train-AI-on-personal-data-with-no-opt-out.1488073.0.html) · 347 points · [discussion](https://news.ycombinator.com/item?id=51102198)
- [Anthropic removes Claude feature that silently scanned your devices](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner) · 282 points · [discussion](https://news.ycombinator.com/item?id=51101985)
- [Google says attacker copied Gemini 4 Hydrogen and Carbon code](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) · 178 points · [discussion](https://news.ycombinator.com/item?id=51104011)
- [AI is making everything sound the same](https://thereader.mitpress.mit.edu/ai-is-making-everything-sound-the-same/) · 143 points · [discussion](https://news.ycombinator.com/item?id=51099528)
- [American companies must protect 'open-weight' AI from regulatory capture](https://fortune.com/2026/12/26/open-weight-ai-regulatory-capture-trace-act-safe-ai-act/) · 89 points · [discussion](https://news.ycombinator.com/item?id=51096430)
- [Anthropic under fire for hoovering up metadata on Claude users](https://www.theregister.com/security/2026/12/28/anthropic-under-fire-for-hoovering-up-metadata-on-claude-users/5318502) · 64 points · [discussion](https://news.ycombinator.com/item?id=51099141)
- [Ask HN: Did Anthropic succeed in their quest to become the most hated company?](https://news.ycombinator.com/item?id=51100230) · 63 points
- [UK jobs being 'devoured' by AI](https://www.theguardian.com/technology/2026/dec/29/uk-jobs-being-devoured-by-ai-says-boss-of-recruitment-firm-reed) · 58 points · [discussion](https://news.ycombinator.com/item?id=51101734)
- [Anthropic has lost the plot](https://garymarcus.substack.com/p/anthropic-has-lost-the-plot) · 52 points · [discussion](https://news.ycombinator.com/item?id=51101800)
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

### arXiv (10)

- [ReBound: Readout-Aware Boundary Pruning for Efficient Mamba Prefill](https://arxiv.org/abs/2612.41482)
- [Accent Bias in Automatic Speech Recognition for South and Southeast Asian English Speakers](https://arxiv.org/abs/2612.41478)
- [Penelope Chess: Two Paths to Victory](https://arxiv.org/abs/2612.41516)
- [Compositional Gender Associations in Language Models](https://arxiv.org/abs/2612.41493)
- [An Exact Positivstellensatz Certificate, Equality Characterization, and Lean 4 Formal Proof of a Cyclic Inequality: A Case Study of Capability-Driven Upgrades to the DMVK Verification Kernel](https://arxiv.org/abs/2612.41536)
- [AutoResearch-SQL: Evaluating LLM Agents for Text-to-SQL Model Improvement](https://arxiv.org/abs/2612.41495)
- [AI Assisted Personalized Yoga - Challenges and Opportunities for Improving Holistic Individual and Public Health](https://arxiv.org/abs/2612.41541)
- [Learned Rhythmic Transport for Compact Persian Poetic Meter Recognition](https://arxiv.org/abs/2612.41526)
- [Multi-Level Ensemble Learning with Large Language Models for Systematic Literature Screening in Non-Alcoholic Fatty Liver Disease: A Bagging and Meta-Learning Framework](https://arxiv.org/abs/2612.41563)
- [TurkicLex: A Lexical Knowledge Graph for the Turkic Languages](https://arxiv.org/abs/2612.41561)

## Frontend (5)

### Lobsters (2)

- [Lite XL compiled into WebAssembly](https://lite-xl.com/playground/) · 7 points · [discussion](https://lobste.rs/s/cgvwh0/lite_xl_compiled_into_webassembly)
- [HTML Cheat Sheet](https://syntaxsimplified.com/cheatsheet/HTML/hypertext_markup_language.html) · 13 points · [discussion](https://lobste.rs/s/jqfali/html_cheat_sheet)

### Smashing Magazine (1)

- [Manual Vs. Automated Accessibility Testing: Where Each One Failed Me](https://smashingmagazine.com/2026/12/manual-vs-automated-accessibility-testing/)

### DEV Community (2)

- [10 Dark Toggle Button Design in HTML & CSS](https://dev.to/startupcafe/10-dark-toggle-button-design-in-html-css-2355) · 71 reactions
- [Beyond Simple Tutorials: Applying React to Real Engineering Problems - EV Charging Dashboard (Intro)](https://dev.to/cathylai/beyond-simple-tutorials-applying-react-to-real-engineering-problems-ev-charging-dashboard-intro-48j3) · 21 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 17 items |
| Lobsters | ✅ 4 items |
| Simon Willison's Weblog | ✅ 14 items |
| Hugging Face Blog | ✅ 0 items |
| arXiv | ✅ 10 items |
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
