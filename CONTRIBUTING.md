# Contributing

Thanks for helping keep this timeline honest and complete. Most contributions are a single new file.

## Add a milestone

1. Create a folder `src/content/milestones/<YYYY-MM-DD>-<short-slug>/` and an `index.md` inside it, using the template below.
2. Run `npm run build`. If anything is wrong, the error names the file and the field.
3. Check the page with `npm run dev`, then open a pull request. CI runs the same checks.

```yaml
---
title: ChatGPT launches
date: 2022-11-30            # the day the public could first see or use it
company: OpenAI
category: assistant         # assistant | model | coding | agent | media | open-weights | research | industry
tier: 1                     # 1 = featured with drawings, 2 = a row on the timeline
summary: "One line, at most 160 characters."
note: "Optional. Explain date ambiguity here, e.g. 'Announced Feb 6; public Mar 21.'"
before:
  text: "1–2 concrete sentences: how people did this the day before."
  alt: "Tier 1 only: one sentence describing the picture, for screen readers."
  scene:                    # tier 1 only: the drawing recipe (see below)
    screen: stackoverflow
    lines: ["How do I parse JSON?", "12 tabs open"]
    clock: "02:14"
    mood: tired
    props: [books, coffee, pizza]
after:
  text: "1–2 concrete sentences: what became possible."
  alt: "..."
  scene:
    screen: chat
    lines: ["fix my bug", "Here's why it fails..."]
    clock: "21:05"
    mood: relaxed
    props: [coffee]
sources:                    # at least one; the official announcement first
  - https://openai.com/index/chatgpt/
  - https://techcrunch.com/...
---
Optional: one short paragraph of extra detail. Any benchmark number must say "reported by <company>".
```

### Rules for content

- **Every claim needs a source.** Use the official announcement first, then an independent news article that confirms the date. Wikipedia can help you find sources, but don't cite it.
- **Dates** are when the public could first see or use the thing. If the announcement and general availability differ, use the earlier public date and explain in `note`.
- **Tier 1** is for changes most people or most developers actually felt. Everything else is tier 2. When unsure, choose tier 2.
- **No invented numbers.** If you can't find a source for a figure, leave it out.

### Add the Spanish text

The site is in English at `/` and in Spanish at `/es/`. Put the Spanish text in `index.es.md`, next to `index.md`, with only the fields that are words:

```yaml
---
title: "Lanzamiento de ChatGPT"
summary: "Una línea, de 200 caracteres como máximo."
note: "Solo si index.md tiene note."
before:
  text: "..."
  alt: "Solo si index.md tiene alt."
after:
  text: "..."
  alt: "..."
---
El párrafo opcional, traducido.
```

Keep product and company names as they are, and write "según <company>" for "reported by <company>". If a milestone has no `index.es.md`, the Spanish site shows its English text. Interface text (buttons, headings, labels) lives in `src/lib/i18n.ts`.

## Write a scene recipe

Every picture shows the same person at the same desk. Change what is on it to tell the story. The `/scenes` page shows every option, drawn.

| Field | Values |
|---|---|
| `screen` (required) | `off` `search` `stackoverflow` `docs` `ide` `autocomplete` `chat` `chat-image` `voice` `terminal` `agent-terminal` `agents-grid` `browser-agent` `report` `spreadsheet` `image-gen` `video` `music` `stock-chart` `science` `inbox` `code-review` |
| `lines` | Up to 3 strings of at most 28 characters, shown on the screen |
| `clock` (required) | `"HH:MM"`, 24-hour. Sets the wall clock and the window: night before 06:00 and from 20:00, dusk 06–08 and 17–20, day otherwise |
| `mood` (required) | `tired` `focused` `relaxed` `amazed` `worried` |
| `props` | Up to 4 of: `coffee` `books` `sticky-notes` `pizza` `phone` `second-monitor` `headphones` `plant` `newspaper` `medal` `money` |
| `headline` | Up to 30 characters, printed on the `newspaper` prop |
| `robots` | 0–6 small agent robots on top of the monitor |
| `device` | `monitor` (default) or `phone`, which draws the screen on a phone instead |

Tips:

- **Make before and after differ at a glance.** Change the screen, the mood or the clock. A 2 a.m. struggle next to a relaxed afternoon reads instantly.
- **Robots show how common agents are.** Use 0 until late 2024, 1 for early agents, 2–3 during 2025, and 4–6 for multi-agent work in 2026.
- **The calendar sets itself.** It shows the day before the milestone in "before" and the milestone day in "after".
- **`stock-chart` falls in red** when any line contains `-`, `↓` or a word like *falling*, *drop* or *crash*. Otherwise it rises in green.

### Use your own image instead

Put `before.webp` and/or `after.webp` (1600×1000, 16:10) in the milestone folder and add `image: ./before.webp` to that side. The image replaces the drawn scene, and Astro optimizes it at build time. Keep the `alt` text.

### Add a new screen or prop

1. Add the name to `SCREENS` or `PROPS` in `src/lib/vocab.ts`.
2. Draw it in `src/lib/scene/screens.ts` (each screen draws into a 320×200 box) or in `PROP_ART` in `src/lib/scene/scene.ts`. TypeScript will tell you if one is missing.
3. Run `npm test` (renders every screen, prop and mood) and look at `/scenes`.

## Fix or extend the numbers

`src/data/metrics.json` holds sourced data series. Every point needs a `date`, a plain-number `value` and its own `source`. When a source gives only a month, use the first day of the month and add a `note` that says so. Add `label_es` and `note_es` for the Spanish site; without them it shows the English.
