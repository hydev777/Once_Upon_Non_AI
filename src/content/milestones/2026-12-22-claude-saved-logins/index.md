---
title: Claude saves logins and signs in to websites for you
date: 2026-12-22
company: Anthropic
category: agent
tier: 1
summary: "Anthropic lets Claude save website logins and sign in for you, including scheduled tasks that run while you're away."
note: "Announced Dec 22 on Claude's X account; coverage dated Dec 23 in Asia. Beta, US only, Pro, Max and Ultra plans."
before:
  text: "Whenever a browser task reached a login page, the agent stopped and waited for you to type the password or approve a code, so anything behind a sign-in had to be watched."
  alt: "Late at night the tired person watches a browser agent screen pause on a login prompt waiting for a password."
  scene:
    screen: browser-agent
    lines: ["Login required", "Waiting for your password", "Task paused"]
    clock: "23:15"
    mood: tired
    props: [coffee, sticky-notes]
    robots: 5
after:
  text: "Anthropic added saved logins in beta: you enter the password once in a sign-in card, pick 'Ask every time' or 'Always allow', and Claude signs in on that exact site itself. With 'Always allow', a scheduled task can sign in and work while you are away."
  alt: "In the morning the same person relaxes with coffee while the browser agent shows a signed-in page and a finished scheduled task."
  scene:
    screen: browser-agent
    lines: ["Signed in automatically", "Task done while away", "Scheduled: 09:00"]
    clock: "09:30"
    mood: relaxed
    props: [coffee, plant]
    robots: 5
sources:
  - https://support.claude.com/en/articles/19073289-save-logins-so-claude-can-sign-in-for-you
  - https://www.digit.in/news/general/claude-ai-can-now-remember-your-website-passwords-and-log-in-for-you-here-is-how.html
---
In the default "Ask every time" mode each sign-in needs passkey approval and the login is locked with that passkey; "Always allow" stores the key with Anthropic and lets Claude sign in and act on that site without asking first. Passwords go straight to the site's sign-in page, not into the chat, are encrypted with AES-256-GCM, are deleted 90 days after they were last saved, and are not used to train models. Anthropic can see the site and username, and there is one login per site. It is not available on Claude for Android, Claude for Windows or Claude in Chrome.
