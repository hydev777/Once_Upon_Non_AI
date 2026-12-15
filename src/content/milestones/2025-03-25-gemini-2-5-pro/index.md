---
title: "Gemini 2.5 Pro debuts at #1"
date: 2025-03-25
company: Google DeepMind
category: model
tier: 1
summary: "Google's Gemini 2.5 Pro, a thinking model with a 1M-token context window, debuts at #1 on LMArena by a wide margin."
note: "Experimental release Mar 25; generally available Jun 17."
before:
  text: "Google was seen as trailing OpenAI and Anthropic at the frontier, and top reasoning models could not take in a whole codebase or book at once."
  alt: "The person looks worried at a chat window warning that the context limit has been reached, with books and sticky notes piled up."
  scene:
    screen: chat
    lines: ["Context limit reached"]
    clock: "11:00"
    mood: worried
    props: [books, sticky-notes]
    robots: 1
after:
  text: "Developers could give Gemini 2.5 Pro, the new leader on LMArena, up to 1M tokens at once and try it in Google AI Studio and the Gemini app."
  alt: "The same person, amazed, uploads an entire code repository into one chat and gets an answer."
  scene:
    screen: chat
    lines: ["Uploaded: whole repo", "1M-token context", "#1 on LMArena"]
    clock: "11:20"
    mood: amazed
    props: [coffee]
    robots: 1
sources:
  - https://blog.google/technology/google-deepmind/gemini-model-thinking-updates-march-2025/
  - https://techcrunch.com/2025/03/25/google-unveils-a-next-gen-ai-reasoning-model/
  - https://blog.google/products/gemini/gemini-2-5-model-family-expands/
---
On SWE-bench Verified it scored 63.8% with a custom agent setup, reported by Google.
