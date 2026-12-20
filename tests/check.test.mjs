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

function run(status, ...args) {
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8', timeout: 90000 });
  if (result.error) throw result.error;
  assert.equal(result.status, status, result.stdout + result.stderr);
  return result.stdout ? JSON.parse(result.stdout) : null;
}
function fixture(name, content) {
  const path = join(temp, name);
  writeFileSync(path, content);
  return path;
}

test('invalid plans reject typos, empty assertions and ambiguous actions', () => {
  for (const item of [
    { usable: [] }, { useable: ['#save'] }, { closer: [['a', 'b']] },
    { key: 'Tab' }, { hidden: ['#typo'] }, { scroll: 3, focused: 'button' },
    { value: [['#thing', 45]] }, { click: 'button', key: 'Enter', inView: ['main'] }
  ]) assert.throws(() => parseSpec({ steps: [{ name: 'Bad', ...item }] }));
  assert.throws(() => parseSpec({ viewports: [], steps: [{ name: 'Bad', inView: ['h1'] }] }));
});

test('missing files and failed resources cannot pass the checker', () => {
  const missing = join(temp, 'missing.html');
  run(2, check, missing);
  const broken = fixture('broken.html', '<!doctype html><link rel="stylesheet" href="missing.css"><main>text</main>');
  run(1, check, broken);
});

test('the new gallery loads without overflow or runtime errors', () => {
  const report = run(0, check, 'docs/index.html');
  assert.equal(report.failed, 0);
  assert.equal(report.checks.length, 2);
  for (const row of report.checks) assert.equal(row.failures.length, 0);
});

test('the gallery interaction spec checks the same sound state in both views', () => {
  const spec = fixture('gallery.json', JSON.stringify({
    viewports: [[390, 844], [1280, 720]],
    steps: [
      { name: 'Load', usable: ['header [data-modal="install"]', '#language', 'header [data-modal="directory"]'] },
      { name: 'Open mixer', click: '[aria-controls="mixer"]', inView: ['#mixer'], hidden: ['#valley'], usable: ['#reset'] },
      { name: 'Set rain', fill: ['.channel[data-id="rain"] input', '20'], value: [['.channel[data-id="rain"] input', '20']] },
      { name: 'Open landscape', click: '[aria-controls="valley"]', inView: ['#valley'], hidden: ['#mixer'] },
      { name: 'Open rain control', click: '[data-id="rain"] .spot', inView: ['#range-rain'], usable: ['#range-rain'] },
      { name: 'Keep level', value: [['#range-rain', '20']] },
      { name: 'English', click: '#language', text: [['#language', '한국어']] }
    ]
  }));
  const report = run(0, check, 'docs/index.html', '--spec', spec);
  assert.equal(report.failed, 0);
  assert.equal(report.checks.length, 14);
});

test('a typed value stays out of checker reports', () => {
  const app = fixture('forget.html', '<input oninput="this.value=String()">');
  const spec = fixture('forget.json', JSON.stringify({
    viewports: [[360, 740]],
    steps: [{ name: 'Retain', fill: ['input', 'example-value'], value: [['input', 'example-value']] }]
  }));
  const report = run(1, check, app, '--spec', spec);
  assert.match(report.checks[0].failures[0], /unexpected control value/);
  assert.ok(!JSON.stringify(report).includes('example-value'));
});
