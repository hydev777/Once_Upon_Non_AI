---
title: Gemini 4 Argon
date: 2026-09-30
company: Google DeepMind
category: model
tier: 1
summary: Google announces Gemini 4 Argon, a frontier model with a 1M-token output limit, released first to vetted cyber defenders.
note: Announced Sep 30 for vetted cyber defenders in the Fairwind Program. A later localized Google post, apparently dated Oct 13, says it became available to developers and AI Pro/Ultra subscribers.
before:
  text: Gemini could write at most 64K tokens in a single answer, so long outputs got cut off.
  alt: In the afternoon the person frowns at a long answer that stops in the middle.
  scene:
    screen: ide
    lines: ["Max output: 64K tokens", "...response truncated"]
    clock: "16:40"
    mood: worried
    props: [second-monitor]
    robots: 5
after:
  text: Argon raised the output limit to 1M tokens and set new highs on long software-engineering tasks. Cyber defenders got it first, with paid API users and AI Ultra subscribers next.
  alt: In the morning the same person, amazed, reads Google's Gemini 4 Argon announcement.
  scene:
    screen: report
    lines: ["Gemini 4 Argon announced", "Output limit: 1M tokens"]
    clock: "09:30"
    mood: amazed
    props: [second-monitor, coffee]
    robots: 5
sources:
  - https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/
  - https://siliconangle.com/2026/09/30/googles-new-frontier-ai-model-gemini-4-argon-goes-to-cybersecurity-defenders-first/
---
Reported by Google: 77.9% on DeepSWE v1.1 and 51.3% on AutomationBench. The introductory API price is $2/$10 per million tokens, rising later to $4/$20.
