---
name: start
description: First-time setup for this brain. A short interview that fills in context/me.md and context/voice.md, then checks the guards work. USE WHEN someone says "/start", "set me up", "get started", or opens this brain for the first time.
---

# Start

Plain words, one question at a time. Stop after about ten minutes. Nothing here needs a connected app.

1. **Check the guards first.** Run `node tests/self-test.cjs`. If it says "All guards work", say so in one line. If Node is missing or a check fails, tell the person plainly and say which surface they are on: guards only run in Claude Code and Codex. In Claude desktop or ChatGPT chat, tell them the written rules are the protection and to stay on rungs 1 and 2 in `connections/CONNECTIONS.md`.
2. **About them.** Ask: name, what they do, who they work with, what they want help with first. Write the answers into `context/me.md`.
3. **Voice.** Ask for two or three things they wrote that sound like them. Write a one-line summary, words they use, words they never use, and their email opening and closing into `context/voice.md`.
4. **One real task.** Pick one small thing they do every week and do it together as a draft. Use `processes/email-triage.md` if they want email, and only if Gmail is connected at rung 1 or 2.
5. **Connections.** Do not connect anything today. Point them at `connections/CONNECTIONS.md`: the ladder and the four questions. If they want one connected, start at rung 1.
6. **Close.** Tell them the two words: **send** lets a message out, **approve** lets a change through. Nothing else does.

Never write passwords, keys or tokens into any file. Never send anything during setup.
