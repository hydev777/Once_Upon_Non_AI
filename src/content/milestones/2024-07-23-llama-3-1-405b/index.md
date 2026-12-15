---
title: Llama 3.1 405B, a frontier-class open model
date: 2024-07-23
company: Meta
category: open-weights
tier: 1
summary: Meta releases a 405-billion-parameter open-weight model it says competes with GPT-4o and Claude 3.5 Sonnet.
before:
  text: The most capable models could only be rented through closed APIs, and open models trailed them clearly.
  alt: The character in the evening, reading a vendor's API pricing and data terms, surrounded by sticky notes.
  scene:
    screen: docs
    lines: ["Vendor API pricing", "Data stays with vendor"]
    clock: "18:40"
    mood: focused
    props: [sticky-notes]
after:
  text: Companies could download a frontier-class model with a 128K-token context, run it on their own infrastructure, fine-tune it, and use its outputs to train smaller models.
  alt: The character amazed, downloading a frontier-class open model to fine-tune on their own data, with a second monitor.
  scene:
    screen: terminal
    lines: ["download llama-3.1-405b", "Fine-tuning on our data"]
    clock: "11:20"
    mood: amazed
    props: [second-monitor, coffee]
sources:
  - https://ai.meta.com/blog/meta-llama-3-1/
  - https://techcrunch.com/2024/07/23/meta-releases-its-biggest-open-ai-model-yet/
---
TechCrunch reported that Meta trained the model on 15 trillion tokens using 16,000 Nvidia H100 GPUs. Meta said it was competitive with GPT-4o and Claude 3.5 Sonnet across many tasks; TechCrunch noted it still trailed Claude 3.5 Sonnet in coding.
