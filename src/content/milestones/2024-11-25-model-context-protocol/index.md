---
title: Model Context Protocol (MCP) open-sourced
date: 2024-11-25
company: Anthropic
category: agent
tier: 1
summary: Anthropic open-sources MCP, a standard way to connect AI assistants to data sources and tools.
before:
  text: Every AI app needed its own custom connector for each data source, so linking an assistant to Slack, GitHub or a database meant bespoke glue code.
  alt: The character in the evening, writing a separate connector file for each tool, with pizza on the desk.
  scene:
    screen: ide
    lines: ["slack_connector.py", "github_connector.py", "postgres_connector.py"]
    clock: "20:45"
    mood: tired
    props: [coffee, pizza]
after:
  text: Developers could write one MCP server and use it from any MCP client; Anthropic shipped servers for Google Drive, Slack, GitHub, Git, Postgres and Puppeteer.
  alt: The character relaxed, with a small robot on the desk, as the assistant reaches Slack and GitHub through one protocol.
  scene:
    screen: chat
    lines: ["Connected to Slack, GitHub", "Summarize open PRs"]
    clock: "11:00"
    mood: relaxed
    props: [coffee, plant]
    robots: 1
sources:
  - https://www.anthropic.com/news/model-context-protocol
  - https://techcrunch.com/2024/11/25/anthropic-proposes-a-way-to-connect-data-to-ai-chatbots/
---
Block and Apollo were named as early adopters. OpenAI announced support for MCP in March 2025.
