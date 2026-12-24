'use strict';

(() => {
  const data = window.GESTALT_DATA;
  const $ = id => document.getElementById(id);
  const all = sel => [...document.querySelectorAll(sel)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);

  let lang = 'ko';
  try {
    if (localStorage.getItem('gestalt-lang') === 'en') lang = 'en';
  } catch { /* ignore storage errors */ }

  let activeSystemId = data.systems[0].id;
  let activeBpIndex = 2; // start with wide/expanded desktop breakpoint
  let proofMode = 'good';
  let builderSystemId = 'ant';
  let builderDensity = 'standard';
  let activePresetId = '';

  const t = (ko, en) => (lang === 'en' ? en : ko);
  const getSystem = id => data.systems.find(s => s.id === id) || data.systems[0];

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    return Promise.resolve();
  }

  function applyStaticLang() {
    document.documentElement.lang = lang;
    $('langToggle').textContent = lang === 'en' ? '한국어' : 'EN';
    all('[data-ko][data-en]').forEach(el => {
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.ko;
    });
    const task = $('builderTask');
    task.placeholder = lang === 'en' ? task.dataset.placeholderEn : task.dataset.placeholderKo;
  }

  function renderHeroIndex() {
    $('heroIndex').innerHTML = data.systems.map(sys => `
      <li class="bible-row">
        <span class="bible-num">${sys.index}</span>
        <button type="button" class="bible-select" data-jump="${sys.id}">
          <strong>${esc(sys.fullName)}</strong>
          <span>${esc(t(sys.taglineKo, sys.taglineEn))}</span>
        </button>
        <a class="bible-ext" href="${esc(sys.links[0].url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(sys.fullName)} docs">Docs ↗</a>
      </li>
    `).join('');

    all('#heroIndex [data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectSystem(btn.dataset.jump);
        $('systems').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderTabs() {
    $('systemTabs').innerHTML = data.systems.map(sys => `
      <button
        type="button"
        class="sys-tab"
        role="tab"
        id="tab-${sys.id}"
        data-system="${sys.id}"
        aria-selected="${sys.id === activeSystemId}"
        aria-controls="systemPanel"
      >
        <span class="sys-tab-num">${sys.index}</span>
        <span class="sys-tab-name">${esc(sys.name)}</span>
      </button>
    `).join('');

    const tabs = all('#systemTabs [role="tab"]');
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectSystem(tab.dataset.system));
      tab.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
          selectSystem(next.dataset.system);
          next.focus();
        }
      });
    });
  }

  function renderWireframe(bp) {
    const wf = $('simWireframe');
    const overlay = $('simGridOverlay');
    const visCols = Math.min(bp.cols, 12);
    overlay.style.gridTemplateColumns = `repeat(${visCols}, minmax(0, 1fr))`;
    overlay.innerHTML = Array.from({ length: visCols }, () => '<div class="sim-grid-col"></div>').join('');
    overlay.classList.toggle('is-hidden', !$('gridOverlayToggle').checked);

    let frameClass = 'wf-frame-wide';
    let bodyHtml = '';
    let bottomBar = '';

    switch (bp.mode) {
      case 'apple-compact':
      case 'm3-compact':
      case 'fluent-mobile':
      case 'carbon-sm':
      case 'atlassian-sm':
      case 'ant-xs':
        frameClass = 'wf-frame-narrow';
        bodyHtml = `
          <div class="wf-pane">
            <span class="wf-pane-label">${bp.mode === 'ant-xs' ? 'span=24' : '1 Pane'}</span>
            <div class="wf-bars"><div class="wf-bar strong"></div><div class="wf-bar"></div></div>
            <div class="wf-cards c1"><div class="wf-card"></div><div class="wf-card"></div></div>
          </div>`;
        bottomBar = '<div class="wf-bottombar"><span></span><span></span><span></span></div>';
        break;

      case 'm3-medium':
      case 'fluent-tablet':
      case 'atlassian-md':
        frameClass = 'wf-frame-medium';
        bodyHtml = `
          <div class="wf-rail"><i></i><i></i><i></i></div>
          <div class="wf-pane">
            <span class="wf-pane-label">Primary Pane</span>
            <div class="wf-bars"><div class="wf-bar strong"></div><div class="wf-bar short"></div></div>
            <div class="wf-cards c2"><div class="wf-card"></div><div class="wf-card"></div></div>
          </div>`;
        break;

      case 'apple-split':
      case 'm3-expanded':
      case 'm3-large':
      case 'carbon-md':
        frameClass = bp.mode === 'carbon-md' ? 'wf-frame-medium' : 'wf-frame-wide';
        bodyHtml = `
          ${bp.mode.startsWith('m3') ? '<div class="wf-rail"><i></i><i></i><i></i></div>' : '<div class="wf-sider"><span></span><span></span><span></span><span></span></div>'}
          <div class="wf-pane">
            <span class="wf-pane-label">${bp.mode.startsWith('m3') ? 'List Pane' : 'Primary Content'}</span>
            <div class="wf-bars"><div class="wf-bar strong"></div><div class="wf-bar"></div><div class="wf-bar short"></div></div>
            <div class="wf-cards c2"><div class="wf-card"></div><div class="wf-card"></div></div>
          </div>
          <div class="wf-pane wf-pane-secondary">
            <span class="wf-pane-label">${bp.mode.startsWith('m3') ? 'Detail Pane' : 'Inspector'}</span>
            <div class="wf-bars"><div class="wf-bar strong"></div><div class="wf-bar"></div></div>
          </div>`;
        break;

      case 'm3-xl':
      case 'apple-desktop':
        frameClass = 'wf-frame-wide';
        bodyHtml = `
          <div class="wf-sider"><span></span><span></span><span></span><span></span></div>
          <div class="wf-pane">
            <span class="wf-pane-label">Primary (2/3)</span>
            <div class="wf-bars"><div class="wf-bar strong"></div><div class="wf-bar"></div></div>
            <div class="wf-cards c2"><div class="wf-card"></div><div class="wf-card"></div></div>
          </div>
          <div class="wf-pane wf-pane-secondary">
            <span class="wf-pane-label">Supporting (1/3)</span>
            <div class="wf-bars"><div class="wf-bar strong"></div><div class="wf-bar"></div><div class="wf-bar short"></div></div>
          </div>`;
        break;

      case 'ant-sm':
        frameClass = 'wf-frame-medium';
        bodyHtml = `
          <div class="wf-pane">
            <span class="wf-pane-label">24-Col · span=12 × 2</span>
            <div class="wf-cards c2"><div class="wf-card"></div><div class="wf-card"></div><div class="wf-card"></div><div class="wf-card"></div></div>
          </div>`;
        break;

      case 'ant-md':
        frameClass = 'wf-frame-wide';
        bodyHtml = `
          <div class="wf-rail"><i></i><i></i><i></i></div>
          <div class="wf-pane">
            <span class="wf-pane-label">24-Col · span=8 × 3</span>
            <div class="wf-cards c3"><div class="wf-card"></div><div class="wf-card"></div><div class="wf-card"></div></div>
          </div>`;
        break;

      case 'ant-lg':
      case 'ant-xl':
        frameClass = 'wf-frame-wide';
        bodyHtml = `
          <div class="wf-sider"><span></span><span></span><span></span><span></span></div>
          <div class="wf-pane">
            <span class="wf-pane-label">Sider 200+8n · Fluid 24-Col (${bp.mode === 'ant-xl' ? 'span=6 × 4' : 'span=8 × 3'})</span>
            <div class="wf-cards ${bp.mode === 'ant-xl' ? 'c4' : 'c3'}">
              <div class="wf-card"></div><div class="wf-card"></div><div class="wf-card"></div>
              ${bp.mode === 'ant-xl' ? '<div class="wf-card"></div>' : ''}
            </div>
            <div class="wf-bars"><div class="wf-bar strong"></div><div class="wf-bar"></div></div>
          </div>`;
        break;

      default: // fluent-desktop, carbon-lg/xlg/max, atlassian-lg
        frameClass = 'wf-frame-wide';
        bodyHtml = `
          <div class="wf-sider"><span></span><span></span><span></span><span></span></div>
          <div class="wf-pane">
            <span class="wf-pane-label">${bp.cols}-Col Workspace</span>
            <div class="wf-bars"><div class="wf-bar strong"></div><div class="wf-bar short"></div></div>
            <div class="wf-cards c3"><div class="wf-card"></div><div class="wf-card"></div><div class="wf-card"></div></div>
          </div>`;
        break;
    }

    wf.className = `sim-wireframe ${frameClass}`;
    wf.innerHTML = `
      <div class="wf-topbar">
        <span>${esc(bp.label)}</span>
        <span>${esc(bp.width)}</span>
      </div>
      <div class="wf-body">${bodyHtml}</div>
      ${bottomBar}
    `;

    $('metricWidth').textContent = bp.width;
    $('metricCols').textContent = String(bp.cols);
    $('metricGutter').textContent = bp.gutter;
    $('metricMargin').textContent = bp.margin;
    $('metricStructure').textContent = t(bp.structureKo, bp.structureEn);
  }

  function renderActiveSystem() {
    const sys = getSystem(activeSystemId);
    if (activeBpIndex >= sys.breakpoints.length) activeBpIndex = sys.breakpoints.length - 1;

    $('sysNumber').textContent = sys.index;
    $('sysVendor').textContent = sys.vendor;
    $('sysBaseUnit').textContent = sys.baseUnit;
    $('sysTitle').textContent = sys.fullName;
    $('sysSummary').textContent = t(sys.summaryKo, sys.summaryEn);
    $('sysBestFor').textContent = t(sys.bestForKo, sys.bestForEn);
    $('simGridLabel').textContent = sys.gridLabel;

    $('sysLinks').innerHTML = sys.links.map(link => `
      <a class="doc-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">
        <span>${esc(t(link.labelKo, link.labelEn))}</span>
        <span aria-hidden="true">↗</span>
      </a>
    `).join('');

    $('bpBar').innerHTML = sys.breakpoints.map((bp, i) => `
      <button type="button" class="bp-btn" data-bp="${i}" aria-pressed="${i === activeBpIndex}">
        ${esc(bp.label)}
      </button>
    `).join('');

    all('#bpBar [data-bp]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeBpIndex = Number(btn.dataset.bp);
        all('#bpBar [data-bp]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.bp) === activeBpIndex)));
        renderWireframe(sys.breakpoints[activeBpIndex]);
      });
    });

    renderWireframe(sys.breakpoints[activeBpIndex]);

    const maxPx = Math.max(...sys.scale.map(s => s.px), 64);
    $('scaleList').innerHTML = sys.scale.map(item => {
      const pct = Math.max(4, Math.min(100, Math.round((item.px / maxPx) * 100)));
      return `
        <button type="button" class="scale-row" data-copy="${esc(`${item.px}px /* ${sys.name}: ${item.token} (${item.rem}) */`)}">
          <span class="scale-token">${esc(item.token)}</span>
          <span class="scale-px">${item.px}px</span>
          <span class="scale-visual">
            <span class="scale-bar-track"><span class="scale-bar ${item.band}" style="width:${pct}%"></span></span>
            <span class="scale-note">${esc(t(item.noteKo, item.noteEn))}</span>
          </span>
        </button>
      `;
    }).join('');

    all('#scaleList .scale-row').forEach(btn => {
      btn.addEventListener('click', () => {
        copyText(btn.dataset.copy).then(() => {
          $('tokenCopyStatus').textContent = t(`복사됨: ${btn.dataset.copy.split(' ')[0]}`, `Copied: ${btn.dataset.copy.split(' ')[0]}`);
          clearTimeout(renderActiveSystem.timer);
          renderActiveSystem.timer = setTimeout(() => {
            $('tokenCopyStatus').textContent = t('행 클릭 시 복사', 'Click row to copy');
          }, 1800);
        });
      });
    });

    $('sysDos').innerHTML = (lang === 'en' ? sys.dosEn : sys.dosKo).map(line => `<li>${esc(line)}</li>`).join('');
    $('sysDonts').innerHTML = (lang === 'en' ? sys.dontsEn : sys.dontsKo).map(line => `<li>${esc(line)}</li>`).join('');
  }

  function selectSystem(id) {
    activeSystemId = id;
    const sys = getSystem(id);
    activeBpIndex = sys.breakpoints.length - 1;
    all('#systemTabs [role="tab"]').forEach(tab => {
      tab.setAttribute('aria-selected', String(tab.dataset.system === id));
    });
    renderActiveSystem();
  }

  function renderMatrix() {
    $('matrixBody').innerHTML = data.systems.map(sys => `
      <tr>
        <td>
          <button type="button" class="matrix-sys-btn" data-jump="${sys.id}">
            ${sys.index} · ${esc(sys.fullName)}
          </button>
        </td>
        <td class="mono-val">${esc(sys.baseUnit)}</td>
        <td>${esc(sys.gridLabel)}</td>
        <td>${esc(t(sys.taglineKo, sys.taglineEn))}</td>
        <td>${esc(t(sys.bestForKo, sys.bestForEn))}</td>
        <td>
          <a class="matrix-link" href="${esc(sys.links[0].url)}" target="_blank" rel="noopener noreferrer">
            ${esc(new URL(sys.links[0].url).hostname.replace(/^www\./, ''))} ↗
          </a>
        </td>
      </tr>
    `).join('');

    all('#matrixBody [data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectSystem(btn.dataset.jump);
        $('systems').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderLawDemo(id) {
    const cls = proofMode === 'good' ? 'is-good' : 'is-slop';
    if (id === 'proximity') {
      return proofMode === 'slop'
        ? `<div class="demo-prox ${cls}">
            <div class="d-box">${t('총 주문: 1,284건', 'Total Orders: 1,284')}</div>
            <div class="d-box">${t('전일 대비 +12%', '+12% vs yesterday')}</div>
            <div class="d-box">${t('결제 대기: 19건', 'Pending: 19')}</div>
           </div>`
        : `<div class="demo-prox ${cls}">
            <div class="d-group">
              <span class="d-label">${t('총 주문', 'Total Orders')}</span>
              <span class="d-val">1,284 <small style="font-weight:500;color:#047857">+12%</small></span>
            </div>
            <div class="d-group">
              <span class="d-label">${t('결제 대기', 'Pending')}</span>
              <span class="d-val">19</span>
            </div>
           </div>`;
    }
    if (id === 'whitespace') {
      return `<div class="demo-hier ${cls}">
        <div class="d-h">${t('월간 매출 리포트', 'Monthly Revenue Report')}</div>
        <div class="d-p">${t('12월 정산 내역과 결제 수단별 비중을 확인하세요.', 'Review December settlements and channel mix.')}</div>
        <div class="d-btn">${t('리포트 내보내기', 'Export Report')}</div>
      </div>`;
    }
    if (id === 'adaptation') {
      return proofMode === 'slop'
        ? `<div class="demo-adapt ${cls}">
            <div class="d-wide-bar">1440px ← stretched single-column card →</div>
            <div class="d-wide-bar">1440px ← stretched input field →</div>
            <div class="d-wide-bar">1440px ← stretched button →</div>
           </div>`
        : `<div class="demo-adapt ${cls}">
            <div class="d-pane nav">Sider<br>240px</div>
            <div class="d-pane main">Primary Pane<br>Fluid 2/3</div>
            <div class="d-pane sup">Detail<br>1/3</div>
           </div>`;
    }
    return `<div class="demo-scale ${cls}">
      <div class="d-row">
        <span class="d-chip">${proofMode === 'slop' ? 'gap: 19px' : 'gap: 8px'}</span>
        <span class="d-chip">${proofMode === 'slop' ? 'pad: 5px 11px' : 'pad: 4px 12px'}</span>
      </div>
      <div class="d-row">
        <span class="d-chip">${proofMode === 'slop' ? 'ml: 7px (drift)' : 'flush: 0px'}</span>
        <span class="d-chip">${proofMode === 'slop' ? 'mb: 13px' : 'space.100'}</span>
      </div>
    </div>`;
  }

  function renderLaws() {
    $('modeSlop').setAttribute('aria-pressed', String(proofMode === 'slop'));
    $('modeGestalt').setAttribute('aria-pressed', String(proofMode === 'good'));
    $('lawsGrid').innerHTML = data.laws.map(law => `
      <article class="law-card">
        <div class="law-meta">
          <span class="mono-meta">${law.number} · ${esc(law.systems)}</span>
          <span class="law-state-tag ${proofMode === 'good' ? 'is-good' : 'is-slop'}">
            ${proofMode === 'good' ? t('Gestalt 적용', 'Gestalt Applied') : t('AI 슬롭', 'AI Slop')}
          </span>
        </div>
        <h3>${esc(t(law.titleKo, law.titleEn))}</h3>
        <p class="law-desc">${esc(t(law.descKo, law.descEn))}</p>
        <div class="law-demo">${renderLawDemo(law.id)}</div>
      </article>
    `).join('');
  }

  function renderPresetsAndSelect() {
    $('presetRow').innerHTML = data.presets.map(p => `
      <button type="button" class="preset-btn" data-preset="${p.id}" aria-pressed="${p.id === activePresetId}">
        ${esc(t(p.labelKo, p.labelEn))}
      </button>
    `).join('');

    all('#presetRow [data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = data.presets.find(item => item.id === btn.dataset.preset);
        if (!p) return;
        activePresetId = p.id;
        builderSystemId = p.system;
        builderDensity = p.density;
        $('builderSystem').value = p.system;
        $('builderTask').value = t(p.sampleKo, p.sampleEn);
        syncDensityButtons();
        all('#presetRow [data-preset]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.preset === activePresetId)));
        updatePrompt();
      });
    });

    const select = $('builderSystem');
    select.innerHTML = data.systems.map(sys => `
      <option value="${sys.id}">${sys.index}. ${esc(sys.fullName)} (${esc(sys.baseUnit)})</option>
    `).join('');
    select.value = builderSystemId;
  }

  function syncDensityButtons() {
    all('.density-btn').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.density === builderDensity));
    });
  }

  function updatePrompt() {
    const sys = getSystem(builderSystemId);
    const task = $('builderTask').value.trim();
    const includeLinks = $('optIncludeLinks').checked;
    const includeChecklist = $('optIncludeChecklist').checked;

    const densityMap = {
      comfortable: t('여유 (Comfortable — 넓은 섹션 여백 48–80px, 카드 패딩 24px)', 'Comfortable (generous 48–80px section spacing, 24px container padding)'),
      standard: t('표준 (Standard — Micro 4–8px / Component 16–24px / Layout 32–64px)', 'Standard (Micro 4–8px / Component 16–24px / Layout 32–64px)'),
      compact: t('고밀도 (Compact — 데이터 영역 밀도 강화, 단 글자 크기 축소 및 터치 타깃 훼손 금지)', 'Compact (tighter data rows without shrinking typography or violating touch targets)')
    };

    const lines = [
      '$gestalt-design',
      '',
      lang === 'en' ? '## Task' : '## 작업 목표',
      task || t('위 레이아웃 시스템을 기준으로 UI 구조, 그리드, 간격, 시각적 위계를 설계하고 구현하세요.', 'Design and implement the UI layout, grid, spacing, and visual hierarchy using the specification below.'),
      '',
      lang === 'en' ? `## Primary Layout System: ${sys.fullName}` : `## 기준 레이아웃 시스템: ${sys.fullName}`,
      `- Base Unit: ${sys.baseUnit}`,
      `- Grid / Structure: ${sys.gridLabel}`,
      `- Density: ${densityMap[builderDensity]}`,
      `- Breakpoints: ${sys.breakpoints.map(b => `${b.label} (${b.width}, ${b.cols} cols, gutter ${b.gutter})`).join(' · ')}`,
      '',
      lang === 'en' ? '### System Rules' : '### 시스템 핵심 규칙',
      ...sys.promptRules.map(r => `- ${r}`),
      `- Spacing tokens: ${sys.scale.slice(0, 9).map(s => `${s.token}=${s.px}px`).join(', ')}`
    ];

    if (includeLinks) {
      lines.push('', lang === 'en' ? '### Official Primary References' : '### 공식 레퍼런스 링크');
      sys.links.forEach(l => lines.push(`- ${sys.name} — ${t(l.labelKo, l.labelEn)}: ${l.url}`));
      lines.push(`- Gestalt Skill & Full 6-System Spec: ${data.repoUrl}`);
    }

    if (includeChecklist) {
      lines.push(
        '',
        lang === 'en' ? '### Gestalt Anti-Slop Verification' : '### 게슈탈트 Anti-Slop 검증 규칙',
        '- Proximity before borders: group with 2:1 / 3:1 spacing ratios before adding cards or divider lines.',
        '- Whitespace creates hierarchy: give primary titles and focal actions visibly more breathing room.',
        '- Zero magic pixel numbers: lock every padding, margin, and gap to the declared scale.',
        '- Parent owns spacing: control sibling rhythm via parent Flex/Grid gap, not ad-hoc child margins.',
        '- Real breakpoint adaptation: adapt panes/columns structurally across desktop (1440px) and mobile (360–390px) with 0px horizontal overflow.'
      );
    }

    $('promptOutput').value = lines.join('\n');
  }

  function wireEvents() {
    $('langToggle').addEventListener('click', () => {
      lang = lang === 'en' ? 'ko' : 'en';
      try { localStorage.setItem('gestalt-lang', lang); } catch { /* ignore */ }
      renderAll();
    });

    $('copyInstall').addEventListener('click', () => {
      copyText(data.installCmd).then(() => {
        $('copyInstall').textContent = t('복사됨!', 'Copied!');
        setTimeout(() => {
          $('copyInstall').textContent = t('복사', 'Copy');
        }, 1600);
      });
    });

    $('gridOverlayToggle').addEventListener('change', () => {
      $('simGridOverlay').classList.toggle('is-hidden', !$('gridOverlayToggle').checked);
    });

    $('sendToBuilder').addEventListener('click', () => {
      builderSystemId = activeSystemId;
      activePresetId = '';
      $('builderSystem').value = builderSystemId;
      all('#presetRow [data-preset]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      updatePrompt();
      $('builder').scrollIntoView({ behavior: 'smooth' });
    });

    $('modeSlop').addEventListener('click', () => { proofMode = 'slop'; renderLaws(); });
    $('modeGestalt').addEventListener('click', () => { proofMode = 'good'; renderLaws(); });

    $('builderSystem').addEventListener('change', e => {
      builderSystemId = e.target.value;
      activePresetId = '';
      all('#presetRow [data-preset]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      updatePrompt();
    });

    all('.density-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        builderDensity = btn.dataset.density;
        syncDensityButtons();
        updatePrompt();
      });
    });

    $('builderTask').addEventListener('input', updatePrompt);
    $('optIncludeLinks').addEventListener('change', updatePrompt);
    $('optIncludeChecklist').addEventListener('change', updatePrompt);

    $('copyPrompt').addEventListener('click', () => {
      copyText($('promptOutput').value).then(() => {
        $('promptStatus').textContent = t('클립보드에 복사됨', 'Copied to clipboard');
        setTimeout(() => { $('promptStatus').textContent = ''; }, 2000);
      });
    });

    $('downloadPrompt').addEventListener('click', () => {
      const blob = new Blob([$('promptOutput').value + '\n'], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gestalt-layout-${builderSystemId}.md`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      $('promptStatus').textContent = t('파일 저장됨', 'Saved .md');
      setTimeout(() => { $('promptStatus').textContent = ''; }, 2000);
    });
  }

  function renderAll() {
    applyStaticLang();
    renderHeroIndex();
    renderTabs();
    renderActiveSystem();
    renderMatrix();
    renderLaws();
    renderPresetsAndSelect();
    syncDensityButtons();
    updatePrompt();
  }

  wireEvents();
  renderAll();
})();
