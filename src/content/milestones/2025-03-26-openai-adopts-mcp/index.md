---
title: "OpenAI adopts Anthropic's MCP"
date: 2025-03-26
company: OpenAI
category: agent
tier: 1
summary: "OpenAI adopts Anthropic's Model Context Protocol, making MCP the shared way to plug tools and data into AI agents."
before:
  text: "MCP, launched by Anthropic in November 2024, was mainly a Claude standard, and each AI vendor had its own way to connect tools."
  alt: "The person, tired, juggles three different plugin formats on sticky notes and on screen."
  scene:
    screen: ide
    lines: ["plugin format A", "plugin format B", "plugin format C"]
    clock: "16:00"
    mood: tired
    props: [sticky-notes, coffee]
    robots: 1
after:
  text: "OpenAI added MCP support to its Agents SDK and promised it across its products, so a tool server written once could work with both Claude and OpenAI agents."
  alt: "The same person relaxes as one set of tool servers shows as connected for every agent, with two small robots on the desk."
  scene:
    screen: terminal
    lines: ["MCP: github  ok", "MCP: database ok", "same server, any agent"]
    clock: "16:30"
    mood: relaxed
    props: [coffee]
    robots: 2
sources:
  - https://openai.github.io/openai-agents-python/mcp/
  - https://techcrunch.com/2025/03/26/openai-adopts-rival-anthropics-standard-for-connecting-ai-models-to-data/
---
Google said on April 9 that Gemini models and its SDK would support MCP as well.
