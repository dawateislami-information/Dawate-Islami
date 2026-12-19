async function loadSiteData() {
  try {
    const res = await fetch('./data.json?v=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    applySiteData(data);
  } catch (err) {
    console.error('data.json লোড করতে সমস্যা:', err);
  }
}

function applySiteData(data) {
  const root = document.documentElement;

  // ১. কালার ও ব্যাকগ্রাউন্ড কাস্টমাইজেশন
  if (data.colors) {
    Object.entries(data.colors).forEach(([key, val]) => {
      if (val) root.style.setProperty(`--${key}`, val);
    });
  }

  // ২. মূল টেক্সট ও হেডার/হিরো
  if (data.siteTitle) {
    document.title = data.siteTitle;
    const el = document.querySelector('.brand strong');
    if (el) el.textContent = data.siteTitle;
  }
  if (data.brandSub) {
    const el = document.querySelector('.brand small');
    if (el) el.textContent = data.brandSub;
  }
  if (data.toplineLeft) {
    const el = document.querySelector('.topline .wrap span:first-child');
    if (el) el.textContent = data.toplineLeft;
  }
  if (data.heroTitle) {
    const el = document.querySelector('.hero h1');
    if (el) {
      el.textContent = '';
      data.heroTitle.split('\n').forEach((line, i) => {
        if (i > 0) el.appendChild(document.createElement('br'));
        el.appendChild(document.createTextNode(line));
      });
    }
  }
  if (data.heroDesc) {
    const el = document.querySelector('.hero p');
    if (el) el.textContent = data.heroDesc;
  }
  if (data.heroArabic) {
    const el = document.querySelector('.archcenter .arabic');
    if (el) el.textContent = data.heroArabic;
  }

  // ৩. পরিচিতি সেকশন
  if (data.aboutHeading) {
    const el = document.querySelector('#about .section-head h2');
    if (el) el.textContent = data.aboutHeading;
  }
  if (data.aboutBody) {
    const wrap = document.querySelector('#about .about-layout > div:first-child');
    if (wrap) {
      wrap.textContent = '';
      data.aboutBody.split('\n\n').forEach(pText => {
        const p = document.createElement('p');
        p.textContent = pText;
        wrap.appendChild(p);
      });
    }
  }

  // ৪. কার্যক্রম কার্ড (Add/Remove/Edit)
  if (Array.isArray(data.activities)) {
    const grid = document.querySelector('#activities .grid');
    if (grid) {
      grid.textContent = '';
      data.activities.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card';
        const ico = document.createElement('div'); ico.className = 'ico'; ico.textContent = item.icon || '✦';
        const h3 = document.createElement('h3'); h3.textContent = item.title || '';
        const p = document.createElement('p'); p.textContent = item.desc || '';
        card.append(ico, h3, p);
        if (item.meta) {
          const meta = document.createElement('span'); meta.className = 'meta'; meta.textContent = item.meta;
          card.appendChild(meta);
        }
        grid.appendChild(card);
      });
    }
  }

  // ৫. শিক্ষা কার্ড
  if (Array.isArray(data.education)) {
    const grid = document.querySelector('#education .grid');
    if (grid) {
      grid.textContent = '';
      data.education.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card';
        const ico = document.createElement('div'); ico.className = 'ico'; ico.textContent = item.icon || '📚';
        const h3 = document.createElement('h3'); h3.textContent = item.title || '';
        const p = document.createElement('p'); p.textContent = item.desc || '';
        card.append(ico, h3, p);
        if (item.meta) {
          const meta = document.createElement('span'); meta.className = 'meta'; meta.textContent = item.meta;
          card.appendChild(meta);
        }
        grid.appendChild(card);
      });
    }
  }

  // ৬. বিভাগসমূহ
  if (Array.isArray(data.departments)) {
    const grid = document.querySelector('#departments .department-grid');
    if (grid) {
      grid.textContent = '';
      data.departments.forEach(item => {
        const div = document.createElement('div'); div.className = 'dept';
        const b = document.createElement('b'); b.textContent = item.name || '';
        const s = document.createElement('small'); s.textContent = item.sub || '';
        div.append(b, s);
        grid.appendChild(div);
      });
    }
  }

  // ৭. গ্যালারি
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

  // ৮. ফুটার
  if (data.footerAbout) {
    const el = document.querySelector('.footergrid > div:first-child p');
    if (el) el.textContent = data.footerAbout;
  }
}

loadSiteData();
