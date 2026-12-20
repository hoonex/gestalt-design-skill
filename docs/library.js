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
  const terms = new Set([...Object.keys(preferred), ...screens.flatMap(s => s.keywords.split(' '))]);
  function words(value) {
    const list = lower(value).match(/[\p{L}\p{N}]+(?:[.-][\p{L}\p{N}]+)*/gu) || [];
    if (!list.length && value.trim()) return [lower(value)];
    return [...new Set(list.flatMap(w => {
      if (w.length === 1 && list.length > 1 && !terms.has(w)) return [];
      if (terms.has(w) || !/[가-힣]/.test(w)) return [w];
      const parts = [...terms].filter(t => t.length >= 2 && w.includes(t));
      return parts.length ? parts : [w];
    }))];
  }

  function contains(text, word) {
    if (!/^[가-힣]/.test(word)) return text.includes(word);
    return text.split(/[^가-힣]+/).some(token => token.startsWith(word));
  }

  function findScreens(query, section, platform) {
    const keys = words(query);
    const rows = screens.flatMap(item => {
      if (section === 'mine' ? !item.custom : section !== 'all' && !item.tags.includes(section)) return [];
      if (platform !== 'all' && item.platform !== platform) return [];
      const name = lower(item.name);
      const label = lower([item.ko, item.en, item.keywords, item.custom && item.url, item.platform === 'mobile' ? 'mobile 모바일 휴대폰' : item.platform === 'web' ? 'web 웹' : ''].filter(Boolean).join(' '));
      const context = lower([item.observeKo, item.observeEn].join(' '));
      const score = keys.reduce((n, word) => n + (name.includes(word) ? 20 : contains(label, word) ? 8 :
        word.length > 1 && contains(context, word) ? 2 : 0), 0);
      return score || !keys.length ? [{ item, score }] : [];
    }).sort((a, b) => b.score - a.score);
    // A generic word in a caption should not outweigh an exact match in a brief.
    return rows.filter(row => keys.length < 2 || rows[0].score < 8 || row.score >= 8).map(row => row.item);
  }

  function findSources(query) {
    const keys = words(query);
    return entries.flatMap(entry => {
      const name = lower(entry.name + ' ' + entry.url);
      const description = lower(entry.ko + ' ' + entry.en);
      let url = entry.url, best = Infinity, score = 0;
      for (const key of keys) {
        if (name.includes(key)) score += 20;
        if (contains(description, key)) score += 3;
        const options = Object.hasOwn(preferred, key) ? preferred[key] : [];
        const i = options.findIndex(link => sources.get(link)?.root === entry.url);
        if (i >= 0) {
          score += 12 - i;
          if (i < best) { url = options[i]; best = i; }
        }
      }
      return score || !keys.length ? [{ item: sources.get(url), score }] : [];
    }).sort((a, b) => b.score - a.score).map(row => row.item);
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
  return { screens, entries, get, findScreens, findSources, restore, onChange, add, remove, inspect };
})();
