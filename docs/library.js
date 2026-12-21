'use strict';

// Keep the catalog, saved selections and private files separate. A directory
// lookup may return a more specific URL than the site's home page.
window.gestaltLibrary = (() => {
  const { entries, preferred } = window.gestaltCatalog;
  const screens = window.gestaltCases;
  const sources = new Map();
  for (const entry of entries) {
    const urls = new Set([entry.url, ...Object.values(preferred).flat().filter(url => url.startsWith(entry.url + '/'))]);
    for (const url of urls) {
      sources.set(url, { ...entry, url, id: url, root: entry.url, link: true });
    }
  }
  const get = id => screens.find(item => item.id === id) || sources.get(id);
  const lower = s => s.normalize('NFKC').trim().toLowerCase();
  const tokenize = s => lower(s).match(/[\p{L}\p{N}]+/gu) || [];
  const address = url => lower(url || '').replace(/^(?:https?:\/\/)?(?:www\.)?/, '').replace(/\/+$/, '');
  const page = url => address((url || '').split(/[?#]/)[0]);
  const under = (target, base) => target === base || target.startsWith(base + '/');
  const destinations = new Map([...sources.values()].map(item => [page(item.url), item]));
  // Only specific listings carry task vocabulary. A directory home page or a
  // secondary recommendation doesn't tell us what a personal screenshot shows.
  const listingTerms = new Map();
  for (const [term, [url]] of Object.entries(preferred)) {
    if (!url || sources.get(url)?.root === url || ['autocomplete', '자동완성'].includes(term)) continue;
    const key = page(url);
    if (!listingTerms.has(key)) listingTerms.set(key, []);
    listingTerms.get(key).push(term);
  }
  const platforms = new Map([
    ...['mobile','phone','모바일','휴대폰','스마트폰'].map(key => [key, 'mobile']),
    ...['web','desktop','pc','웹','데스크톱','데스크탑'].map(key => [key, 'web'])
  ]);
  const terms = new Set([...Object.keys(preferred), ...platforms.keys(),
    ...screens.flatMap(s => tokenize([s.name, s.ko, s.en, s.keywords].join(' ')))]);
  const korean = [...terms].filter(t => /^[가-힣]{2,}$/.test(t)).sort((a, b) => b.length - a.length);
  const filler = new Set(['화면','페이지','앱','작업','방법','사용자','선택','선택한','만들기','디자인','ui','ux','app','screen','page','design','the','and','with','for','a','to','of','in','on']);
  const forms = { '빈 상태':'빈상태',
    '빈 목록':'빈목록', '빈 화면':'빈화면', '실행 취소':'실행취소', '자동 완성':'자동완성', '체크 리스트':'체크리스트',
    '회원 가입':'회원가입', '할 일':'할일', '디자인 시스템':'디자인시스템', '첫 사용':'온보딩', '시작 안내':'시작안내', '데스크탑':'데스크톱' };
  // A task phrase often contains context words that are useful to a person but
  // too broad for a screenshot lookup. Keep the phrase in the UI while using
  // the interaction terms that distinguish the matching examples.
  const intents = [
    { re: /(?:empty|blank)\s+(?:search\s+)?results?|빈\s*(?:검색\s*)?(?:결과|목록|화면|상태)|(?:검색\s*)?(?:결과|목록|화면|상태)\s*(?:이|가)?\s*없/, keys: ['empty'], required: ['empty'], drop: ['search', 'result', 'results','검색','결과','빈상태','빈화면','빈목록'] },
    { re: /(?:notification|notifications|알림).*(?:permission|permissions|opt[ -]?in|allow|허용|권한|설정)|(?:permission|permissions|opt[ -]?in|allow|허용|권한).*(?:notification|notifications|알림)/, keys: ['notification', 'permission'], required: ['permission'], drop: ['setting', 'settings', '설정','알림','권한','허용','opt-in'] },
    { re: /(?:in[ -]?(?:line|place)\s+edit|인라인\s*(?:편집|수정))/, keys: ['inline', 'edit'], required: ['inline', 'edit'], drop: ['editing','인라인','편집','수정','in-place','inplace'] },
    { re: /(?:autocomplete|auto\s+complete|자동\s*완성|검색어\s*자동)/, keys: ['autocomplete', 'search'], required: ['autocomplete'], drop: [] }
  ];
  function intentFor(input) {
    return intents.find(item => item.re.test(input) &&
      !(item.required?.includes('permission') && /반복|reminder|schedule|일정/.test(input)));
  }
  function queryKeys(query) {
    const input = lower(query);
    const profile = intentFor(input);
    const keys = words(query);
    if (!profile) return keys;
    const kept = keys.filter(key => !profile.drop.includes(key));
    return [...new Set([...profile.keys, ...kept])];
  }
  function words(value) {
    let input = lower(value).replace(/\s+/g, ' ')
      .replace(/\b(?:sign|log)[ -]?in\b/g, 'login').replace(/\bsign[ -]?up\b/g, 'signup')
      .replace(/\bdesign[ -]systems?\b/g, 'designsystem');
    for (const [phrase, replacement] of Object.entries(forms)) input = input.replaceAll(phrase, replacement);
    const list = input.match(/[\p{L}\p{N}]+(?:[.-][\p{L}\p{N}]+)*/gu) || [];
    if (!list.length && input) return [input];
    const result = list.flatMap(w => {
      if (w.length === 1 && list.length > 1 && !terms.has(w)) return [];
      if (/^[a-z]+s$/.test(w) && terms.has(w.slice(0, -1))) return [w.slice(0, -1)];
      if (terms.has(w) || !/[가-힣]/.test(w)) return [w];
      // Prefer the longest known Korean word at each position. A suffix in a
      // sentence should not turn a known topic into an unrelated substring.
      const parts = [];
      for (let i = 0; i < w.length;) {
        const term = korean.find(t => w.startsWith(t, i));
        if (term) parts.push(term);
        i += term?.length || 1;
      }
      return parts.length ? parts : [w];
    });
    const keys = [...new Set(result)];
    const specific = keys.filter(w => !filler.has(w));
    return specific.length ? specific : keys.length ? keys : input ? [input] : [];
  }
  const contains = (tokens, word) => tokens.some(token => token === word || (word.length >= 2 && token.startsWith(word)));
  const index = new WeakMap();
  function indexed(item) {
    if (!index.has(item)) {
      const file = lower(item.fileName || '');
      const stem = file.replace(/\.[^.]+$/, '');
      const personal = item.custom ? [
        ...tokenize(stem), ...(listingTerms.get(page(item.url)) || []),
        ...(intentFor(lower(item.name))?.keys || []), ...(intentFor(stem.replace(/[_-]/g,' '))?.keys || [])
      ] : [];
      index.set(item, {
        name: lower(item.name), names: tokenize(item.name), file, stem,
        labels: [...tokenize([item.ko, item.en, item.keywords].filter(Boolean).join(' ')), ...personal],
        description: tokenize([item.observeKo, item.observeEn].filter(Boolean).join(' ')),
        url: lower(item.url || ''), urlTokens: tokenize(item.url || '')
      });
    }
    return index.get(item);
  }
  function findScreens(query, section = 'all', platform = 'all') {
    const input = lower(query);
    const base = page(input);
    const byAddress = input.includes('://') || destinations.has(base);
    const tokens = byAddress ? [] : queryKeys(query);
    const intent = intentFor(input);
    const required = intent?.required || [];
    const devices = new Set(tokens.map(k => platforms.get(k)).filter(Boolean));
    const keys = tokens.filter(k => !platforms.has(k));
    const rows = [];
    for (const item of screens) {
      if (section === 'mine' ? !item.custom : section !== 'all' && !item.tags.includes(section)) continue;
      if (platform !== 'all' && item.platform !== platform) continue;
      const s = indexed(item);
      const exact = input && (input === s.url || input === item.id || input === s.file || input === s.stem ||
        (item.original && input === lower(item.original)));
      if (exact) { rows.push({item, score:100, exact:true}); continue; }
      if (byAddress) {
        if (item.url && (/[?#]/.test(input) ? address(item.url) === address(input) : under(page(item.url), base))) {
          rows.push({item, score:1, hits:1});
        }
        continue;
      }
      if (devices.size === 1 && !devices.has(item.platform)) continue;
      if (item.custom && input && s.name === input) {
        rows.push({item, score:100, hits:keys.length, exact:true});
        continue;
      }
      let score = 0, hits = 0, strong = 0;
      for (const key of keys) {
        const name = contains(s.names, key) || s.name === key;
        const label = contains(s.labels, key);
        const personal = item.custom && (s.name.includes(key) || s.stem.includes(key) || contains(s.urlTokens, key));
        if (name || label || personal) {
          hits++;
          if (required.includes(key) && (name || label)) strong++;
          score += name ? 20 : label ? 10 : 8;
        } else if (key.length >= 2 && contains(s.description, key)) score += 2;
        else if (keys.length === 1 && key.length >= 3 && s.name.includes(key)) score += 1;
      }
      if ((score || !keys.length) && (!required.length || strong)) rows.push({ item, score, hits, strong });
    }
    if (rows.some(r => r.exact)) return rows.filter(r => r.exact).map(r => r.item);
    // One common word must not swamp a match for the whole task. Allow a
    // partial match for longer briefs, including unknown product names.
    const most = rows.reduce((n, r) => Math.max(n, r.hits), 0);
    return rows.filter(row => row.hits >= Math.ceil(most * 2 / 3))
      .sort((a,b) => b.hits - a.hits || b.score - a.score).map(row => row.item);
  }
  function findSources(query) {
    const input = lower(query);
    const direct = input && (destinations.get(page(input)) || sources.get(entries.find(s => lower(s.name) === input)?.url));
    if (direct) return [direct];
    const keys = queryKeys(query);
    return entries.flatMap(entry => {
      const s = indexed(entry);
      let url = entry.url, best = 0, score = 0;
      for (const key of keys) {
        if (s.name === key || s.url.replace(/^https?:\/\/(www\.)?/, '') === key) score += 32;
        else if (contains(s.names, key) || contains(s.urlTokens, key)) score += 6;
        if (contains(s.labels, key)) score += 2;
        const options = Object.hasOwn(preferred, key) ? preferred[key] : [];
        const i = options.findIndex(link => sources.get(link)?.root === entry.url);
        if (i >= 0) {
          // A direct pattern link is more useful than a broad resource that
          // happens to match both the platform and the requested interaction.
          const platformHint = platforms.has(key) && keys.some(k => !platforms.has(k));
          const weight = platformHint ? 3 - i : (options[i] !== entry.url ? 27 : 20) - i * 2;
          score += Math.max(1, weight);
          if (weight > best) { url = options[i]; best = weight; }
        }
      }
      return score || !keys.length ? [{ item: sources.get(url), score }] : [];
    }).sort((a, b) => b.score - a.score).map(row => row.item);
  }

  function forSource(source) {
    if (!source?.link) return [];
    const base = page(source.url);
    return screens.filter(item => item.image && item.url && under(page(item.url), base));
  }

  let database;
  function openDB() {
    if (database) return database;
    database = new Promise((resolve, reject) => {
      const request = indexedDB.open('gestalt-reference-desk', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('screens', { keyPath: 'id' });
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
    return database;
  }
  async function transact(mode, run) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('screens', mode);
      const result = run(tx.objectStore('screens'));
      tx.oncomplete = () => resolve(result?.result);
      tx.onabort = () => reject(tx.error);
    });
  }
  function display({ file, ...record }) {
    return { ...record, custom: true, tags: [], image: file && URL.createObjectURL(file) };
  }
  // A notification only signals that IndexedDB changed. No draft, URL or file
  // content needs to be sent to another tab.
  let channel;
  try { channel = new BroadcastChannel('gestalt-reference-desk.library'); } catch { /* Optional. */ }
  function onChange(refresh) {
    if (channel) channel.onmessage = refresh;
    window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  }
  async function restore() {
    const rows = await transact('readonly', store => store.getAll());
    const old = new Map(screens.filter(s => s.custom).map(item => [item.id, item]));
    const current = rows.sort((a, b) => b.created - a.created).map(row => {
      const item = old.get(row.id) || display(row);
      old.delete(row.id);
      return item;
    });
    // Reuse Blob URLs in open viewers and retire just those that were removed.
    for (const item of old.values()) if (item.image) URL.revokeObjectURL(item.image);
    screens.splice(0, screens.length, ...current, ...screens.filter(s => !s.custom));
    return new Set(old.keys());
  }
  async function add(records) {
    await transact('readwrite', store => { for (const row of records) store.add(row); });
    screens.unshift(...records.map(display));
    channel?.postMessage('changed');
  }
  async function remove(item) {
    if (!item.custom || !screens.includes(item)) return;
    await transact('readwrite', store => store.delete(item.id));
    if (item.image) URL.revokeObjectURL(item.image);
    const index = screens.indexOf(item);
    if (index >= 0) screens.splice(index, 1);
    channel?.postMessage('changed');
  }

  async function inspect(file) {
    if (!/^image\/(png|jpeg|webp|avif)$/.test(file.type) || !file.size) throw Error('format');
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      return image.naturalWidth / image.naturalHeight < 0.7 ? 'mobile' : 'web';
    } finally { URL.revokeObjectURL(url); }
  }
  return { screens, entries, get, findScreens, findSources, forSource, restore, onChange, add, remove, inspect };
})();
