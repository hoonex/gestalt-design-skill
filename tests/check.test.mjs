import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { parseSpec } from '../skills/gestalt-design/scripts/spec.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'gestalt-tests-'));
after(() => rmSync(temp, { recursive: true, force: true }));
const check = 'skills/gestalt-design/scripts/check.mjs';
function fixture(name, data) {
  const path = join(temp, name);
  writeFileSync(path, typeof data === 'string' ? data : JSON.stringify(data));
  return path;
}

function run(status, ...args) {
  const r = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8', timeout: 60000 });
  if (r.error) throw r.error;
  assert.equal(r.status, status, r.stdout + r.stderr);
  if (r.stdout) return JSON.parse(r.stdout);
}

test('invalid plans cannot silently drop requirements or run ambiguous actions', () => {
  for (const item of [
    { usable: [] }, { useable: ['#save'] }, { closer: [['a', 'b']] }, { key: 'Tab' },
    { hidden: ['#typo'] }, { scroll: 3, focused: 'button' }, { value: [['#thing', 45]] },
    { click: 'button', key: 'Enter', inView: ['main'] }
  ]) assert.throws(() => parseSpec({ steps: [{ name: 'Bad', ...item }] }));
  assert.throws(() => parseSpec({ viewports: [], steps: [{ name: 'Bad', inView: ['h1'] }] }));
});

test('missing file cannot pass the checker, renderer or historical lint', () => {
  const missing = join(temp, 'missing.html');
  run(2, check, missing);
  run(2, 'scripts/render.mjs', missing, join(temp, 'out'));
  run(2, 'scripts/slop-lint.mjs', missing);
});

for (const id of ['key', 'match', 'hem', 'pickup', 'orbit', 'pulse']) {
  test(id + ' interaction and layout at both sizes with an inspectable report', () => {
    const out = join(temp, id);
    const spec = 'docs/work/' + id + '.json';
    const { steps, viewports } = JSON.parse(readFileSync(join(root,spec)));
    const r = run(0, check, 'docs/work/' + id + '.html', '--spec', spec, '--out', out,
      ...(id === 'orbit' ? ['--reduced-motion'] : []));
    assert.equal(r.failed, 0);
    assert.equal(r.checks.length, steps.length * viewports.length);
    for (const row of r.checks) assert.ok(readFileSync(join(out, row.image)).length > 1000);
    assert.deepEqual(JSON.parse(readFileSync(join(out, 'results.json'))), r);
  });
}

test('a cleared field fails its retention check and the typed value stays out of JSON', () => {
  const app = fixture('forget.html', '<input oninput="this.value=String()">');
  const spec = fixture('forget.json', { viewports:[[360,740]], steps:[
    {name:'Retain', fill:['input','example-value'], value:[['input','example-value']]}
  ]});
  const result = run(1, check, app, '--spec', spec);
  assert.match(result.checks[0].failures[0], /unexpected control value/);
  assert.ok(!JSON.stringify(result).includes('example-value'));
});

test('the report cannot overwrite the project directory', () => {
  const entry = fixture('index.html', '<main>Original</main>');
  run(2, check, entry, '--out', temp);
  assert.equal(readFileSync(entry, 'utf8'), '<main>Original</main>');
});

test('mobile-only overlay, clipped control, weak contrast and colliding captions are detected', () => {
  const app = fixture('mobile.html', `<!doctype html><meta name="viewport" content="width=device-width">
    <style>body{background:white;font:18px system-ui}button{padding:10px 22px}
    @media(max-width:500px) {
      #cover{position:fixed;inset:0 auto auto 0;width:190px;height:65px;background:#ddd}
      p{position:absolute;top:100px;color:#eee}#frame{width:30px;overflow:hidden}
    }</style>
    <button id="apply">신청하기</button><b id="cover">선착순</b>
    <div id="frame"><button id="date">2026-12-20</button></div>
    <p id="one">첫 번째 문단입니다.</p><p id="two">두 번째 문단입니다.</p>`);
  const spec = fixture('mobile.json', { steps: [{
    name: 'Check <img src=x>', usable: ['#apply', '#date'], separate: [['#one', '#two']]
  }] });
  const r = run(1, check, app, '--spec', spec, '--out', join(temp, 'broken'));
  assert.equal(r.failed, 1);
  assert.deepEqual(r.checks[0].failures, []);
  const problems = r.checks[1].failures.join(' ');
  assert.match(problems, /#cover/);
  assert.match(problems, /#frame/);
  assert.match(problems, /#one and #two/);
  assert(!readFileSync(join(temp, 'broken', 'index.html'), 'utf8').includes('<img src=x>'));
  const review = run(0, 'scripts/slop-lint.mjs', app);
  assert.deepEqual(review.desktop.overlaps, []);
  assert.equal(review.mobile.overlaps[0].count, 1);
  assert.equal(review.mobile.lowContrast, 2);
  assert.ok(!('tellScore' in review));
});

test('keyboard path, Korean input, delayed text, grouping and requested style survive reduced motion', () => {
  const app = fixture('input.html', `<!doctype html><meta charset="utf-8">
    <style>label{display:block;color:#6427a5}p{margin-top:100px}
    @media(prefers-reduced-motion: reduce){body{--motion:off}}</style>
    <label for="query">옷 찾기</label><input id="query"><p>접수일</p>
    <output></output><script>query.oninput=()=>setTimeout(()=>document.querySelector("output").textContent=query.value,160)</script>`);
  const spec = fixture('input.json', { viewports: [[360, 740]], steps: [
    { name: 'Start', closer: [['label', '#query', 'p']], css: [['label', 'color', 'rgb(100, 39, 165)'], ['body', '--motion', 'off']] },
    { name: 'Focus', key: 'Tab', focused: '#query' },
    { name: 'Find', fill: ['#query', '회색 셔츠'], text: [['output', '회색 셔츠']] }
  ] });
  const r = run(0, check, app, '--spec', spec, '--reduced-motion');
  assert.equal(r.checks.length, 3);
});

test('a failed precondition stops later actions only at the affected width', () => {
  const app = fixture('guard.html', `<!doctype html>
    <style>@media(max-width:500px){#selection{display:none}}</style>
    <p id="selection">A17</p><button onclick="this.textContent='Saved'">Save</button>`);
  const spec = fixture('guard.json', { viewports: [[360, 740], [1440, 900]], steps: [
    { name: 'Verify selection', text: [['#selection', 'A17']] },
    { name: 'Save', click: 'button', text: [['button', 'Saved']] }
  ] });
  const r = run(1, check, app, '--spec', spec);
  assert.equal(r.failed, 1);
  assert.equal(r.checks[0].skipped, 1);
  assert.deepEqual(r.checks.map(x => x.size), ['360×740', '1440×900', '1440×900']);
  assert.equal(r.checks[2].name, 'Save');
});

test('script errors fail even when the rest of the screen fits', () => {
  const app = fixture('error.html', '<!doctype html><p>Loaded</p><script>throw Error("stale data")</script>');
  const r = run(1, check, app);
  assert.equal(r.failed, 2);
  assert.match(r.checks[0].failures[0], /stale data/);
});

test('a broken stylesheet fails even if the unstyled text fits', () => {
  const app = fixture('unstyled.html', '<link rel="stylesheet" href="missing.css"><p>Loaded</p>');
  const r = run(1, check, app);
  assert.equal(r.failed, 2);
  assert.match(r.checks[0].failures[0], /stylesheet.*missing.css/);
});

test('empty screens and ambiguous control selectors cannot yield a pass', () => {
  run(2, check, fixture('empty.html', '<!doctype html><div id="root"></div>'));
  const app = fixture('dupe.html', '<!doctype html><button>Save</button><button>Save</button>');
  const spec = fixture('dupe.json', { viewports: [[800, 600]], steps: [
    { name: 'Find one save button', usable: ['button'] }
  ] });
  assert.match(run(1, check, app, '--spec', spec).checks[0].failures[0], /found 2/);
});

test('scroll checks exercise native intermediate positions and flag colliding text only on narrow screens', () => {
  const app = fixture('story.html', `<!doctype html><meta name="viewport" content="width=device-width">
    <style>body{height:300vh;margin:0}p{position:fixed;left:10px;top:100px}p+p{top:200px}
    @media(max-width:500px){.middle p+p{top:100px}}</style>
    <p>First chapter</p><p>Second chapter</p>
    <script>onscroll=()=>document.body.classList.toggle("middle",Math.abs(scrollY-innerHeight)<10)</script>`);
  const r = run(0, check, app, '--scroll');
  assert.equal(r.checks.length, 18);
  assert.deepEqual(r.checks.filter(x => x.textOverlapCandidates).map(x => x.scrollY), [844]);
  const spec = fixture('story.json', { viewports: [[390, 844]], steps: [
    { name: 'Halfway', scroll: 0.5, separate: [['p:first-of-type', 'p:last-of-type']] }
  ] });
  assert.equal(run(1, check, app, '--spec', spec).failed, 1);
});
