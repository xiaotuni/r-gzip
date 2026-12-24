(() => {
  const KEY = 'r-gzip-lang';
  const btn = document.getElementById('langBtn');
  const html = document.documentElement;
  const titles = {
    zh: 'r-gzip · 免费跨平台压缩解压工具',
    en: 'r-gzip · Free Cross-Platform Archive Tool',
  };
  let lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'zh';

  function apply(next) {
    lang = next;
    localStorage.setItem(KEY, lang);
    html.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = titles[lang];
    btn.textContent = lang === 'zh' ? 'EN' : '中文';
    document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
      el.textContent = el.dataset[lang];
    });
  }

  btn.addEventListener('click', () => apply(lang === 'zh' ? 'en' : 'zh'));
  apply(lang);

  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  document.querySelectorAll('.shot').forEach((shot) => {
    shot.addEventListener('click', () => {
      lbImg.src = shot.dataset.full;
      lbImg.alt = shot.querySelector('span')?.textContent || '';
      lb.hidden = false;
    });
  });
  const close = () => { lb.hidden = true; lbImg.src = ''; };
  lb.addEventListener('click', close);
  lb.querySelector('.lb-close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();
