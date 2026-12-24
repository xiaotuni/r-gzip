(() => {
  const header = document.getElementById('site-header');
  const body = document.body;
  const navToggle = document.getElementById('nav-toggle');

  // 顶栏滚动阴影
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // 移动端导航
  const closeNav = () => {
    body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };
  navToggle.addEventListener('click', () => {
    const open = body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('#site-nav a').forEach((a) => a.addEventListener('click', closeNav));
  window.addEventListener('resize', () => { if (window.innerWidth > 920) closeNav(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });

  // 语言切换：默认中文；用户主动切换后记住选择，可用 ?lang=en / ?lang=zh 覆盖
  const LANG_KEY = 'r-gzip-lang';
  const TITLES = {
    zh: 'r-gzip — 免费、无广告的跨平台压缩解压工具',
    en: 'r-gzip — Free, ad-free cross-platform archive tool',
  };
  const DESCRIPTIONS = {
    zh: 'r-gzip 是免费无广告的跨平台图形压缩解压工具：Rust 全原生内核 + Tauri 2，支持 zip / 7z / tar 读写与 RAR 只读解压、分卷包与密码、中文文件名不乱码、压缩包内查看编辑、图片与 PDF 压缩，Windows / macOS / Linux 同源构建。',
    en: 'r-gzip is a free, ad-free cross-platform archive tool with a native Rust core and Tauri 2: read & write zip / 7z / tar, extract RAR, split volumes, passwords, proper Chinese filename handling, built-in viewer, image and PDF compression. One codebase for Windows / macOS / Linux.',
  };
  const langBtn = document.getElementById('lang-btn');
  const metaDesc = document.querySelector('meta[name="description"]');
  const i18nNodes = Array.from(document.querySelectorAll('[data-en]'));
  i18nNodes.forEach((el) => { el.dataset.zhHtml = el.innerHTML; });

  function readLang() {
    const query = new URLSearchParams(window.location.search).get('lang');
    if (query === 'en' || query === 'zh') return query;
    try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'zh'; } catch { return 'zh'; }
  }

  let lang = readLang();

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'zh';
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* file:// 或隐私模式下忽略 */ }
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title = TITLES[lang];
    if (metaDesc) metaDesc.setAttribute('content', DESCRIPTIONS[lang]);
    i18nNodes.forEach((el) => {
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.zhHtml;
    });
    langBtn.textContent = lang === 'en' ? '中文' : 'EN';
    langBtn.setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
    langBtn.setAttribute('aria-pressed', String(lang === 'en'));
  }

  langBtn.addEventListener('click', () => applyLang(lang === 'en' ? 'zh' : 'en'));
  applyLang(lang);

  // 进入视口渐显
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // 截图放大预览
  const dialog = document.getElementById('shot-dialog');
  const dialogImg = document.getElementById('shot-dialog-img');
  document.querySelectorAll('[data-shot]').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.dataset.shot;
      const alt = el.querySelector('img')?.alt || 'r-gzip 界面截图';
      dialogImg.src = src;
      dialogImg.alt = alt;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // 年份
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
