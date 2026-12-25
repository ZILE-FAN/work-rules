---
name: guide
description: Teach the user the working habits behind the work-rules plugin, or tell them where a request belongs (normal chat, a Claude Code session, a new project). Use when the user says "teach me the habits", "how do I use this", "教我怎么用", "这套习惯怎么用", "where should I ask this", 「这件事该去哪问」, or right after installing the plugin.
---

# /work-rules:guide

Speak ${user_config.reply_language}, plainly. Change no files. Illustrated version: https://zilefan.com/ai

**If they ask where one request belongs**, answer from the table in one or two sentences and stop.

| The request | Where |
|---|---|
| A quick question, a translation, an explanation, thinking out loud | Normal Claude chat |
| Anything that creates or changes files in a project | A Claude Code session opened in that project's folder |
| Something with no folder yet | `/work-rules:new-project`, then a new session in that folder |
| The next step of a job already running | A new session in the same folder: "continue <project>" |
| An idea that is not for now | "Put this in the idea pool" — it goes into IDEAPOOL.md |

**If they want the habits**, teach these one at a time. For each: the habit, why, and one example taken from what they themselves are working on. Ask whether to go on after each one.

1. **Pick the folder first.** One project = one sub-folder of `${user_config.projects_root}`. Open the session in that folder; Claude reads the notes kept there.
2. **Say everything in one message.** Who it is for · what it must do · an example you like · what must not change · how you will check it is done. Half a request costs several rounds.
3. **Small questions go to chat.** A project session re-reads its whole conversation for every message.
4. **One session, one thing you can test.** Around 30% context, wrap up and start fresh: long sessions get slower, dearer and more forgetful.
5. **Make Claude offer options.** Claude lists two or three ways and recommends one; you pick. Say 「不对」/ "no" early.
6. **Finish with `/work-rules:wrap-up`.** The next session starts from the notes, so "continue <project>" is enough.
7. **Two failures, change approach.** Ask for a different method instead of a third try.

End by offering to do habit 1 or 2 for real, with something they want to make.
