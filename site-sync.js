async function loadSiteData() {
  try {
    const res = await fetch('./data.json?v=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    applySiteData(data);
  } catch (err) {
    console.error('data.json load error:', err);
  }
}

function ensureGoogleFont(fontName) {
  if (!fontName) return;
  const id = 'dynamic-bn-font';
  let link = document.getElementById(id);
  if (!link) {
    link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  const family = fontName.trim().replace(/\s+/g, '+');
  link.href = `https://fonts.googleapis.com/css2?family=${family}:wght@400;500;600;700&display=swap`;
}

function setText(selector, value) {
  if (typeof value !== 'string') return;
  const el = document.querySelector(selector);
  if (el) el.textContent = value;
}

function setLinesWithBr(selector, value) {
  if (typeof value !== 'string') return;
  const el = document.querySelector(selector);
  if (!el) return;
  el.textContent = '';
  value.split('\n').forEach((line, i) => {
    if (i > 0) el.appendChild(document.createElement('br'));
    el.appendChild(document.createTextNode(line));
  });
}

function setParagraphs(selector, value) {
  if (typeof value !== 'string') return;
  const wrap = document.querySelector(selector);
  if (!wrap) return;
  wrap.textContent = '';
  value.split(/\n\s*\n/).forEach(chunk => {
    const text = chunk.trim();
    if (!text) return;
    const p = document.createElement('p');
    p.textContent = text;
    wrap.appendChild(p);
  });
}

function renderCardGrid(selector, items, fallbackIcon) {
  if (!Array.isArray(items)) return;
  const grid = document.querySelector(selector);
  if (!grid) return;
  grid.textContent = '';
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'card';
    const ico = document.createElement('div');
    ico.className = 'ico';
    ico.textContent = item.icon || fallbackIcon;
    const h3 = document.createElement('h3');
    h3.textContent = item.title || '';
    const p = document.createElement('p');
    p.textContent = item.desc || '';
    card.append(ico, h3, p);
    if (item.meta) {
      const meta = document.createElement('span');
      meta.className = 'meta';
      meta.textContent = item.meta;
      card.appendChild(meta);
    }
    grid.appendChild(card);
  });
}

function applySiteData(data) {
  if (!data || typeof data !== 'object') return;
  const root = document.documentElement;
  const body = document.body;

  // Colors & background
  if (data.colors) {
    Object.entries(data.colors).forEach(([k, v]) => {
      if (v) root.style.setProperty(`--${k}`, v);
    });
  }
  if (data.heroBg) {
    const hero = document.querySelector('.hero');
    if (hero) hero.style.background = data.heroBg;
  }
  if (data.toplineBg) {
    const top = document.querySelector('.topline');
    if (top) top.style.background = data.toplineBg;
  }
  if (data.footerBg) {
    const foot = document.querySelector('.footer');
    if (foot) foot.style.background = data.footerBg;
  }
  if (data.radius) {
    root.style.setProperty('--radius', data.radius + 'px');
  }
  if (data.defaultDark === true && !localStorage.getItem('di-theme')) {
    body.classList.add('dark');
  }

  // Bangla font & size
  if (data.fontFamily) {
    ensureGoogleFont(data.fontFamily);
    body.style.fontFamily = `"${data.fontFamily}", "Hind Siliguri", sans-serif`;
  }
  if (data.fontSize) {
    body.style.fontSize = Number(data.fontSize) + 'px';
  }

  // Topline & Header
  if (data.siteTitle) document.title = data.siteTitle;
  setText('.brand strong', data.siteTitle);
  setText('.brand small', data.brandSub);
  setText('.topline .wrap span:first-child', data.toplineLeft);
  setText('.topline .wrap span:last-child', data.toplineRight);

  // Hero
  setText('.eyebrow', data.heroEyebrow);
  setLinesWithBr('.hero h1', data.heroTitle);
  setText('.hero p', data.heroDesc);
  setText('.archcenter .arabic', data.heroArabic);
  setText('.archcenter b', data.heroArchTitle);
  setText('.archcenter small', data.heroArchSub);

  if (Array.isArray(data.heroStats)) {
    const statsWrap = document.querySelector('.hero-stats');
    if (statsWrap) {
      statsWrap.textContent = '';
      data.heroStats.forEach(s => {
        const div = document.createElement('div');
        const b = document.createElement('b');
        b.textContent = s.value || '';
        const span = document.createElement('span');
        span.textContent = s.label || '';
        div.append(b, span);
        statsWrap.appendChild(div);
      });
    }
  }

  // About
  setText('#about .kicker', data.aboutKicker);
  setText('#about .section-head h2', data.aboutHeading);
  setText('#about .section-head p', data.aboutSub);
  setParagraphs('#about .about-layout > div:first-child', data.aboutBody);
  setText('.about-panel h3', data.aboutPanelTitle);
  setParagraphs('.about-panel', ''); // keep pills intact below
  const panel = document.querySelector('.about-panel');
  if (panel && (data.aboutPanelTitle || data.aboutPanelText)) {
    const h3 = panel.querySelector('h3');
    let p = panel.querySelector('p');
    if (!p) { p = document.createElement('p'); panel.insertBefore(p, panel.querySelector('.pillrow')); }
    if (h3 && data.aboutPanelTitle) h3.textContent = data.aboutPanelTitle;
    if (data.aboutPanelText) p.textContent = data.aboutPanelText;
  }

  // History timeline
  setText('#history .kicker', data.historyKicker);
  setText('#history .section-head h2', data.historyHeading);
  setText('#history .section-head p', data.historySub);
  if (Array.isArray(data.history)) {
    const tl = document.querySelector('#history .timeline');
    if (tl) {
      tl.textContent = '';
      data.history.forEach(ev => {
        const div = document.createElement('div');
        div.className = 'event';
        const b = document.createElement('b'); b.textContent = ev.date || '';
        const h3 = document.createElement('h3'); h3.textContent = ev.title || '';
        const p = document.createElement('p'); p.textContent = ev.desc || '';
        div.append(b, h3, p);
        tl.appendChild(div);
      });
    }
  }
  setText('#history .notice', data.historyNotice);

  // Founder
  setText('#founder .kicker', data.founderKicker);
  setText('#founder .section-head h2', data.founderHeading);
  setText('#founder .about-panel h3', data.founderTitle);
  const fPanelP = document.querySelector('#founder .about-panel p');
  if (fPanelP && data.founderName) fPanelP.textContent = data.founderName;
  setParagraphs('#founder .about-layout > div:last-child', data.founderBody);

  // Aims
  setText('#aims .kicker', data.aimsKicker);
  setText('#aims .section-head h2', data.aimsHeading);
  renderCardGrid('#aims .grid', data.aims, '✦');

  // Activities
  setText('#activities .kicker', data.activitiesKicker);
  setText('#activities .section-head h2', data.activitiesHeading);
  renderCardGrid('#activities .grid', data.activities, '✦');

  // Education
  setText('#education .kicker', data.educationKicker);
  setText('#education .section-head h2', data.educationHeading);
  renderCardGrid('#education .grid', data.education, '📚');
  setText('#education .notice', data.educationNotice);

  // Departments
  setText('#departments .kicker', data.departmentsKicker);
  setText('#departments .section-head h2', data.departmentsHeading);
  if (Array.isArray(data.departments)) {
    const grid = document.querySelector('#departments .department-grid');
    if (grid) {
      grid.textContent = '';
      data.departments.forEach(d => {
        const div = document.createElement('div'); div.className = 'dept';
        const b = document.createElement('b'); b.textContent = d.name || '';
        const s = document.createElement('small'); s.textContent = d.sub || '';
        div.append(b, s);
        grid.appendChild(div);
      });
    }
  }

  // Welfare
  setText('#welfare .kicker', data.welfareKicker);
  setText('#welfare .section-head h2', data.welfareHeading);
  renderCardGrid('#welfare .grid', data.welfare, '♡');

  // International
  setText('#international .kicker', data.intlKicker);
  setText('#international .section-head h2', data.intlHeading);
  if (Array.isArray(data.international)) {
    const grid = document.querySelector('#international .feature');
    if (grid) {
      grid.textContent = '';
      data.international.forEach(item => {
        const card = document.createElement('article'); card.className = 'card';
        const ico = document.createElement('div'); ico.className = 'ico'; ico.textContent = item.icon || '🌍';
        const div = document.createElement('div');
        const h3 = document.createElement('h3'); h3.textContent = item.title || '';
        const p = document.createElement('p'); p.textContent = item.desc || '';
        div.append(h3, p);
        card.append(ico, div);
        grid.appendChild(card);
      });
    }
  }
  setText('#international .notice', data.intlNotice);

  // Gallery
  setText('#gallery .kicker', data.galleryKicker);
  setText('#gallery .section-head h2', data.galleryHeading);
  if (Array.isArray(data.gallery)) {
    const grid = document.querySelector('#gallery .gallery');
    if (grid) {
      grid.textContent = '';
      data.gallery.forEach(item => {
        const div = document.createElement('div'); div.className = 'gallery-item';
        if (item.bg) div.style.background = item.bg;
        const span = document.createElement('span'); span.textContent = item.title || '';
        div.appendChild(span);
        grid.appendChild(div);
      });
    }
  }

  // Footer
  setText('.footergrid > div:first-child h3', data.footerTitle);
  setText('.footergrid > div:first-child p', data.footerAbout);
  setText('.copyright', data.copyrightText);

  // Section visibility (show/hide sections from admin)
  if (data.sections && typeof data.sections === 'object') {
    const allowedSections = ['about','history','founder','aims','activities','education','departments','welfare','international','gallery','search'];
    allowedSections.forEach(secId => {
      const sec = document.getElementById(secId);
      if (sec) sec.hidden = data.sections[secId] === false;
    });
  }
}

loadSiteData();
