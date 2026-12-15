# AI since ChatGPT: the research behind this site

*Researched 15 December 2026. Covers 30 November 2022 to 15 December 2026.*

## How this was researched

- **Seven parallel research tracks**, each using live web search:
  - one for each period: Nov 2022–2023, 2024, H1 2025, H2 2025, H1 2026 and H2 2026;
  - one for the measurable speed of change.
- **What each track recorded per milestone:** the date the public could first see or use it, the company, what changed, how people worked the day before and the day after, an official source and a confirming news article.
- **Unconfirmed items were left out.** Anything without an official source, or with conflicting dates that could not be resolved, was dropped rather than guessed. The items left out are listed under "Gaps" below.
- **Every source link was fetched** at build time.

  | Result | Links |
  |---|---|
  | Unique URLs checked | 522 |
  | Answered normally | 487 |
  | Blocked automated requests (e.g. Axios, Quartz, The New Stack, Meta's blog) | 35 |
  | Failed certificate checks from the build machine's network | included in the 35 |
  | Returned "not found" | 0 |

- **Benchmark scores come from the vendors** unless they are labelled otherwise. The charts and month pages use independent numbers where they exist (Epoch AI, METR, Stack Exchange's own API).
- **Result: 222 milestones.**
  - **Tier 1 (79):** changes most people or most developers felt. Each has before and after drawings.
  - **Tier 2 (143):** notable releases in between.

## The speed of change, in numbers

| What | Then | Now | Source |
|---|---|---|---|
| ChatGPT weekly users | 1M sign-ups in the first 5 days (Dec 2022) | 1.2B (Sep 2026) | OpenAI, via TechCrunch and Engadget |
| Length of task a frontier AI completes on its own (50% success) | ~5 min, GPT‑4 (Mar 2023) | ~40 h, GPT‑6 Astra (Nov 2026) | METR |
| How fast that task length doubles | ~7 months (2019–2024) | ~3.6 months (2026) | METR |
| New Stack Overflow questions per month | 109,113 (Nov 2022) | 733 (Nov 2026), down 99.3% | Stack Exchange API |
| Share of Google's new code written by AI | >25% (Oct 2024) | 75% (Apr 2026) | Alphabet CEO statements |
| Cheapest price per million tokens for GPT‑4-level output | $37.50 (Mar 2023) | $0.18 (Feb 2025) | Epoch AI |
| Longest context window | 8K tokens (mid‑2023) | 10M tokens (Apr 2025) | Epoch AI |
| Best SWE‑bench Verified score (independent runs) | 31% (Nov 2024) | 83.5% (Apr 2026) | Epoch AI |
| Developers using AI tools | 44% (2023) | 83% (2026; the survey question changed) | Stack Overflow survey |

Other signals of the change:

- **Nvidia's market value:** about $360B at the end of 2022. It was the first company to pass $5T, on 29 October 2025, and was worth $2.97T by 14 December 2026.
- **Venture funding:** AI startups took 64% of global venture money in Q3 2026 (Crunchbase).
- **Pull requests:** agents started more than 40% of GitHub pull requests in September 2026, up from 17% in March (GitHub Octoverse, as reported by The Next Web).

## What happened, period by period

### Nov 2022 – Dec 2023: chat arrives

**ChatGPT (30 Nov 2022)** let anyone with a browser hold a conversation with a capable language model.

- **The rest of the industry followed within months:**
  - Microsoft's Bing Chat, with live web search and citations;
  - Google's Bard;
  - Anthropic's Claude;
  - Meta's LLaMA, whose weights spread and started the open-model community.
- **GPT‑4 (14 Mar 2023)** made AI good enough for real knowledge work.
- **Developers got the building blocks:**
  - the ChatGPT API at $2 per million tokens;
  - function calling (June);
  - Code Interpreter, which let non-programmers analyse spreadsheets by asking in plain language;
  - Llama 2, the first strong open model licensed for commercial use.
- **By the end of the year:**
  - ChatGPT could see, hear and speak, and drew pictures with DALL·E 3;
  - context windows had grown from about 4K tokens to 128K–200K;
  - ChatGPT had about 100M weekly users.

### 2024: multimodal, long memory, and the first reasoning models

- **Long context:** Gemini 1.5 brought a 1M-token window (February).
- **A real rival to GPT‑4:** Claude 3 was the first model to credibly beat it (March).
- **Coding agents arrive:** Devin showed an AI resolving software tickets on its own.
- **Natural voice and free access:** GPT‑4o brought natural voice to free users (May), and Claude 3.5 Sonnet with Artifacts made generated apps appear live beside the chat (June).
- **Reasoning models:** OpenAI's o1 (September) were the first to "think" before answering.
- **Agents start to act:**
  - Claude computer use let an AI operate a computer from screenshots (October);
  - Anthropic's Model Context Protocol (November) gave assistants one standard way to reach tools and data.
- **Science recognised AI:** the Nobel prizes in physics and chemistry (October) went to AI's foundations and to AlphaFold.
- **The year ended with:**
  - Sora video for the public;
  - OpenAI's o3 breaking the ARC‑AGI benchmark;
  - DeepSeek‑V3 showing near-frontier open weights at low cost.

### January – June 2025: reasoning goes free, coding agents arrive

- **The DeepSeek shock:** DeepSeek‑R1 (20 Jan) put an o1-class open reasoning model in everyone's hands. A week later Nvidia lost about $589B in a single day.
- **Reasoning for everyone:** reasoning reached ChatGPT's free tier (o3‑mini), and Deep Research turned hours of web research into a cited report.
- **Coding changed most:**
  - Andrej Karpathy coined "vibe coding" (2 Feb);
  - GitHub Copilot gained agent mode;
  - Claude Code launched as a terminal agent (24 Feb);
  - cloud agents arrived that work in parallel and open pull requests: OpenAI's Codex, GitHub's Copilot coding agent and Google's Jules.
- **A shared plug for tools:** OpenAI adopted MCP (26 Mar), making it the common way to connect agents to tools.
- **Media:** GPT‑4o image generation (the Ghibli trend) and Veo 3, the first video model that produces sound, made AI media mainstream.
- **Claude 4 and Claude Code GA (22 May)** made hours-long autonomous coding sessions normal.

### July – December 2025: agents everywhere, and gold medals

- **Agents and agentic browsers:** ChatGPT agent, Perplexity Comet, ChatGPT Atlas and Claude for Chrome.
- **Mathematical gold:** an advanced Gemini Deep Think scored gold at the International Mathematical Olympiad in a result the IMO certified, and OpenAI reported the same score for its own model.
- **GPT‑5 (7 Aug)** gave every ChatGPT user a model that decides by itself when to reason.
- **Coding tools matured:**
  - GPT‑5‑Codex;
  - Claude Sonnet 4.5;
  - Claude Code 2.0 and the Agent SDK;
  - Cursor 2.0;
  - Google Antigravity.
  - Claude Code alone passed $1B in annualised revenue.
- **Consumer media:** Nano Banana made precise photo editing a consumer feature, Nano Banana Pro rendered legible text, and Sora 2 put people into their own AI videos.
- **Neutral governance:** MCP moved to the new Agentic AI Foundation under the Linux Foundation.

### January – June 2026: agents for everyone, and the first recall

- **Agents for non-developers:**
  - Claude Cowork brought agents to office work (12 Jan);
  - OpenClaw, a self-hosted personal agent you message from your phone, went viral;
  - Cowork's role plugins set off the "SaaSpocalypse" sell-off in software stocks.
- **Developers began managing fleets of agents:**
  - the Codex desktop app;
  - Claude Opus 4.6 with agent teams;
  - Cursor 3's Agents Window;
  - Claude and Codex as agents inside GitHub and Xcode.
- **Computer use goes general:** GPT‑5.4 brought it to a general model, scoring above the human baseline OpenAI cites on OSWorld‑Verified.
- **Capability gating:**
  - Anthropic withheld Claude Mythos Preview from the public over cyber risk (April);
  - it released the Mythos-class Claude Fable 5 with safeguards (9 June);
  - a US export directive forced Fable 5 offline three days later, the first time a government recalled a released commercial model. It returned on 1 July.

### July – December 2026: the 40-hour agent

- **New frontier models:** Claude Opus 5 and Opus 5.5, OpenAI's GPT‑6 Astra (the first model OpenAI rated "Critical" for cybersecurity) and Google's Gemini 4.
- **Open weights at a new scale:** Kimi K3, with 2.8T parameters.
- **Always-on agents:** ChatGPT "dots" (agents that work around the clock) and Claude Duet (a proactive personal agent).
- **Coding:** GitHub's agent-first Copilot app.
- **Long single requests:** GPT‑6.3 Astra's Persistent mode can work on one request for up to 24 hours.
- **METR:** frontier models now complete about 40-hour tasks at 50% success, and the task length doubles every ~110 days.

## The world in January 2026

This is the site owner's example, and it shows the pace well.

**Then:**
- **Best models:** GPT‑5.2, Claude Opus 4.5 and Gemini 3 Pro.
- **Task length:** an AI could work on its own for about 5–6 hours.
- **Stack Overflow:** about 3,600 new questions a month, down from 109,000 when ChatGPT launched.
- **Developers:** most ran one agent session at a time. Claude Code wrote about 2% of public GitHub commits.
- **Office workers:** still copied files in and out of chat windows, and ChatGPT showed no ads.

**Within eight weeks:**
- Cowork (12 Jan);
- OpenClaw going viral (27 Jan);
- the Codex app (2 Feb);
- Opus 4.6 and GPT‑5.3‑Codex (both 5 Feb);
- GPT‑5.4 with built-in computer use (5 Mar).

By then Claude Code's share of public GitHub commits had doubled to about 4%.

## Caveats and gaps

- **Coverage is uneven.** The search budget ran out in several places, so the count per quarter partly reflects how much each period was researched. The site's pace chart says so.
- **Not covered:**
  - robotics;
  - video, image and world models in the second half of 2026;
  - some coding-tool releases in the second half of 2026 (Codex, Antigravity, Gemini CLI, Devin).
- **Left out for lack of an official source:**
  - GPT‑5.6's government-gated preview;
  - Apple's Gemini-based Siri at WWDC 2026;
  - Block's AI-attributed layoffs;
  - Midjourney V5 and V6;
  - Cursor's 2023 launch day;
  - several 2026 Gemini and OpenAI point releases.
- **Weakest dates:** Claude Fable 5.1 (1 Sep 2026), GPT‑6 Sol and Luna (22 Sep 2026) and Qwen4 (4 Dec 2026) come from trackers, not the vendors' own pages.
- **Measurement changes:**
  - METR's November 2026 figure uses a newer task suite than its earlier points.
  - The 2026 Stack Overflow survey changed its AI question.
  - Company statements about the share of code written by AI do not say how it was measured.
- **Products that changed after they appear on the timeline:** the Sora app was discontinued on 26 April 2026, and AgentKit's Agent Builder and Evals were shut down on 30 November 2026. The milestone pages say so.

Corrections are welcome. See [CONTRIBUTING.md](../CONTRIBUTING.md).
