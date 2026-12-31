#!/usr/bin/env node
// SessionStart hook: renders rules/core.en.md with the install answers and hands it to Claude as additionalContext.
// Also appends the user's own ~/.claude/work-rules.override.md (if present).
// Never fails the session: on any error it prints nothing.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const cfg = require('./config');

const CAP = 10000; // Claude Code cap for additionalContext

function render(c) {
  const tpl = fs.readFileSync(path.join(cfg.ROOT, 'rules', 'core.en.md'), 'utf8');
  const codeBlock = c.reads_code ? cfg.str('reads_code')
    : cfg.str('no_code') + (/^english$/i.test(c.reply_language) ? '' : '\n' + cfg.str('no_code_gloss', { lang: c.reply_language }));
  const vars = {
    user_name: c.user_name,
    reply_language: c.reply_language,
    reads_code_block: codeBlock,
    remote_control_line: c.remote_control ? cfg.str('rc_on') : cfg.str('rc_off'),
    projects_root: c.projects_root,
    progress_file: c.progress_file,
    you_prefix: cfg.str('you_prefix'),
    cmd: c.cmd || '/work-rules:',
    solutions_file: c.solutions_file || path.join(c.projects_root, 'SOLUTIONS.md'),
  };
  let out = tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  if (!c.ambition) out = out.replace(/## 8\. Ambition[\s\S]*$/, '');
  const ov = path.join(os.homedir(), '.claude', 'work-rules.override.md');
  if (fs.existsSync(ov)) out += '\n\n' + cfg.str('override_header', { file: ov }) + '\n' + fs.readFileSync(ov, 'utf8');
  return out;
}

if (require.main === module) {
process.stdin.resume();
process.stdin.on('end', () => {
  try {
    const c = cfg.load();
    let text = render(c);
    if (text.length > CAP) text = text.slice(0, CAP - 120) + '\n\n[work-rules: truncated — shorten ~/.claude/work-rules.override.md]';
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text } }));
  } catch { /* print nothing */ }
  process.exit(0);
});
}

module.exports = { render };
