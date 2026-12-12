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

**Last updated:** Dec 12, 2026, 9:57 PM UTC · **Last 24 hours:** 27 items

## AI (25)

### Hacker News (14)

- [Search smuggling: AI rigs its research to prove its point](https://www.danshapiro.com/blog/2026/12/search-smuggling/) · 662 points · [discussion](https://news.ycombinator.com/item?id=50863065)
- [Show HN: AI Era: an open timeline of artificial intelligence since 1700](https://eraofai.org/) · 95 points · [discussion](https://news.ycombinator.com/item?id=50861666)
- [Ask HN: Why doesn't Anthropic ship a software factory?](https://news.ycombinator.com/item?id=50859956) · 73 points
- [AI is about to bestow income inequality we've never seen before](https://www.theguardian.com/technology/2026/dec/11/ai-income-inequality-economy) · 66 points · [discussion](https://news.ycombinator.com/item?id=50860283)
- [Anthropic employees using newfound wealth to build sprawling doomsday compounds](https://www.the-express.com/news/us-news/221359/anthropic-employees-wealth-doomsday-compounds) · 53 points · [discussion](https://news.ycombinator.com/item?id=50868206)
- [Dario Amodei wants to destroy open LLMs through the TRACE Act?](https://impidev.substack.com/p/anthropic-ceo-dario-amodei-wants) · 1910 points · [discussion](https://news.ycombinator.com/item?id=50852005)
- [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) · 1285 points · [discussion](https://news.ycombinator.com/item?id=50857431)
- [OpenFace – A permanent archive for open-source AI models](https://openface.co/) · 941 points · [discussion](https://news.ycombinator.com/item?id=50850418)
- [Claude suspected I was removing DRM from Kindle books I own and shut itself down](https://twitter.com/jcenters/status/2131159012800626885) · 405 points · [discussion](https://news.ycombinator.com/item?id=50855390)
- [GPT-6.3 Astra is 1 point behind Claude Fable 5.2 at ~4x lower cost per task](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) · 344 points · [discussion](https://news.ycombinator.com/item?id=50859326)
- [Evolution strategies at scale: LLM fine-tuning beyond reinforcement learning](https://arxiv.org/abs/2509.24372) · 194 points · [discussion](https://news.ycombinator.com/item?id=50855968)
- [Ask HN: Technical books for learning AI?](https://news.ycombinator.com/item?id=50854831) · 171 points
- [Updating the alignment and AI R&D risk assessments from our August Risk Report](https://www.anthropic.com/news/risk-report-updates) · 122 points · [discussion](https://news.ycombinator.com/item?id=50850547)
- [TensorFlow Enters Maintenance Mode](https://developers.googleblog.com/whats-new-in-tensorflow-222/) · 62 points · [discussion](https://news.ycombinator.com/item?id=50860741)

### Lobsters (1)

- [Why Agentic Coding Feels More Draining Than Manual Coding](https://research.google/pubs/why-agentic-coding-feels-more-draining-than-manual-coding/) · 0 points · [discussion](https://lobste.rs/s/fvxrwl/why_agentic_coding_feels_more_draining)

### Simon Willison's Weblog (3)

- [Adding GraphQL support to Datasette, and assembling queries with Datasette Agent (Advent Day 11)](https://simonwillison.net/2026/Dec/11/adding-graphql-support-to-datasette/)
- [GPT-6.3 Astra](https://simonwillison.net/2026/Dec/11/gpt-63-astra/)
- [datasette-graphql 3.2a0](https://simonwillison.net/2026/Dec/11/datasette-graphql/)

### Hugging Face Blog (2)

- [Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?](https://huggingface.co/blog/training-swarms-part-2)
- [Petabyte-scale streaming copy from Amazon S3 to Hugging Face Buckets](https://huggingface.co/blog/hf-s3ream)

### arXiv (5)

- [AI Goes Mainstream: The Scaling Era and the Rise of Generative AI](https://arxiv.org/abs/2612.15820)
- [VeriTune: Synthesis-Driven Preference Alignment for LLM-Based RTL Code Generation](https://arxiv.org/abs/2612.15841)
- [Personal Agent Market with Verification](https://arxiv.org/abs/2612.15861)
- [Beyond Debate Collapse: Evidential Aggregation in Multi-Agent Debate under Epistemic Uncertainty](https://arxiv.org/abs/2612.15896)
- [Agentic Skill Attribution via Causal Graph Discovery](https://arxiv.org/abs/2612.15898)

## Frontend (2)

### Smashing Magazine (1)

- [The Secret Of Tomorrow: Moving Beyond Flat Design To Interactive Experiences](https://smashingmagazine.com/2026/12/moving-beyond-flat-design-interactive-experiences/)

### DEV Community (1)

- [My two DEV badges won’t stop fighting 🥺 Which one is YOUR favourite?](https://dev.to/akhourianmolkumar/my-two-dev-badges-wont-stop-fighting-which-one-is-your-favourite-1g3k) · 55 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 6 items |
| Lobsters | ✅ 5 items |
| Simon Willison's Weblog | ✅ 25 items |
| Hugging Face Blog | ✅ 13 items |
| arXiv | ✅ 10 items |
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
