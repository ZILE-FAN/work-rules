---
name: new-project
description: Create a new project folder with the standard CLAUDE.md, HANDOFF.md, progress file and .gitignore, and initialise git. Use when the user says /new-project, "new project", "start a project".
---

# /new-project

The work rules apply. Everything you say to the user is in ${user_config.reply_language}. Projects live under `${user_config.projects_root}`. The progress file is `${user_config.progress_file}`.

## Steps
1. **Ask once, in one message**, and wait for the answer:
   - project name (lowercase, words joined by hyphens, e.g. `cleaning-rota`)
   - one sentence: what it is
   - who uses it
   - where it lives (this computer only / a live URL)
   - what "done right" means (one sentence the user can check without reading code)
   Do not guess any of these. If an answer is vague, ask ONE follow-up.
2. Check `${user_config.projects_root}/<name>/` does not exist. If it does, stop and say so.
3. Create the folder and copy the six files from this skill's `templates/` folder: `CLAUDE.md`, `HANDOFF.md`, `PROGRESS.md` (save it as `${user_config.progress_file}`), `IDEAPOOL.md`, `IMPOSSIBLE.md`, `gitignore.txt` (save it as `.gitignore`).
   Fill in the placeholders from the answers; write HANDOFF, IDEAPOOL and the progress file in ${user_config.reply_language}. `Done means:` is mandatory. Anything you cannot fill → `TBD`; never invent.
4. Git:
   - `git init`
   - `git add -n .` → confirm no secrets / data / renders / media / large files are listed
   - `git add -A` (the only place this is allowed) → commit `chore: new project skeleton`
5. Reply:
   - folder path (full absolute path)
   - the files created (CLAUDE.md / HANDOFF.md / progress file / IDEAPOOL.md / IMPOSSIBLE.md) and what each is for, one line each
   - how to start next time: "open a new session in this folder and say 'continue <name>'"

## Do not
- Add a `.claude/launch.json` entry (nothing to preview yet).
- Write code in this step.
