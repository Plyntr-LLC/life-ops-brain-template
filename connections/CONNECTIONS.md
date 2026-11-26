# Connections

Which apps are linked to this brain, and how far each one is allowed to go. **No passwords or keys live in this folder.** Keep those in a password manager and note only its entry name.

## The ladder

Connect one rung at a time. Move up only after the rung below has worked for a week.

| Rung | What it can do | Examples |
|---|---|---|
| 1. Read only | Search and read | Gmail read, Drive read, calendar view |
| 2. Drafts | Rung 1, plus write drafts that wait for you | Gmail drafts, doc drafts |
| 3. Changes | Edit, delete, share, schedule, pay | Drive moves, calendar events, accounting entries |
| 4. Sends | Anything that leaves your account to another person | Email, chat, texts, social posts |

Rungs 3 and 4 stay behind a word you type: **approve** for changes, **send** for sends.

## Before you connect anything, answer four questions

1. **Who can fire it?** Only me in a chat, or something that runs on its own (a schedule, a reply to an incoming email)?
2. **What can it touch?** One folder or the whole account? Which account, work or personal?
3. **Can it write?** If yes, what is the worst single thing it could do?
4. **What happens if it goes wrong?** Can I undo it? Does someone outside see it?

If you can't answer all four, stay on rung 1.

## Rules for every connector

- Give the app the **narrowest permission** it offers. Pick "read only" if the app asks.
- Use a **separate account or limited login** when the app allows it.
- **Never** connect something that runs on its own and sends messages for you until you have run it by hand for a month.
- Anything that reads incoming email or web pages can be tricked by text hidden inside them. Reading is fine. Acting on what it read waits for you.
- Check the connection list in the app's own settings once a month and remove what you don't use.

## Connected apps

| App | Rung | Account | What I use it for | Added |
|---|---|---|---|---|
| (none yet) | | | | |

## Where the guards work

| Where you run it | Guards that block a bad action | What protects you |
|---|---|---|
| Claude Code (terminal or VS Code) | Yes, built in (`guards/`) | Guards + the rules in `AGENTS.md` |
| Codex (ChatGPT desktop, command line) | Yes, built in (`.codex/hooks.json`). Codex asks you to review the folder's hooks the first time. Choose "Trust all and continue". | Guards + the rules in `AGENTS.md` |
| Grok | Yes, built in (`.grok/`). Grok asks whether to trust the folder. Choose "Yes, proceed". | Guards + the rules in `AGENTS.md` |
| Antigravity (`agy`) | Yes, built in (`.agents/hooks.json`) | Guards + the rules in `AGENTS.md` |
| Claude desktop (Cowork) and ChatGPT chat | **No.** These apps can't run guards. | The rules in `AGENTS.md` + connector settings. Stay on rungs 1 and 2. |

Run `node tests/self-test.cjs` any time, then ask your AI to run `printenv`. It should refuse. It tries fake sends, fake secret reads and fake deletes, and shows each one blocked.
