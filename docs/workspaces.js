'use strict';

// Comparisons have separate notes and briefs. Source files remain in the shared
// browser library. Keep the original key readable for existing installations.
window.gestaltWorkspaces = (() => {
  const main = 'gestalt.desk.v1';
  const prefix = main + '.board.';
  const prefs = main + '.prefs';
  const active = main + '.active';
  const local = new Map();
  const validKey = id => typeof id === 'string' && (id === main ||
    (id.startsWith(prefix) && /^[a-f\d-]{36}$/.test(id.slice(prefix.length))));
  const freshKey = () => prefix + crypto.randomUUID();
  const parse = raw => {
    try {
      const value = JSON.parse(raw);
      if (value && typeof value === 'object' && !Array.isArray(value)) return value;
    } catch { /* A damaged draft must not stop other comparisons from opening. */ }
    return {};
  };
  function read(id) {
    if (local.has(id)) return local.get(id);
    try { return localStorage.getItem(id); } catch { return null; }
  }
  function write(id, text) {
    try {
      localStorage.setItem(id, text);
      local.delete(id);
      return true;
    } catch {
      local.set(id, text);
      return false;
    }
  }
  function remember(id) {
    try { sessionStorage.setItem(active, id); } catch { /* Optional per-tab preference. */ }
  }
  function current() {
    try {
      const id = sessionStorage.getItem(active);
      if (validKey(id) && read(id) !== null) return id;
    } catch { /* Open the default comparison. */ }
    return main;
  }
  function keys() {
    const keys = new Set([main, ...local.keys()]);
    try {
      for (let i = 0; i < localStorage.length; i++) keys.add(localStorage.key(i));
    } catch { /* List in-memory drafts only. */ }
    return [...keys].filter(validKey);
  }
  function boards() {
    return keys().map(id => {
      const state = parse(read(id));
      return { id, name: typeof state.name === 'string' ? state.name : '',
        count: Array.isArray(state.chosen) ? state.chosen.length : 0, updated: Number(state.updated) || 0 };
    }).sort((a, b) => b.updated - a.updated);
  }
  function settings() {
    return parse(read(prefs) || read(main));
  }
  function setSettings(data) { return write(prefs, JSON.stringify(data)); }

  let id = current();
  let original = read(id);
  function open(next) {
    if (!validKey(next)) return;
    const raw = read(next);
    if (!raw && next !== main) return;
    original = raw;
    id = next;
    remember(id);
    return parse(raw);
  }
  function start() {
    // A pair opened via a URL starts as a separate, unsaved comparison.
    id = freshKey();
    original = null;
  }
  function save(data, conflictName) {
    // Another tab can be writing a different draft. Preserve both versions
    // instead of overwriting an edit made after this tab was opened.
    const forked = read(id) !== original;
    if (forked) {
      start();
      data.name = conflictName;
      data.autoName = false;
    }
    const raw = JSON.stringify({ ...data, updated: Date.now() });
    const persisted = write(id, raw);
    original = raw;
    remember(id);
    return { forked, persisted, name: data.name };
  }
  function remove(other) {
    if (other === main || other === id || !validKey(other)) return false;
    try { localStorage.removeItem(other); } catch { if (!local.has(other)) return false; }
    local.delete(other);
    return true;
  }
  // A local capture belongs to the library, so deleting it also removes its
  // selections and notes from any inactive comparisons. Keep other rows intact.
  function without(raw, removed) {
    const draft = parse(raw);
    let changed = false;
    for (const field of ['chosen', 'notes', 'excluded']) {
      if (!Array.isArray(draft[field])) continue;
      const next = draft[field].filter(row => !removed.has(field === 'excluded' ? row : row?.[0]));
      if (next.length === draft[field].length) continue;
      draft[field] = next;
      changed = true;
    }
    return changed ? JSON.stringify(draft) : raw;
  }
  function usage(item) {
    const ids = new Set([item]);
    return keys().filter(key => {
      const raw = read(key);
      return raw !== without(raw, ids);
    }).length;
  }
  function forget(removed) {
    let persisted = true;
    for (const key of keys()) {
      const raw = read(key);
      const next = without(raw, removed);
      if (raw !== next && !write(key, next)) persisted = false;
    }
    // This expected deletion is not a competing edit. A genuinely different
    // version from a second tab still goes through the normal copy-on-edit path.
    original = without(original, removed);
    return persisted;
  }
  return { main, boards, open, start, save, remove, settings, setSettings, usage, forget,
    get id() { return id; }, get unsaved() { return id !== main && original === null; } };
})();
