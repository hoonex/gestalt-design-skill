import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../',import.meta.url));
for (const id of ['orbit','pulse','pickup']) {
  const file = 'docs/work/' + id;
  const out = 'gestalt-results/' + id;
  const result = spawnSync(process.execPath, [
    'skills/gestalt-design/scripts/check.mjs', file+'.html', '--spec', file+'.json',
    '--out', out, ...(id==='orbit' ? ['--reduced-motion'] : [])
  ], { cwd, encoding:'utf8' });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    console.error(result.stderr || result.stdout || result.signal);
    process.exitCode = result.status ?? 2;
  } else {
    console.log(id+' · '+JSON.parse(result.stdout).checks.length+' states passed · '+out+'/index.html');
  }
}
