---
name: wrap-up
description: End-of-session routine for any project — update HANDOFF.md, the progress file, HISTORY.md, commit (and push per the work rules), and end the reply with the user's to-dos and the next-session model. Use when the user says /wrap-up, "wrap up", "save progress", or whenever a session changed anything or the user made a decision in chat.
---

# /wrap-up

The work rules (injected at session start, §4 §5 §7) apply. Everything you say to the user is in ${user_config.reply_language}. The progress file is `${user_config.progress_file}`.

## Steps
1. **What changed.** `git status --short` (no git: list the files you changed this session). Tell the user in ONE sentence what changed, in terms of what they will see.
2. **Version number** (web projects only). Propose the next `V0.<feature>.<fix>` and wait for their OK.
3. **Update the state files** (Edit / Write tools):
   - `HANDOFF.md` (if present): rewrite "Next" — item 1 = what the next session does + suggested model · effort; each item's first line ≤ 60 characters, details indented. Add one line to "Recently done" (keep newest 5). Update "Blocked / awaiting decision". Record any decision the user made today under "Decided" with the date. Delete finished items everywhere else. Update the date line.
   - `${user_config.progress_file}`: tick done steps `[x]`, mark the current one `[>]`, update the current stage / next step. Plain language, no code / file / function names. Actions for the user → "you:" lines; the one they are waiting on → `[>]`.
   - `HISTORY.md` (if present, or this is the second release): one entry at the top — version, date, what changed, how.
   - `${user_config.projects_root}/SOLUTIONS.md` (create if missing): if something this session took two or more rounds of corrections and the user is now satisfied, add its entry — the problem, what finally worked, what was tried and rejected, where it applies. Tell them in one line.
4. **Commit** (if the project has git): `git add` only the files you changed (never `-A`), `git diff --cached --stat`, commit with a message describing what the user sees (housekeeping: English `chore:`).
   **Push**: if the project's CLAUDE.md says `Deploy on push: yes` → push without asking once the step is done and pre-push checks pass (`git pull --rebase --autostash` first); afterwards verify live at phone + desktop width. Every other project → ask before pushing. Never push a half-finished step.
5. **End the reply** with, in this order:
   (a) the user's to-dos — one per line, to-do-list ready (what to open, what to do);
   (b) what you did NOT do and recommend next;
   (c) suggested model + effort for the next session.
