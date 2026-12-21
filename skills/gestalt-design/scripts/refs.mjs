import { readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const directory = readFileSync(new URL('../references/reference-directory.md', import.meta.url), 'utf8');
export const sources = new Map([...directory.matchAll(/^- \[.+?\]\((https:\/\/[^)]+)\) · (.+)$/gm)]
  .map(([,url,question]) => [new URL(url).hostname.replace(/^www\./,''), {url,question}]));

// A topic selects a visual collection, a working UI index and a manual alternative.
// Live requests use fixed listings. The brief stays local.
const clip = category => 'webdesignclip.com/category/'+category+'/';
const httpster = tag => 'httpster.net/'+tag+'/';
const sankou = category => 'sankoudesign.com/category/'+category+'/';
const patterns = 'ui-patterns.com/patterns';
const shots = name => patterns+'/'+name;
const ui = 'coss.com';
const hyper = 'hyperui.dev';
const topics = {
  alerts: [/\b(?:permissions?|notifications?|reminders?)\b|opt[- ]?in\b|알림|권한|리마인더/, shots('PermissionPriming'), ui, 'dialog alert-dialog switch', 'checklist.design'],
  templates: [/\btemplates?\b|템플릿|템플레이트/, shots('TemplateGallery'), hyper, 'cards grids filters', 'refero.design'],
  onboarding: [/\bonboard(?:ing)?\b|checklists?|온보딩|첫\s?사용|체크리스트|시작\s?안내/, shots('OnboardingChecklist'), ui, 'progress steps checkbox', 'checklist.design'],
  empty: [/\b(?:empty[- ]states?|empty\s+(?:search\s+)?results?|blank[- ]slate)\b|빈\s?(?:상태|화면|목록|검색\s*결과)|결과\s?없/, shots('BlankSlate'), hyper, 'empty-states buttons', 'refero.design'],
  undo: [/\bundo\b|되돌리기|실행\s?취소/, shots('undo'), ui, 'toast button', 'checklist.design'],
  data: [/dashboard|analytics|admin|data table|inventory|\btable(s)?\b|\bfilters?\b|대시보드|관리자|재고|어드민|데이터|통계|차트|관리표|필터|매출/, shots('dashboard'), hyper, 'tables charts analytics-dashboard', 'tremor.so'],
  audio: [/\baudio\b|mixer|volume|fader|slider|오디오|음량|믹서|소리|슬라이더|페이더/, httpster('type/application-or-software'), ui, 'slider toggle toggle-group', 'designsystems.surf'],
  search: [/\bsearch\b|autocomplete|검색|자동\s?완성/, shots('TableFilter'), ui, 'autocomplete combobox input', 'refero.design'],
  chat: [/chat|agent|assistant|copilot|대화|챗|에이전트|채팅/, clip('app'), 'prompt-kit.com', 'prompt-input message chat-container', 'kokonutui.com'],
  nav: [/navigation|navbar|sidebar|menu|메뉴|내비|네비|사이드바|탐색/, 'navbar.gallery', patterns, 'navigationtabs breadcrumbs dropdownmenu', 'footer.design'],
  booking: [/booking|schedule|calendar|reservation|appointment|예약|예매|시간표|달력|캘린더|일정/, shots('CalendarPicker'), ui, 'calendar date-picker field', 'refero.design'],
  forms: [/sign[ -]?(up|in)|\bforms?\b|log[ -]?in|신청|가입|회원|로그인|양식|설문/, shots('InputFeedback'), hyper, 'form-layouts inputs buttons', 'checklist.design'],
  sport: [/scoreboard|sport|tennis|match score|점수|경기|스포츠|탁구|스코어/, clip('sports'), patterns, 'undo keyboard-shortcuts inplaceeditor', 'fontsinuse.com'],
  fashion: [/fashion|apparel|garment|denim|jeans|tailor|hem\b|수선|의류|옷|청바지|데님|패션|밑단|기장/, clip('fashion'), ui, 'slider number-field field', 'muuuuu.org'],
  editor: [/customiz|\beditor\b|\bin[ -]?(?:line|place)\b|configurator|engrave|preview|subtitles?|captions?|각인|새기|미리보기|편집(?!물)|인라인|커스텀|시안|옵션|자막|검수/, httpster('type/product'), patterns, 'livepreview undo inplaceeditor', 'coss.com'],
  shop: [/commerce|store|shopping|checkout|cart|order|쇼핑|결제|주문|장바구니|스토어|상품|커머스/, sankou('ec-onlineshop'), patterns, 'productpage shoppingcart wizard', 'refero.design'],
  local: [/neighbo[u]?rhood|street|district|동네|거리|가게|상가|상점|지역|골목|마을|지도/, clip('local-info'), patterns, 'hotspot gallery homelink', 'gdweb.co.kr'],
  dining: [/cafe|restaurant|food|coffee|카페|음식|식당|레스토랑|베이커리|커피/, httpster('type/food-drink'), patterns, 'productpage shoppingcart calendarpicker', 'gdweb.co.kr'],
  editorial: [/editorial|magazine|article|journal|typography|poem|book\b|매거진|편집물|기사|잡지|서체|타이포|읽기|시집|독서|신문/, httpster('type/magazine'), 'fontsinuse.com/in/2/formats/11/magazines-periodicals', '', 'typewolf.com'],
  motion: [/motion|scroll|animated|animation|interactive|모션|애니메이션|스크롤|인터랙|움직/, httpster('style/interactive'), sankou('experience-interact-play'), '', 'motion-primitives.com'],
  portfolio: [/portfolio|photograph|exhibition|포트폴리오|전시|작품|사진/, sankou('portfoliosite'), httpster('type/art-and-photography'), '', 'minimal.gallery'],
  slides: [/slides|presentation|report|deck\b|발표|프레젠테이션|슬라이드|보고서/, 'fontsinuse.com/in/2/formats/49/infographics-maps', hyper, 'charts tables', 'slidshift.com'],
  retro: [/retro|y2k|레트로|복고|옛날/, httpster('style/retro'), 'fontsinuse.com/in/2/formats/7/signs', '', 'webdesignmuseum.org'],
  dark: [/dark|다크|야간/, httpster('style/dark'), ui, 'switch field', 'darkmodedesign.com'],
  landing: [/landing|marketing|homepage|launch|랜딩|소개|홈페이지|출시|브랜드/, sankou('lp'), hyper, 'headers pricing ctas', 'siteinspire.com'],
  mobile: [/mobile|phone|모바일|휴대폰|스마트폰/, sankou('mobilefirst'), ui, 'sheet dialog tabs', 'refero.design'],
  app: [/app\b|product|tool|서비스|제품|도구|앱/, httpster('type/application-or-software'), ui, 'toolbar tabs menu', 'designsystems.surf'],
  explore: [/$^/, httpster('style/non-standard-layout'), clip('design'), '', 'siteinspire.com']
};
// Supplement the two live listings with task-specific manual leads. The
// directory also works without an executable or an HTML adapter for a site.
const related = [
  [/차트|그래프|데이터|\b(?:charts?|graphs?|dataviz)\b/, 'd3-graph-gallery.com tremor.so'],
  [/ux|사용성|리서치|경험|research/, 'story.pxd.co.kr checklist.design'],
  [/design system|디자인 시스템|토큰|tokens?/, 'designsystems.surf coss.com'],
  [/brutalis|experimental|실험적|파격|탈피/, 'brutalistwebsites.com are.na'],
  [/mood|art direction|무드|아트 디렉|분위기/, 'cosmos.so are.na'],
  [/한글|korean|한국어|국문/, 'noonnu.cc gdweb.co.kr'],
  [/일본|japan/, 'muuuuu.org sankoudesign.com'],
  [/font|typeface|글꼴|서체/, 'fontshare.com uncut.wtf'],
  [/읽기|타이포|typograph|reading|가독/, 'practicaltypography.com typescale.com fontpair.co'],
  [/effect|효과|입체|3d\b/, 'reactbits.dev ui.aceternity.com'],
  [/component|컴포넌트|버튼|button/, '21st.dev uiverse.io cult-ui.com'],
  [/cursor|hover|포인터|호버/, 'hover.dev motion-primitives.com'],
  [/transition|전환|타이밍|easing/, 'transitions.dev easings.net'],
  [/native|네이티브|제스처|gesture/, 'aniui.dev rive.app'],
  [/animation|애니메이션|모션/, 'animata.design magicui.design lottiefiles.com'],
  [/icons?|아이콘|픽토그램/, 'iconoir.com useanimations.com'],
  [/gradient|그라데이션|그라디언트/, 'gradient.style shadergradient.co'],
  [/대비|색상|팔레트|contrast|palette|colou?r/, 'realtimecolors.com'],
  [/background|texture|배경|질감|패턴/, 'fffuel.co haikei.app css-tricks.com'],
  [/webgl|shader|셰이더|쉐이더/, 'shaderpark.com shadertoy.com unicorn.studio'],
  [/archive|아카이브|retro|레트로|옛날/, 'versionmuseum.com webdesignmuseum.org']
];
function source(key) {
  const [domain, ...parts] = key.split('/');
  const item = sources.get(domain);
  if (!item) throw Error('Missing reference directory entry for '+domain);
  return { ...item, url: [item.url, ...parts].join('/') };
}
export function plan(brief, override) {
  const words = brief.normalize('NFKC').toLowerCase();
  const matches = Object.keys(topics).filter(name => topics[name][0].test(words));
  const topic = override ?? matches[0] ?? 'explore';
  if (!Object.hasOwn(topics,topic)) throw Error('Unknown topic. Use --list.');
  let [, gallery, index, targets, manual] = topics[topic];
  if (topic==='alerts' && !/권한|허용|permission|opt[- ]?in/.test(words) && /반복|요일|리마인더|reminder|schedule/.test(words)) {
    gallery=shots('ReminderScheduler');
    targets='time-picker toggle-group switch';
  }
  if (topic==='onboarding' && /tour|carousel|투어|안내/.test(words)) gallery=shots('OnboardingCarousel');
  if (topic==='data' && /table|filter|inventory|재고|관리표|필터/.test(words)) gallery=shots('TableFilter');
  if (topic==='booking' && /calendar|시간표|일정/.test(words)) gallery=shots('EventCalendar');
  if (topic==='forms' && /sign[ -]?up|registration|가입/.test(words)) gallery=shots('AccountRegistration');
  if (topic==='forms' && /(?:log|sign)[ -]?in|로그인/.test(words)) gallery='ui-patterns.com/collections/login-forms';
  if (topic==='shop' && /cart|checkout|장바구니|결제/.test(words)) targets='shoppingcart productpage wizard';
  if (topic==='editor' && /book|잡지|소식지|매거진/.test(words)) gallery=httpster('type/magazine');
  if (topic==='editor' && /subtitle|caption|자막|검수/.test(words)) {
    gallery=httpster('type/application-or-software');
    targets='inplaceeditor inputfeedback undo';
  } else if (topic==='editor' && /\bin[ -]?(?:line|place)\b|인라인/.test(words)) {
    gallery=shots('InplaceEditor');
    index=ui;
    targets='input field textarea';
  }
  if (topic==='booking' && /시간|time|slot/.test(words)) targets='calendar radio-group date-picker';
  const alternatives = new Set();
  for (const [domain,item] of sources) {
    if (words.includes(domain)) alternatives.add(domain);
  }
  for (const [match,domains] of related) {
    if (match.test(words)) for (const domain of domains.split(' ')) alternatives.add(domain);
  }
  alternatives.add(manual);
  for (const other of matches.filter(name => name !== topic).slice(0,2)) alternatives.add(topics[other][1]);
  if (/[가-힣]/.test(words)) alternatives.add('gdweb.co.kr');
  return { topic, gallery:source(gallery), index:source(index), targets,
    alternatives:[...alternatives].filter(key=>key!==gallery && key!==index).map(source) };
}

const readers = {
  'webdesignclip.com': [/<figure\b[^>]*>([\s\S]*?)<\/figure>/gi, /href="([^"]+)"[^>]*aria-label="Detail"/i],
  'httpster.net': [/<article\b[^>]*>([\s\S]*?)<\/article>/gi, /href="(\/website\/[^"]+)"/i],
  'sankoudesign.com': [/<figure\b[^>]*>([\s\S]*?)(?=<figure\b|$)/gi, /href="(https:\/\/sankoudesign\.com\/(?:web|lp)\/[^"#]+)"/i],
  'fontsinuse.com': [/<a\b([^>]*href="\/uses\/[^"]+"[^>]*>[\s\S]*?)<\/a>/gi, /href="(\/uses\/[^"]+)"/],
  'navbar.gallery': [/<a\b([^>]*href="\/navbar\/[^"]+"[^>]*>[\s\S]*?)<\/a>/gi, /href="(\/navbar\/[^"]+)"/]
};
const indexes = {
  'coss.com': /^\/ui\/docs\/components\/[\w-]+\/?$/,
  'hyperui.dev': /^\/components\/(?:application|marketing|templates)\/[\w-]+\/?$/,
  'prompt-kit.com': /^\/docs\/(?!installation|introduction|mcp$)[\w-]+\/?$/,
  'ui-patterns.com': /^\/patterns\/[\w-]+\/?$/
};
function link(raw, base, images=false) {
  if (!raw) return;
  try {
    const url = new URL(raw,base);
    const allowed = images ? [base.hostname,'assets.fontsinuse.com','cdn.navbar.gallery'] : [base.hostname];
    if (url.protocol==='https:' && !url.port && !url.username && !url.password &&
        allowed.includes(url.hostname) && url.pathname !== '/') return url.href;
  } catch { /* Ignore malformed gallery links. */ }
}

export function extract(url,html) {
  const base = new URL(url);
  const domain = base.hostname.replace(/^www\./,'');
  const items = new Map();
  const shotsPage = domain==='ui-patterns.com' && /^\/(patterns|collections)\//.test(base.pathname);
  if (readers[domain] || shotsPage) {
    const [blocks, pattern] = shotsPage ?
      [/<a\b([^>]*href="#screenshot-\d+"[^>]*>[\s\S]*?)<\/a>/gi, /href="(#screenshot-\d+)"/] : readers[domain];
    for (const [,block] of html.matchAll(blocks)) {
      const page = link(block.match(pattern)?.[1],base);
      if (!page || items.has(page)) continue;
      const img = block.match(/<img\b[^>]*>/i)?.[0] || '';
      const path = img.match(/data-src="([^"]+)"/i)?.[1] || img.match(/\ssrc="([^"]+)"/i)?.[1];
      const image = link(path,base,true);
      const label = img.match(/\salt="([^"]+)"/i)?.[1] || new URL(page).pathname;
      if (image) items.set(page,{page, image, label:label.replace(/&lt;.*?&gt;/g,'').replaceAll('&amp;nbsp;',' ').slice(0,130)});
    }
  } else if (indexes[domain]) {
    for (const [,path] of html.matchAll(/<a\s[^>]*?href=["']([^"']+)["']/gi)) {
      if (indexes[domain].test(path)) {
        const page = link(path,base);
        if (page) items.set(page,{page, label:path.split('/').filter(Boolean).at(-1)});
      }
    }
  }
  return [...items.values()];
}

export function rank(items, brief, targets='', offset=0) {
  const terms = [...new Set(brief.toLowerCase().match(/[\p{L}\p{N}]{2,}/gu) || [])];
  // Add native search terms for Japanese galleries and English component names.
  for (const [match,related] of [
    [/상점|상가|거리|동네/,['商店街','まち','地域案内']],
    [/예약|예매/,['calendar','reservation','予約']],
    [/결제|장바구니/,['cart','checkout','payment']],
    [/탁구|스포츠/,['卓球','ラケット','チーム','球団']],
    [/수선|청바지|옷/,['デニム','ジーンズ','衣服','仕立']],
    [/재고|필터|검색/,['filter','table','search']],
    [/대시보드|매출|차트/,['dashboard','chart','graph']],
    [/채팅|대화/,['chat','message']],
    [/사진|포트폴리오/,['photography','写真']],
    [/동작|모션/,['animation','motion']]
  ]) if (match.test(brief)) terms.push(...related);
  const priority = targets.split(' ').filter(Boolean);
  const score = ({label,page}) => {
    const text = (label+' '+page).toLowerCase();
    const order = priority.indexOf(label.toLowerCase());
    return terms.filter(word => text.includes(word)).length * 10 + (order<0 ? 0 : priority.length-order);
  };
  // Rotate equally ranked gallery examples by brief so distinct jobs do not all
  // inherit the first three entries. Keep the same brief reproducible.
  const start = items[0]?.image ? [...brief].reduce((n,c)=>(n*31+c.codePointAt(0))%items.length,0) : 0;
  const sorted = [...items.slice(start),...items.slice(0,start)].sort((a,b) => score(b)-score(a));
  return sorted.slice(offset, offset+3);
}

async function get(url,kind) {
  const res = await fetch(url,{signal:AbortSignal.timeout(9500),redirect:'error'});
  const mime = res.headers.get('content-type')?.split(';')[0].toLowerCase();
  if (!res.ok) throw Error('HTTP '+res.status);
  if (kind==='html' ? mime!=='text/html' : !/^image\/(jpeg|png|webp|avif)$/.test(mime))
    throw Error('Unexpected content type '+mime);
  const pieces = [];
  let size=0;
  for await (const bytes of res.body) {
    if ((size+=bytes.length)>4_000_000) throw Error('Response exceeds 4 MB');
    pieces.push(bytes);
  }
  return { bytes:Buffer.concat(pieces), ext:mime.split('/')[1] };
}
export async function discover(source,brief,targets,offset,read=get) {
  try {
    const {bytes} = await read(source.url,'html');
    const items = extract(source.url,bytes.toString('utf8'));
    if (!items.length) throw Error('No recognized case links. Try the listing manually or use an alternative.');
    if (offset>=items.length) throw Error('Offset exceeds the available cases.');
    return {url:source.url, available:items.length, cases:rank(items,brief,targets,offset)};
  } catch (err) { return {...source,error:err.message}; }
}

async function main() {
  const {values,positionals} = parseArgs({allowPositionals:true,options:{
    live:{type:'boolean'}, list:{type:'boolean'}, topic:{type:'string'},
    images:{type:'string'}, offset:{type:'string',default:'0'}
  }});
  if (values.list) return console.log(Object.keys(topics).join(' '));
  if (!positionals.length && !values.topic) throw Error('Supply keywords or --topic. Try --list.');
  const brief = positionals.join(' ');
  const offset = Number(values.offset);
  if (!Number.isSafeInteger(offset) || offset<0) throw Error('Use a non-negative integer offset.');
  const {topic,gallery,index,targets,alternatives}=plan(brief,values.topic);
  if (values.images && !values.live) throw Error('--images requires --live.');
  if (!values.live) return console.log(JSON.stringify({topic,mode:'offline',gallery,index,targets,alternatives},null,2));
  if (values.images) await mkdir(values.images);
  const listings = await Promise.all([gallery,index].map(item=>discover(item,brief,targets,offset)));
  if (values.images) {
    let i=0;
    for (const item of listings.flatMap(list=>list.cases||[])) {
      if (!item.image && item.page.startsWith('https://ui-patterns.com/patterns/')) {
        const detail = await discover({url:item.page},'', '',0);
        const shot = detail.cases?.[0];
        if (shot) Object.assign(item,{image:shot.image, screenshot:shot.page});
        else item.imageError=detail.error;
      }
      if (!item.image) continue;
      try {
        const {bytes,ext} = await get(item.image,'image');
        const path = join(values.images, ++i+'.'+ext);
        await writeFile(path,bytes,{flag:'wx'});
        item.local=path;
      } catch (err) { item.imageError=err.message; }
    }
  }
  const result={topic,mode:'candidates',listings,alternatives};
  const previews=listings.flatMap(list=>list.cases||[]).filter(item=>item.local);
  if (previews.length>1) {
    try {
      const {sheet}=await import('./compare.mjs');
      result.board=await sheet(previews.map(item=>item.local),values.images);
      previews.forEach((item,i)=>item.number=i+1);
    } catch(error) { result.boardError=error.message; }
  }
  if(values.images) {
    await writeFile(join(values.images,'sources.json'),JSON.stringify(result,null,2),{flag:'wx'});
    // This small companion manifest lets the browser desk import the selected
    // previews with their case URLs and labels. The images remain local files.
    const captures = previews.map((item, index) => ({
      name: item.label || `Reference ${index + 1}`,
      url: item.screenshot || item.page,
      file: basename(item.local)
    }));
    await writeFile(join(values.images,'gestalt-desk.json'),JSON.stringify({version:1,captures},null,2),{flag:'wx'});
  }
  console.log(JSON.stringify(result,null,2));
  if (listings.every(item=>item.error)) process.exitCode=1;
}
if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  main().catch(e=>{ console.error(e.message); process.exitCode=2; });
}
