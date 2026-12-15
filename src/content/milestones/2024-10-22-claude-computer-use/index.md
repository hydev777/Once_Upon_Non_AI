---
title: Claude computer use
date: 2024-10-22
company: Anthropic
category: agent
tier: 1
summary: Anthropic's upgraded Claude 3.5 Sonnet can operate a computer from screenshots, moving the cursor, clicking and typing.
note: Released as a public beta in the API; Anthropic described it as slow and often error-prone at first.
before:
  text: Automating work in desktop or web apps needed brittle scripts or app-specific APIs written for each tool.
  alt: The character in the late afternoon, copying spreadsheet rows into a web form one by one.
  scene:
    screen: spreadsheet
    lines: ["Copy row 1 of 300", "Paste into web form"]
    clock: "17:30"
    mood: tired
    props: [coffee, sticky-notes]
after:
  text: Developers could build agents that look at the screen and use any app the way a person does, through the API, Amazon Bedrock or Google Vertex AI.
  alt: The character watching a small robot on the desk as an AI fills in the web form by itself on screen.
  scene:
    screen: browser-agent
    lines: ["Claude is clicking Submit", "Form 2 of 300 done"]
    clock: "10:30"
    mood: amazed
    props: [coffee]
    robots: 1
sources:
  - https://www.anthropic.com/news/3-5-models-and-computer-use
  - https://techcrunch.com/2024/10/22/anthropics-new-ai-can-control-your-pc/
---
Anthropic reported 49.0% on SWE-bench Verified for the upgraded Claude 3.5 Sonnet and 14.9% on OSWorld screenshot-only tasks. Claude 3.5 Haiku was announced the same day.
