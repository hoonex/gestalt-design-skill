'use strict';

// An untouched screen has a single blank note. Keep the first note at the same
// location in saved drafts so older single-mark comparisons remain readable.
window.gestaltNotes = (() => {
  const groups = new Map();
  const blank = () => ({ note: '', avoid: '', point: null });
  const used = row => !!(row.note || row.avoid || row.point);
  function group(id) {
    if (!groups.has(id)) groups.set(id, { rows: [blank()], active: 0 });
    return groups.get(id);
  }
  function current(id) {
    const { rows, active } = group(id);
    return rows[active];
  }
  function normalize(item) {
    if (typeof item?.note !== 'string' && typeof item?.avoid !== 'string') return null;
    const valid = Array.isArray(item.point) && item.point.length === 2 &&
      item.point.every(n => Number.isFinite(n) && n >= 0 && n <= 100);
    return {
      note: typeof item.note === 'string' ? item.note : '',
      avoid: typeof item.avoid === 'string' ? item.avoid : '',
      point: valid ? [...item.point] : null
    };
  }
  function load(id, saved) {
    const rows = [saved, ...(Array.isArray(saved?.more) ? saved.more : [])].map(normalize).filter(row => row && used(row));
    if (!rows.length) return;
    const index = saved.active;
    groups.set(id, { rows, active: Number.isInteger(index) && rows[index] ? index : 0 });
  }
  function entries() {
    const result = [];
    for (const [id, {rows, active}] of groups) {
      const kept = rows.filter(used);
      if (!kept.length) continue;
      const [first, ...more] = kept;
      result.push([id, more.length ? { ...first, more, active: Math.max(0, kept.indexOf(rows[active])) } : first]);
    }
    return result;
  }
  function select(id, index) {
    const item = group(id);
    const chosen = item.rows[index];
    if (!chosen) return;
    item.rows = item.rows.filter(row => row === chosen || used(row));
    item.active = item.rows.indexOf(chosen);
  }
  function add(id) {
    const item = group(id);
    if (!used(current(id))) return;
    item.previous = item.active;
    item.active = item.rows.push(blank()) - 1;
  }
  function remove(id) {
    const item = group(id);
    if (item.rows.length === 1) {
      item.rows[0].point = null;
      return;
    }
    const cancelled = !used(current(id));
    item.rows.splice(item.active, 1);
    item.active = cancelled && item.rows[item.previous] ? item.previous : Math.min(item.active, item.rows.length - 1);
    delete item.previous;
  }
  function finish(id) {
    if (!used(current(id))) remove(id);
  }
  return { group, current, load, entries, select, add, remove, finish,
    clear: () => groups.clear(), delete: id => groups.delete(id) };
})();
