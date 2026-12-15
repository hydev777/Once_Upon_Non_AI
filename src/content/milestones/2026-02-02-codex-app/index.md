---
title: OpenAI's Codex app runs coding agents in parallel
date: 2026-02-02
company: OpenAI
category: coding
tier: 1
summary: "A desktop command center lets developers run and supervise several Codex agents at once, each in its own thread and worktree."
note: "macOS at launch; the Windows version arrived on March 4, 2026."
before:
  text: "Developers used Codex one session at a time, in a terminal, an IDE extension or a web tab. OpenAI says more than one million developers used Codex in the month before the app launched."
  alt: "The character in the evening watching a single coding agent work in a terminal window and waiting for it to finish."
  scene:
    screen: agent-terminal
    lines: ["codex> fix failing tests", "working..."]
    clock: "20:30"
    mood: focused
    props: [coffee, headphones]
    robots: 4
after:
  text: "A developer could hand out several long-running tasks at once, each in its own git worktree, schedule recurring jobs with Automations, and review the diffs as they arrived."
  alt: "The same person leaning back while a grid of agent panels each works on a different task, with many small robots busy on the desk."
  scene:
    screen: agents-grid
    lines: ["Threads running", "Automation: nightly triage", "Diffs ready to review"]
    clock: "20:45"
    mood: amazed
    props: [coffee, second-monitor]
    robots: 6
sources:
  - https://openai.com/index/introducing-the-codex-app/
  - https://9to5mac.com/2026/02/02/openai-launches-codex-app-for-macos-here-are-the-details/
---
For a limited time the app was also open to ChatGPT Free and Go users, and OpenAI doubled Codex rate limits on paid plans.
