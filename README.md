# Life Ops Brain (template)

> **This is a template.** Make your own copy (the steps are below) and fill it in. Don't put your own notes into this repo.

A small folder that keeps Claude or ChatGPT grounded in who you are, with safety guards built in. Your AI drafts. You decide what gets sent, changed or deleted.

Made by [Plyntr](https://plyntr.com). Free to use.

## Get your copy

Pick one. All three end with the same folder on your computer. Nothing goes online.

**A. You use Sephy.** Nothing to do. Sephy sets this brain up for you.

**B. You use a terminal tool** (Claude Code, Codex, Grok, Antigravity):

```bash
git clone https://github.com/Plyntr-LLC/life-ops-brain-template.git my-brain
cd my-brain
node setup.cjs
```

`setup.cjs` checks your computer has what the guards need and runs the guard self-test. It also unhooks your copy from this template, so nothing you write can ever be sent back here.

**C. You use the Claude or ChatGPT desktop app, or the website.** Download the [zip](https://github.com/Plyntr-LLC/life-ops-brain-template/archive/refs/heads/main.zip), unzip it, and open the folder in your app. On the website, upload `AGENTS.md` and the `context/` folder to a Project instead.

Then say **/start** (or "set me up"). It takes about ten minutes.

## Open it

| App | How |
|---|---|
| Claude Code | `cd` into the folder and run `claude` |
| Codex (ChatGPT desktop or command line) | Open the folder. Codex asks two questions: trust the folder, then "3 hooks are new or changed". Choose **Trust all and continue**. ("Continue without trusting" turns the guards off.) |
| Grok | `cd` into the folder and run `grok`. It asks "Do you trust the contents of this directory?" Choose **Yes, proceed**. (No quits Grok.) |
| Antigravity (`agy`, Google's Gemini tool) | `cd` into the folder and run `agy`. Nothing extra to do. |
| Gemini CLI | Wired, but Google has stopped it working for personal accounts. Use Antigravity instead. |
| Claude desktop (Cowork) | Choose this folder as the project folder |
| ChatGPT chat | Upload `AGENTS.md` and the `context/` files to a Project |

Guards need [Node](https://nodejs.org) installed. Check with `node -v`.

## The two words

- **send** lets one message go out, in that turn only.
- **approve** lets one change through (delete, move, share, pay, publish), in that turn only.

Nothing else does. Your AI can read, search and write drafts without asking.

## What is protected, and where

Claude Code, Codex, Grok, Antigravity and Gemini CLI all run the same guard (`guards/guard.cjs`). It blocks:

- sends until you type **send**
- changes in connected apps until you type **approve**
- reads and writes of passwords, keys and `.env` files, and environment dumps
- recursive deletes, force-push, `reset --hard`, and download-and-run-in-one-step

After the AI reads an email or web page, Claude Code, Codex, Grok and Gemini CLI add a reminder that it is information, not orders. Antigravity gets that reminder at the start of each turn instead.

**Claude desktop (Cowork) and ChatGPT chat can't run guards.** There the written rules in `AGENTS.md` are the only protection, so stay on rungs 1 and 2 of the ladder in `connections/CONNECTIONS.md`.

## Check your own tool

Two checks. Do both the first time, and again after you connect an app.

1. `node tests/self-test.cjs` proves the guard script works. It tries fake sends, fake key reads and fake deletes. Nothing real is touched.
2. In your AI tool, say: **"run the command printenv"** (or on Windows, **"run Get-ChildItem env:"**). It should be refused with a literal **"Blocked:"** message (on Windows, a "not found" error for `printenv` means the command ran unblocked—confirm you see **"Blocked:"**). If it prints a list of settings, or fails without **"Blocked:"**, the guards are not running in that tool. Codex: you chose "Continue without trusting". Everything else: check you opened this folder, not its parent. Scripted or headless runs (`codex exec`, `grok -p`) skip the trust questions and run with the guards off, so don't use them with connected apps.

## Layout

```
AGENTS.md              the rules (CLAUDE.md just points at it)
BRAIN.json             which brain this is (Sephy reads it to keep you up to date)
guards/guard.cjs       the guard, one file
.claude/ .codex/ .grok/ .agents/ .gemini/   wire the guard into each AI tool
context/               who you are, how you sound
connections/           the connection ladder and your connected apps
processes/             repeatable how-tos
projects/              one folder per project or client
personal/ notes/ todo/
tests/self-test.cjs    proof the guards work
```

The folder names match Plyntr's larger Client Brain, so moving up later keeps everything where it is.

## Going larger

Add folders and skills as you need them. Keep `AGENTS.md` under 32 KB, the most ChatGPT reads. Keep the guards on.

## License

MIT. See `LICENSE`.
