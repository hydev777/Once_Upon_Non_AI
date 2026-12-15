---
title: Gemini 1.5 Pro brings a 1M-token context window
date: 2024-02-15
company: Google
category: model
tier: 1
summary: Google previews a model that can read about an hour of video, 30,000 lines of code or 700,000 words in one prompt.
note: The 1M-token window launched as a private preview; the more widely available version had 128K tokens.
before:
  text: The largest context windows were around 200K tokens, so big codebases and long videos had to be chopped into chunks or searched piece by piece.
  alt: The character late at night, splitting a large codebase into chunks while a context-limit error shows on screen.
  scene:
    screen: ide
    lines: ["Chunk 1 of 14", "context limit exceeded"]
    clock: "23:40"
    mood: tired
    props: [sticky-notes, coffee]
after:
  text: Developers in the preview could load an entire codebase, several books or an hour of video into a single prompt and ask about all of it.
  alt: The character in the morning, amazed as a chat answers a question about an entire uploaded codebase.
  scene:
    screen: chat
    lines: ["codebase.zip (30k lines)", "Where is auth handled?", "In auth.ts, see line 212"]
    clock: "10:15"
    mood: amazed
    props: [coffee]
sources:
  - https://blog.google/innovation-and-ai/products/google-gemini-next-generation-model-february-2024/
  - https://techcrunch.com/2024/02/15/googles-new-gemini-model-can-analyze-an-hour-long-video-but-few-people-can-use-it/
---
Public preview on Google Cloud's Vertex AI followed in April 2024, and at Google I/O in May Google announced a private preview with 2 million tokens.
