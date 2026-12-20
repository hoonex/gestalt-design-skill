const actions = ['click', 'fill', 'key', 'scroll'];
const singles = ['inView', 'usable', 'hidden'];
const tuples = { text: 2, value: 2, separate: 2, closer: 3, css: 3 };
const assertions = [...singles, ...Object.keys(tuples), 'focused'];
const string = v => typeof v === 'string' && v.trim().length > 0;
const list = v => Array.isArray(v) && v.length > 0;
const object = v => v && typeof v === 'object' && !Array.isArray(v);

function fields(obj, allowed, where) {
  if (!object(obj)) throw Error(where + ' must be an object');
  for (const key of Object.keys(obj)) {
    if (!allowed.includes(key)) throw Error(where + ' has an unknown field: ' + key);
  }
}

// Reject typos and empty checks before touching the page. A spec only
// describes actions and observations. It never contains executable hooks.
export function parseSpec(input) {
  fields(input, ['viewports', 'steps'], 'spec');
  const { viewports = [[1440, 900], [390, 844]], steps } = input;
  if (!list(viewports) || !viewports.every(v => list(v) && v.length === 2 &&
      v.every(x => Number.isInteger(x) && x > 0 && x <= 8192))) {
    throw Error('viewports must contain [width, height] pixel pairs');
  }
  if (!list(steps)) throw Error('steps must contain at least one check');
  for (const [i, step] of steps.entries()) {
    const where = 'steps[' + i + ']';
    fields(step, ['name', ...actions, ...assertions], where);
    const validate = (ok, field) => {
      if (!ok) throw Error(where + ' invalid ' + field);
    };
    validate(string(step.name), 'name');
    validate(actions.filter(k => k in step).length <= 1, 'action count');
    for (const k of ['click', 'key', 'focused']) if (k in step) validate(string(step[k]), k);
    if ('fill' in step) validate(list(step.fill) && step.fill.length === 2 &&
        string(step.fill[0]) && typeof step.fill[1] === 'string', 'fill');
    if ('scroll' in step) validate(Number.isFinite(step.scroll) && step.scroll >= 0 && step.scroll <= 1, 'scroll');
    for (const k of singles) if (k in step) validate(list(step[k]) && step[k].every(string), k);
    for (const [k, n] of Object.entries(tuples)) if (k in step) {
      validate(list(step[k]) && step[k].every(t => list(t) && t.length === n &&
        t.every((v,j) => k === 'value' && j === 1 ? typeof v === 'string' : string(v))), k);
    }
    validate([...actions, ...assertions].some(k => k in step), 'empty step');
  }
  // Allow intermediate actions but require a result after the last one.
  if (!assertions.some(k => k in steps.at(-1))) throw Error('The final step needs an assertion');
  if (!steps.some(step => assertions.some(k => k !== 'hidden' && k in step))) {
    throw Error('Include a positive check for the expected screen');
  }
  return { viewports, steps };
}

// Evaluated in Chromium. Use CSS selectors and viewport pixels throughout.
export function inspect(step) {
  const failures = [];
  const width = document.documentElement.clientWidth;
  const overflow = Math.max(0, document.documentElement.scrollWidth - width);
  if (overflow > 1) failures.push('Document wider than viewport by ' + overflow + 'px');
  const rendered = el => {
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height || getComputedStyle(el).visibility !== 'visible') return false;
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.display === 'none' || s.contentVisibility === 'hidden' || Number(s.opacity) === 0) return false;
    }
    return true;
  };
  const one = selector => {
    const matches = document.querySelectorAll(selector);
    if (matches.length !== 1) {
      failures.push(selector + ': expected one element, found ' + matches.length);
      return null;
    }
    if (!rendered(matches[0])) {
      failures.push(selector + ': hidden or empty box');
      return null;
    }
    return matches[0];
  };
  const fits = (el, selector) => {
    const b = el.getBoundingClientRect();
    const outside = (v, a, z) => v < a - 1 || v > z + 1;
    if (outside(b.left, 0, width) || outside(b.right, 0, width) ||
        outside(b.top, 0, innerHeight) || outside(b.bottom, 0, innerHeight)) {
      failures.push(selector + ': outside viewport');
      return false;
    }
    for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.display === 'contents' || (s.overflowX === 'visible' && s.overflowY === 'visible')) continue;
      const r = p.getBoundingClientRect();
      const x = r.left + p.clientLeft, y = r.top + p.clientTop;
      if ((s.overflowX !== 'visible' && (b.left < x - 1 || b.right > x + p.clientWidth + 1)) ||
          (s.overflowY !== 'visible' && (b.top < y - 1 || b.bottom > y + p.clientHeight + 1))) {
        failures.push(selector + ': clipped by ' + (p.id ? '#' + p.id : p.localName));
        return false;
      }
    }
    return true;
  };
  for (const selector of step.inView ?? []) {
    const el = one(selector);
    if (el) fits(el, selector);
  }
  for (const selector of step.usable ?? []) {
    const el = one(selector);
    if (!el || !fits(el, selector)) continue;
    if (el.matches(':disabled') || el.closest('[inert],[aria-disabled="true"]')) failures.push(selector + ': disabled');
    const b = el.getBoundingClientRect();
    const hit = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2);
    if (!el.contains(hit)) failures.push(selector + ': centre blocked by ' + (hit?.id ? '#' + hit.id : hit?.localName ?? 'no hit'));
  }
  for (const selector of step.hidden ?? []) {
    if ([...document.querySelectorAll(selector)].some(rendered)) failures.push(selector + ': still rendered');
  }
  for (const [selector, part] of step.text ?? []) {
    const el = one(selector);
    if (el && !(el.innerText ?? el.textContent).includes(part)) failures.push(selector + ': missing text ' + JSON.stringify(part));
  }
  for (const [selector, expected] of step.value ?? []) {
    const el = one(selector);
    if (el && el.value !== expected) failures.push(selector + ': unexpected control value');
  }
  for (const [selector, prop, expected] of step.css ?? []) {
    const el = one(selector);
    if (!el) continue;
    const actual = getComputedStyle(el).getPropertyValue(prop).trim();
    if (actual !== expected) failures.push(selector + ': ' + prop + ' expected ' + expected + ', found ' + (actual || '(unset)'));
  }
  if (step.focused) {
    const el = one(step.focused);
    if (el && document.activeElement !== el) failures.push(step.focused + ': missing keyboard focus');
  }
  const gap = (a, b) => Math.hypot(Math.max(0, a.left - b.right, b.left - a.right),
    Math.max(0, a.top - b.bottom, b.top - a.bottom));
  for (const relation of ['separate', 'closer']) {
    for (const names of step[relation] ?? []) {
      const elements = names.map(one);
      if (elements.includes(null)) continue;
      const [a, b, c] = elements.map(el => el.getBoundingClientRect());
      if (relation === 'closer') {
        const own = gap(a, b), other = gap(a, c);
        if (own >= other) failures.push(names[0] + ' should be closer to ' + names[1] + ' than ' + names[2] +
          ' (' + own.toFixed(1) + ' vs ' + other.toFixed(1) + 'px)');
      } else {
        const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (x > 0.5 && y > 0.5) failures.push(names.join(' and ') + ' overlap ' + Math.ceil(x) + '×' + Math.ceil(y) + 'px');
      }
    }
  }
  return { failures: [...new Set(failures)], scrollY: Math.round(scrollY), overflow };
}
