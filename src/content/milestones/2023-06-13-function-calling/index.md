---
title: Function calling in the OpenAI API
date: 2023-06-13
company: OpenAI
category: agent
tier: 1
summary: "OpenAI's models can now return structured JSON calls to developer-defined functions, plus a 16K GPT-3.5 and lower prices."
before:
  text: "To make a model trigger an action, developers parsed its free-text replies with regexes and fragile prompt tricks."
  alt: "Past midnight, the developer stares at tangled parsing code with pizza and sticky notes piling up."
  scene:
    screen: ide
    lines: ["regex to parse the reply", "if 'book' in text", "TODO: broke again"]
    clock: "01:30"
    mood: tired
    props: [pizza, coffee, sticky-notes]
after:
  text: "Developers could describe their functions and get back clean JSON arguments, making it reliable to connect models to tools, databases and APIs."
  alt: "In the late afternoon, the developer calmly watches tests pass as the model returns neat JSON."
  scene:
    screen: ide
    lines: ["functions=[book_table]", "returns clean JSON", "tests passing"]
    clock: "17:00"
    mood: focused
    props: [coffee, plant]
sources:
  - https://openai.com/index/function-calling-and-other-api-updates/
  - https://www.infoq.com/news/2023/06/openai-api-function-chatgpt
---
The same update added gpt-3.5-turbo-16k with four times the context, and cut gpt-3.5-turbo input prices by 25% and embeddings prices by 75%.
