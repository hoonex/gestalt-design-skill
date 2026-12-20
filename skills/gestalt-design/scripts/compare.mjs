import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import { basename, extname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { launchBrowser, openPage, pageURL } from './browser.mjs';

const types = { '.jpg':'jpeg', '.jpeg':'jpeg', '.webp':'webp', '.png':'png', '.avif':'avif' };

// Also used by refs. Render previews in an isolated document without opening
// remote markup. Only numbers go on the pixels, so labels cannot bias the view.
export async function sheet(paths, folder, browser) {
  const own = !browser;
  browser ??= await launchBrowser();
  const columns = Math.min(3, paths.length === 4 ? 2 : paths.length);
  const cell = Math.floor(Math.min(720, 1620 / columns));
  try {
    const page = await browser.newPage({ viewport:{ width:cell * columns, height:1 } });
    await page.setContent(`<style>
      body{margin:0;display:grid;grid-template-columns:repeat(${columns},1fr);background:#ddd}
      figure{margin:0;padding:6px;display:grid;align-content:start;justify-items:center;gap:5px}
      img{width:100%;height:auto;max-height:${cell * 1.3}px;object-fit:contain}
      figcaption{font:15px system-ui;color:#222}
    </style>`);
    for (const path of paths) {
      const src = 'data:image/' + types[extname(path).toLowerCase()] + ';base64,' + (await readFile(path)).toString('base64');
      await page.evaluate(async src => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const figure = document.createElement('figure');
        const label = document.createElement('figcaption');
        label.textContent = document.querySelectorAll('figure').length + 1;
        figure.append(img,label);
        document.body.append(figure);
      },src);
    }
    const out = join(folder, 'board.png');
    await writeFile(out, await page.screenshot({fullPage:true}), {flag:'wx'});
    return out;
  } finally { if (own) await browser.close(); }
}

export async function compare(args) {
  const { values, positionals:[folder,...files] } = parseArgs({ args, allowPositionals:true, options:{
    size:{type:'string', default:'1440x900'}
  }});
  if (!folder || files.length < 2 || files.length > 12)
    throw Error('Use compare.mjs NEW_FOLDER FILE FILE... [--size 390x844] with 2 to 12 local files.');
  const [width,height] = values.size.split('x').map(Number);
  if (!/^\d+x\d+$/.test(values.size) || [width,height].some(n => n < 100 || n > 4096))
    throw Error('Use WIDTHxHEIGHT in pixels (100 to 4096).');
  for (const file of files) {
    const ext = extname(file).toLowerCase();
    if (!(types[ext] || ['.html','.htm'].includes(ext)) || !(await stat(file)).isFile())
      throw Error('Expected a local page or screenshot: '+file);
  }
  await mkdir(folder);
  const browser = await launchBrowser();
  try {
    const entries = [];
    for (const [index,file] of files.entries()) {
      const item = { number:index+1, source:basename(file), image:file };
      if (!types[extname(file).toLowerCase()]) {
        const page = await browser.newPage({ viewport:{width,height}, reducedMotion:'reduce' });
        await openPage(page,pageURL(file));
        item.image = join(folder,item.number+'.png');
        await writeFile(item.image,await page.screenshot(),{flag:'wx'});
        await page.close();
      }
      entries.push(item);
    }
    return {board:await sheet(entries.map(item=>item.image),folder,browser), entries};
  } finally { await browser.close(); }
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  compare(process.argv.slice(2)).then(result=>console.log(JSON.stringify(result,null,2))).catch(error=>{
    console.error(error.message);
    process.exitCode=2;
  });
}
