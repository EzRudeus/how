import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, readdirSync, rmSync, symlinkSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../bin/overlord.mjs', import.meta.url));
function sandbox(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'overlord-'));
  t.after(() => rmSync(cwd, {recursive:true, force:true}));
  const run = (...args) => spawnSync(process.execPath, [cli,...args], {
    cwd, env: {...process.env, HOME:cwd, USERPROFILE:cwd}, encoding:'utf8'
  });
  return {cwd, run, skill:join(cwd,'.agents/skills/overlord')};
}

test('default install includes all linked guides and agent metadata', t => {
  const {run,skill} = sandbox(t);
  assert.equal(run('check').status,1);
  assert.equal(run().status,0);
  assert.equal(run('check').status,0);
  assert.match(run().stdout,/current/);
  assert.match(readFileSync(join(skill,'agents/openai.yaml'),'utf8'),/Overlord/);
  const text = readFileSync(join(skill,'SKILL.md'),'utf8');
  for (const guide of run('list').stdout.trim().split('\n'))
    assert.ok(text.includes('references/'+guide+'.md'),guide);
  for (const path of ['SKILL.md',...readdirSync(join(skill,'references')).map(n=>'references/'+n)]) {
    const source = join(skill,path);
    for (const [,link] of readFileSync(source,'utf8').matchAll(/\]\(([^)]+)\)/g))
      if (!link.startsWith('https://')) assert.ok(readFileSync(resolve(dirname(source),link.split('#')[0])).length);
  }
});

test('dry run, malformed options and check never write', t => {
  const {cwd,run} = sandbox(t);
  assert.equal(run('--dry-run','--agent','all').status,0);
  assert.equal(run('--agent','unknown').status,1);
  assert.equal(run('--project','--dir','custom').status,1);
  assert.deepEqual(readdirSync(cwd),[]);
});

test('protect local changes across targets and preserve originals on replacement', t => {
  const {run,skill,cwd} = sandbox(t);
  run();
  writeFileSync(join(skill,'SKILL.md'),'custom');
  assert.equal(run('--agent','all').status,1);
  assert.deepEqual(readdirSync(cwd),['.agents']);
  const result = run('--replace');
  assert.equal(result.status,0);
  const backup = result.stdout.split('Backup: ')[1].split('\n')[0];
  assert.equal(readFileSync(join(backup,'SKILL.md'),'utf8'),'custom');
  assert.equal(run('check').status,0);
});

test('project and custom destinations', t => {
  const {run,cwd} = sandbox(t);
  assert.equal(run('--project','--agent','all').status,0);
  assert.equal(run('check','--agent','all','--project').status,0);
  assert.deepEqual(readdirSync(cwd).sort(),['.agents','.claude','.cursor','.gemini','.github']);
  assert.equal(run('--dir','custom').status,0);
  assert.equal(run('check','--dir','custom').status,0);
});

test('reject redirected target even with replacement', {skip:process.platform==='win32'}, t => {
  const {run,cwd,skill} = sandbox(t);
  mkdirSync(dirname(skill),{recursive:true});
  symlinkSync(cwd,skill);
  assert.equal(run('--replace').status,1);
});
