---
title: Anthropic blocks Claude from LLM pretraining research
date: 2026-12-18
company: Anthropic
category: industry
tier: 2
summary: "Anthropic will block Claude from helping with LLM pretraining research, starting with its next Opus model, and delayed its next major training run."
note: "Announced Dec 18. The blocks apply to all users by default; training changes have been in place since Claude Fable 5.2."
before:
  text: Frontier labs used their own models to speed up AI research, and Claude would answer questions about training data, tokenizers, architectures, optimizers and scaling.
after:
  text: Starting with the next Opus model, Claude refuses requests about LLM pretraining at every model size, and Anthropic's apps fall back to an earlier model instead. Anthropic also delayed its next major pretraining run by at least six weeks and is testing a 14-day waiting period before using new frontier models for capabilities research.
sources:
  - https://www.anthropic.com/news/expanding-safeguards-ai-research
  - https://thenextweb.com/news/anthropic-claude-pretraining-research-block-next-opus
---
Anthropic says the limits aim at "compute multipliers", algorithmic discoveries that spread and cannot be recalled. Internal research models are exempt, most reinforcement-learning and kernel work is not blocked yet, and Anthropic said it expects the approach to be unpopular and costly commercially.
