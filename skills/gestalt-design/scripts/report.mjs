import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);

// Local contact sheet. Never insert page markup, URL parameters or input values.
export async function writeReport(out, { mode, spec, failed, checks }) {
  const groups = new Map();
  for (const row of checks) {
    if (!groups.has(row.name)) groups.set(row.name, []);
    groups.get(row.name).push(row);
  }
  const sections = [...groups].map(([name, rows]) => `
<section>
  <h2>${escape(name)}</h2>
  <div class="views">${rows.map(({ size, image, failures, skipped, textOverlapCandidates, checks }) => `
    <figure>
      <figcaption>
        <strong>${size}</strong>
        <b class="${failures.length ? 'fail' : ''}">${failures.length ? 'Failed' : 'Passed'}</b>
      </figcaption>
      <a href="${image}" aria-label="Open ${escape(name)} at ${size}"><img loading="lazy" src="${image}" alt=""></a>
      ${failures.map(f => '<p>' + escape(f) + '</p>').join('')}
      ${skipped ? '<small>Stopped this scenario. Remaining steps skipped · ' + skipped + '</small>' : ''}
      ${textOverlapCandidates ? '<small>Check text overlap by eye · ' + textOverlapCandidates + ' candidate pairs</small>' : ''}
      ${Object.keys(checks).length ? '<details><summary>What ran</summary><pre>' + escape(JSON.stringify(checks, null, 2)) + '</pre></details>' : ''}
    </figure>`).join('')}
  </div>
</section>`).join('');
  await writeFile(join(out, 'index.html'), `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Gestalt · Browser checks</title>
<style>
*{box-sizing:border-box}
body{margin:0;color:#202928;background:#f6f7f5;font:16px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}
main{max-width:1200px;margin:auto;padding:clamp(16px,4vw,60px)}
header{padding-bottom:2rem;border-bottom:2px solid}
h1,h2,p,figure{margin:0}h1{font-size:clamp(2rem,5vw,3.5rem);letter-spacing:-.04em;line-height:1.1;margin:.4em 0}
h2{font-size:1.4rem;margin-bottom:1rem}small{display:block;color:#525e5c;font-size:.9rem}
nav,figcaption{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-variant-numeric:tabular-nums}
a{color:inherit;text-underline-offset:4px}a:focus-visible{outline:3px solid #2642ba;outline-offset:3px}
section{padding:2rem 0;border-bottom:1px solid #c3cac7}
.views{display:flex;flex-wrap:wrap;gap:clamp(24px,3vw,40px)}
figure{flex:1 1 260px;min-width:0}figcaption{margin-bottom:.6rem}
figure a{display:block;background:#e6eae7;padding:12px}
img{display:block;width:100%;height:min(46vh,435px);object-fit:contain}
b{color:#00614c}p,.fail{color:#a42818}p,figure small{margin-top:.7em}
details{margin-top:.6rem}summary{cursor:pointer}pre{font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere}
</style>
<main>
<header>
<nav><strong>Gestalt / Browser checks</strong><a href="results.json">View JSON</a></nav>
<h1>${failed ? '<span class="fail">' + failed + ' of ' + checks.length + ' states failed</span>' : 'All ' + checks.length + ' states passed'}</h1>
<small>${spec ? 'Project checks' : 'Basic checks only'} · Motion preference ${mode}. Open an image for full size. Review visual quality separately.</small>
</header>
${sections}
</main>
</html>\n`);
}
