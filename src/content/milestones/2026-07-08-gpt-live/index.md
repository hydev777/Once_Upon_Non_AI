---
title: GPT-Live becomes ChatGPT's voice
date: 2026-07-08
company: OpenAI
category: assistant
tier: 1
summary: ChatGPT Voice switches to GPT-Live, a full-duplex model that listens and talks at the same time, for free and paid users.
before:
  text: ChatGPT's Advanced Voice Mode waited for silence before taking its turn, so conversations felt rigid and it often cut in at the wrong moment.
  alt: The person holds a phone at breakfast, frowning while the voice assistant talks over them.
  scene:
    screen: voice
    lines: ["Waiting for silence...", "Sorry, go ahead"]
    clock: "08:10"
    mood: worried
    props: [coffee, phone]
    robots: 4
    device: phone
after:
  text: GPT-Live listens and speaks at once, waits while you think, and hands hard questions to GPT-5.5 in the background while the talk goes on. It became the default voice for Free users (mini) and paid users worldwide.
  alt: The same person, headphones on, chatting easily with the phone assistant as it answers mid-conversation.
  scene:
    screen: voice
    lines: ["Mm-hm, keep going", "Checking that for you..."]
    clock: "08:12"
    mood: relaxed
    props: [coffee, headphones]
    robots: 4
    device: phone
sources:
  - https://openai.com/index/introducing-gpt-live/
  - https://thenextweb.com/news/openai-gpt-live-chatgpt-voice-full-duplex
---
Two models shipped: GPT-Live-1, the default for Go, Plus and Pro, and GPT-Live-1 mini, the default for Free. API access was announced as coming later, and on Jul 31 OpenAI added SynthID watermarking to GPT-Live audio.
