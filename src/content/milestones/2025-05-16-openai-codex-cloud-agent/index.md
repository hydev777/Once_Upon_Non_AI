---
title: "Codex cloud agent arrives in ChatGPT"
date: 2025-05-16
company: OpenAI
category: coding
tier: 1
summary: "OpenAI launches Codex in ChatGPT, a cloud coding agent that works on many tasks in parallel and proposes pull requests."
before:
  text: "Coding agents ran on the developer's own machine, one task at a time, and needed watching."
  alt: "The person, tired, waits on a single terminal agent working through one task, with one small robot on the desk."
  scene:
    screen: agent-terminal
    lines: ["one task at a time", "waiting for agent..."]
    clock: "10:00"
    mood: tired
    props: [coffee]
    robots: 1
after:
  text: "Codex, powered by codex-1, a version of o3, works on many tasks in parallel, each in its own cloud sandbox loaded with the repo, and proposes pull requests for review."
  alt: "The same person relaxes, phone in hand, as a grid of cloud agents reports pull requests ready, with three robots on the desk."
  scene:
    screen: agents-grid
    lines: ["task 1: PR ready", "task 2: tests pass", "task 3: running"]
    clock: "10:30"
    mood: relaxed
    props: [coffee, phone]
    robots: 3
sources:
  - https://openai.com/index/introducing-codex/
  - https://techcrunch.com/2025/05/16/openai-launches-codex-an-ai-coding-agent-in-chatgpt/
---
Launched as a research preview for ChatGPT Pro, Team and Enterprise users first.
