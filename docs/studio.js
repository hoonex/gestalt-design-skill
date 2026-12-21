'use strict';

(() => {
  const lib = window.gestaltLibrary;
  const $ = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const esc = text => String(text).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[ch]);
  const paths = {
    single: 'M3 5h18v14H3z',
    menu: 'M3 5h18M3 12h18M3 19h18',
    compare: 'M3 4h7v16H3zM14 4h7v16h-7z',
    large: 'M3.5 3.5h6.7v6.7H3.5zM13.8 3.5h6.7v6.7h-6.7zM3.5 13.8h6.7v6.7H3.5zM13.8 13.8h6.7v6.7h-6.7z',
    grid: 'M3 3h4v4H3zM10 3h4v4h-4zM17 3h4v4h-4zM3 10h4v4H3zM10 10h4v4h-4zM17 10h4v4h-4zM3 17h4v4H3zM10 17h4v4h-4zM17 17h4v4h-4z',
    folder: 'M2.5 7V5.5Q2.5 4 4 4H10l2 2.5h8q1.5 0 1.5 1.5v10.5Q21.5 20 20 20H4q-1.5 0-1.5-1.5zM3 10h18',
    link: 'M10 13a5 5 0 0 0 7.2 0l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.9 1.9M14 11a5 5 0 0 0-7.2 0l-3.1 3.1a5 5 0 0 0 7.1 7.1l1.9-1.9',
    search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5',
    paper: 'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4',
    copy: 'M8 8h12v13H8zM16 5V3H4v13h1',
    globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c5.7 5 5.7 15 0 20-5.7-5-5.7-15 0-20Z',
    github: 'M9 22v-3.3c-4 .9-4.3-2-5.8-2.6m12 6v-3.8q0-1.5-.9-2.1c3.6-.5 6.1-1.9 6.1-6.2q0-2.1-1.5-3.8.6-1.8-.1-3.8-1.7-.2-4 1.5-2.9-.8-5.9 0C7.5 2.8 6 2.2 5 2.4q-.7 2-.1 3.8Q3.4 8 3.4 10c0 4.3 2.5 5.7 6.2 6.2Q9 17 9 18.7',
    image: 'M3 4h18v16H3ZM3 17l5-5 3 3 5-6 5 6M9 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
    x: 'M5 5l14 14M19 5 5 19', plus: 'M4 12h16M12 4v16', check: 'M4 12l5 5L20 6',
    pin: 'M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM12 2v5M12 17v5M2 12h5M17 12h5'
  };
  const icon = k => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
  all('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)));

  const store = window.gestaltWorkspaces;
  const fields = ['brief', 'keep', 'avoid'];
  const prefs = store.settings();
  let en = prefs.en === true;
  let section = 'all', platform = 'all', large = prefs.large === true;
  let browsing = true, returnY = 0, screenSearch, phoneTiles = false;
  const pairs = [...(window.gestaltPairs || [])];
  // Start with two legible phone screens on a narrow display. Once a person
  // has picked a feature, keep it in view through rotation and zoom.
  if (matchMedia('(max-width: 590px)').matches) {
    pairs.sort((a,b) => Number(lib.get(b.screens[0].id).platform === 'mobile') -
      Number(lib.get(a.screens[0].id).platform === 'mobile'));
  }
  let preferredPair, preferredQuery, visiblePair, previewOrigin;
  const density = document.querySelector('.density');
  const expandedSources = new Set();
  let widePhone = prefs.widePhone !== false, workName = '', autoName = false;
  const t = (ko, english) => en ? english : ko;
  const label = item => t(item.ko, item.en);
  const observation = item => t(item.observeKo, item.observeEn);
  const title = item => [item.name, item.custom || item.link ? '' : label(item)].filter(Boolean).join(' · ');
  const chosen = new Map();
  // Excluding a reference is a decision about the screen, even when it
  // briefly leaves the comparison while trying another one in its place.
  const excluded = new Set();
  const pick = id => chosen.set(id, !excluded.has(id));
  const notes = window.gestaltNotes;
  const comment = notes.current;
  let timer, warned, undo;
  const defaultTitle = () => t('기본 비교함', 'Main comparison');
  function dismissNotice() {
    clearTimeout(timer);
    $('notice').hidden = true;
    undo = null;
  }
  function notice(text, restore) {
    dismissNotice();
    // Modal dialogs put the rest of the document out of reach for both
    // pointers and keyboards. Keep Undo on the same layer as the action.
    const host = document.querySelector('dialog[open]') || document.body;
    const pick = restore && host === $('viewer') && host.querySelector('.details .pick');
    if (pick) pick.after($('notice'));
    else if ($('notice').parentElement !== host) host.append($('notice'));
    undo = restore;
    $('message').textContent = text;
    $('undo').hidden = !restore;
    $('notice').hidden = false;
    if (pick) $('notice').scrollIntoView({block:'nearest'});
    timer = setTimeout(dismissNotice, restore ? 10000 : 4200);
  }
  $('undo').onclick = () => {
    const restore = undo;
    const inViewer = $('viewer').open;
    dismissNotice();
    restore?.();
    if (inViewer) $('viewer').querySelector('.pick')?.focus({preventScroll:true});
  };
  // Editing a comparison with unavailable IndexedDB must not discard the
  // hidden selections or notes. Restore them in place once files are readable.
  let unavailable = { chosen: [], notes: [] };
  function withUnavailable(field, rows) {
    for (const [index, pair] of unavailable[field]) rows.splice(index, 0, pair);
    return rows;
  }
  function draft() {
    return {
      name: workName, autoName,
      chosen: withUnavailable('chosen', [...chosen]),
      excluded: [...excluded].filter(id => !chosen.has(id)),
      notes: withUnavailable('notes', notes.entries()),
      ...Object.fromEntries(fields.map(id => [id, $(id).value]))
    };
  }
  function save() {
    previewOrigin = undefined;
    if (autoName) workName = selectionName();
    const result = store.save(draft(), (workName || defaultTitle()) + t(' (다른 탭 복사본)', ' (tab copy)'));
    if (result.forked) {
      autoName = false;
      workName = result.name;
      workTitle();
      notice(t('다른 탭에서 변경되어 이 탭의 작업을 별도 비교함에 보관했습니다.', 'Another tab changed this comparison. Your work is in a separate copy.'));
    }
    if (!result.persisted && !warned) {
      notice(t('이 탭에만 유지됩니다. 닫기 전에 요청문을 저장하세요.', 'Storage unavailable. Export your brief before closing this tab.'));
      warned = true;
    }
    workTitle();
    clearPairURL();
    return result;
  }
  function clearPairURL() {
    if (new URLSearchParams(location.hash.slice(1)).has('compare')) history.replaceState(null, '', location.pathname + location.search);
  }
  function workTitle() {
    const name = workName || t('비교함', 'Compare');
    $('activeName').textContent = browsing ? name : t('비교함', 'Compare');
    $('deskTitle').textContent = name;
    $('deskTitle').title = name;
    $('compare').title = name;
    $('manage').textContent = store.unsaved ? t('저장', 'Save') : t('관리', 'Manage');
  }
  function selectionName() {
    const names = [...chosen.keys()].slice(0,2).map(id => {
      const item = lib.get(id);
      return item.custom ? t('내 자료', 'My library') : item.name;
    });
    return names.join(' · ') + (chosen.size > 2 ? ' +' + (chosen.size - 2) : '');
  }
  function savePrefs() {
    store.setSettings({ en, large, widePhone });
  }
  function restoreDraft(data) {
    previewOrigin = undefined;
    dismissNotice();
    chosen.clear();
    excluded.clear();
    for (const id of Array.isArray(data.excluded) ? data.excluded : []) {
      if (typeof id === 'string' && (lib.get(id) || id.startsWith('user-'))) excluded.add(id);
    }
    notes.clear();
    unavailable = { chosen: [], notes: [] };
    for (const field of Object.keys(unavailable)) {
      if (!Array.isArray(data[field])) continue;
      unavailable[field] = [...data[field].entries()].filter(([,pair]) =>
        Array.isArray(pair) && typeof pair[0] === 'string' && pair[0].startsWith('user-') && !lib.get(pair[0]));
    }
    autoName = data.autoName === true;
    workName = typeof data.name === 'string' ? data.name : '';
    for (const id of fields) $(id).value = typeof data[id] === 'string' ? data[id] : '';
    for (const pair of Array.isArray(data.chosen) ? data.chosen : []) {
      if (!Array.isArray(pair) || !lib.get(pair[0])) continue;
      chosen.set(pair[0], !!pair[1]);
      if (!pair[1]) excluded.add(pair[0]);
    }
    for (const pair of Array.isArray(data.notes) ? data.notes : []) {
      if (!Array.isArray(pair)) continue;
      const [id, item] = pair;
      if (lib.get(id)) notes.load(id, item);
    }
    if (autoName) workName = selectionName();
    workTitle();
    sync();
  }
  function translate() {
    document.documentElement.lang = en ? 'en' : 'ko';
    document.title = t('Gestalt — UI 레퍼런스 비교', 'Gestalt — Compare UI references');
    for (const [attribute, data] of [['textContent', 'en'], ['placeholder', 'placeholder'], ['aria-label', 'label']]) {
      all('[data-' + data + ']').forEach(el => {
        const attr = attribute === 'aria-label';
        el.dataset.ko ??= attr ? el.getAttribute(attribute) : el[attribute];
        const value = t(el.dataset.ko, el.dataset[data]);
        if (attr) el.setAttribute(attribute, value);
        else el[attribute] = value;
      });
    }
  }
  function link(url, text) {
    return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
  }
  function pickLabel(item, picked) {
    return title(item) + ' ' + (picked ? t('비교함에서 빼기', 'Remove from comparison') : t('비교함에 담기', 'Add to comparison'));
  }
  function pickButton(item, full = false) {
    return `<button class="pick${full ? ' btn wide' : ''}" data-pick="${esc(item.id)}"></button>`;
  }
  function sync() {
    $('count').textContent = chosen.size;
    $('compare').classList.toggle('filled', !!chosen.size);
    if (browsing && $('comparePair')) {
      const separate = needsSeparatePair();
      const button = $('comparePair');
      const names = visiblePair.screens.map(s => lib.get(s.id)?.name).join(' · ');
      const action = separate ? t('따로 비교', 'New pair') : t('두 화면 비교', 'Compare both');
      button.textContent = action;
      button.setAttribute('aria-label', names + ' ' + action);
      button.title = separate ? t('현재 비교함을 그대로 두고 두 화면만 엽니다.', 'Open just these two screens and keep your current comparison.') : names;
      revealExample();
    }
    all('[data-pick]').forEach(button => {
      const item = lib.get(button.dataset.pick);
      if (!item) return;
      const on = chosen.has(item.id);
      const name = pickLabel(item, on);
      if (button.getAttribute('aria-label') === name) return;
      const action = on ? t('담김', 'Added') : t('담기', 'Add');
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', name);
      button.title = name;
      button.innerHTML = icon(on ? 'check' : 'plus') + (button.classList.contains('wide')
        ? (on ? t('비교함에서 빼기', 'Remove from comparison') : t('비교함에 담기', 'Add to comparison'))
        : action);
      button.closest('.entry')?.classList.toggle('selected', on);
    });
  }

  function changeSelection(update, message) {
    const before = new Map(chosen);
    const wasComparing = !browsing;
    const views = comparisonViews();
    update();
    const added = new Set([...chosen.keys()].filter(id => !before.has(id)));
    const restore = () => {
      const current = comparisonViews();
      for (const [id, point] of current) views.set(id, point);
      const later = [...chosen].filter(([id]) => !before.has(id) && !added.has(id));
      const flags = new Map(chosen);
      chosen.clear();
      for (const [id, included] of [...before, ...later]) {
        if (lib.get(id)) chosen.set(id, flags.get(id) ?? included);
      }
      sync();
      save();
      if (wasComparing && browsing) showCurrent();
      else if (!browsing) renderCompare(views);
    };
    sync();
    if (!browsing) renderCompare(views);
    const result = save();
    if (!result.forked && result.persisted) notice(message, restore);
  }

  function toggle(id) {
    if (chosen.has(id)) {
      changeSelection(() => chosen.delete(id), t('비교함에서 뺐습니다.', 'Removed from comparison.'));
      return;
    }
    pick(id);
    sync();
    if (!browsing) renderCompare();
    save();
  }

  function navigation() {
    const nav = (id, name, count, glyph) => {
      if (section === id) $('heading').textContent = name;
      return `<button data-section="${id}" ${section === id && browsing ? 'aria-current="page"' : ''}>
        ${glyph ? icon(glyph) : ''}${name}<small>${count}</small></button>`;
    };
    const items = lib.screens;
    $('collections').innerHTML = nav('all', t('전체 화면', 'All screens'), items.length, 'large') +
      nav('mine', t('내 자료', 'My library'), items.filter(i => i.custom).length, 'folder');
    $('sources').innerHTML = nav('sources', t('출처 사이트', 'Source sites'), lib.entries.length, 'link');
    $('topics').innerHTML = [
      ['browse', t('탐색과 필터', 'Search & filters')],
      ['start', t('가입과 첫 사용', 'Getting started')],
      ['edit', t('편집과 미리보기', 'Edit & preview')],
      ['feedback', t('상태와 알림', 'Status & alerts')],
      ['dates', t('날짜와 시간', 'Dates & times')]
    ].map(([id, name]) => nav(id, name, items.filter(s => s.tags.includes(id)).length)).join('');
  }

  function tile(item, caption = '') {
    const sub = item.custom ? (item.url ? new URL(item.url).hostname : t('내 이미지', 'My image')) : label(item);
    return `<article class="entry" data-id="${esc(item.id)}"${item.custom ? '' : ' data-archive'}>
      <button class="shot" data-view="${esc(item.id)}" aria-label="${esc(title(item))} ${t('크게 보기', 'View screen')}">
        <img alt="${esc(title(item))}" src="${esc(item.image)}"
          ${caption && browsing ? 'fetchpriority="high" decoding="sync"' : 'loading="lazy" decoding="async"'}>
      </button>
      <div class="caption"><button data-view="${esc(item.id)}"><strong>${esc(item.name)}</strong>${caption ? '' : '<span>' + esc(sub) + '</span>'}</button>${pickButton(item)}</div>
      ${caption ? '<p>' + esc(caption) + '</p>' : ''}
    </article>`;
  }
  function pairPreview(available) {
    const options = available.map(pair => `<button data-example="${pair.screens[0].id}"
      aria-controls="pairScreens" aria-pressed="${pair === visiblePair}">${esc(label(pair))}</button>`).join('');
    const phones = visiblePair.screens.every(s => lib.get(s.id).platform === 'mobile');
    return `<section class="examples" aria-label="${t('두 화면 비교', 'Compare two screens')}">
      <div class="example-bar">
        ${available.length > 1
          ? `<div class="examples-nav" role="group" aria-label="${t('비교할 기능','Choose a feature')}">${options}</div>`
          : `<h2>${esc(label(visiblePair))}</h2>`}
        <button class="btn" id="comparePair"></button>
      </div>
      <div id="pairScreens" class="tiles${phones ? ' phones' : ''}" aria-live="polite" aria-atomic="true">
        ${visiblePair.screens.map(s => tile(lib.get(s.id), label(s) || '')).join('')}
      </div>
    </section>`;
  }
  function needsSeparatePair() {
    return !!unavailable.chosen.length || [...chosen.keys()].some(id => !visiblePair.screens.some(s => s.id === id));
  }
  function selectedPair(options) {
    if (chosen.size !== 2) return;
    return options.find(pair => pair.screens.every(s => chosen.has(s.id)));
  }
  function comparePair() {
    const ids = visiblePair.screens.map(s => s.id);
    if (needsSeparatePair()) {
      // Merely looking at a second pair should never replace, merge into or
      // duplicate an existing project. Save a new one only on an actual edit.
      const previous = { id:store.id, unsaved:store.unsaved && draft() };
      startPair(ids);
      previewOrigin = previous;
    } else {
      if (chosen.size < 2) {
        for (const id of ids) if (!chosen.has(id)) pick(id);
        sync();
        save();
      }
      showCompare();
    }
    $('deskTitle').focus({preventScroll:true});
  }
  function revealExample() {
    const active = document.querySelector('[data-example][aria-pressed=true]');
    if (!active || !browsing) return;
    const nav = active.parentElement;
    const x = active.offsetLeft;
    if (x < nav.scrollLeft || x + active.offsetWidth > nav.scrollLeft + nav.clientWidth) {
      nav.scrollLeft = x - (nav.clientWidth - active.offsetWidth) / 2;
    }
  }
  function selectExample(button) {
    preferredPair = pairs.find(pair => pair.screens[0].id === button.dataset.example);
    preferredQuery = $('query').value.trim();
    renderBoard();
    document.querySelector('[data-example][aria-pressed=true]')?.focus({preventScroll:true});
  }
  window.addEventListener('resize', revealExample);
  function captureLabel(count, open) {
    return open ? t('저장 화면 접기', 'Hide screens') : t('저장 화면 ' + count + '장 보기', 'View saved screens (' + count + ')');
  }
  function captureGrid(captures) {
    const phones = captures.every(item => item.platform === 'mobile');
    return `<div class="tiles source-results${phones ? ' phones' : ''}">${captures.map(item => tile(item)).join('')}</div>`;
  }
  function toggleCaptures(button) {
    const id = button.dataset.captures;
    const captures = lib.forSource(lib.get(id));
    const row = button.closest('.site');
    const open = !expandedSources.has(id);
    if (open) {
      expandedSources.add(id);
      row.insertAdjacentHTML('beforeend', captureGrid(captures));
      sync();
    } else {
      expandedSources.delete(id);
      row.querySelector('.source-results')?.remove();
    }
    button.setAttribute('aria-expanded', String(open));
    button.textContent = captureLabel(captures.length, open);
  }
  function siteRow(item) {
    const url = new URL(item.url);
    const captures = lib.forSource(item);
    const open = captures.length > 0 && expandedSources.has(item.id);
    const archive = captures.filter(s => !s.custom);
    const summary = item.custom ? t('내 북마크', 'Bookmark') :
      item.url !== item.root && archive.length && archive.length <= 5
        ? archive.map(s => s.name).join(' · ') : label(item);
    return `<article class="site entry">
      <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
        <strong>${esc(item.name)}</strong><span>${esc(url.hostname + (url.pathname === '/' ? '' : url.pathname))}</span>
      </a><p>${esc(summary)}
        ${captures.length ? `<button class="capture-toggle" aria-expanded="${open}" data-captures="${esc(item.id)}">${captureLabel(captures.length, open)}</button>` : ''}
      </p>
      ${item.custom ? `<button class="plain" data-delete="${item.id}">${t('삭제', 'Delete')}</button>` :
        `<button class="plain" data-attach="${esc(item.url)}">${t('화면 추가', 'Add capture')}</button>`}
      ${pickButton(item)}${open ? captureGrid(captures) : ''}</article>`;
  }
  function renderBoard() {
    navigation();
    const query = $('query').value.trim();
    const sites = lib.findSources(query);
    const directory = section === 'sources';
    const previous = directory && screenSearch?.query === query ? screenSearch : null;
    const results = directory && !query ? [] : lib.findScreens(query,
      directory ? previous?.section || 'all' : section, directory ? previous?.platform || 'all' : platform);
    const rows = directory ? sites : results;
    $('total').textContent = rows.length;
    const home = section === 'all' && !query;
    if (home) $('heading').textContent = t('UI 레퍼런스 비교', 'Compare UI references');
    else if (section === 'all') $('heading').textContent = t('검색 결과', 'Search results');
    $('total').dataset.unit = home
      ? rows.every(row => row.image) ? t('장', ' screens') : t('개', ' items')
      : '';
    $('tools').hidden = directory;
    all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === platform)));
    const images = rows.filter(s => s.image);
    const links = rows.filter(s => !s.image);
    phoneTiles = platform === 'mobile' || (images.length > 0 && images.every(s => s.platform === 'mobile'));
    const compact = matchMedia('(max-width: 590px)').matches && !phoneTiles;
    const wideView = compact ? widePhone : large;
    all('[data-size]').forEach(b => {
      const wide = b.dataset.size === 'large';
      b.setAttribute('aria-pressed', String(wide === wideView));
      b.innerHTML = icon(wide ? (compact ? 'single' : 'large') : (compact ? 'large' : 'grid'));
    });
    // A suggested pair is part of the filtered results. Never inject unrelated
    // examples, hide a personal match, or repeat either screen in the grid.
    const ids = new Set(images.map(s => s.id));
    const available = pairs.filter(pair => pair.screens.every(s => ids.has(s.id)));
    const exact = query && available.find(pair => [pair.ko, pair.en].some(name => name.toLowerCase() === query.toLowerCase()));
    // On return or reload, put a saved or linked comparison back in view.
    // An explicit tab choice and an exact search always take priority.
    const preferred = preferredQuery === query && available.includes(preferredPair) && preferredPair;
    visiblePair = preferred || exact || selectedPair(available) || available[0];
    if (section === 'mine' && images.length === 2 && !links.length) {
      visiblePair = {ko:'내 스크린샷', en:'My screenshots', screens: images.map(({id}) => ({id}))};
    }
    const remaining = visiblePair ? images.filter(item => !visiblePair.screens.some(s => s.id === item.id)) : images;
    const more = visiblePair && remaining.length + links.length
      ? `<div class="more-title"><h2>${t('다른 화면', 'More screens')} <span>${remaining.length + links.length}</span></h2></div>` : '';
    $('board').innerHTML = (visiblePair ? pairPreview(available) : '') + more +
      `<div class="tiles${(compact ? !wideView : wideView) ? ' large' : ''}${phoneTiles ? ' phones' : ''}">${remaining.map(item => tile(item)).join('')}</div>` +
      links.map(siteRow).join('');
    (document.querySelector('.more-title') || $('tools')).append(density);
    density.hidden = !remaining.length;
    if (!rows.length && query && sites.length && section === 'all' && platform === 'all') {
      $('board').innerHTML = `<div class="related-heading"><p>${t('일치하는 화면이 없습니다. 관련 사이트에서 사례를 찾아보세요.',
        'No matching screens. Try these related sites.')}</p>
        <button class="plain" data-action="reset">${t('검색 지우기', 'Clear search')}</button></div>` +
        sites.slice(0, 3).map(siteRow).join('');
    } else if (!rows.length) {
      const mine = section === 'mine' && !query && platform === 'all';
      const outside = query && !directory && (section !== 'all' || platform !== 'all')
        ? lib.findScreens(query).length : 0;
      $('board').innerHTML = `<div class="empty"><p>${mine
        ? t('스크린샷을 끌어 놓거나 붙여넣어 보세요.', 'Drop or paste a screenshot here.')
        : outside ? t('현재 범위에는 일치하는 화면이 없습니다.', 'No matches in this view.')
        : t('일치하는 자료가 없습니다.', 'No matches found.')}</p>
        ${outside ? `<button class="btn solid" data-action="widen">${t('전체에서 결과 ' + outside + '개 보기', 'Show all ' + outside + ' matches')}</button>` : ''}
        <button class="btn" data-action="${mine ? 'add' : 'reset'}">${mine ? t('화면 추가', 'Add screen') : t('필터 지우기', 'Clear filters')}</button></div>`;
    }
    let alternate = '';
    if (query && directory) {
      alternate = `<button class="plain" data-action="screens">${icon('large')}${
        results.length ? t('화면 ' + results.length + '개 보기', 'Show screens (' + results.length + ')') : t('화면 목록으로', 'Back to screens')}</button>`;
    } else if (query && sites.length) {
      alternate = `<button class="plain" data-action="sources">${icon('link')}${
        t('관련 사이트 ' + sites.length + '곳 보기', 'Show related sites (' + sites.length + ')')}</button>`;
    }
    $('moreSources').innerHTML = alternate;
    sync();
  }
  function relatedSites() {
    const query = $('query').value.trim();
    screenSearch = {section, platform, query, y:window.scrollY};
    go('sources', query);
  }
  function matchingScreens() {
    const query = $('query').value.trim();
    const previous = screenSearch?.query === query ? screenSearch : null;
    section = previous?.section || 'all';
    platform = previous?.platform || 'all';
    screenSearch = undefined;
    setMenu(false);
    showList(previous?.y || 0);
  }
  function go(next, query = '') {
    if (next !== 'sources' || !query) screenSearch = undefined;
    expandedSources.clear();
    section = next;
    platform = 'all';
    $('query').value = query;
    setMenu(false);
    showList(0);
  }
  function showList(y) {
    if (previewOrigin?.unsaved) {
      store.start();
      restoreDraft(previewOrigin.unsaved);
    } else if (previewOrigin) restoreDraft(store.open(previewOrigin.id) || store.open(store.main));
    const restoreFocus = !browsing && $('desk').contains(document.activeElement);
    browsing = true;
    workTitle();
    $('library').hidden = false;
    $('desk').hidden = true;
    document.body.classList.remove('comparing');
    $('compare').setAttribute('aria-pressed', 'false');
    renderBoard();
    window.scrollTo(0, y);
    if (restoreFocus) ($('comparePair') || $('compare')).focus({preventScroll:true});
  }
  function showCompare() {
    if (!browsing) { showList(returnY); return; }
    returnY = window.scrollY;
    browsing = false;
    workTitle();
    $('library').hidden = true;
    $('desk').hidden = false;
    $('compare').setAttribute('aria-pressed', 'true');
    document.body.classList.add('comparing');
    $('scale').value = 100;
    $('comparison').classList.remove('stacked');
    navigation();
    renderCompare();
    window.scrollTo(0, 0);
  }

  // Fit ordinary captures in full. Tall, scrolling pages need enough width
  // for text to remain legible, including in a two-column phone comparison.
  document.addEventListener('load', event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.naturalHeight) return;
    const ratio = image.naturalWidth / image.naturalHeight;
    image.classList.toggle('tall', ratio < 0.35);
    if (!image.parentElement?.classList.contains('picture')) return;
    image.classList.toggle('portrait', ratio < 0.7);
    image.parentElement.style.setProperty('--native', image.naturalWidth + 'px');
    image.parentElement.style.setProperty('--ratio', ratio);
    const stage = image.closest('.pane,.stage');
    if (stage) fitPane(stage);
  }, true);
  function marker(id) {
    const { rows, active } = notes.group(id);
    return rows.map(({point}, index) => {
      if (!point) return '';
      const other = index !== active;
      return `<i class="marker${other ? ' secondary' : ' current'}" aria-hidden="true" data-index="${index}"
        style="left:${point[0]}%;top:${point[1]}%">${other ? index + 1 : ''}</i>`;
    }).join('');
  }
  function arrangeMarkers(image) {
    // A small preview can put several marks on the same pixel. Keep the
    // active spot readable. The numbered controls remain available for all.
    const others = image.querySelectorAll('.marker.secondary');
    if (!others.length) return;
    const visible = [];
    for (const pin of [image.querySelector('.marker.current'), ...others]) {
      if (!pin) continue;
      const { x, y } = pin.getBoundingClientRect();
      const overlaps = visible.some(p => Math.hypot(x - p.x, y - p.y) < 26);
      pin.classList.toggle('overlaps', overlaps);
      if (!overlaps) visible.push({ x, y });
    }
  }
  function updateMarkers(image, id) {
    image.querySelectorAll('.marker').forEach(pin => pin.remove());
    image.insertAdjacentHTML('beforeend', marker(id));
    if (!image.querySelector('.marker')) image.parentElement.style.removeProperty('--edges');
    arrangeMarkers(image);
  }
  function markChoices(item) {
    const { rows, active } = notes.group(item.id);
    if (rows.length < 2) return '';
    return `<div class="mark-choices" role="group" aria-label="${esc(title(item))} ${t('표시 위치', 'Marked spots')}">${
      rows.map((row, index) => `<button data-mark="${index}" aria-pressed="${active === index}"
        aria-label="${t((index + 1) + '번 메모', 'Note ' + (index + 1))}">${index + 1}</button>`).join('')
    }</div>`;
  }
  function notesField(item, detail = false) {
    const {rows, active} = notes.group(item.id);
    const example = t('좋았던 점이나 참고할 부분', 'What you would use here');
    const avoidExample = t('별로였던 점이나 피할 점', 'What you would avoid');
    const number = rows.length > 1 ? ' ' + (active + 1) : '';
    return `<div class="notes-wrap field note">
      <div class="note-head">${detail && rows.length === 1 ? `<strong>${t('내 판단', 'My take')}</strong>` : ''}${markChoices(item)}
        ${detail ? `<button class="plain" id="addMark" ${comment(item.id).point ? '' : 'hidden'}>${icon('plus')}${t('위치 추가','Add spot')}</button>` : ''}
      </div>
      <div class="note-fields">
        <label class="field note-entry"><span>${t('참고할 점','Keep')}</span>
          <textarea rows="2" data-note="${esc(item.id)}" aria-label="${esc(title(item))} ${t('메모','Note')}${number}"
            placeholder="${esc(example)}">\n${esc(comment(item.id).note)}</textarea>
        </label>
        <label class="field note-entry"><span>${t('피할 점','Avoid')}</span>
          <input data-avoid="${esc(item.id)}" aria-label="${esc(title(item))} ${t('피할 점','Avoid')}${number}"
            placeholder="${esc(avoidExample)}" value="${esc(comment(item.id).avoid)}">
        </label>
      </div>
    </div>`;
  }
  function showActiveMark(root) {
    const button = root.querySelector('[data-mark][aria-pressed=true]');
    if (button) {
      const row = button.parentElement;
      row.scrollLeft = button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2;
    }
    return button;
  }
  function refreshNotes(root, item) {
    const detail = root === $('detail');
    root.querySelector('.notes-wrap').outerHTML = notesField(item, detail);
    const image = root.querySelector('.picture');
    if (detailTargets.has(item.id) && comment(item.id).point) detailTargets.set(item.id, comment(item.id).point);
    updateMarkers(image, item.id);
    if (detail) updatePin();
    else root.querySelector('.options button').innerHTML = icon('pin') + (comment(item.id).point ? t('위치 수정','Edit mark') : t('위치 표시','Mark spot'));
    if (comment(item.id).point) fitPane(image.closest('.stage,.pane'));
    return showActiveMark(root);
  }
  function selectMark(source, index) {
    const root = source.closest('#detail,.column');
    const item = root === $('detail') ? viewing : lib.get(root.dataset.id);
    const group = notes.group(item.id);
    if (!group.rows[index] || group.active === index) return;
    notes.select(item.id, index);
    const selected = refreshNotes(root, item);
    if (source.matches('[data-mark]')) (selected || root.querySelector('.picture')).focus({preventScroll:true});
    save();
  }
  function comparison(item) {
    const id = esc(item.id);
    return `<article class="column" data-id="${id}">
      <div class="column-top"><strong>${esc(item.name)}${item.image && !item.custom ? ' <span>' + esc(label(item)) + '</span>' : ''}</strong>
        ${chosen.size === 2 ? `<button class="plain move" data-replace="${id}" aria-haspopup="dialog" aria-label="${esc(title(item))} ${t('다른 화면으로 교체','Replace screen')}">${t('교체','Replace')}</button>` : ''}
        ${chosen.size > 2 ? `<button class="plain move" data-swap-from="${id}" aria-label="${esc(title(item))} ${t('위치 바꾸기','Swap screen')}">${t('이동','Swap')}</button>` : ''}
        ${item.url ? link(item.url, t('원본', 'Source')) : ''}
        <button class="square" data-remove="${id}" aria-label="${esc(pickLabel(item, true))}">${icon('x')}</button>
      </div>
      ${item.image ? `<div class="pane"><div class="zoom-frame"><button class="picture" data-view="${id}" aria-label="${esc(title(item))} ${t('크게 보고 위치 표시','Inspect and mark')}">
        <img src="${esc(item.image)}" alt="${esc(title(item))}">${marker(item.id)}</button></div></div>` :
        `<div class="bookmark">${icon('link')}${link(item.url, item.name)}<p>${esc(item.custom ? new URL(item.url).hostname : label(item))}</p>
        <button class="btn" data-attach="${id}">${t('스크린샷 추가', 'Add screenshot')}</button></div>`}
      <div class="options"><label><input type="checkbox" data-included="${id}" ${chosen.get(item.id) ? 'checked' : ''}>
        ${t('내보내기 포함', 'Include in export')}</label>
        ${item.image ? `<button class="plain" data-view="${id}">${icon('pin')}${comment(item.id).point ? t('위치 수정','Edit mark') : t('위치 표시','Mark spot')}</button>` : ''}
      </div>${notesField(item)}</article>`;
  }

  let replacing, anchor;
  function matchThumb(item) {
    return item.image ? `<img loading="lazy" src="${esc(item.image)}" alt="">` : icon('link');
  }
  function openMatches(id) {
    replacing = id;
    anchor = lib.get([...chosen.keys()].find(key => key !== id));
    if (!anchor) return;
    $('matchTitle').textContent = id ? t('다른 화면으로 교체', 'Replace screen') : t('비교할 화면 찾기', 'Find a screen to compare');
    $('matchAnchor').innerHTML = matchThumb(anchor) + `<span>${t('기준 화면', 'Compare with')}<strong>${esc(title(anchor))}</strong></span>`;
    $('onlyMine').setAttribute('aria-pressed', 'false');
    const query = $('query').value.trim();
    $('matchQuery').value = query && lib.findScreens(query).some(row => !chosen.has(row.id)) ? query : '';
    renderMatches();
    $('match').showModal();
    // Leave the list visible on touch screens instead of raising a keyboard.
    if (matchMedia('(pointer:fine)').matches) $('matchQuery').select();
  }
  function renderMatches() {
    const query = $('matchQuery').value.trim();
    const mine = $('onlyMine');
    mine.hidden = !lib.screens.some(item => item.custom && !chosen.has(item.id));
    if (mine.hidden) mine.setAttribute('aria-pressed', 'false');
    const scope = mine.getAttribute('aria-pressed') === 'true' ? 'mine' : 'all';
    const rows = lib.findScreens(query, scope).filter(item => !chosen.has(item.id));
    if (!query) {
      // Keep the other half of a known example first. Don't override search
      // relevance or infer what is shown in a private file from its pixels.
      const pair = pairs.find(example => example.screens.some(s => s.id === anchor.id));
      const rank = item => (pair?.screens.some(s => s.id === item.id) ? 8 : 0) +
        (item.id === anchor.related ? 4 : 0) + (item.tags.some(tag => anchor.tags?.includes(tag)) ? 2 : 0) +
        (item.platform === anchor.platform ? 1 : 0);
      rows.sort((a,b) => rank(b) - rank(a));
    }
    $('matchCount').textContent = rows.length
      ? t('비교 후보 ' + rows.length + '개', rows.length + (rows.length === 1 ? ' candidate' : ' candidates'))
      : t('추가로 고를 수 있는 화면이 없습니다.', 'No other matches.');
    $('matches').innerHTML = rows.map(item => {
      const detail = item.custom ? t('내 자료', 'My library') + ' · ' + (item.fileName || new URL(item.url).hostname) : observation(item);
      return `<button data-match="${esc(item.id)}">${matchThumb(item)}<span><strong>${esc(title(item))}</strong>
        ${esc(detail)}${excluded.has(item.id) ? `<em>${t('내보내기 제외','Excluded from export')}</em>` : ''}</span></button>`;
    }).join('') || `<button class="btn" data-action="all-matches">${t('모든 후보 보기', 'Show all candidates')}</button>`;
    $('matches').scrollTop = 0;
  }
  $('findMatch').onclick = () => openMatches();
  $('matchQuery').oninput = renderMatches;
  $('match').onkeydown = event => {
    if (event.isComposing || event.altKey || event.metaKey || event.ctrlKey) return;
    const rows = all('#matches button');
    const search = $('matchQuery');
    const index = rows.indexOf(event.target);
    if (event.target !== search && index === -1) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      (rows[index + (event.key === 'ArrowDown' ? 1 : -1)] || search).focus();
    } else if (event.key === 'Enter' && event.target === search) {
      event.preventDefault();
      if (rows.length === 1 && rows[0].dataset.match) rows[0].click();
      else rows[0]?.focus();
    }
  };
  $('onlyMine').onclick = () => {
    const mine = $('onlyMine');
    mine.setAttribute('aria-pressed', String(mine.getAttribute('aria-pressed') !== 'true'));
    renderMatches();
  };
  $('match').onclose = () => {
    if ($('match').open) return;
    $('matches').replaceChildren();
    $('matchAnchor').replaceChildren();
    $('matchQuery').value = '';
    anchor = replacing = undefined;
  };
  function chooseMatch(id) {
    if (!lib.get(id) || chosen.has(id) || !chosen.has(anchor?.id)) return;
    const entries = [...chosen];
    const index = replacing ? entries.findIndex(([key]) => key === replacing) : entries.length;
    if (index < 0) return;
    entries[index] = [id, !excluded.has(id)];
    $('match').close();
    changeSelection(() => {
      chosen.clear();
      for (const [key, included] of entries) chosen.set(key, included);
    }, replacing ? t('화면을 교체했습니다.', 'Screen replaced.') : t('비교할 화면을 담았습니다.', 'Screen added.'));
    all('[data-replace]')[index]?.focus({preventScroll:true});
  }

  let swapFrom;
  function openSwap(id) {
    swapFrom = id;
    const name = title(lib.get(id));
    $('positionTitle').textContent = t('위치 바꾸기', 'Swap screens');
    $('swapList').innerHTML = `<p>${esc(name)}${t(' 대신 여기에 놓을 화면을 고르세요.', ' · Choose the screen to place here instead.')}</p>` +
      [...chosen.keys()].filter(other => id !== other).map(other => {
        const item = lib.get(other);
        return `<button data-swap-to="${esc(other)}">
          ${item.image ? `<img src="${esc(item.image)}" alt="">` : icon('link')}
          <span>${esc(title(item))}</span></button>`;
      }).join('');
    $('positions').showModal();
  }
  function swap(to) {
    $('positions').close();
    if (!chosen.has(swapFrom) || !chosen.has(to) || swapFrom === to) return;
    const rows = [...chosen];
    const i = rows.findIndex(([id]) => id === swapFrom);
    const j = rows.findIndex(([id]) => id === to);
    [rows[i], rows[j]] = [rows[j], rows[i]];
    changeSelection(() => {
      chosen.clear();
      for (const [id, included] of rows) chosen.set(id, included);
    }, t('위치를 바꿨습니다.', 'Screens swapped.'));
    const button = all('[data-swap-from]')[i];
    button?.focus({preventScroll:true});
  }
  function viewportPoint(stage) {
    const rect = stage.getBoundingClientRect();
    const image = stage.querySelector('.picture').getBoundingClientRect();
    if (!image.width || !image.height) return null;
    return [(rect.x + stage.clientWidth / 2 - image.x) * 100 / image.width,
      (rect.y + stage.clientHeight / 2 - image.y) * 100 / image.height].map(v => Math.min(100, Math.max(0, v)));
  }
  // Preserve the inspected part of an unchanged pane while replacing its
  // neighbour. The pane can change width, so remember image percentages.
  const initialViews = new WeakMap();
  function comparisonViews() {
    const views = new Map();
    if (browsing || detailTargets.size) return views;
    for (const stage of all('.pane')) {
      if (+$('scale').value === 100 && !stage.querySelector('img.tall')) continue;
      const point = viewportPoint(stage);
      if (point) views.set(stage.closest('.column').dataset.id, point);
    }
    return views;
  }
  function center(stage, point) {
    const rect = stage.getBoundingClientRect();
    const button = stage.querySelector('.picture');
    const { width, height } = button.getBoundingClientRect();
    arrangeMarkers(button);
    const [x, y] = point || (height > width ? [50, 0] : [50, 50]);
    // Give an off-centre mark only the extra scroll range needed to center it.
    const margin = (span, size, percent) => Math.max(11, span / 2 - size * percent / 100) + 'px';
    // A suggested focus is just a scroll target. Precomputing marker padding
    // for it would shift the image as soon as the first real mark is placed.
    const pad = point && button.querySelector('.marker') ? [margin(stage.clientHeight, height, y), margin(stage.clientWidth, width, 100 - x),
      margin(stage.clientHeight, height, 100 - y), margin(stage.clientWidth, width, x)].join(' ') : '11px';
    button.parentElement.style.setProperty('--edges', pad);
    const image = button.getBoundingClientRect();
    stage.scrollBy(image.x - rect.x + image.width * x / 100 - stage.clientWidth / 2,
      image.y - rect.y + image.height * y / 100 - stage.clientHeight / 2);
  }
  // A mouse drag moves a zoomed image. A tap or click still opens or marks it.
  // Leave touch scrolling to the browser, including pinch zoom.
  let drag;
  document.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const image = event.target.closest('.picture');
    const stage = image?.closest('.pane,.stage');
    if (!stage || (stage.scrollWidth <= stage.clientWidth && stage.scrollHeight <= stage.clientHeight)) return;
    drag = { image, stage, id:event.pointerId, x:event.clientX, y:event.clientY,
      left:stage.scrollLeft, top:stage.scrollTop, moved:false };
  });
  document.addEventListener('dragstart', event => {
    if (event.target.closest('.picture')) event.preventDefault();
  });
  document.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    if (!drag.moved) {
      drag.moved = true;
      drag.image.setPointerCapture(drag.id);
      drag.image.classList.add('panning');
    }
    drag.stage.scrollTo(drag.left - dx, drag.top - dy);
  });
  function finishDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const { image, moved } = drag;
    drag = undefined;
    image.classList.remove('panning');
    if (!moved || event.type !== 'pointerup') return;
    const suppress = e => { e.preventDefault(); e.stopImmediatePropagation(); };
    image.addEventListener('click', suppress, {capture:true, once:true});
    setTimeout(() => image.removeEventListener('click', suppress, true), 0);
  }
  document.addEventListener('pointerup', finishDrag);
  document.addEventListener('pointercancel', finishDrag);
  const paneResize = new ResizeObserver(entries => {
    for (const {target} of entries) {
      if (!target.isConnected) continue;
      fitPane(target);
      showActiveMark(target.closest('#detail,.column'));
    }
  });
  // The comparison can align equivalent controls without writing a marker to
  // either screen. Resolve by ID so a different order still shows the right spot.
  let deskPair;
  const detailTargets = new Map();
  function detailMode(on) {
    if (!on) detailTargets.clear();
    else if (!detailTargets.size) for (const s of deskPair.screens) detailTargets.set(s.id, s.focus);
    $('comparison').classList.toggle('focused', on);
    $('detailZoom').setAttribute('aria-pressed', String(on));
    $('detailZoom').textContent = on ? t('전체 보기', 'Fit') : t('부분 확대', 'Focus');
    $('detailZoom').title = on ? t('두 화면 전체 보기', 'Fit both screens') :
      t('두 화면에서 같은 기능을 하는 부분을 확대합니다.', 'Zoom in on the same feature in both screens.');
  }
  $('detailZoom').onclick = () => {
    if (!deskPair) return;
    const on = !detailTargets.size;
    detailMode(on);
    $('scale').value = on ? deskPair.zoom : 100;
    updateScale();
    all('.pane').forEach(fitPane);
  };
  function fitPane(stage) {
    const tall = stage.querySelector('img.tall');
    if (!tall && !stage.closest('.zoomed') && !stage.querySelector('.magnified')) {
      arrangeMarkers(stage.querySelector('.picture'));
      return;
    }
    if (stage.classList.contains('stage')) {
      if (viewing && (tall || $('surface').classList.contains('magnified'))) {
        center(stage, comment(viewing.id).point || viewerStart);
      }
    } else if (tall || +$('scale').value > 100) {
      const id = stage.closest('.column').dataset.id;
      center(stage, detailTargets.get(id) || initialViews.get(stage) || comment(id).point);
      // A cached image can report a natural size before its load handler
      // applies the aspect ratio. Wait through the initial resize delivery.
      if (initialViews.has(stage) && stage.querySelector('.picture').style.getPropertyValue('--ratio')) {
        requestAnimationFrame(() => requestAnimationFrame(() => initialViews.delete(stage)));
      }
    }
  }
  function updateScale() {
    $('amount').value = $('scale').value + '%';
    $('comparison').style.setProperty('--zoom', $('scale').value / 100);
    $('comparison').classList.toggle('zoomed', +$('scale').value > 100);
  }
  function stackLabel() {
    $('stack').textContent = $('comparison').classList.contains('stacked') ? t('나란히', 'Side by side') : t('한 줄씩', 'Stack');
  }
  $('stack').onclick = () => { $('comparison').classList.toggle('stacked'); stackLabel(); };
  function renderCompare(views) {
    all('.pane').forEach(stage => paneResize.unobserve(stage));
    const rows = [...chosen.keys()].map(lib.get);
    const nextPair = selectedPair(pairs);
    if (deskPair !== nextPair && detailTargets.size) $('scale').value = 100;
    deskPair = nextPair;
    $('detailZoom').hidden = !deskPair;
    detailMode(!!deskPair && +$('scale').value > 100 && !!detailTargets.size);
    $('deskCount').textContent = rows.length;
    $('deskTools').hidden = !rows.length;
    $('stack').hidden = rows.length < 2;
    stackLabel();
    $('scale').closest('label').hidden = !rows.some(i => i.image);
    $('findMatch').hidden = rows.length !== 1;
    $('hint').hidden = rows.length < 2;
    $('hint').textContent = t('선택한 화면과 메모만 내보냅니다.', 'Only checked screens and their notes are exported.');
    $('comparison').innerHTML = rows.map(comparison).join('') ||
      `<div class="empty">${icon('compare')}<p>${t('비교할 화면을 골라 담으세요.', 'Choose screens to compare.')}</p>
        <button class="btn" data-action="list">${t('화면 둘러보기', 'Browse screens')}</button></div>`;
    updateExportCount();
    updateScale();
    if (deskPair) for (const s of deskPair.screens) {
      $('comparison').querySelector(`[data-id="${s.id}"]`).style.setProperty('--span', s.span);
    }
    all('.pane').forEach(stage => {
      const point = views?.get(stage.closest('.column').dataset.id);
      if (point) initialViews.set(stage, point);
      paneResize.observe(stage);
    });
    all('.column .mark-choices').forEach(showActiveMark);
  }
  function updateExportCount() {
    const count = [...chosen.values()].filter(Boolean).length;
    $('exportCount').textContent = count;
    $('exportCount').hidden = !chosen.size;
    const action = chosen.size ? t('내보내기', 'Export') : t('작업 요청문', 'Working brief');
    $('exportAction').textContent = action;
    $('write').setAttribute('aria-label', chosen.size
      ? t('선택한 화면 ' + count + '개 내보내기', 'Export selected screens (' + count + ')') : action);
  }

  let viewing, viewerStart;
  function pairSuggestion(item) {
    if (!browsing || !item.related || unavailable.chosen.length || [...chosen.keys()].some(id => id !== item.id)) return '';
    const example = visiblePair?.screens.some(s => s.id === item.id) && visiblePair.screens.find(s => s.id !== item.id);
    const other = lib.get(example ? example.id : item.related);
    return `<button class="pair" data-pair="${other.id}"><img src="${other.image}" alt=""><span>
      <strong>${t(other.name + ' · 함께 비교', 'Compare with ' + other.name)}</strong>${esc(label(other))}</span></button>`;
  }
  function openViewer(item, pane) {
    viewing = item;
    const fromDetail = pane && detailTargets.has(item.id);
    viewerStart = fromDetail || pane?.querySelector('img.tall') ? viewportPoint(pane) : null;
    $('screenTitle').textContent = $('screenTitle').title = title(item);
    $('detail').innerHTML = `<div class="stage">
      <div id="surface"><button class="picture" id="pinboard" aria-label="${t('원하는 위치 선택. 키보드는 Enter로 표시한 뒤 방향키로 이동', 'Choose a spot. Press Enter to mark, then use arrow keys.')}">
      <img alt="${esc(title(item))}" src="${esc(item.image)}" draggable="false">${marker(item.id)}</button></div></div>
      <div class="details">
        <div class="origin">${item.custom ? t('내 자료','My library') : 'UI-Patterns'} · ${item.platform === 'mobile' ? t('모바일','Mobile') : t('웹','Web')}</div>
        ${observation(item) ? `<p>${esc(observation(item))}</p>` : ''}
        <div class="source-links">
          ${item.url ? link(item.url, t('원본 페이지', 'Original page')) : ''}
          ${item.original ? link(item.original, t('원본 이미지', 'Original image')) : ''}
        </div>
        <div class="mark-help">${icon('pin')}<span id="pointInfo" role="status"></span>
          <button id="erase" class="plain">${t('지우기', 'Clear')}</button></div>
        ${notesField(item, true)}${pickButton(item, true)}${pairSuggestion(item)}
        ${item.custom ? `<button class="plain delete" data-delete="${item.id}">${t('내 자료에서 삭제', 'Delete from library')}</button>` : ''}
      </div>`;
    const magnify = $('magnify');
    magnify.textContent = '200%';
    magnify.setAttribute('aria-label', t('200%로 확대', 'Zoom to 200%'));
    magnify.onclick = () => {
      const stage = $('surface').parentElement;
      const tall = !!stage.querySelector('img.tall');
      const point = comment(item.id).point || (tall ? viewportPoint(stage) : viewerStart);
      const active = $('surface').classList.toggle('magnified');
      magnify.textContent = active ? (tall ? '100%' : t('전체 보기','Fit')) : '200%';
      magnify.setAttribute('aria-label', active ? t('기본 크기로 보기', 'Reset zoom') : t('200%로 확대', 'Zoom to 200%'));
      center(stage, point);
    };
    const pin = $('pinboard');
    const stage = pin.closest('.stage');
    const startPoint = () => comment(item.id).point ||
      ((pin.querySelector('img.tall') || $('surface').classList.contains('magnified')) && viewportPoint(stage)) || [50, 50];
    pin.onclick = event => {
      if (event.target.closest('.marker.secondary')) return;
      const rect = pin.getBoundingClientRect();
      setPoint(event.detail ? [(event.clientX - rect.left) * 100 / rect.width, (event.clientY - rect.top) * 100 / rect.height]
        : startPoint());
    };
    pin.onkeydown = event => {
      const d = {ArrowLeft:[-1,0], ArrowUp:[0,-1], ArrowRight:[1,0], ArrowDown:[0,1]}[event.key];
      if (d) {
        event.preventDefault();
        const rect = pin.getBoundingClientRect();
        // Keep a key press short even on a capture many viewports tall.
        const step = size => event.shiftKey ? 100 / size : size > 1600 ? 800 / size : 1;
        setPoint(startPoint().map((v, i) => v + d[i] * step(i ? rect.height : rect.width)));
        const spot = pin.querySelector('.marker.current').getBoundingClientRect();
        const bounds = stage.getBoundingClientRect();
        if (spot.left < bounds.left || spot.right > bounds.right || spot.top < bounds.top || spot.bottom > bounds.bottom) {
          center(stage, comment(item.id).point);
        }
      }
    };
    $('erase').onclick = () => {
      const { rows, active } = notes.group(item.id);
      if (rows.length > 1 && (comment(item.id).note.trim() || comment(item.id).avoid.trim()) &&
          !confirm(t((active + 1) + '번 표시와 메모를 함께 삭제할까요?', 'Delete spot ' + (active + 1) + ' and its notes?'))) return;
      notes.remove(item.id);
      refreshNotes($('detail'), item);
      $('viewer').scrollTop = 0;
      pin.focus({preventScroll:true});
      save();
    };
    updatePin();
    sync();
    $('viewer').showModal();
    if (fromDetail) magnify.click();
    // A reused phone dialog can retain the previous screenshot's scroll offset.
    $('viewer').scrollTop = 0;
    showActiveMark($('detail'));
    paneResize.observe(stage);
  }
  function setPoint(point) {
    comment(viewing.id).point = point?.map(v => Math.min(100, Math.max(0, Math.round(v * 1000) / 1000))) || null;
    if (detailTargets.has(viewing.id)) detailTargets.set(viewing.id, comment(viewing.id).point);
    updateMarkers($('pinboard'), viewing.id);
    updatePin();
    save();
  }
  function updatePin() {
    const point = comment(viewing.id).point?.map(n => Math.round(n * 10) / 10);
    $('pointInfo').textContent = point
      ? t('왼쪽에서 ' + point[0] + '%, 위에서 ' + point[1] + '%', 'Left ' + point[0] + '%, top ' + point[1] + '%')
      : t('이미지를 눌러 위치 표시', 'Click the image to mark a spot');
    const many = notes.group(viewing.id).rows.length > 1;
    $('erase').hidden = !point && !many;
    $('erase').textContent = !many ? t('위치 지우기','Clear mark') :
      point || comment(viewing.id).note.trim() || comment(viewing.id).avoid.trim() ? t('삭제','Delete') : t('취소','Cancel');
    $('addMark').hidden = !point;
    $('pinboard').classList.toggle('placing', many && !point);
    if (many) showActiveMark($('detail'));
  }
  $('viewer').onclose = () => {
    const stage = $('detail').querySelector('.stage');
    if (stage) paneResize.unobserve(stage);
    if (viewing && lib.get(viewing.id)) notes.finish(viewing.id);
    if (!browsing) {
      const panel = all('.column').find(el => el.dataset.id === viewing?.id);
      if (panel) refreshNotes(panel, viewing);
    }
    $('detail').replaceChildren();
    viewing = null;
  };
  function updateBrief() {
    const task = $('brief').value.trim();
    const list = [...chosen].filter(([, included]) => included).map(([id]) => lib.get(id));
    const lines = ['$gestalt-design'];
    if (task) lines.push(task);
    for (const id of ['keep', 'avoid']) {
      if ($(id).value.trim()) lines.push('- ' + $(id).previousElementSibling.textContent + ' · ' + $(id).value.trim());
    }
    if (list.length) {
      lines.push('', t('아래에서 고른 화면과 메모를 참고해 작업에 맞게 설계해 줘.',
        'Use these screens and my notes to inform the design for this task.'));
      for (const item of list) {
        const { rows } = notes.group(item.id);
        lines.push('', '- ' + title(item));
        if (item.url) lines.push('  ' + item.url);
        if (item.original) lines.push('  ' + t('화면 이미지', 'Screenshot') + ' · ' + item.original);
        if (item.fileName) lines.push('  ' + t('별도 첨부 이미지', 'Separate attachment') + ' · ' + item.fileName);
        for (const [i, {note, avoid, point}] of rows.entries()) {
          const number = rows.length > 1 ? ' ' + (i + 1) : '';
          if (point) lines.push('  ' + t('표시 위치', 'Marked spot') + number + ' · ' +
            t('왼쪽에서 ' + point[0] + '%, 위에서 ' + point[1] + '%', point[0] + '% from left, ' + point[1] + '% from top'));
          if (note.trim()) lines.push('  ' + t('내 메모', 'My note') + number + ' · ' + note.trim().replaceAll('\n','\n  '));
          if (avoid.trim()) lines.push('  ' + t('피할 점', 'Avoid') + number + ' · ' + avoid.trim().replaceAll('\n','\n  '));
        }
        if (observation(item) && !rows.some(row => row.note.trim() || row.avoid.trim())) {
          lines.push('  ' + t('화면 설명', 'On screen') + ' · ' + observation(item));
        }
      }
    }
    const active = lines.length > 1;
    $('requestOutput').value = active ? lines.join('\n') : '';
    $('included').textContent = t('비교함에서 ' + list.length + '개 포함. ', list.length + ' included from Compare. ') +
      (list.some(i => i.fileName) ? t('내 이미지는 파일 이름만 들어갑니다. 요청할 때 파일을 함께 첨부하세요.', 'Local images are listed by name. Attach the files with your brief.') :
        t('작업 내용과 메모는 이 브라우저에 저장됩니다.', 'Your draft and notes stay in this browser.'));
    $('copyStatus').textContent = '';
    $('find').disabled = !task;
    $('download').disabled = $('copy').disabled = !active;
  }
  function openBrief() {
    setMenu(false);
    updateBrief();
    $('briefDialog').showModal();
  }
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('requestOutput').value);
      $('copyStatus').textContent = t('복사했습니다.', 'Copied.');
    } catch {
      $('requestOutput').focus();
      $('requestOutput').select();
      $('copyStatus').textContent = t('선택한 내용을 복사해 주세요.', 'Copy the selected text.');
    }
  };
  $('download').onclick = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([$('requestOutput').value], { type: 'text/markdown;charset=utf-8' }));
    link.download = 'gestalt-brief.md';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  $('find').onclick = () => {
    $('briefDialog').close();
    go('all', $('brief').value.trim());
  };
  $('resetBrief').onclick = () => {
    if (!confirm(t('요청문 입력란 세 개를 비울까요?', 'Clear all three brief fields?'))) return;
    fields.forEach(id => { $(id).value = ''; });
    updateBrief();
    save();
  };

  let files = [], manifestFile, attachTo;
  function showFiles(input) {
    const picked = Array.from(input);
    const jsonFiles = picked.filter(file => file.type === 'application/json' || file.name.toLowerCase().endsWith('.json'));
    manifestFile = jsonFiles.find(file => file.name.toLowerCase() === 'gestalt-desk.json') || jsonFiles[0];
    files = picked.filter(file => file !== manifestFile && /^image\/(png|jpeg|webp|avif)$/.test(file.type));
    if (manifestFile) {
      $('fileLabel').textContent = t(manifestFile.name + ' · 이미지 ' + files.length + '장',
        manifestFile.name + ' · ' + files.length + ' image' + (files.length === 1 ? '' : 's'));
    } else {
      $('fileLabel').textContent = !files.length ? t('스크린샷 추가', 'Add screenshots')
        : files.length === 1 ? files[0].name : t(files.length + '장 선택', files.length + ' images');
    }
    $('customName').disabled = Boolean(manifestFile) || files.length > 1;
    $('importError').textContent = '';
  }
  function openImport(item, input = []) {
    $('importForm').reset();
    attachTo = !browsing && item?.url && chosen.has(item.id) ? item : null;
    $('saveImport').textContent = browsing ? t('내 자료에 추가', 'Add to my library') :
      attachTo ? t('이 위치에 화면 추가', 'Attach screenshot') : t('추가하고 비교', 'Add and compare');
    $('customUrl').value = item?.url || '';
    $('customName').value = item?.name || '';
    showFiles(input);
    $('importer').showModal();
  }
  $('file').onchange = () => showFiles($('file').files);
  function receive(input) {
    if ($('importer').open) showFiles(input);
    else if (!document.querySelector('dialog[open]')) openImport(null, input);
  }
  document.addEventListener('paste', event => {
    if (event.clipboardData.files.length) {
      event.preventDefault();
      receive(event.clipboardData.files);
    }
  });
  document.addEventListener('dragover', event => {
    if (event.dataTransfer.types.includes('Files')) event.preventDefault();
  });
  document.addEventListener('drop', event => {
    if (event.dataTransfer.files.length) {
      event.preventDefault();
      receive(event.dataTransfer.files);
    }
  });
  $('importForm').onsubmit = async event => {
    event.preventDefault();
    if (attachTo && !files.length && !manifestFile) {
      $('importError').textContent = t('이 링크와 함께 볼 파일을 선택하세요.', 'Choose a screenshot for this link.');
      return;
    }
    const input = $('customUrl').value.trim();
    let url = '';
    if (input) {
      try {
        const parsed = new URL(input);
        if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) throw Error();
        url = parsed.href;
      } catch {
        $('importError').textContent = t('http 또는 https 주소를 입력하세요.', 'Use an HTTP or HTTPS URL.');
        return;
      }
    } else if (!files.length && !manifestFile) {
      $('importError').textContent = t('파일이나 링크를 추가하세요.', 'Choose a file or enter a URL.');
      return;
    }
    const records = [];
    $('saveImport').disabled = true;
    try {
      const created = Date.now();
      if (manifestFile) {
        let manifest;
        try { manifest = JSON.parse(await manifestFile.text()); } catch { throw Error('manifest-format'); }
        if (manifest?.version !== 1 || !Array.isArray(manifest.captures) || !manifest.captures.length) throw Error('manifest-format');
        const byName = new Map(files.map(file => [file.name, file]));
        for (const capture of manifest.captures) {
          if (!capture || typeof capture.file !== 'string' || typeof capture.url !== 'string') throw Error('manifest-format');
          const file = byName.get(capture.file);
          if (!file) throw Error('manifest-files');
          let parsed;
          try {
            parsed = new URL(capture.url);
            if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) throw Error();
          } catch { throw Error('manifest-format'); }
          records.push({
            id: 'user-' + crypto.randomUUID(), platform: await lib.inspect(file), url: parsed.href,
            file, fileName: file.name,
            name: String(capture.name || file.name.replace(/\.[^.]+$/, '')).slice(0, 100),
            created: created - records.length
          });
        }
        // A manifest is a batch import, so it starts a fresh set of columns.
        attachTo = null;
      } else {
        const name = files.length > 1 ? '' : $('customName').value.trim();
        for (const file of files.length ? files : [null]) {
          const platform = file ? await lib.inspect(file) : 'link';
          records.push({
            id: 'user-' + crypto.randomUUID(), platform, url, file, fileName: file?.name,
            name: name || file?.name.replace(/\.[^.]+$/, '') || file?.name || new URL(url).hostname,
            created: created - records.length
          });
        }
      }
      await lib.add(records);
      $('importer').close();
      if (browsing) go('mine');
      else {
        if (attachTo) {
          // Keep the column in place when turning a saved link into a screenshot.
          const order = [...chosen];
          chosen.clear();
          for (const [id, include] of order) {
            if (id !== attachTo.id) chosen.set(id, include);
            else for (const row of records) {
              chosen.set(row.id, include);
              if (!include) excluded.add(row.id);
              notes.load(row.id, comment(id));
            }
          }
        } else for (const row of records) chosen.set(row.id, true);
        sync();
        renderCompare();
        save();
        if (!attachTo) $('comparison').lastElementChild.scrollIntoView({ block: 'nearest' });
      }
    } catch (error) {
      $('importError').textContent = error.message === 'manifest-files'
        ? t('매니페스트에 적힌 이미지도 함께 선택하세요.', 'Choose the images listed by the manifest too.')
        : error.message === 'manifest-format'
          ? t('Gestalt 데스크 매니페스트 형식을 읽을 수 없습니다.', 'This is not a valid Gestalt desk manifest.')
          : records.length < Math.max(1, files.length)
        ? t('읽을 수 없는 이미지입니다. PNG, JPEG, WebP 또는 AVIF를 선택하세요.', 'Choose a readable PNG, JPEG, WebP or AVIF image.')
        : t('브라우저 저장 공간과 권한을 확인하세요.', 'Check browser storage and permissions.');
    } finally { $('saveImport').disabled = false; }
  };
  $('importer').onclose = () => { files = []; manifestFile = null; attachTo = null; $('importForm').reset(); };
  function pruneLibrary(ids) {
    const persisted = store.forget(ids);
    let affected = false;
    for (const field of Object.keys(unavailable)) {
      unavailable[field] = unavailable[field].filter(([,pair]) => !ids.has(pair[0]));
    }
    for (const id of ids) {
      if (chosen.delete(id)) affected = true;
      notes.delete(id);
      excluded.delete(id);
    }
    if (ids.has(viewing?.id)) $('viewer').close();
    if (ids.has(attachTo?.id)) attachTo = null;
    if (affected) {
      $('positions').close();
      $('match').close();
      sync();
      if (autoName) { workName = selectionName(); workTitle(); }
      if ($('briefDialog').open) updateBrief();
      if (!browsing) renderCompare();
    }
    if (!persisted) notice(t('원본은 삭제했지만 일부 비교함을 저장하지 못했습니다.', 'File deleted. Some comparisons could not be saved.'));
    return affected && persisted;
  }
  async function deleteItem(item) {
    if (!item?.custom) return;
    const n = store.usage(item.id);
    const warning = n ? t('비교함 ' + n + '곳에서도 이 자료와 메모가 사라집니다.', 'This also removes it and its notes from ' + n + ' comparison(s).') : '';
    if (!confirm([t('“' + item.name + '”을 내 자료에서 삭제할까요?', 'Delete “' + item.name + '” from your library?'), warning].filter(Boolean).join('\n'))) return;
    try { await lib.remove(item); }
    catch { notice(t('삭제할 수 없습니다.', 'Unable to delete.')); return; }
    pruneLibrary(new Set([item.id]));
    renderBoard();
  }
  async function refreshLibrary() {
    let removed;
    try { removed = await lib.restore(); }
    catch { return; }
    if (removed.size && pruneLibrary(removed)) {
      notice(t('다른 탭에서 삭제한 자료를 비교함에서도 뺐습니다.', 'A reference was deleted in another tab.'));
    }
    if ($('workspaces').open) renderBoardList();
    if ($('match').open) renderMatches();
    if (browsing) renderBoard();
    else navigation();
  }
  function setMenu(show) {
    $('menu').setAttribute('aria-expanded', String(show));
    document.body.classList.toggle('menu-open', show);
    $('shade').hidden = !show;
    document.querySelector('main').inert = show;
    if (show) $('collections').firstElementChild.focus();
  }
  $('menu').onclick = () => setMenu($('shade').hidden);
  $('shade').onclick = () => setMenu(false);
  matchMedia('(max-width: 590px)').addEventListener('change', renderBoard);
  matchMedia('(max-width: 860px)').addEventListener('change', () => setMenu(false));
  $('home').onclick = () => go('all');
  $('language').onclick = () => {
    setMenu(false);
    en = !en;
    translate();
    renderBoard();
    if (!browsing) renderCompare();
    workTitle();
    savePrefs();
  };
  $('query').oninput = () => {
    expandedSources.clear();
    if (!browsing) showList(0);
    else { renderBoard(); window.scrollTo(0, 0); }
  };
  $('add').onclick = () => { setMenu(false); openImport(); };
  $('compare').onclick = () => { setMenu(false); showCompare(); };
  $('back').onclick = () => showList(returnY);
  $('scale').oninput = () => {
    const positions = all('.pane').map(stage => {
      const id = stage.closest('.column').dataset.id;
      return [stage, comment(id).point || detailTargets.get(id) || (stage.querySelector('img.tall') ? viewportPoint(stage) : null)];
    });
    detailMode(false);
    updateScale();
    for (const [stage, point] of positions) center(stage, point);
  };
  $('write').onclick = openBrief;
  $('clear').onclick = () => {
    changeSelection(() => chosen.clear(), t('비교함을 비웠습니다.', 'Comparison cleared.'));
    showList(returnY);
  };
  document.addEventListener('close', event => {
    if (event.target.contains($('notice'))) document.body.append($('notice'));
  }, true);
  all('dialog').forEach(dialog => {
    dialog.querySelector('.close').onclick = () => dialog.close();
    dialog.onclick = e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    };
  });
  document.addEventListener('keydown', event => {
    if (event.isComposing) return;
    const modal = document.querySelector('dialog[open]');
    if (event.target.matches('[data-example]') && !event.altKey && !event.ctrlKey && !event.metaKey) {
      const options = all('[data-example]');
      const index = options.indexOf(event.target);
      const next = {ArrowLeft:index - 1, ArrowRight:index + 1, Home:0, End:options.length - 1}[event.key];
      if (next !== undefined) {
        event.preventDefault();
        selectExample(options[(next + options.length) % options.length]);
        return;
      }
    }
    if (!modal && event.key === 'Escape' && !$('shade').hidden) { setMenu(false); $('menu').focus(); }
    if (event.target.matches('input,textarea') || event.target.isContentEditable) return;
    if (undo && (!modal || modal.contains($('undo'))) &&
        (event.ctrlKey || event.metaKey) && !event.shiftKey && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      $('undo').click();
      return;
    }
    if (modal || event.metaKey || event.altKey || event.ctrlKey) return;
    if (event.key === '/') {
      event.preventDefault();
      if (!browsing) showList(returnY);
      setMenu(false);
      $('query').focus();
    } else if (event.key === 'Escape' && !browsing) showList(returnY);
  });
  document.addEventListener('input', event => {
    const field = event.target;
    if (field.dataset.note) {
      comment(field.dataset.note).note = field.value;
      if (field.closest('#detail') && !comment(field.dataset.note).point) updatePin();
    }
    else if (field.dataset.avoid) comment(field.dataset.avoid).avoid = field.value;
    else if (field.dataset.included) {
      chosen.set(field.dataset.included, field.checked);
      if (field.checked) excluded.delete(field.dataset.included);
      else excluded.add(field.dataset.included);
      updateExportCount();
    }
    else if (fields.includes(field.id)) updateBrief();
    else return;
    save();
  });
  document.addEventListener('click', event => {
    const other = event.target.closest('.marker.secondary');
    if (other) return selectMark(other, Number(other.dataset.index));
    const button = event.target.closest('button');
    if (!button) return;
    const d = button.dataset;
    if (d.example) return selectExample(button);
    if (button.id === 'comparePair') return comparePair();
    if (d.mark !== undefined) return selectMark(button, Number(d.mark));
    if (button.id === 'addMark') {
      notes.add(viewing.id);
      refreshNotes($('detail'), viewing);
      const stage = $('pinboard').closest('.stage');
      if (stage.getBoundingClientRect().top < $('screenTitle').getBoundingClientRect().bottom) $('viewer').scrollTop = 0;
      $('pinboard').focus({preventScroll:true});
      return;
    }
    if (d.section === 'sources' && browsing && section !== 'sources') relatedSites();
    else if (d.section === 'all' && browsing && section === 'sources') go('all', $('query').value.trim());
    else if (d.section) go(d.section);
    if (d.pair) {
      if (!chosen.has(viewing.id)) pick(viewing.id);
      pick(d.pair);
      $('viewer').close();
      sync();
      save();
      showCompare();
    }
    if (d.captures) toggleCaptures(button);
    if (d.pick) toggle(d.pick);
    if (d.remove) toggle(d.remove);
    if (d.swapFrom) openSwap(d.swapFrom);
    if (d.swapTo) swap(d.swapTo);
    if (d.replace) openMatches(d.replace);
    if (d.match) chooseMatch(d.match);
    if (d.view) openViewer(lib.get(d.view), button.closest('.column')?.querySelector('.pane'));
    if (d.attach) openImport(lib.get(d.attach));
    if (d.delete) deleteItem(lib.get(d.delete));
    if (d.size) {
      if (matchMedia('(max-width: 590px)').matches && !phoneTiles) widePhone = d.size === 'large';
      else large = d.size === 'large';
      renderBoard();
      savePrefs();
    }
    if (d.filter) { platform = d.filter; renderBoard(); }
    if (d.action === 'sources') relatedSites();
    if (d.action === 'screens') matchingScreens();
    if (d.action === 'list') showList(returnY);
    if (d.action === 'reset') go(section);
    if (d.action === 'widen') go('all', $('query').value.trim());
    if (d.action === 'all-matches') {
      $('matchQuery').value = '';
      $('onlyMine').setAttribute('aria-pressed', 'false');
      renderMatches();
      $('matchQuery').focus();
    }
    if (d.action === 'add') openImport();
  });


  function showCurrent() {
    $('scale').value = 100;
    $('comparison').classList.remove('stacked');
    if (browsing) showCompare();
    else {
      renderCompare();
      window.scrollTo(0, 0);
    }
  }
  function publicPairURL() {
    const ids = [...chosen].filter(([,include]) => include).map(([id]) => id);
    if (ids.length !== 2 || !ids.every(id => lib.screens.some(s => !s.custom && s.id === id))) return '';
    return 'https://hoonex.github.io/gestalt-design-skill/#compare=' + ids.join(',');
  }
  $('copyPair').onclick = async () => {
    const url = publicPairURL();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      $('workStatus').textContent = t('두 화면의 링크를 복사했습니다.', 'Link copied.');
    } catch {
      $('pairAddress').hidden = false;
      $('pairAddress').value = url;
      $('pairAddress').select();
      $('workStatus').textContent = t('선택한 링크를 복사하세요.', 'Copy the selected link.');
    }
  };
  function renderWorkspaces() {
    $('sharePair').hidden = !publicPairURL();
    $('pairAddress').hidden = true;
    $('workName').value = workName || defaultTitle();
    $('workHint').textContent = store.unsaved
      ? t('수정하거나 저장하면 기존 작업과 따로 보관합니다.', 'This comparison will be saved separately when you edit or save it.')
      : t('화면, 메모, 요청문을 작업별로 나눕니다. 내 자료는 함께 씁니다.', 'Each comparison has its own selection, notes and brief. The library is shared.');
    renderBoardList();
  }
  function renderBoardList() {
    const others = store.boards().filter(row => row.id !== store.id);
    $('boardList').innerHTML = others.map(row => {
      const name = esc(row.name || defaultTitle());
      return `<div class="other-work"><button data-open-board="${row.id}">
        <b>${name}</b><span>${row.count}${t('개',' selected')}</span></button>
        ${row.id === store.main ? '' : `<button class="square" data-drop-board="${row.id}" aria-label="${name} ${t('비교함 삭제','Delete comparison')}">${icon('x')}</button>`}</div>`;
    }).join('');
  }
  $('switcher').onclick = $('manage').onclick = () => {
    setMenu(false);
    $('newName').value = $('workStatus').textContent = '';
    renderWorkspaces();
    $('workspaces').showModal();
  };
  $('nameForm').onsubmit = event => {
    event.preventDefault();
    const next = $('workName').value.trim();
    if (!next) return $('workName').focus();
    workName = next;
    autoName = false;
    $('workspaces').close();
    const result = save();
    if (result.persisted && !result.forked) notice(t('비교함을 저장했습니다.', 'Comparison saved.'));
  };
  $('newForm').onsubmit = event => {
    event.preventDefault();
    const next = $('newName').value.trim();
    if (!next) return $('newName').focus();
    $('workspaces').close();
    store.start();
    restoreDraft({name:next});
    const result = save();
    go('all');
    if (result.persisted) notice(t(next + '에 담을 화면을 고르세요.', 'Select screens for ' + next + '.'));
  };
  $('boardList').onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { openBoard, dropBoard } = button.dataset;
    if (openBoard) {
      const state = store.open(openBoard);
      if (state) {
        $('workspaces').close();
        clearPairURL();
        restoreDraft(state);
        showCurrent();
        return;
      }
      $('workStatus').textContent = t('다른 탭에서 이 비교함을 삭제했습니다.', 'This comparison was deleted in a different tab.');
    }
    if (dropBoard) {
      const name = button.closest('.other-work').querySelector('b').textContent;
      if (!confirm(t('“' + name + '”의 선택, 메모, 요청문을 삭제할까요? 내 자료의 원본은 남습니다.',
        'Delete the selection, notes and brief for “' + name + '”? Original files stay in your library.'))) return;
      $('workStatus').textContent = store.remove(dropBoard) ? '' : t('삭제하지 못했습니다.', 'Unable to delete.');
    }
    renderWorkspaces();
  };
  function startPair(ids) {
    store.start();
    restoreDraft({ autoName:true, chosen: ids.map(id => [id,true]) });
    showCurrent();
  }
  function openSharedPair() {
    const ids = [...new Set(new URLSearchParams(location.hash.slice(1)).get('compare')?.split(','))];
    if (ids.length !== 2 || !ids.every(id => lib.screens.some(s => !s.custom && s.id === id))) return false;
    all('dialog[open]').forEach(dialog => dialog.close());
    setMenu(false);
    preferredPair = undefined;
    startPair(ids);
    return true;
  }
  async function init() {
    let failed = false;
    lib.onChange(refreshLibrary);
    try { await lib.restore(); }
    catch { failed = true; }
    translate();
    if (!openSharedPair()) restoreDraft(store.open(store.id) || {});
    renderBoard();
    if (failed) notice(t('내 자료를 불러올 수 없습니다. 브라우저 저장 설정을 확인하세요.', 'Cannot open your library. Check browser storage settings.'));
    window.addEventListener('hashchange', openSharedPair);
  }
  init();
})();
