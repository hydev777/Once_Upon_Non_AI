---
title: TypeSafe Jev, a model that decides instead of writing
date: 2026-09-15
company: TypeSafe AI
category: model
tier: 1
summary: TypeSafe AI releases Jev in early access, a "System One" model that returns typed decisions with calibrated probabilities instead of text.
note: TypeSafe's launch post is dated Sep 15; press coverage ran Sep 16 and says the company emerged the day before.
before:
  text: Software that needed a quick yes-or-no from AI had to call a chat model, wait for free text, then parse and check the reply before it could act.
  alt: A tired developer at 1:40 a.m. stares at a terminal where a chat model's wordy answer failed to parse, with sticky notes and coffee beside the keyboard.
  scene:
    screen: terminal
    lines: ["llm: 'Probably yes, but...'", "parse error: not JSON", "retry 3 of 3"]
    clock: "01:40"
    mood: tired
    props: [coffee, sticky-notes]
    robots: 4
after:
  text: Jev returned typed answers with a probability for each choice in 70–500 ms, as reported by TypeSafe, so code could act on confident cases and send unsure ones to a person.
  alt: A relaxed developer in the afternoon watches a terminal list typed decisions with probabilities, the confident ones approved automatically and the unsure one sent to a human.
  scene:
    screen: terminal
    lines: ["approve  p=0.97 -> auto", "review   p=0.52 -> human", "typed, nothing to parse"]
    clock: "15:10"
    mood: relaxed
    props: [coffee, plant]
    robots: 5
sources:
  - https://typesafe.ai/blog/introducing-system-one-models-and-jev
  - https://siliconangle.com/2026/09/16/typesafe-ai-exits-stealth-with-40m-to-build-ai-for-use-by-software/
  - https://github.com/nassim-arifette/jevgrep
---
TypeSafe reports input at $0.042 per million tokens with free output. The company launched with a $40M seed round led by DCVC. Developers later wrapped Jev in plugins for coding agents such as Claude Code, for jobs like finding code by describing what it does.
