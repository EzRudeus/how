import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync, execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(),'fieldwork-'));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  const cwd = join(root,'repo');
  mkdirSync(cwd);
  const git = (...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim();
  git('init','-q');
  writeFileSync(join(cwd,'sample.test.js'),'export default 1');
  git('add','.');
  git('-c','user.name=Test','-c','user.email=test@example.invalid','-c','commit.gpgSign=false','commit','-qm','Test');
  execFileSync(process.execPath,[fileURLToPath(new URL('../bin/rudy.mjs',import.meta.url)),'install','--dir',join(root,'skills')]);
  const input = join(root,'input.json');
  function run(command, data=null) {
    writeFileSync(input,JSON.stringify(data));
    const result = spawnSync(process.execPath,[join(root,'skills/rudy/scripts/fieldwork.mjs'),command,input],{cwd,encoding:'utf8'});
    return {code:result.status, result:result.stdout && JSON.parse(result.stdout)};
  }
  return {cwd,run,sha:git('rev-parse','HEAD')};
}

test('installed inventory and weekly counts use the selected repo',t=>{
  const {run,sha}=fixture(t);
  const inventory=run('audit').result;
  assert.equal(inventory.revision,sha);
  assert.equal(inventory.phases.flat().length,14);
  assert.equal(inventory.testPaths,1);
  assert.equal(run('week').result.withTestPaths,1);
});

test('ABBA compares paired timings and rejects missing data',t=>{
  const {run}=fixture(t);
  assert.equal(run('abba',[[10,5,6,12]]).result.speedup,2);
  for(const invalid of [[],[[0,1,1,2]],[[2,1,1]]]) assert.equal(run('abba',invalid).code,2);
});

test('a higher total cannot hide a lost decision',t=>{
  const {run}=fixture(t);
  const cases=Array.from({length:5},(_,i)=>({id:String(i),expected:'ok',a:i?'bad':'ok',b:'ok'}));
  assert.equal(run('eval',cases).code,0);
  cases[0].b='bad';
  assert.equal(run('eval',cases).code,1);
  cases[1].id='0';
  assert.equal(run('eval',cases).code,2);
});

test('strict queue rejects stale, dirty, self-reviewed or empty submissions',t=>{
  const {run,sha,cwd}=fixture(t);
  const check={sha,status:'passed',tests:2};
  const record={sha,builders:['A','B'],reviewers:['C','D'],changes:['core'],
    checks:{windows:check,linux:check,macos:check}};
  assert.equal(run('gate',record).code,0);
  for(const edit of [{sha:'old'},{reviewers:['a','D']},{changes:[]},{changes:['regular','core']},
    {changes:Array(4).fill('regular')},{checks:{}},...['old','skip','zero'].map(kind=>({
      checks:{...record.checks,linux:{...check,...({old:{sha:'old'},skip:{status:'skipped'},zero:{tests:0}}[kind])}}
    }))]) assert.equal(run('gate',{...record,...edit}).code,1);
  writeFileSync(join(cwd,'dirty'),'changed');
  assert.equal(run('gate',record).code,1);
});

test('chart finds the shortest forbidden path through cycles',t=>{
  const {run}=fixture(t);
  const graph={initial:'Start',edges:[['Start','A'],['A','Start'],['A','B'],['B','Fail'],['A','Fail']]};
  assert.equal(run('chart',graph).code,0);
  const failure=run('chart',{...graph,forbidden:['Fail']});
  assert.equal(failure.code,1);
  assert.deepEqual(failure.result.counterexample,['Start','A','Fail']);
  assert.equal(run('chart',{...graph,edges:[]}).code,2);
});
