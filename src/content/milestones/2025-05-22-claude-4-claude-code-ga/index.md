---
title: "Claude 4 launches and Claude Code goes GA"
date: 2025-05-22
company: Anthropic
category: model
tier: 1
summary: "Anthropic releases Claude Opus 4 and Sonnet 4 for long agent tasks and makes Claude Code generally available."
before:
  text: "Claude Code was a limited research preview, and coding agents usually needed close supervision on long tasks."
  alt: "In the morning the person, focused, checks in on a single terminal agent every few minutes."
  scene:
    screen: agent-terminal
    lines: ["Claude Code (preview)", "check in every 10 min"]
    clock: "08:30"
    mood: focused
    props: [coffee]
    robots: 1
after:
  text: "Opus 4 and Sonnet 4 were built for long-running agent work, and Claude Code became generally available with VS Code and JetBrains integrations and background tasks through GitHub Actions."
  alt: "Late in the afternoon the same person relaxes beside a plant while agents keep working on a long task, with three robots on the desk."
  scene:
    screen: agents-grid
    lines: ["Claude Code in IDE + CI", "long task: still going", "tests: passing"]
    clock: "17:30"
    mood: relaxed
    props: [coffee, plant]
    robots: 3
sources:
  - https://www.anthropic.com/news/claude-4
  - https://techcrunch.com/2025/05/22/anthropics-new-claude-4-ai-models-can-reason-over-many-steps/
---
On SWE-bench, Opus 4 scored 72.5% and Sonnet 4 72.7%, reported by Anthropic. Anthropic also reported a customer's open-source refactor that ran on its own for 7 hours.
