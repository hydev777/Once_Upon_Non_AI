---
title: "GitHub Copilot coding agent"
date: 2025-05-19
company: "GitHub / Microsoft"
category: coding
tier: 1
summary: "GitHub's Copilot coding agent takes an assigned issue, works in the background and opens a pull request for review."
before:
  text: "Copilot only worked while the developer sat in the editor, so every task still needed someone at the keyboard."
  alt: "In the morning the person, focused, works through a task in the editor with Copilot, surrounded by sticky notes."
  scene:
    screen: ide
    lines: ["Copilot: editor only"]
    clock: "09:00"
    mood: focused
    props: [coffee, sticky-notes]
    robots: 1
after:
  text: "Developers could assign a GitHub issue to Copilot; it runs in the background with GitHub Actions and submits its work as a draft pull request for review."
  alt: "The same person relaxes, reviewing a pull request that Copilot opened on its own, with three robots on the desk."
  scene:
    screen: code-review
    lines: ["Assignee: Copilot", "Draft PR opened", "Review requested"]
    clock: "09:40"
    mood: relaxed
    props: [coffee]
    robots: 3
sources:
  - https://github.blog/news-insights/product-news/github-copilot-meet-the-new-coding-agent/
  - https://www.theverge.com/news/669339/github-ai-coding-agent-fix-bugs
---
Announced at Microsoft Build 2025.
