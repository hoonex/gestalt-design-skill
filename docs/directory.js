'use strict';

function setupDirectory(t) {
  const {entries,preferred} = window.gestaltCatalog;
  const results = document.querySelector('#results');
  const query = document.querySelector('#query');
  const chosen = document.querySelector('#chosen');
  const brief = document.querySelector('#brief');
  const copy = document.querySelector('[data-copy=brief]');
  const count = document.querySelector('#count');
  const picks = new Map();
  const element = (tag,text) => {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  };

  function matches() {
    const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const ranked = entries.map(entry => {
      const name = (entry.name+' '+entry.url).toLowerCase();
      const text = (entry.ko+' '+entry.en).toLowerCase();
      let url = entry.url, score = 0, best = Infinity;
      for (const word of words) {
        if (name.includes(word)) score += 15;
        if (text.includes(word)) score += 3;
        const links = preferred[word] || [];
        const index = links.findIndex(link => link === entry.url || link.startsWith(entry.url+'/'));
        if (index >= 0) {
          score += 10 - index;
          if (index < best) { url = links[index]; best = index; }
        }
      }
      return {...entry,url,score};
    });
    return words.length ? ranked.filter(x=>x.score>0).sort((a,b)=>b.score-a.score) : ranked;
  }

  function update() {
    copy.disabled = !brief.value.trim() && !picks.size;
    for (const button of results.querySelectorAll('button')) {
      const picked = picks.has(button.dataset.ref);
      const label = picked ? t('빼기','Remove') : t('담기','Add');
      button.setAttribute('aria-pressed',String(picked));
      button.setAttribute('aria-label',button.dataset.name+' '+label);
      button.textContent = label;
    }
    chosen.replaceChildren();
    for (const [url,pick] of picks) {
      const row = document.createElement('div');
      const link = element('a',pick.name);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const note = document.createElement('input');
      note.placeholder = t('어떤 점이 좋았나요?','What should we look at?');
      note.setAttribute('aria-label',pick.name+t(' 메모',' note'));
      note.value = pick.note;
      note.addEventListener('input',() => pick.note = note.value);
      const remove = element('button','×');
      remove.setAttribute('aria-label',pick.name+t(' 선택 취소',' remove selection'));
      remove.addEventListener('click',() => { picks.delete(url); update(); query.focus(); });
      row.append(link,note,remove);
      chosen.append(row);
    }
  }

  function refresh() {
    const rows = matches();
    results.replaceChildren();
    const n = rows.length;
    count.textContent = n ? t(n+'곳',n+(n===1?' source':' sources')) : t('일치하는 곳이 없어요. 다른 단어를 입력해 보세요.','No matches. Try another search.');
    for (const {url,name,ko,en} of rows) {
      const row = document.createElement('div');
      const link = element('a',name);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const info = element('span',t(ko,en));
      link.append(info);
      const button = document.createElement('button');
      button.dataset.ref = url;
      button.dataset.name = name;
      button.addEventListener('click',() => {
        if (picks.has(url)) picks.delete(url);
        else picks.set(url,{name,note:''});
        update();
      });
      row.append(link,button);
      results.append(row);
    }
    results.scrollTop = 0;
    update();
  }
  function request() {
    const lines = ['$gestalt-design',brief.value.trim()];
    if (picks.size) {
      lines.push(t('참고할 화면을 열어 보고 이 작업에 맞는 부분을 골라 줘.','Look at these references and decide which details fit this job.'));
      for (const [url,{name,note}] of picks) {
        lines.push('- '+name+' '+url+(note.trim() ? ' — '+note.trim() : ''));
      }
    }
    return lines.filter(Boolean).join('\n');
  }
  query.addEventListener('input',refresh);
  brief.addEventListener('input',() => copy.disabled = !brief.value.trim() && !picks.size);
  return {refresh,request};
}
