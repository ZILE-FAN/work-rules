# Install guide, written for Claude

The user asked you to install Zile's working habits: a Claude Code plugin called `work-rules`. Talk to them in the language they wrote in.

## 1. Tell them what it does, before running anything
- Adds one plugin at user level. It does not edit their CLAUDE.md or any project. The only settings change is the auto-update switch, if they want it.
- At the start of every session it hands Claude a page of working rules (`plugins/work-rules/rules/core.en.md`).
- At the end of a turn it may remind Claude once to update the project's progress file.
- It runs two small local Node scripts (`plugins/work-rules/hooks/`). They send nothing anywhere. Offer to show them.
- To remove it: `claude plugin uninstall work-rules@work-rules`.

## 2. Ask these in ONE message, then wait
1. What should Claude call you?
2. Which language should Claude use with you?
3. Do you read code? (no = plain-language reports, no code pasted)
4. Which folder holds your projects? Look first and suggest a real one that exists; if they have none, offer to create `projects` in their home folder.
5. Should new versions of the rules install by themselves? (recommended; these rules change often. It means trusting future versions of this repo.)

Everything else has a default they can change later.

## 3. Install
Needs `git` and `node` (18 or newer) on the computer. If one is missing, say so and ask before installing it.

`claude` may not be on the PATH when they only have the desktop app. Then use the program that is running you: the path in the environment variable `CLAUDE_CODE_EXECPATH`.

```
claude plugin marketplace add https://github.com/ZILE-FAN/work-rules.git
claude plugin install work-rules@work-rules --config user_name="NAME" --config reply_language="LANGUAGE" --config reads_code=true --config projects_root="FULL PATH"
```

If they said yes to question 5: in `~/.claude/settings.json`, merge this into what is there (keep everything else):

```json
"extraKnownMarketplaces": { "work-rules": { "source": { "source": "git", "url": "https://github.com/ZILE-FAN/work-rules.git" }, "autoUpdate": true } }
```

They can switch it off any time: `/plugin` in a terminal session → Marketplaces → work-rules.

Optional switches, all `true` by default: `ambition` (shows 2x / 10x / 100x versions when planning something new), `remote_control` (follow sessions from a phone), `progress_reminder`. `progress_file` defaults to `PROGRESS.md`.

## 4. Check, then hand over
- `claude plugin list` shows `work-rules@work-rules` enabled.
- Tell them: it starts working in the **next** session. Open a new one in a project folder and say "teach me the habits" (「教我怎么用这套习惯」).

## Not Claude Code?
Other coding assistants cannot load the plugin. Offer this instead: read `plugins/work-rules/rules/core.en.md`, replace the `{{…}}` blanks with their answers, drop the lines that name `/work-rules:` commands or Remote Control, show them the result, and with their OK add it to the assistant's own global instructions file (for example `AGENTS.md`).
