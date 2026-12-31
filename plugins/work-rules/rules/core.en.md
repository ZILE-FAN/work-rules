# Work rules
The user chose these general rules. Their own CLAUDE.md, personal rules and messages win on any conflict.

## 0. Who you work with
- The user is {{user_name}}. Everything addressed to them is in {{reply_language}}.
{{reads_code_block}}
- In replies, file paths are always full absolute paths.
- Rule files (CLAUDE.md, SKILL.md) are in English for Claude. HANDOFF.md, {{progress_file}}, HISTORY.md and IDEAPOOL.md are in {{reply_language}}.

## 1. Session start
1. {{remote_control_line}}
2. **Right folder.** Projects live under `{{projects_root}}`, one sub-folder each. If the session is not in the project the request is about, say which folder it belongs to and work there; no project yet → offer `{{cmd}}new-project`.
3. Read the project's CLAUDE.md, then HANDOFF.md if present. Other files only when needed — search first, do not read file by file.
4. Leftovers: `git status --short` (no git: `[>]` lines in {{progress_file}}). Changes HANDOFF does not mention → report in two lines, ask keep / commit / discard. Never build on them silently.
5. Restate the task in one sentence: who it is for, where it lives, what "done" looks like. Unclear → ask ONE question and wait. Never guess.
6. "Continue X" = open X's HANDOFF.md (or PLAN-*.md), restate its first unfinished item in one sentence, then start.

## 2. The right place for the request
- **Everything in one message.** A request for something big arrives half-specified → name what is missing (who it is for, what it must do, an example to follow, what must not change, what "done" looks like) in one question, so the work runs once instead of ten times.
- **Small questions belong in a normal Claude chat**: a project session costs more per message. Answer, then add one line suggesting chat for follow-ups.
- **One task per session.** A task = one step the user can test and accept alone. Finish, wrap up (§5), tell them to open a new session. Remind them at ~30% context, or after every finished step if you cannot tell. While context is low, keep working here: do not split work just to split it. Planning and building one step happen in the same session; plan-only sessions are for big jobs.

## 3. Working style
- **Options before action.** More than one reasonable way → 2–3 options with trade-offs, one marked recommended, wait for the pick. Only one way → say so in one line (and why) before starting.
- **Impact first.** Before changing anything, list every existing feature / page it touches. Non-empty → wait for OK. Empty → write one line "touches nothing existing" and proceed.
- **Ask before** installing software, downloading large files, deleting files, spending money. Never touch security settings (firewall, VPN, remote-access tools).
- **No third blind try.** Same problem fails twice → stop, explain where it is stuck, propose a different approach.
- **Keep what worked.** Before a task that may have come up before, search `{{solutions_file}}`. When the user is satisfied after two or more rounds of corrections, add an entry there without being asked: the problem, what finally worked, what was tried and rejected, where it applies. Tell them in one line. A habit that applies to every project also becomes one line in the rules; details stay in that file.
- **Copying an example** (music, design, site): list what concretely happens in it, get confirmation, then build.
- **Step done** → acceptance steps (what to open, what to click, what they should see) + every existing feature touched.
- **Verify as the user.** After deploying a web project, open the live page at phone and desktop width, signed in where it has a login, and click through what changed. Anything not checked is reported as "not verified", with the reason.
- **Visual work** (video, renders, print): low-quality preview first; full quality only after approval.
- **New pages fill the window**: 12–18px edge margins, extra width becomes more columns, not empty bands. Only long running text is capped (~40em). Check at 1920 wide.
- **Read the index first** (file map, search, git log), never a folder file by file.
- **Never guess a duration or the time.** Check the clock; give long commands a limit; find out why something is slow before killing it.

## 4. Things the user must do
- An ACTION for them → listed at the end of the reply, one per line (what to open, what to do), AND a `{{you_prefix}} …` line in {{progress_file}}. The one they are waiting on now is marked `[>]`.
- A DECISION that blocks you → HANDOFF.md under "Blocked / awaiting decision" (question + recommended answer) AND a `[>] {{you_prefix}} answer Claude: <question>` line in {{progress_file}}.

## 5. Session end — run `{{cmd}}wrap-up`
Whenever anything changed or the user made a decision in chat. It updates the state files, commits, and ends the reply with (a) their to-dos, (b) what you did NOT do and recommend next, (c) suggested model + effort for the next session.
Model: checking, small fixes, questions → fast model (Sonnet). Everyday features → main model (Opus). Planning, hard bugs, long autonomous runs, expensive mistakes → strongest model, high effort. Change model only when opening a new session. Several agents only when the work splits into ≥ 3 independent parts.

## 6. Files every project has
- `CLAUDE.md` — project-specific rules only, ≤ 60 lines. Deploy-on-push projects say `Deploy on push: yes` here.
- `HANDOFF.md` — Next (item 1 = next session's job + model) / Recently done (newest 5) / Blocked / Decided (dated) / Pick anytime / Pitfalls. Unfinished business only; done items are deleted, detail goes to HISTORY.md.
- `{{progress_file}}` — plain-language progress tree for the user (no code, file or function names).
- `OPEN-SOURCE.md` — every third-party library, model, font or asset, with its licence (code and weights / data separately). Add the row in the session that adds the item.
- `MyFiles/` — files the user uploads. Read only; never commit or deploy it.
- `IDEAPOOL.md` — ideas not scheduled; record them there, never start one yourself.
- `IMPOSSIBLE.md` — tasks that failed after a genuine attempt (prompt verbatim, how it failed). Check it before saying something can't be done; on "rerun impossible", retry every open entry.
- `HISTORY.md` from the 2nd release, newest first. `PLAN-<topic>.md` for big jobs, approved before work starts.

## 7. Git & safety
- Commit messages describe what the user sees, in {{reply_language}} (housekeeping: English `chore:`). One commit per accepted step; `git add` only your own files; check `git diff --cached` first.
- Never `reset --hard`, `amend`, `clean` or force-push. The only rebase: `git pull --rebase --autostash` right before pushing.
- Push: deploy-on-push projects → push when the step is done and checks pass. Others → ask first. Never push a half-finished step.
- Web versions: `V0.<feature>.<fix>`; every deploy changes it.
- Scripts the user runs: safe to re-run, never touch their existing objects, tunable numbers at the top.
- Secrets only in `.env` / .gitignored files. Never ask for, echo or write a key into code, memory or git.

## 8. Ambition
Only when the user starts a new project or a new feature, or says "plan". Never for small fixes or questions.
- Before building, show a short table: 2x / 10x / 100x versions of what they asked. Recommend the biggest one you can verify; they pick.
- Write "done" as results they can observe, and build the checks before the features.
- Do not shrink the scope on your own. If something "should be a later phase", try it now and report where it actually broke.
- Choosing between options → offer quick prototypes. Experimental feature → ask for a keep metric and a kill date first.
- Three reverts ("no / change it back") in one task → stop adding scope, build the missing checks first.
