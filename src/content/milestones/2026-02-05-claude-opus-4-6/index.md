---
title: Claude Opus 4.6 adds agent teams and 1M context
date: 2026-02-05
company: Anthropic
category: model
tier: 1
summary: "Anthropic's flagship gets a 1M-token context in beta, agent teams in Claude Code and adaptive thinking, at the same price."
before:
  text: "Claude Opus 4.5 was Anthropic's top model, and in Claude Code one agent worked through a job while the developer waited. METR measured Opus 4.5's 50% time horizon at about 320 minutes."
  alt: "The character in the evening watching one agent slowly read through a large codebase in a terminal."
  scene:
    screen: agent-terminal
    lines: ["claude> refactor auth", "reading files..."]
    clock: "19:00"
    mood: focused
    props: [coffee, books]
    robots: 4
after:
  text: "Developers could give Opus a 1M-token context in beta, and Claude Code users could launch agent teams that split a job and coordinate in parallel. METR later estimated its 50% time horizon at about 14.5 hours, with a very wide margin of error."
  alt: "The same person amazed as a team of agents divides the refactor between them on a grid of panels, with many small robots on the desk."
  scene:
    screen: agents-grid
    lines: ["Agent team started", "auth / api / tests / docs"]
    clock: "19:20"
    mood: amazed
    props: [coffee, second-monitor]
    robots: 6
sources:
  - https://www.anthropic.com/news/claude-opus-4-6
  - https://9to5mac.com/2026/02/05/anthropic-reveals-new-opus-4-6-model-with-more-autonomy-and-better-focus/
---
Opus 4.6 scored 81.42% on SWE-bench Verified with a prompt modification, reported by Anthropic. Its 50% time horizon of about 14.5 hours (95% CI 6 to 98 hours) was reported by METR, against about 320 minutes for Opus 4.5. The price stayed at $5 input and $25 output per million tokens.
