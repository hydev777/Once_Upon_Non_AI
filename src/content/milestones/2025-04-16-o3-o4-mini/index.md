---
title: "o3 and o4-mini use tools while they think"
date: 2025-04-16
company: OpenAI
category: model
tier: 1
summary: "OpenAI's o3 and o4-mini are the first reasoning models that can use every ChatGPT tool while they think."
before:
  text: "OpenAI's reasoning models thought in text only and could not search the web or run code in the middle of their reasoning."
  alt: "The person, focused, waits on a reasoning model that cannot browse or use tools, with books open for reference."
  scene:
    screen: chat
    lines: ["Thinking...", "(no web, no tools)"]
    clock: "13:00"
    mood: focused
    props: [coffee, books]
    robots: 1
after:
  text: "o3 and o4-mini could search the web, run Python, analyze files and images and generate images as part of their reasoning, all in one answer."
  alt: "Moments later the same person, amazed, watches the model search the web, run code and zoom into an image on its own."
  scene:
    screen: chat
    lines: ["Searching the web...", "Running Python...", "Zooming into image..."]
    clock: "13:02"
    mood: amazed
    props: [coffee]
    robots: 1
sources:
  - https://openai.com/index/introducing-o3-and-o4-mini/
  - https://techcrunch.com/2025/04/16/openai-launches-a-pair-of-ai-reasoning-models-o3-and-o4-mini/
---
On SWE-bench Verified, o3 scored 69.1% and o4-mini 68.1%, reported by OpenAI.
