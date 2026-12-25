// Shared settings for the hooks. Claude Code passes the install answers as CLAUDE_PLUGIN_OPTION_<KEY> env vars.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const DEFAULTS = {
  user_name: 'the user',
  reply_language: 'English',
  reads_code: true,
  projects_root: path.join(os.homedir(), 'projects'),
  progress_file: 'PROGRESS.md',
  remote_control: true,
  progress_reminder: true,
  ambition: true,
};

function load() {
  const c = Object.assign({}, DEFAULTS);
  for (const k of Object.keys(DEFAULTS)) {
    const v = process.env['CLAUDE_PLUGIN_OPTION_' + k.toUpperCase()];
    if (v === undefined || v === '') continue;
    c[k] = typeof DEFAULTS[k] === 'boolean' ? !/^(false|0|no|off)$/i.test(v) : v;
  }
  c.lang = /chin|\u4e2d\u6587|zh|\u666e\u901a\u8bdd|mandarin/i.test(c.reply_language) ? 'zh' : 'en';
  return c;
}

let STR = null;
function str(key, vars) {
  if (!STR) STR = JSON.parse(fs.readFileSync(path.join(ROOT, 'rules', `strings.${load().lang}.json`), 'utf8'));
  return String(STR[key] || key).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m));
}

module.exports = { ROOT, DEFAULTS, load, str };
