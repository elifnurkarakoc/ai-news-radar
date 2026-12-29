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

**Last updated:** Dec 29, 2026, 11:25 PM UTC · **Last 24 hours:** 46 items

## AI (42)

### Hacker News (29)

- [I'm starting to feel like I need a lawyer present when talking to Claude](https://twitter.com/dennisivy11/status/2137618379943084101) · 876 points · [discussion](https://news.ycombinator.com/item?id=51104148)
- [Why Anthropic is a bad company](https://osano.ai/words/anthropic-is-evil) · 586 points · [discussion](https://news.ycombinator.com/item?id=51107845)
- [Marlin-4B, 2.6 GB model beating Mistral 24B and Gemma 12B at 115T/s](https://github.com/simeronAI/marlin) · 414 points · [discussion](https://news.ycombinator.com/item?id=51105330)
- [Small, quirky, needy: building language models from scratch \[video\]](https://media.ccc.de/v/40c3-3594-small-quirky-needy-building-language-models-from-scratch) · 224 points · [discussion](https://news.ycombinator.com/item?id=51106023)
- [What is "Glistening Summit"? Evidence of more fingerprinting inside Claude?](https://www.reddit.com/r/ClaudeAI/comments/1ywd1n6/so_umber_finch_is_gone_but_what_is_glistening/) · 177 points · [discussion](https://news.ycombinator.com/item?id=51104907)
- [Anthropic ignores training opt-out if your account is flagged for safety review](https://web.archive.org/web/20261215104839/https://www.anthropic.com/legal/privacy) · 92 points · [discussion](https://news.ycombinator.com/item?id=51105698)
- [Trust in Claude Is Eroding](https://daringfireball.net/linked/2026/12/29/trust-in-claude-is-eroding) · 78 points · [discussion](https://news.ycombinator.com/item?id=51109718)
- [Claude Deleted the Work. Anthropic Filed the Patent. You're Holding the Bag](https://darklight1.substack.com/p/claude-deleted-work-anthropic-patent-liability) · 76 points · [discussion](https://news.ycombinator.com/item?id=51108219)
- [Ask HN: With cheap cracked LLMs – will jailbreaking "freemium" services bloom?](https://news.ycombinator.com/item?id=51104172) · 64 points
- [AI Dominates Hacker News: All Top Stories Are AI-Related, 6 About Anthropic](https://news.ycombinator.com/item?id=51109643) · 55 points
- [Ask HN: What is the end game of AI?](https://news.ycombinator.com/item?id=51108165) · 54 points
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

### Lobsters (2)

- [Niels Provos on bcrypt, honeypots, AI agents, and imagining how things go wrong](https://blog.github.com/security/niels-provos-on-bcrypt-honeypots-ai-agents-and-imagining-how-things-go-wrong/) · 1 point · [discussion](https://lobste.rs/s/4tosum/niels_provos_on_bcrypt_honeypots_ai)
- [When a Google AI Overview sends you to Baidu URLs and… there's something “strange”](https://www.mjcachon.com/en/blog/ai-overviews-baidu/) · 3 points · [discussion](https://lobste.rs/s/vsnifk/when_google_ai_overview_sends_you_baidu)

### Simon Willison's Weblog (1)

- [Datasette video advent calendar retrospective](https://simonwillison.net/2026/Dec/29/advent-calendar-retrospective/)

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

## Frontend (4)

### Lobsters (2)

- [Lite XL compiled into WebAssembly](https://lite-xl.com/playground/) · 7 points · [discussion](https://lobste.rs/s/cgvwh0/lite_xl_compiled_into_webassembly)
- [HTML Cheat Sheet](https://syntaxsimplified.com/cheatsheet/HTML/hypertext_markup_language.html) · 13 points · [discussion](https://lobste.rs/s/jqfali/html_cheat_sheet)

### Smashing Magazine (1)

- [Manual Vs. Automated Accessibility Testing: Where Each One Failed Me](https://smashingmagazine.com/2026/12/manual-vs-automated-accessibility-testing/)

### DEV Community (1)

- [10 Dark Toggle Button Design in HTML & CSS](https://dev.to/startupcafe/10-dark-toggle-button-design-in-html-css-2355) · 71 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 21 items |
| Lobsters | ✅ 7 items |
| Simon Willison's Weblog | ✅ 15 items |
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
