---
title: Claude Code 2.0 and the Claude Agent SDK
date: 2025-09-29
company: Anthropic
category: coding
tier: 1
summary: "Claude Code gets a VS Code extension, checkpoints to undo edits, and its engine opens up as the Claude Agent SDK."
before:
  text: "Claude Code ran only in the terminal, and undoing its edits meant digging through git by hand."
  alt: "Close to midnight a worried person searches git history in a terminal, trying to find which commit broke things."
  scene:
    screen: terminal
    lines: ["git reset --hard?", "Which commit was it?"]
    clock: "23:50"
    mood: worried
    props: [coffee, pizza]
    robots: 2
after:
  text: "Claude Code gained a native VS Code extension and checkpoints to rewind edits instantly, and developers could build their own agents on the Claude Agent SDK."
  alt: "In the afternoon the same person, relaxed with headphones, rewinds an agent's change with one command while agents keep working."
  scene:
    screen: agent-terminal
    lines: ["/rewind", "Checkpoint restored", "Agent SDK installed"]
    clock: "15:20"
    mood: relaxed
    props: [coffee, headphones]
    robots: 3
sources:
  - https://www.anthropic.com/news/enabling-claude-code-to-work-more-autonomously
  - https://www.deeplearning.ai/the-batch/anthropic-launches-claude-sonnet-4-5-and-claude-agent-sdk-overhauls-claude-code-for-developers
---
The Claude Agent SDK is the renamed Claude Code SDK, released with Claude Sonnet 4.5.
