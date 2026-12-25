#!/usr/bin/env node
// Stop hook: this turn changed files inside <projects_root>/<project> but not that project's progress file
// → block once and remind Claude to update it. Only once per turn (stop_hook_active), and any error lets it stop.
// "Changed" = Edit / Write tools wrote a file in the project, or a Bash / PowerShell command mentions
// <projects_root>/<project> and looks like it writes (redirect, sed -i, mv, cp, git commit / add …; cat / grep / ls do not count).
'use strict';
const fs = require('fs');
const path = require('path');
const cfg = require('./config');

const EDIT_TOOLS = new Set(['Edit', 'Write', 'MultiEdit', 'NotebookEdit']);
const WRITES = /(^|[^<2])>>?|\bsed\s+-i|\b(mv|cp|rm|tee|touch|mkdir|rmdir)\b|\bgit\s+(commit|mv|rm|add|init|checkout|restore|worktree)\b|Set-Content|Add-Content|Out-File|New-Item|Move-Item|Copy-Item|Remove-Item|Rename-Item/i;

// one comparable form for C:\x, C:/x and /c/x
function norm(p) {
  if (!p) return '';
  let s = String(p).replace(/\\/g, '/');
  s = s.replace(/^\/([a-z])\//i, '$1:/');
  return process.platform === 'win32' ? s.toLowerCase() : s;
}
const isProject = (p) => !!p && !p.startsWith('.') && !p.startsWith('_');

let input = '';
process.stdin.on('data', (c) => (input += c));
process.stdin.on('end', () => {
  try {
    const c = cfg.load();
    if (!c.progress_reminder) return process.exit(0);
    const ROOT = norm(path.resolve(c.projects_root)).replace(/\/?$/, '/');
    const PROGRESS = norm(c.progress_file);
    const h = JSON.parse(input);
    if (h.stop_hook_active) return process.exit(0);
    const lines = fs.readFileSync(h.transcript_path, 'utf8').split('\n');
    // this turn = everything after the last real user message (not a tool result)
    let start = 0;
    for (let i = lines.length - 1; i >= 0; i--) {
      const l = lines[i];
      if (!l.includes('"type":"user"') || l.includes('"tool_result"') || l.includes('"isSidechain":true')) continue;
      try { const o = JSON.parse(l); if (o.type === 'user' && !o.isMeta && o.message && o.message.role === 'user') { start = i; break; } } catch {}
    }
    const dirs = fs.readdirSync(c.projects_root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
    const real = (p) => dirs.find((d) => norm(d) === p);
    const touched = new Map(); // project -> {other, progress}
    const mark = (proj, key) => { const t = touched.get(proj) || { other: false, progress: false }; t[key] = true; touched.set(proj, t); };
    const rootRe = new RegExp(ROOT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^/"\'\\s*?:<>|`;&)]+)', 'g');
    for (let i = start; i < lines.length; i++) {
      const l = lines[i];
      if (!l.includes('"tool_use"') || l.includes('"isSidechain":true')) continue;
      let o; try { o = JSON.parse(l); } catch { continue; }
      for (const u of (o.message && o.message.content) || []) {
        if (u.type !== 'tool_use' || !u.input) continue;
        if (u.name === 'Bash' || u.name === 'PowerShell') {
          const raw = String(u.input.command || '');
          if (!WRITES.test(raw.replace(/2>&1|2>\/dev\/null|>\s*\/dev\/null|\$null/g, ''))) continue;
          const cmd = norm(raw); let m; const seen = new Set(); rootRe.lastIndex = 0;
          while ((m = rootRe.exec(cmd))) {
            const proj = m[1];
            if (seen.has(proj) || !isProject(proj) || !real(proj)) continue;
            seen.add(proj);
            mark(proj, cmd.includes(PROGRESS) ? 'progress' : 'other');
          }
          continue;
        }
        if (!EDIT_TOOLS.has(u.name)) continue;
        const f = norm(u.input.file_path || u.input.notebook_path);
        if (!f.startsWith(ROOT)) continue;
        const rel = f.slice(ROOT.length).split('/');
        if (rel.length < 2 || !isProject(rel[0])) continue;
        mark(rel[0], rel.length === 2 && rel[1] === PROGRESS ? 'progress' : 'other');
      }
    }
    const missing = [...touched].filter(([, t]) => t.other && !t.progress).map(([p]) => path.join(c.projects_root, real(p) || p, c.progress_file));
    if (!missing.length) return process.exit(0);
    process.stdout.write(JSON.stringify({ decision: 'block', reason: cfg.str('progress_missing', { files: missing.join(', ') }) }));
  } catch (e) { if (process.env.WR_DEBUG) console.error(e); }
  process.exit(0);
});
