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

**Last updated:** Dec 22, 2026, 1:51 PM UTC · **Last 24 hours:** 46 items

## AI (46)

### Hacker News (20)

- [Claude won't finish an XSS audit on my own website without “Defense Access”](https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27) · 1023 points · [discussion](https://news.ycombinator.com/item?id=51002442)
- [DeepSeek prices may be causing Anthropic to influence government regulations](https://mutable.cc/blog/deepseek-is-crushing-anthropic/) · 871 points · [discussion](https://news.ycombinator.com/item?id=51000839)
- [I'm canceling my Anthropic Max subscription](https://news.ycombinator.com/item?id=51002983) · 704 points
- [Ask HN: Where did you move to from Claude Code](https://news.ycombinator.com/item?id=51002896) · 640 points
- [Ask HN: Any way we could have an additional, non-AI frontpage?](https://news.ycombinator.com/item?id=51004044) · 630 points
- [Anthropic and Opus 5.6 safeguards block researching your own family tree](https://news.ycombinator.com/item?id=51000903) · 614 points
- [Sitting Congress members have ties to Anthropic](https://kevinnbass.github.io/anthropic-network-money-congress/) · 264 points · [discussion](https://news.ycombinator.com/item?id=51001448)
- [Show HN: Pi, Claude Code and OpenCode plugin that switches when you hit refusals](https://github.com/day50-dev/unrefuse) · 107 points · [discussion](https://news.ycombinator.com/item?id=51001491)
- [IACR Board Statement on AI and the Future of Open Cryptographic Research](https://iacr.org/policy/ai_statement.html) · 101 points · [discussion](https://news.ycombinator.com/item?id=50998800)
- [With models later than Claude 5.5, structured outputs might never match schema](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/output-that-never-matches) · 56 points · [discussion](https://news.ycombinator.com/item?id=51000342)
- [Anthropic Just Exposed the Whole AI Shitshow \[video\]](https://www.youtube.com/watch?v=-x8V1sE9WLc) · 51 points · [discussion](https://news.ycombinator.com/item?id=50996897)
- [I hope Anthropic don’t bring an end to our luck](https://simmsreeve.com/blog/lucky/) · 857 points · [discussion](https://news.ycombinator.com/item?id=50991352)
- [Claude sabotaged latest Strata release?](https://nitter.ip6arpa.uk/coldniko/status/2134318279757865235) · 394 points · [discussion](https://news.ycombinator.com/item?id=50994725)
- [GPT‑Ada helps physicists make progress on decades-old problems](https://openai.com/index/gpt-ada-physics/) · 320 points · [discussion](https://news.ycombinator.com/item?id=50990663)
- [Upload your agent logs to accelerate open-source LLM research](https://commontraces.org/) · 318 points · [discussion](https://news.ycombinator.com/item?id=50996047)
- [Claude Opus 5.6 and Claude Sonnet 5.6 System Card \[pdf\]](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf) · 175 points · [discussion](https://news.ycombinator.com/item?id=50995436)
- [Japan favoured by AI models when tested on open-ended cultural questions](https://www.cardiff.ac.uk/news/view/3127077-japan-favoured-by-ai-models-when-tested-on-thousands-of-open-ended-cultural-questions,-study-finds) · 67 points · [discussion](https://news.ycombinator.com/item?id=50993159)
- [To Anthropic: "Not a great way for paying back what you learned from others"](https://twitter.com/arthurmensch/status/2134902728568774739) · 814 points · [discussion](https://news.ycombinator.com/item?id=50988103)
- [OpenAI Voyager announced](https://openai.com/index/voyager/) · 142 points · [discussion](https://news.ycombinator.com/item?id=50990681)
- [Epic Games Prohibits AI Models to Train on Their Content](https://legal.epicgames.com/epicgames/tos/preview) · 59 points · [discussion](https://news.ycombinator.com/item?id=50988148)

### Lobsters (1)

- [Investigating Pangram's false positives and building my own AI detector](https://www.xda-developers.com/spent-three-months-investigating-pangram-building-own-ai-detector/) · 3 points · [discussion](https://lobste.rs/s/efuanp/investigating_pangram_s_false_positives)

### Simon Willison's Weblog (3)

- [Quoting Artificial Analysis](https://simonwillison.net/2026/Dec/21/artificial-analysis/)
- [Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you](https://simonwillison.net/2026/Dec/21/claude-5-6/)
- [Datasette Files (Datasette Advent Day 21)](https://simonwillison.net/2026/Dec/21/datasette-files/)

### Hugging Face Blog (2)

- [Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters](https://huggingface.co/blog/LiquidAI/lfm3-dflash2)
- [From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano](https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck)

### arXiv (20)

- [AI-resistance of materials science: the ch\\^ateau fort in the AI era](https://arxiv.org/abs/2612.31364)
- [Automating a Systematic Review of Large Language Models in Ophthalmology Using LLM Agents](https://arxiv.org/abs/2612.31549)
- [Better Reviews, Busier Area Chairs: Why a Little Human Judgment Matters in AI-Assisted Review](https://arxiv.org/abs/2612.31382)
- [Search-Budget Parity Auditing for AutoResearch in Recommender Systems](https://arxiv.org/abs/2612.31572)
- [DeskEval-Slides: A Production-Aligned, Fine-Grained Benchmark for AI Presentation Generation](https://arxiv.org/abs/2612.31455)
- [Models Quote, Code Verifies, Humans Judge: Lessons for AI-Assisted Peer Review](https://arxiv.org/abs/2612.31590)
- [AI Harms: Taxonomy, Dataset and Real-World Map](https://arxiv.org/abs/2612.31466)
- [A Problem-Level View of Perturbation Robustness Prediction in Reasoning Models](https://arxiv.org/abs/2612.31614)
- [Directed open-endedness: a framework for inhabitable stories](https://arxiv.org/abs/2612.31511)
- [Scaling Up While Scaling Down: Enabling Coordination for Teams of Smaller Open-Weight Agents](https://arxiv.org/abs/2612.31619)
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

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 19 items |
| Lobsters | ✅ 2 items |
| Simon Willison's Weblog | ✅ 28 items |
| Hugging Face Blog | ✅ 11 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 1 item |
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
