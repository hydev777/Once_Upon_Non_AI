---
title: GPT-6.3 Astra with Persistent mode
date: 2026-12-11
company: OpenAI
category: model
tier: 1
summary: GPT-6.3 Astra adds Persistent mode, letting one request run for up to 24 hours in Codex and the API, plus native audio and video.
before:
  text: Each request ran within one bounded reasoning session, and even at maximum effort the model stopped when that session ended.
  alt: Near midnight the tired person stares at an agent terminal that stopped with the task unfinished.
  scene:
    screen: agent-terminal
    lines: ["Reasoning: max effort", "Stopped: incomplete"]
    clock: "23:50"
    mood: tired
    props: [coffee, pizza]
    robots: 5
after:
  text: Persistent mode lets Astra keep working on a single problem for hours, up to 24 in the API beta, and the model now understands audio and video directly. It rolled out to Plus, Pro, Business, Edu and Enterprise users at an unchanged $8/$40.
  alt: In the morning the same person relaxes with coffee while six robot agents keep working on one long request.
  scene:
    screen: agents-grid
    lines: ["Persistent mode: on", "Still working...", "Up to 24h per request"]
    clock: "08:00"
    mood: relaxed
    props: [coffee, plant]
    robots: 6
sources:
  - https://openai.com/index/introducing-gpt-6-3-astra
  - https://www.macobserver.com/news/openai-releases-gpt-6-3-astra-with-new-persistent-mode-and-better-coding/
---
Reported by OpenAI: 78.5% on difficult math research problems in Persistent mode, against 67.3% at maximum effort, and 67.3% on Terminal-Bench 4.1, against 65.8% for Claude Fable 5.2.
