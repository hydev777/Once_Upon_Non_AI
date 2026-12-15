---
title: o1-preview, the first reasoning model
date: 2024-09-12
company: OpenAI
category: model
tier: 1
summary: OpenAI releases o1-preview and o1-mini, models that reason step by step before answering hard math, science and coding problems.
before:
  text: Chat models answered immediately and often stumbled on multi-step math, logic puzzles and hard algorithmic code.
  alt: The character after midnight, frustrated by a confident but wrong answer to a math proof, with books on the desk.
  scene:
    screen: chat
    lines: ["Prove this inequality", "(confident, but wrong)"]
    clock: "01:30"
    mood: tired
    props: [books, coffee]
after:
  text: Plus and Team users could let the model reason before answering, trading speed for accuracy on hard problems.
  alt: The character in the morning, amazed as the chat shows it thought for a while before giving a step-by-step solution.
  scene:
    screen: chat
    lines: ["Thought for 47 seconds", "Step 1. Rewrite as..."]
    clock: "10:45"
    mood: amazed
    props: [coffee]
sources:
  - https://openai.com/index/introducing-openai-o1-preview/
  - https://techcrunch.com/2024/09/12/openai-unveils-a-model-that-can-fact-check-itself/
---
OpenAI reported that its o1 reasoning model solved 83% of problems on a qualifying exam for the International Mathematical Olympiad, versus 13% for GPT-4o, and reached the 89th percentile on Codeforces. In the API, o1-preview cost $15 per million input tokens and $60 per million output tokens.
