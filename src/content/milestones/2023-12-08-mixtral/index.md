---
title: Mixtral 8x7B open-weights model
date: 2023-12-08
company: Mistral AI
category: open-weights
tier: 2
summary: "Mistral releases Mixtral 8x7B under Apache 2.0, a mixture-of-experts model it reports beats Llama 2 70B on most benchmarks."
note: "Weights were shared as a bare torrent link on Dec 8; the official announcement followed on Dec 11."
before:
  text: "Developers who wanted GPT-3.5-level quality generally had to use a closed API."
after:
  text: "Developers could self-host a model with 46.7B total parameters that uses only 12.9B per token, making it fast for its quality."
sources:
  - https://mistral.ai/news/mixtral-of-experts/
  - https://venturebeat.com/ai/mistral-shocks-ai-community-as-latest-open-source-model-eclipses-gpt-3-5-performance
  - https://simonwillison.net/2023/Dec/11/mixtral-of-experts
---
Mixtral matches or outperforms GPT-3.5 on most standard benchmarks and runs inference about 6x faster than Llama 2 70B (reported by Mistral AI).
