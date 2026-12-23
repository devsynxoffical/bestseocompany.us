// Live check for changed pages: node seo-ops/tools/live-check.cjs /path1 /path2 ...
// Checks status, title, canonical, JSON-LD parse, internal link status, console errors, horizontal scroll at 390 and 1440 px.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'https://www.bestseocompany.us';
const IGNORE = /googletagmanager|google-analytics|doubleclick|ERR_TUNNEL|net::ERR_FAILED|403 \(Forbidden\)/i;
(async () => {
  const b = await chromium.launch();
  const linkCache = new Map();
  let bad = 0;
  for (const path of process.argv.slice(2)) {
    const res = { path };
    for (const [w, h] of [[390, 844], [1440, 900]]) {
      const p = await b.newPage({ viewport: { width: w, height: h } });
      const errs = [];
      p.on('console', m => { if (m.type() === 'error' && !IGNORE.test(m.text())) errs.push(m.text().slice(0, 120)); });
      p.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 120)));
      const r = await p.goto(BASE + path, { waitUntil: 'load', timeout: 60000 });
      await p.waitForTimeout(1500);
      const info = await p.evaluate(() => {
        const ld = [...document.querySelectorAll('script[type="application/ld+json"]')];
        let ldOk = 0, ldBad = 0;
        for (const s of ld) { try { JSON.parse(s.textContent); ldOk++; } catch { ldBad++; } }
        return {
          title: document.title,
          canonical: document.querySelector('link[rel=canonical]')?.href || '',
          robots: document.querySelector('meta[name=robots]')?.content || '',
          ldOk, ldBad,
          sw: document.documentElement.scrollWidth,
          links: [...new Set([...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href').split('#')[0]).filter(Boolean))],
        };
      });
      if (w === 390) Object.assign(res, { status: r.status(), title: info.title, canonical: info.canonical, robots: info.robots, ldOk: info.ldOk, ldBad: info.ldBad, sw390: info.sw, links: info.links, errs390: errs });
      else Object.assign(res, { sw1440: info.sw, errs1440: errs });
      await p.close();
    }
    const broken = [];
    for (const l of res.links) {
      if (!linkCache.has(l)) {
        try { const r = await fetch(BASE + l, { method: 'HEAD', redirect: 'follow' }); linkCache.set(l, r.status); } catch (e) { linkCache.set(l, 'ERR'); }
      }
      const s = linkCache.get(l); if (s !== 200) broken.push(l + ':' + s);
    }
    const canonOk = res.canonical === BASE + (path === '/' ? '/' : path) || res.canonical === BASE + path;
    const ok = res.status === 200 && canonOk && !/noindex/i.test(res.robots) && res.ldBad === 0 && res.sw390 <= 390 && res.sw1440 <= 1440 && !broken.length && !res.errs390.length && !res.errs1440.length;
    if (!ok) bad++;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${path} | ${res.status} | ${res.title} | canonical ${canonOk ? 'ok' : res.canonical} | ld ${res.ldOk} ok ${res.ldBad} bad | sw ${res.sw390}/${res.sw1440} | links ${res.links.length}, broken ${broken.length}${broken.length ? ' ' + broken.slice(0, 5).join(' ') : ''} | console ${res.errs390.length + res.errs1440.length}${res.errs390.length ? ' ' + res.errs390[0] : ''}`);
  }
  await b.close();
  process.exit(bad ? 1 : 0);
})();
