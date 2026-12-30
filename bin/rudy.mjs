#!/usr/bin/env node
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';

const root = fileURLToPath(new URL('../', import.meta.url));
const version = JSON.parse(readFileSync(join(root, 'package.json'))).version;
const agents = { codex: '.agents', claude: '.claude', cursor: '.cursor', copilot: '.github', gemini: '.gemini' };
const usage = `Rudy ${version}
rudy [install|check|list] [--agent codex|claude|cursor|copilot|gemini|all]
         [--project | --dir SKILLS_DIRECTORY] [--dry-run] [--replace]
Default: install for Codex in ~/.agents/skills. Replacement keeps a backup.`;

function stat(path) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function inspect(target, files) {
  if (!stat(target)) return 'missing';
  if (!stat(target).isDirectory()) throw Error('Expected a real directory at ' + target);
  for (const [name, content] of files) {
    const path = join(target, name);
    const parent = stat(dirname(path));
    if (parent && !parent.isDirectory()) throw Error('Unsafe directory ' + dirname(path));
    if (!stat(path)?.isFile() || !readFileSync(path).equals(content)) return 'different';
  }
  return 'current';
}

function install(target, files, replace) {
  const skills = dirname(target);
  mkdirSync(skills, { recursive: true });
  const stage = mkdtempSync(join(skills, '.rudy-install-'));
  let backup;
  try {
    for (const [name, content] of files) {
      mkdirSync(dirname(join(stage, name)), { recursive: true });
      writeFileSync(join(stage, name), content);
    }
    if (replace) {
      const folder = mkdtempSync(join(dirname(skills), 'rudy-backup-'));
      backup = join(folder, 'rudy');
      renameSync(target, backup);
      console.log('Backup:', backup);
    }
    try {
      renameSync(stage, target);
    } catch (error) {
      if (backup && !stat(target)) renameSync(backup, target);
      throw error;
    }
    console.log('Installed', version, target);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

function main() {
  const { values: args, positionals } = parseArgs({ allowPositionals: true, options: {
    agent: { type: 'string' }, dir: { type: 'string' }, project: { type: 'boolean' },
    'dry-run': { type: 'boolean' }, replace: { type: 'boolean' },
    help: { type: 'boolean', short: 'h' }, version: { type: 'boolean' }
  }});
  if (args.help) return console.log(usage);
  if (args.version) return console.log(version);
  const [command = 'install'] = positionals;
  if (positionals.length > 1 || !['install','check','list'].includes(command)) throw Error(usage);
  const guides = readdirSync(join(root, 'references')).filter(n => n.endsWith('.md')).sort();
  if (command === 'list') return console.log(guides.map(n => n.slice(0,-3)).join('\n'));
  if (args.dir !== undefined && (!args.dir.trim() || args.agent || args.project))
    throw Error('Use --dir with a path and without --agent or --project');
  const files = new Map(['SKILL.md', 'agents/openai.yaml', 'scripts/fieldwork.mjs', ...guides.map(n => 'references/' + n)]
    .map(name => [name, readFileSync(join(root, name))]));
  const base = args.project ? process.cwd() : homedir();
  const names = args.agent === 'all' ? Object.keys(agents) : [args.agent ?? 'codex'];
  const plans = names.map(name => {
    if (!Object.hasOwn(agents, name)) throw Error('Unknown agent: ' + name);
    const folder = !args.project && name === 'copilot' ? '.copilot' : agents[name];
    const skills = args.dir ? resolve(args.dir) : join(base, folder, 'skills');
    const target = join(skills, 'rudy');
    if (stat(skills)?.isSymbolicLink() || (!args.dir && stat(dirname(skills))?.isSymbolicLink()))
      throw Error('Use --dir with the real skills path: ' + skills);
    const state = inspect(target, files);
    console.log(state, target);
    return { target, state };
  });
  if (command === 'check') {
    if (plans.some(p => p.state !== 'current')) process.exitCode = 1;
    return;
  }
  if (args['dry-run']) return;
  if (!args.replace && plans.some(p => p.state === 'different'))
    throw Error('Existing skill differs. Review it first. Use --replace to back it up and install.');
  for (const {target, state} of plans) {
    if (state !== 'current') install(target, files, state === 'different');
  }
}

try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
