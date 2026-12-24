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

**Last updated:** Dec 24, 2026, 10:44 PM UTC · **Last 24 hours:** 38 items

## AI (33)

### Hacker News (22)

- [OpenAI Codex now refuses to compose original music via MIDI, notation, and code](https://github.com/openai/codex/issues/70477) · 372 points · [discussion](https://news.ycombinator.com/item?id=51042083)
- [OpenAI has banned composing music in Codex](https://www.reddit.com/r/codex/s/Tgrc4tzo4a) · 337 points · [discussion](https://news.ycombinator.com/item?id=51036911)
- [Ask HN: Is leasing Apple Studio M5 Ultra 256GB RAM the best AI subscription?](https://news.ycombinator.com/item?id=51039208) · 118 points
- [Anthropic took $265.62, locked my account 48h later, and refused any refund \[pdf\]](https://rockdesk.io/Evidence_Packet_TS-01a2a3d0.pdf) · 61 points · [discussion](https://news.ycombinator.com/item?id=51043481)
- [Meta Has Created a Circular Dead Internet of AI Advertising Hell](https://www.404media.co/meta-has-created-a-circular-dead-internet-of-ai-advertising-hell/) · 50 points · [discussion](https://news.ycombinator.com/item?id=51040212)
- [Jensen Huang says Nvidia will now be a frontier AI model company](https://vectorwire.ai/article/jensen-huang-says-nvidia-will-now-be-a-frontier-ai-model-company-9abdda) · 281 points · [discussion](https://news.ycombinator.com/item?id=51036170)
- [Did OpenAI just ban Codex from composing music through code?](https://www.reddit.com/r/codex/comments/1ysbqke/did_openai_just_ban_codex_from_composing_music/) · 139 points · [discussion](https://news.ycombinator.com/item?id=51033607)
- [Tell HN: You can't use Claude to improve your SaaS security](https://news.ycombinator.com/item?id=51028412) · 55 points
- [Nvidia Nemotron Dory2.0 4B: looped 4B competitive with Gemma 4 26B, Qwen 3.6 35B](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF) · 89 points · [discussion](https://news.ycombinator.com/item?id=51031390)
- [Claude 5.6 kills guaranteed JSON outputs and bills you when it fails](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html) · 564 points · [discussion](https://news.ycombinator.com/item?id=51022703)
- [Show HN: Inferrax – Rust and Metal 4.1 LLM engine running 95B MoE in 23 GiB](https://github.com/erfanzar/inferrex) · 287 points · [discussion](https://news.ycombinator.com/item?id=51022963)
- [Show HN: Tracking HN sentiment on AI labs and their models](https://www.adriankrebs.ch/hn-lab-sentiment/) · 283 points · [discussion](https://news.ycombinator.com/item?id=51026332)
- [Tell HN: OpenAI is nerfing their models too, even with Daybreak](https://news.ycombinator.com/item?id=51027707) · 234 points
- [Tell HN: Anthropic doesn't need you forever](https://news.ycombinator.com/item?id=51025030) · 231 points
- [The great AI freakout is coming](https://www.fortressofdoors.com/the-great-ai-freakout-is-coming/) · 164 points · [discussion](https://news.ycombinator.com/item?id=51022760)
- [Auditors Got a Peek Inside Anthropic. They Came Away Spooked](https://www.theatlantic.com/technology/2026/12/metr-anthropic-audit/689943/) · 127 points · [discussion](https://news.ycombinator.com/item?id=51027369)
- [Making sense of Anthropic's crypto dump](https://symbolic.software/blog/2026-12-23-anthropic-crypto-dump/) · 108 points · [discussion](https://news.ycombinator.com/item?id=51022452)
- [OpenAI also becomes unusable – what next?](https://news.ycombinator.com/item?id=51025085) · 90 points
- [Firecracker vs. GVisor for AI Agent Sandboxes](https://e2b.dev/resources/firecracker-vs-gvisor-for-ai-agent-sandboxes) · 79 points · [discussion](https://news.ycombinator.com/item?id=51028083)
- [No human or AI has collected our security bounty yet](https://blog.okturtles.org/2026/12/chelonia-bounty/) · 62 points · [discussion](https://news.ycombinator.com/item?id=51026753)
- [Anthropic's "shadow company" of AI agents](https://the-decoder.com/anthropics-shadow-company-of-ai-agents-shows-just-how-weird-the-future-of-work-could-get/) · 62 points · [discussion](https://news.ycombinator.com/item?id=51028795)
- [Is the booming of 2nd hand GPU market a sign that AI demand is stalling?](https://gpumart.com/listings) · 57 points · [discussion](https://news.ycombinator.com/item?id=51027798)

### Simon Willison's Weblog (1)

- [Datasette Edit (Datasette Advent Day 23)](https://simonwillison.net/2026/Dec/23/datasette-edit/)

### arXiv (10)

- [(Why) Are AI Models Dishonest?](https://arxiv.org/abs/2612.37768)
- [Decision Assistants](https://arxiv.org/abs/2612.37771)
- [Production Engineering Benchmark (PEB): Grading AI Agents on Live Production Systems](https://arxiv.org/abs/2612.37838)
- [Evaluating Language Instruction Adherence in Open-Weight LLMs for Indic Languages](https://arxiv.org/abs/2612.37846)
- [The Narrative Supply Chain: Scoping Behavioral Safety Evidence Across LLM Training, Distillation, and Deployment Handoffs](https://arxiv.org/abs/2612.37840)
- [Generating Data for Evidence-Grounded Scientific Question Answering](https://arxiv.org/abs/2612.37856)
- [MathStack-DE: A Natural-Language and Symbolic Mathematics Corpus with Executable Grading](https://arxiv.org/abs/2612.37875)
- [HausaPref: Toward LLM Alignment in Hausa with a Native-Speaker Preference Dataset](https://arxiv.org/abs/2612.37883)
- [Rethinking Abstraction in AI](https://arxiv.org/abs/2612.37879)
- [Efficient Assertion Judgment Needs More than a Good Detector: A Measurement Audit of Budget-Constrained Agentic Verification](https://arxiv.org/abs/2612.37895)

## Frontend (5)

### Lobsters (1)

- [Rendering HTML with SXML and GNU Guile (2015)](https://dthompson.dev/posts/rendering-html-with-sxml-and-gnu-guile.html) · 2 points · [discussion](https://lobste.rs/s/re3mmm/rendering_html_with_sxml_gnu_guile_2015)

### DEV Community (4)

- [42 CSS ART🤩](https://dev.to/startupcafe/50-css-art-11fb) · 41 reactions
- [is-kit Reached 300 Stars ⭐🎉 100+ Stars in Just One Month?!](https://dev.to/necoz/is-kit-reached-300-stars-100-stars-in-just-one-month-31oe) · 43 reactions
- [Show DEV: Forxé Cozy Cabin (PART 5) — Full-Page `/gift` Snowglobe & Christmas Card Studio 🎄🎁](https://dev.to/necoz/show-dev-forxe-cozy-cabin-part-5-full-page-gift-snowglobe-christmas-card-studio-40jn) · 36 reactions
- [React ref is null but the element is in the DOM?](https://dev.to/shubhradev/react-ref-is-null-but-the-element-is-in-the-dom-110p) · 33 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 8 items |
| Lobsters | ✅ 3 items |
| Simon Willison's Weblog | ✅ 21 items |
| Hugging Face Blog | ✅ 3 items |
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
