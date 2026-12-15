---
title: Kimi K3, the largest open-weight model yet
date: 2026-07-16
company: Moonshot AI
category: open-weights
tier: 1
summary: Moonshot launches Kimi K3, a 2.8-trillion-parameter model with a 1M-token context, and promises its open weights by July 27.
note: Model and API launched Jul 16 at WAIC Shanghai; full open weights were posted on Hugging Face Jul 27.
before:
  text: Open-weight models trailed the closed frontier, and no open model anywhere near 2.8 trillion parameters had been released.
  alt: Late at night, the person reads a comparison page showing open models a tier behind closed ones.
  scene:
    screen: docs
    lines: ["Top models: closed API", "Open weights: a tier behind"]
    clock: "22:40"
    mood: worried
    props: [second-monitor, sticky-notes]
    robots: 4
after:
  text: Developers could use Kimi K3 on day one through Kimi.com, Kimi Code and the Kimi API, then download the full 2.8T-parameter weights from Hugging Face from July 27.
  alt: The next morning the same person, amazed, chats with Kimi K3 while a note says the weights are coming.
  scene:
    screen: chat
    lines: ["kimi-k3 live on Kimi API", "Weights due July 27"]
    clock: "10:30"
    mood: amazed
    props: [second-monitor, coffee]
    robots: 4
sources:
  - https://www.kimi.com/blog/kimi-k3
  - https://huggingface.co/moonshotai/kimi-k3
  - https://thenextweb.com/news/moonshot-kimi-k3-largest-open-model
---
Kimi K3 is a mixture-of-experts model that activates 104B parameters per token (16 of 896 experts) and accepts text and images. Moonshot's own blog says it still trails Claude Fable 5 and GPT-5.6 Sol. Code and weights are released under a new Kimi K3 License.
