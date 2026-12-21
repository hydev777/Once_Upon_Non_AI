---
title: Meta releases Muse Glimmer 1.5 for local agents
date: 2026-12-18
company: Meta
category: open-weights
tier: 2
summary: "Meta's 30B Muse Glimmer 1.5 is Apache 2.0 and runs on a single consumer GPU or Mac, with a 1M-token context and image and video input."
before:
  text: Muse Glimmer 1.0 was a small open model that scored near the bottom on agentic coding tasks, and capable coding agents mostly ran in the cloud.
after:
  text: Muse Glimmer 1.5 is a dense 30B-parameter multimodal model under Apache 2.0, shipped with INT4 and NVFP4 weights and an open-source local engine. With 4-bit KV-cache quantization, 32 GB of RAM holds a million tokens of context.
sources:
  - https://research.meta.ai/blog/muse-glimmer-1-5
  - https://thenewstack.io/meta-muse-glimmer-1-5-local/
---
Meta reports Terminal-Bench 4.1 at 34.9%, DeepSWE v1.1 at 74.1 (up from 0.5 for Glimmer 1.0) and an Artificial Analysis Intelligence Index score of 34. Weights are on Hugging Face and dev.meta.ai, with DFlash-2 speculative-decoding drafters; the model runs with llama.cpp, ExecuTorch, vLLM and SGLang. An Artificial Analysis article calls it the highest-scoring open-weights model under 40B parameters.
