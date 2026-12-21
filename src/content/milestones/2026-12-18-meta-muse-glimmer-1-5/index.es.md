---
title: "Meta lanza Muse Glimmer 1.5 para agentes locales"
summary: "Muse Glimmer 1.5, de Meta, tiene 30B parámetros, licencia Apache 2.0 y corre en una sola GPU de consumo o en un Mac, con contexto de 1M de tokens y entrada de imagen y video."
before:
  text: "Muse Glimmer 1.0 era un modelo abierto pequeño que quedaba cerca del final en tareas de código agéntico, y los agentes de código capaces corrían sobre todo en la nube."
after:
  text: "Muse Glimmer 1.5 es un modelo multimodal denso de 30B parámetros bajo Apache 2.0, publicado con pesos INT4 y NVFP4 y un motor local de código abierto. Con cuantización de caché KV a 4 bits, 32 GB de RAM albergan un millón de tokens de contexto."
---
Según Meta: 34,9% en Terminal-Bench 4.1, 74,1 en DeepSWE v1.1 (frente a 0,5 de Glimmer 1.0) y una puntuación de 34 en el Intelligence Index de Artificial Analysis. Los pesos están en Hugging Face y dev.meta.ai, con borradores de decodificación especulativa DFlash-2; el modelo corre con llama.cpp, ExecuTorch, vLLM y SGLang. Un artículo de Artificial Analysis lo llama el modelo de pesos abiertos con mejor puntuación por debajo de 40B parámetros.
