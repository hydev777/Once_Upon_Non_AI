---
title: Nano Banana (Gemini 2.5 Flash Image) launches
date: 2025-08-26
company: Google
category: media
tier: 1
summary: "Google's Gemini 2.5 Flash Image, nicknamed Nano Banana, lets people edit photos by chat while keeping faces consistent."
note: "Launched as a preview for developers, with a stable version promised later."
before:
  text: "Editing a photo with AI often changed the person's face or the scene, so people regenerated many times or opened a photo editor."
  alt: "Late at night the person stares worried at an AI-edited photo where their own face no longer looks like them."
  scene:
    screen: image-gen
    lines: ["Make me wear a red coat", "...that's not my face"]
    clock: "22:10"
    mood: worried
    props: [coffee]
    robots: 2
after:
  text: "In the Gemini app, people could edit their own photos by chat and keep the same face across edits; developers paid $0.039 per image."
  alt: "The same person, amazed in the evening, sees themselves placed in a new scene with their face unchanged."
  scene:
    screen: chat-image
    lines: ["Now put me in Paris", "Same face, new scene"]
    clock: "20:30"
    mood: amazed
    props: [phone, plant]
    robots: 2
sources:
  - https://developers.googleblog.com/en/introducing-gemini-2-5-flash-image/
  - https://www.techcrunch.com/2025/08/26/google-geminis-ai-image-model-gets-a-bananas-upgrade/
---
The model was tested anonymously on LMArena under the name "nano-banana" before Google revealed it. Images carry an invisible SynthID watermark.
