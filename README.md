# work-rules

Zile's way of working with Claude, as a plugin. **[教程 / Guide: zilefan.com/ai](https://zilefan.com/ai)**

## 中文

在 Claude 的 Code 里贴这一句：

> 帮我安装 Zile 的工作方式。先读 https://raw.githubusercontent.com/ZILE-FAN/work-rules/main/INSTALL.md ，告诉我它会做什么，再问我几个问题，然后帮我装好。

装好以后，新开一个对话，Claude 就会：

- 先确认该在哪个项目文件夹里干活
- 大活先把需求一次问全，小问题提醒你去普通聊天里问
- 一次对话只做一件你能验收的事，上下文用到三成左右提醒你换新对话
- 动手前先给选项，先说会碰到哪些已有的东西
- 反复调整后你满意的做法，自动记下来，下次直接用
- 收尾时写好交接，下次说「继续某某项目」就能接上

三个命令：`/work-rules:guide` 教你用，`/work-rules:new-project` 建新项目，`/work-rules:wrap-up` 收尾。

想加自己的规矩：写进 `~/.claude/work-rules.override.md`，冲突时以你的为准。

自动更新：安装时选「要」就行。手动更新：`claude plugin marketplace update work-rules`，再 `claude plugin update work-rules@work-rules`。卸载：`claude plugin uninstall work-rules@work-rules`。

## English

Paste this into Claude's Code tab:

> Install Zile's way of working for me. Read https://raw.githubusercontent.com/ZILE-FAN/work-rules/main/INSTALL.md first, tell me what it will do, ask me a few questions, then set it up.

From the next session on, Claude will:

- check which project folder the work belongs in
- ask for everything a big job needs in one go, and point small questions to normal chat
- do one testable thing per session, and suggest a fresh one at about 30% context
- offer options before acting, and say what existing things it will touch
- write down what finally worked after several rounds, and reuse it next time
- leave a handoff note, so "continue <project>" is enough next time

Three commands: `/work-rules:guide` teaches the habits, `/work-rules:new-project` starts a project, `/work-rules:wrap-up` ends a session.

Your own rules go in `~/.claude/work-rules.override.md`; they win on conflicts.

Automatic updates: say yes when it asks during install. By hand: `claude plugin marketplace update work-rules`, then `claude plugin update work-rules@work-rules`. Uninstall: `claude plugin uninstall work-rules@work-rules`.

Tested on Windows. Mac and Linux should work but have not been tried yet.
