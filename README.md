# Once Upon a Non‑AI World

**[🌐 Visit the website](https://www.onceuponnonai.org/)**

**How did the world look the day before each big AI change, and the day after?**

An open-source, illustrated timeline of AI from the launch of ChatGPT (30 Nov 2022) to today. Every milestone shows the same person at the same desk, the day before and the day after, so you can drag a slider and *see* how fast things moved. You can also open any month, for example `/world/2026-01`, and see what existed then, what the numbers looked like, and what hadn't been invented yet.

- **222 milestones**: 79 featured with before/after drawings, 143 notable releases in between.
- **8 sourced data series**: ChatGPT users, METR task length, Stack Overflow questions, price of GPT‑4‑level AI, and more.
- **Every milestone links to its sources.** Benchmark numbers are as reported by the companies unless the text says otherwise.

## Run it locally

Needs Node 22.18 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # unit tests for the date logic and the drawings
npm run build    # validates every milestone file, then builds the static site into dist/
```

## Deploy

It is a static Astro site with no server, database or environment variables. On [Vercel](https://vercel.com/new), import the GitHub repository and accept the defaults: Vercel detects Astro, runs `npm run build` and serves `dist/`.

"The world now" is the build month, so the site needs a rebuild at least once a month to roll over. Any merged pull request does that. You can also add a [Vercel deploy hook](https://vercel.com/docs/deploy-hooks) called from a scheduled job.

## How it is built

| Path | What it holds |
|---|---|
| `src/content/milestones/<date>-<slug>/index.md` | One milestone per folder: dates, before/after text, the scene recipe for each drawing, sources |
| `src/content.config.ts` | The schema. A milestone with a typo, a missing source or an unknown prop fails the build |
| `src/data/metrics.json` | The data series behind "How fast, in numbers" and each month's numbers |
| `src/lib/scene/` | The drawing code: the room, the person, 22 screens and 11 props, written as SVG |
| `src/lib/timeline.ts` | Date logic: what existed in a given month, gaps between milestones, quarterly counts. All in UTC |
| `src/pages/` | Home timeline, `/milestones/<id>`, `/world/<yyyy-mm>`, `/scenes` (the drawing gallery), `/art/<name>.svg` |
| `docs/research.md` | The research behind the content: method, a summary of each period, the numbers, known gaps |

## Contributing

Adding a milestone means adding one Markdown file. No drawing skills are needed: each picture is a short recipe, and you can preview every option on `/scenes`. See [CONTRIBUTING.md](CONTRIBUTING.md).

### Help wanted

The research ran out of search budget in a few areas. These are the best places to start:

- **Robotics**: nothing yet in any period.
- **Video, image and world models, July–December 2026**: Veo, Sora, Kling, Runway.
- **Coding tools, second half of 2026**: Codex, Antigravity, Gemini CLI and Devin releases.
- **More stories from outside the tech industry**: how AI changed jobs, schools and science.
- **Better art**: any picture can be replaced with your own image (see CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
