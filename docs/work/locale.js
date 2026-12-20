// Each piece works as a local file, on its own URL, and in the gallery.
function t(ko, en) {
  return document.documentElement.lang === 'en' ? en : ko;
}

function localize(render) {
  function update(language) {
    document.documentElement.lang = language;
    for (const el of document.querySelectorAll('[data-en]')) {
      el.dataset.ko ??= el.textContent;
      el.textContent = t(el.dataset.ko, el.dataset.en);
    }
    render();
  }
  update(new URLSearchParams(location.search).get('lang')==='en' ? 'en' : 'ko');
  window.addEventListener('message', event => {
    if (event.source !== parent || !['ko','en'].includes(event.data?.gestaltLanguage)) return;
    update(event.data.gestaltLanguage);
  });
}
