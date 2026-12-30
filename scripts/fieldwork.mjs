import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';

const [mode = 'audit', path] = process.argv.slice(2);
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trimEnd();
const read = () => JSON.parse(readFileSync(path, 'utf8'));
function requireThat(ok, message) { if (!ok) throw Error(message); }

function audit() {
  const files = git('ls-files','-z').split('\0').filter(Boolean);
  const commits = git('log','-100','--format=%h %cs').split('\n');
  const tests = files.filter(f => /(^|\/)(__tests__|tests?|specs?)\/|\.(test|spec)\./i.test(f));
  const phases = [
    ['History', '01 Retention'],
    ['Evidence', '02 Compute', '03 Tool latency', '05 Failure replay'],
    ['Code', '04 Runtime', '06 Redundancy', '07 Cost'],
    ['Maintenance', '08 Triage', '09 Tests', '10 CI']
  ];
  return {
    revision:git('rev-parse','HEAD'), branch:git('branch','--show-current'),
    shallow:git('rev-parse','--is-shallow-repository') === 'true',
    dirty:Boolean(git('status','--porcelain')), commitsSampled:commits.length,
    oldestSample:commits.at(-1), tracked:files.length, testPaths:tests.length,
    workflows:files.filter(f => /^\.github\/workflows\/.*\.ya?ml$/.test(f)),
    scope:'Local inventory only. History retention, outcomes, costs and remote checks require separate evidence.',
    phases
  };
}

function benchmark(rows) {
  requireThat(Array.isArray(rows) && rows.length > 0, 'Supply ABBA blocks');
  const sums = [0,0];
  for (const row of rows) {
    requireThat(Array.isArray(row) && row.length === 4 &&
      row.every(n => Number.isFinite(n) && n > 0), 'Expected four positive measurements per block');
    sums[0] += row[0] + row[3];
    sums[1] += row[1] + row[2];
  }
  const [before, after] = sums.map(sum => sum / (2 * rows.length));
  requireThat(Number.isFinite(before + after) && Number.isFinite(before / after),'Out of range');
  return {blocks:rows.length,before,after,speedup:before/after,reductionPercent:100*(1-after/before)};
}

function evaluate(rows) {
  requireThat(Array.isArray(rows) && rows.length >= 5, 'Supply at least five held-out decisions');
  const seen = new Set();
  const regressions = [];
  let baseline = 0, candidate = 0;
  for (const {id, expected, a, b} of rows) {
    requireThat([id, expected, a, b].every(s => typeof s === 'string' && s.trim()) &&
      !seen.has(id.trim()), 'Missing decision or duplicate case');
    seen.add(id.trim());
    baseline += Number(a === expected);
    candidate += Number(b === expected);
    if (a === expected && b !== expected) regressions.push(id);
  }
  const pass = candidate > baseline && !regressions.length;
  if (!pass) process.exitCode = 1;
  return {cases:rows.length,baseline,candidate,regressions,pass};
}

function chart({initial, edges, forbidden = []}) {
  const valid = s => typeof s === 'string' && /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(s) && s !== 'end';
  requireThat(valid(initial) && Array.isArray(edges) && edges.length &&
    Array.isArray(forbidden) && forbidden.every(valid), 'Expected initial, edges and optional forbidden states');
  const graph = new Map();
  const lines = ['flowchart LR'];
  for (const edge of edges) {
    requireThat(Array.isArray(edge) && edge.length === 2 && edge.every(valid), 'Use pairs of simple state names');
    const [from,to] = edge;
    if (!graph.has(from)) graph.set(from,[]);
    graph.get(from).push(to);
    lines.push('  '+from+' --> '+to);
  }
  requireThat(graph.has(initial), 'Initial state has no transitions');
  const queue = [initial], parent = new Map([[initial,null]]), bad = new Set(forbidden);
  for (const state of queue) {
    if (bad.has(state)) {
      const path = [];
      for (let s = state; s !== null; s = parent.get(s)) path.push(s);
      process.exitCode = 1;
      return {counterexample:path.reverse(), mermaid:lines.join('\n')};
    }
    for (const next of graph.get(state) ?? []) {
      if (parent.has(next)) continue;
      parent.set(next,state);
      queue.push(next);
    }
  }
  return {reachable:queue, counterexample:null, mermaid:lines.join('\n')};
}

function gate({sha, changes, builders, reviewers, checks}) {
  const head = git('rev-parse','HEAD');
  const reasons = [];
  if (sha !== head || git('status','--porcelain')) reasons.push('Stale revision or dirty checkout');
  if (!Array.isArray(changes) || !changes.length || changes.length > 3 ||
      changes.some(kind => !['core','regular'].includes(kind)) ||
      (changes.includes('core') && changes.length !== 1)) reasons.push('Invalid batch');
  const validPeople = group => Array.isArray(group) && group.length === 2 &&
    group.every(person => typeof person === 'string' && person.trim());
  if (!validPeople(builders) || !validPeople(reviewers) ||
      new Set([...builders,...reviewers].map(s=>s.trim().toLowerCase())).size !== 4) {
    reasons.push('Need two independent builders and two independent reviewers');
  }
  for (const os of ['linux','macos','windows']) {
    const result = checks?.[os];
    if (result?.sha !== head || result.status !== 'passed' ||
        !Number.isSafeInteger(result.tests) || result.tests < 1) reasons.push('Missing or failed ' + os);
  }
  if (reasons.length) process.exitCode = 1;
  return {head, pass:!reasons.length, reasons, source:'Supplied evidence, verify identities and CI independently'};
}

function week() {
  const end = Date.now();
  const start = end - 7 * 86400000;
  const rows = git('log','--first-parent','--since-as-filter='+Math.floor(start/1000),
    '--format=%ct%x09%H%x09%s').split('\n').filter(Boolean);
  const hours = Array(168).fill(0);
  const days = Array(7).fill(0);
  let reverts = 0, withTests = 0;
  for (const row of rows) {
    const [time,sha,...title] = row.split('\t');
    const hour = Math.floor((Number(time)*1000-start)/3600000);
    if (hour < 0 || hour >= 168) continue;
    hours[hour]++;
    days[Math.floor(hour/24)]++;
    if (/^revert\b/i.test(title.join(' '))) reverts++;
    if (/^(?:.*\/)?(?:__tests__|tests?|specs?)\/|\.(?:test|spec)\./im.test(
      git('diff-tree','--root','--first-parent','-m','--no-commit-id','--name-only','-r',sha))) withTests++;
  }
  const total = days.reduce((a,b)=>a+b,0);
  return {start:new Date(start),end:new Date(end),days,total,peakHour:Math.max(...hours),
    peakDay:Math.max(...days),perHour:total/168,revertSubjects:reverts,withTestPaths:withTests,
    shallow:git('rev-parse','--is-shallow-repository') === 'true',
    note:'First-parent history only. File names and revert subjects are proxies. CI, incidents and agent counts need independent evidence.'};
}

try {
  const commands = {audit, week, chart:()=>chart(read()), gate:()=>gate(read()), abba:()=>benchmark(read()), eval:()=>evaluate(read())};
  requireThat(Object.hasOwn(commands, mode), 'Usage: fieldwork.mjs audit | week | chart file.json | gate file.json | abba file.json | eval file.json');
  console.log(JSON.stringify(commands[mode](), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
