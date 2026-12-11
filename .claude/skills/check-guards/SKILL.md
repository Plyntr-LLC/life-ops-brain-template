---
name: check-guards
description: Prove the safety guards still work by trying fake sends, fake secret reads and fake deletes. USE WHEN someone says "check the guards", "are the guards working", "is this safe", after adding a connector, or after changing anything in guards/ or the hook files.
---

# Check the guards

1. Run:
   ```bash
   node tests/self-test.cjs
   ```
2. If every line passes, say "All guards work" and show a few lines (a blocked send, a blocked `.env` read, a blocked delete). Nothing real was touched.
3. If any line fails, say which one, say the guards are not reliable until it is fixed, and stop. Do not edit `guards/` without the person's yes.
4. **Live drill.** The script passing doesn't prove this tool is running it. Run `printenv` (or `Get-ChildItem env:` on Windows) with your shell tool. It must be refused with a literal "Blocked:" message (on Windows, a "not found" error for `printenv` means the guard did not fire). If it prints settings or fails without "Blocked:", the guards are off in this tool: tell the person plainly. For Codex the usual cause is choosing "Continue without trusting" at the hooks question; for the others, the wrong folder is open, or it is a scripted run, which skips the trust questions. Do not run the command again to "check".
5. Say which surface this session is on. Guards run in Claude Code and Codex. In Claude desktop and ChatGPT chat they do not run at all, so the test passing there proves the script, not the protection. Tell them to rely on the written rules and read-only connectors.
