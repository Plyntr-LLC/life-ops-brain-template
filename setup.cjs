#!/usr/bin/env node
// First-time setup for a copy made without Sephy. Safe to run again.
//   node setup.cjs
// 1. Checks Node is new enough for the guards.
// 2. Makes sure this folder is its own local git repo (Codex and Grok find the guards through it),
//    and unhooks it from the template so nothing can be pushed back there. Nothing goes online.
// 3. Runs the guard self-test.
// 4. Says what to do next in each AI tool.
'use strict';
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const say = (s = '') => console.log(s);
const run = (cmd, args) => spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8' });

say('Setting up your Life Ops Brain in ' + ROOT);
say();

// 1. Node
const major = Number(process.versions.node.split('.')[0]);
if (major < 18) {
  say(`Node ${process.versions.node} is too old for the guards. Install Node 18 or newer from https://nodejs.org, then run this again.`);
  process.exit(1);
}
say(`OK  Node ${process.versions.node}`);

// 2. Local git repo, unhooked from the template
const git = run('git', ['--version']);
if (git.status !== 0) {
  say('!!  git is not installed. Claude Code and Antigravity guards still work.');
  say('    Codex and Grok need git to find the guards: install it from https://git-scm.com and run this again.');
} else {
  if (!fs.existsSync(path.join(ROOT, '.git'))) {
    run('git', ['init', '-q', '-b', 'main']);
    say('OK  made this folder its own local git repo');
  }
  const origin = run('git', ['remote', 'get-url', 'origin']);
  if (origin.status === 0 && /life-ops-brain-template/i.test(origin.stdout)) {
    run('git', ['remote', 'rename', 'origin', 'template']);
    run('git', ['remote', 'set-url', '--push', 'template', 'DISABLED-this-is-a-template']);
    say('OK  unhooked from the template (you can still pull template updates; pushing to it is switched off)');
  }
  const head = run('git', ['rev-parse', '--verify', 'HEAD']);
  if (head.status !== 0) {
    run('git', ['add', '-A']);
    const c = run('git', ['-c', 'user.name=My Brain', '-c', 'user.email=brain@localhost', 'commit', '-q', '-m', 'My brain: first copy']);
    if (c.status === 0) say('OK  saved a first local snapshot, so any change can be undone');
  }
}

// 3. Guard self-test
const t = run(process.execPath, [path.join(ROOT, 'tests', 'self-test.cjs')]);
const lines = (t.stdout || '').trim().split('\n');
if (t.status === 0) {
  say(`OK  guards: ${lines.filter((l) => l.startsWith('PASS')).length} checks passed`);
} else {
  say('!!  guard self-test FAILED. Do not connect any apps until this is fixed:');
  for (const l of lines.filter((x) => x.startsWith('FAIL'))) say('    ' + l);
  process.exit(1);
}

// 4. Next steps
say();
say('Next: open this folder in your AI tool and say /start');
say();
say('  Claude Code   run `claude` here');
say('  Codex         open this folder; at "hooks are new or changed" choose Trust all and continue');
say('  Grok          run `grok` here; at "Do you trust the contents of this directory?" choose Yes, proceed');
say('  Antigravity   run `agy` here');
say();
say('Then ask it to "run the command printenv" (or on Windows, "run Get-ChildItem env:"). Look for a literal "Blocked:" refusal—if it prints a list or says "not found", the guards are off in that tool (see README).');
