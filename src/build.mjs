// Generates index.html (EN), pt/index.html (PT), the work pages and the font files (editorial layout).
// Usage: cd src && npm install && npm run build

import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { content, editorial, COUNTRY_ORDER, LINKEDIN, LETRICIA, SHOW_IMAGES, INDEXABLE, WEB3FORMS_KEY, CV_FILE, WORK_SHOW, EXP_ORDER, EXP_VISIBLE } from './content.mjs';
import { createHash } from 'node:crypto';
import { readFileSync as _rf } from 'node:fs';
import { fileURLToPath as _fu } from 'node:url';
const _root = _fu(new URL('..', import.meta.url));
const _h = (f) => createHash('sha1').update(_rf(_root + f)).digest('hex').slice(0, 8);
const ASSET_V = { css: _h('assets/css/site.css'), js: _h('assets/js/site.js') }; // fonts.css gets its hash after buildFonts() writes it // cache-busting for GitHub Pages
import { buildMapSvg } from './map.mjs';

const require = createRequire(import.meta.url);
const SRC = dirname(fileURLToPath(import.meta.url));
const ROOT = join(SRC, '..');
const SITE = 'https://soniarecuerda.github.io';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- fonts: copy latin + latin-ext woff2 files and write fonts.css ----------
function buildFonts() {
  const sources = [
    ['@fontsource/newsreader', '400.css'],
    ['@fontsource/newsreader', '600.css'],
    ['@fontsource/newsreader', '700.css'],
    ['@fontsource/dm-sans', '400.css'],
    ['@fontsource/dm-sans', '500.css'],
    ['@fontsource/dm-sans', '600.css'],
  ];
  const fontsDir = join(ROOT, 'assets/fonts');
  mkdirSync(fontsDir, { recursive: true });
  let css = '/* Self-hosted fonts (Newsreader, DM Sans, Archivo Condensed) from Fontsource, SIL Open Font License. */\n';
  for (const [pkg, file] of sources) {
    const pkgDir = dirname(require.resolve(`${pkg}/package.json`));
    const raw = readFileSync(join(pkgDir, file), 'utf8');
    const blocks = raw.split('@font-face').slice(1);
    for (const b of blocks) {
      const m = b.match(/url\(\.\/files\/([^)]+?-(latin|latin-ext)-\d+-normal\.woff2)\)/);
      if (!m) continue; // skip cyrillic, vietnamese, etc.
      const woff2 = m[1];
      copyFileSync(join(pkgDir, 'files', woff2), join(fontsDir, woff2));
      const body = b
        .replace(/src:[^;]+;/, `src: url(../fonts/${woff2}) format('woff2');`)
        .replace(/\/\*[^*]*\*\//g, '')
        .trim();
      css += `@font-face ${body}\n`;
    }
  }
  // Hero and Work titles: a static cut of Archivo at width 62 and weight 800, made once from the variable
  // font with fontTools (varLib.instancer), so every browser draws the same letters without stretching.
  for (const sub of ['latin', 'latin-ext']) {
    css += `@font-face { font-family: 'Archivo Condensed'; font-style: normal; font-display: swap; font-weight: 800; src: url(../fonts/archivo-condensed-800-${sub}.woff2) format('woff2');${sub === 'latin-ext' ? ' unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;' : ''} }\n`;
  }
  writeFileSync(join(ROOT, 'assets/css/fonts.css'), css);
}

// ---------- shared pieces ----------
const dots = (arr) => arr.map((x) => esc(x)).join('<i class="dot" aria-hidden="true"></i>');

// homeHref: path from the current page to its language's home ('' on the home itself).
function siteHeader(c, e, { homeHref, workHref, enHref, ptHref, current = '' }) {
  const isPt = c.lang.startsWith('pt');
  const nav = [
    [`${homeHref}#experience`, c.nav.experience, ''],
    [`${homeHref}#services`, c.nav.services, ''],
    [workHref, c.nav.work, 'work'],
    [`${homeHref}#about`, c.nav.about, ''],
  ];
  return `<header class="top">
  <div class="wrap">
    <a class="brand" href="${homeHref || '#top'}">Sònia Recuerda<small>${esc(c.hero.label)}</small></a>
    <nav class="nav" aria-label="${esc(c.nav.menu)}">
${nav.map(([href, t, key]) => `      <a href="${href}"${key && key === current ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('\n')}
    </nav>
    <p class="lang"><span class="visually-hidden">${esc(c.nav.langLabel)}: </span><a href="${enHref}"${isPt ? ' hreflang="en" lang="en"' : ' aria-current="true"'}>EN</a> · <a href="${ptHref}"${isPt ? ' aria-current="true"' : ' hreflang="pt-BR" lang="pt-BR"'}>PT</a></p>
    <a class="btn top__cta" href="${homeHref}#contact">${esc(e.getInTouch)}</a>
  </div>
</header>`;
}

function siteFooter(c, { enHref, ptHref }) {
  return `<footer class="foot">
  <div class="wrap">
    <span>${esc(c.footer.copy)} · ${esc(c.footer.credits)}</span>
    <span><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a> · <a href="${enHref}" hreflang="en" lang="en">EN</a> · <a href="${ptHref}" hreflang="pt-BR" lang="pt-BR">PT</a> · <a href="#top">${esc(c.footer.top)}</a></span>
  </div>
</footer>`;
}

function tabbar(c, e, { homeHref, workHref, current }) {
  return `<nav class="tabbar" aria-label="${esc(c.nav.menu)}">
  <a href="${homeHref || '#top'}"${current === 'home' ? ' class="on" aria-current="page"' : ''}>${esc(e.home)}</a>
  <a href="${workHref}"${current === 'work' ? ' class="on" aria-current="page"' : ''}>${esc(c.nav.work)}</a>
  <a href="${homeHref}#contact">${esc(c.nav.contact)}</a>
</nav>`;
}

function head(c, { title, description, path, root, alternates, extra = '' }) {
  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${INDEXABLE ? '' : '<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="en" href="${SITE}${alternates[0]}">
<link rel="alternate" hreflang="pt-BR" href="${SITE}${alternates[1]}">
<link rel="alternate" hreflang="x-default" href="${SITE}${alternates[0]}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:locale" content="${c.lang.startsWith('pt') ? 'pt_BR' : 'en_US'}">
<meta property="og:image" content="${SITE}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
${extra}<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/fonts/archivo-condensed-800-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/css/fonts.css?v=${ASSET_V.fonts}">
<link rel="stylesheet" href="${root}assets/css/site.css?v=${ASSET_V.css}">
<script src="${root}assets/js/site.js?v=${ASSET_V.js}" defer></script>
</head>`;
}

const pic = (root, base, ext, attrs) =>
  `<picture><source srcset="${root}assets/img/${base}.webp" type="image/webp"><img src="${root}assets/img/${base}.${ext}" ${attrs}></picture>`;

// ---------- work page (/work/ and /pt/work/) ----------
function workPage(c) {
  const isPt = c.lang.startsWith('pt');
  const e = editorial[isPt ? 'pt' : 'en'];
  const root = isPt ? '../../' : '../';
  const W = c.workPage;
  const L = c.work.letricia;
  const A = c.work.automation;
  const EW = e.work;
  const path = `${c.path}work/`;
  const hrefs = { enHref: isPt ? '../../work/' : './', ptHref: isPt ? './' : '../pt/work/' };
  const practice = WORK_SHOW.automation || WORK_SHOW.sempreViva;

  const letricia = `      <article class="story big" data-kind="real">
        <div>
          <div class="meta"><b>${esc(W.tagReal)}</b><i class="dot" aria-hidden="true"></i>${dots(EW.letriciaMeta)}</div>
          <h2 class="story__title">${esc(L.title)}</h2>
          <p>${esc(L.lead)}</p>
          <p class="visually-hidden">${esc(L.whatLabel)}</p>
          <ul class="did">
${L.bullets.map((b) => `            <li>${esc(b)}</li>`).join('\n')}
          </ul>
          <div class="row"><a class="more" href="${LETRICIA}" target="_blank" rel="noopener">${esc(L.link)} ↗</a><span class="facts">${dots(EW.letriciaFacts)}</span></div>
        </div>
${SHOW_IMAGES.letricia ? `        <a class="thumb img" href="${LETRICIA}" target="_blank" rel="noopener" tabindex="-1">${pic(root, 'letricia-store', 'jpg', `alt="${esc(L.imageAlt)}" width="790" height="525" loading="lazy" decoding="async"`)}</a>\n` : ''}      </article>`;

  const automation = `      <article class="story big" data-kind="practice">
        <div>
          <div class="meta"><b>${esc(W.tagPractice)}</b><i class="dot" aria-hidden="true"></i>${dots(EW.autoMeta)}</div>
          <h2 class="story__title">${esc(A.title)}</h2>
          <p>${esc(A.lead)} ${esc(A.text)}</p>
          <div class="row"><a class="btn" href="${root}demo/onboarding/">${esc(A.demo)} →</a><span class="facts">${dots(EW.autoFacts)}</span></div>
        </div>
        <svg class="flow" viewBox="0 0 220 165" role="img" aria-label="${esc(A.imageAlt)}">
          <rect width="220" height="165" fill="#f6f5f2"/>
          <g font-family="DM Sans,sans-serif" font-size="11" fill="#191919" text-anchor="middle">
            <circle cx="40" cy="82" r="27" fill="#fff" stroke="#191919"/><text x="40" y="86" font-size="10">Airtable</text>
            <circle cx="110" cy="82" r="22" fill="#2727e6"/><text x="110" y="86" fill="#fff">Make</text>
            <circle cx="180" cy="40" r="20" fill="#fff" stroke="#191919"/><text x="180" y="44">Gmail</text>
            <circle cx="180" cy="124" r="20" fill="#fff" stroke="#191919"/><text x="180" y="128">Asana</text>
          </g>
          <g stroke="#191919" fill="none"><path d="M67 82H88"/><path d="M130 72L162 48"/><path d="M130 92L162 116"/></g>
        </svg>
      </article>`;

  const sempre = `      <article class="story big muted-story" data-kind="practice">
        <div>
          <div class="meta"><b>${esc(W.tagPractice)}</b><i class="dot" aria-hidden="true"></i>${dots(EW.sempre.meta)}</div>
          <h2 class="story__title">${esc(EW.sempre.title)}</h2>
          <p>${esc(EW.sempre.text)}</p>
        </div>
        <div class="thumb" aria-hidden="true">${esc(EW.sempre.soon)}</div>
      </article>`;

  return `${head(c, { title: W.title, description: W.description, path, root, alternates: ['/work/', '/pt/work/'] })}
<body id="top" class="page-work">
<a class="skip-link" href="#main">${esc(c.nav.skip)}</a>

${siteHeader(c, e, { homeHref: '../', workHref: './', ...hrefs, current: 'work' })}

<main id="main" class="wrap">
  <section class="page-h" aria-labelledby="work-title">
    <div>
      <p class="eyebrow">${esc(W.label)}</p>
      <h1 id="work-title">${esc(W.heading)}</h1>
      <p>${esc(W.lead)}</p>
    </div>
    <figure>${pic(root, '4x4', 'png', `alt="${esc(e.contact.carAlt)}" width="900" height="391" decoding="async"`)}</figure>
  </section>

  <div class="cols cols--work">
    <div data-filter-scope>
${practice ? `      <div class="sec-h"><h2 class="visually-hidden">${esc(W.label)}</h2><div class="tabs" role="group" aria-label="${esc(e.exp.filterLabel)}">${EW.filters.map(([k, t], i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('')}</div></div>\n` : `      <h2 class="visually-hidden">${esc(W.label)}</h2>\n`}${letricia}
${WORK_SHOW.automation ? automation + '\n' : ''}${WORK_SHOW.sempreViva ? sempre + '\n' : ''}    </div>

    <aside class="side"><div class="stick">
      <div class="blk">
        <h2 class="side__h">${esc(W.ctaTitle)}</h2>
        <p>${esc(W.ctaText)}</p>
        <a class="btn" href="../#contact">${esc(W.ctaBtn)}</a>
      </div>
      <div class="blk">
        <h2 class="side__h">${esc(EW.skillsTitle)}</h2>
        <ul class="pills">${(practice ? EW.skillsAll : EW.skills).map((s) => `<li class="pill">${esc(s)}</li>`).join('')}</ul>
      </div>
      <div class="blk">
        <h2 class="side__h">${esc(EW.expTitle)}</h2>
        <p>${esc(EW.expText)}</p>
        <a class="more" href="../#experience">${esc(EW.expLink)} →</a>
      </div>
    </div></aside>
  </div>
</main>

${siteFooter(c, hrefs)}
${tabbar(c, e, { homeHref: '../', workHref: './', current: 'work' })}
</body>
</html>
`;
}

// ---------- home page ----------
function page(c) {
  const isPt = c.lang.startsWith('pt');
  const e = editorial[isPt ? 'pt' : 'en'];
  const root = isPt ? '../' : '';
  const m = c.map;
  const { svg, here } = buildMapSvg({ title: m.svgTitle, desc: m.svgDesc });
  const mapData = {};
  for (const k of COUNTRY_ORDER) mapData[k] = { ...m.countries[k] };
  const hrefs = { enHref: isPt ? '../' : './', ptHref: isPt ? './' : 'pt/' };
  const cvKey = isPt ? 'pt' : 'en';
  const otherCvs = isPt ? [['EN', 'EN'], ['ES', 'ES']] : [['PT', 'PT'], ['ES', 'ES']];

  const roles = EXP_ORDER.map((i, pos) => {
    const it = c.experience.items[i];
    const x = e.exp.items[i];
    const extra = pos >= EXP_VISIBLE;
    return `      <article class="story${extra ? ' is-extra' : ''}" data-kind="${x.kind}">
        <div>
          <div class="meta"><b>${esc(x.org)}</b><i class="dot" aria-hidden="true"></i>${esc(x.where)}<i class="dot" aria-hidden="true"></i>${esc(x.years)}</div>
          <h3>${esc(it.role)}</h3>
          <p>${esc(x.short || it.text)}</p>
${x.facts ? `          <p class="facts">${dots(x.facts)}</p>\n` : ''}        </div>
      </article>`;
  }).join('\n');
  const extraWhere = [...new Set(EXP_ORDER.slice(EXP_VISIBLE).map((i) => e.exp.items[i].where))].join(', ');
  const extraCount = EXP_ORDER.length - EXP_VISIBLE;

  const ld = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Sònia Recuerda',
    jobTitle: c.hero.label,
    url: `${SITE}${c.path}`,
    image: `${SITE}/assets/img/og-image.png`,
    sameAs: [LINKEDIN],
    address: { '@type': 'PostalAddress', addressLocality: 'Belo Horizonte', addressRegion: 'MG', addressCountry: 'BR' },
    knowsLanguage: ['en', 'pt', 'es', 'ca', 'fr'],
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Universitat Autònoma de Barcelona' }, { '@type': 'CollegeOrUniversity', name: 'Universitat Oberta de Catalunya' }],
  }).replace(/</g, '\\u003c')}</script>\n`;

  return `${head(c, { title: c.meta.title, description: c.meta.description, path: c.path, root, alternates: ['/', '/pt/'], extra: ld })}
<body id="top">
<a class="skip-link" href="#main">${esc(c.nav.skip)}</a>

${siteHeader(c, e, { homeHref: '', workHref: 'work/', ...hrefs })}

<section class="poster" aria-labelledby="hero-title">
  <div class="wrap p-grid">
    <div class="p-text">
      <h1 class="hbig" id="hero-title">${esc(c.hero.title)}</h1>
      <p class="p-intro">${esc(c.hero.lead)} ${esc(e.hero.open)}</p>
      <p class="p-foot">${e.hero.foot.map((t) => `<span>${esc(t)}</span>`).join('')}</p>
    </div>
${SHOW_IMAGES.photo ? `    <figure class="p-ill">${pic(root, 'sonia-desk', 'png', `alt="${esc(e.hero.illustrationAlt)}" width="760" height="1089" fetchpriority="high" decoding="async"`)}</figure>\n` : ''}  </div>
</section>

<main id="main">
<div class="wrap">
  <nav class="doors" aria-label="${esc(c.hero.doorsLabel)}">
${c.hero.doors
  .map(
    (d, i) => `    <a class="door" href="${d.href}">
      <span class="tag${i === 0 ? '' : ' plain'}">${esc(d.kicker)}</span>
      <span class="door__title">${esc(d.title)}</span>
      <span class="door__text">${esc(d.text)}</span>
      <span class="more">${esc(d.cta)} →</span>
    </a>`,
  )
  .join('\n')}
  </nav>

  <section class="map-sec" data-map aria-labelledby="map-title-h">
    <div class="map-h">
      <div><p class="eyebrow">${esc(m.label)}</p><h2 id="map-title-h">${esc(m.defaultTitle)}</h2></div>
      <p>${esc(m.defaultText)}</p>
    </div>
    <div class="map-grid">
      <figure class="map-fig">
        ${svg}
        <img class="map__here" style="left:${here.left}%;top:${here.top}%" src="${root}assets/img/today-i-live-here.png" alt="${esc(c.hero.liveHere)}" width="225" height="260" loading="lazy" decoding="async">
      </figure>
      <div class="map-card" aria-live="polite">
        <p class="m-meta" data-card-meta>${esc(m.meta)}</p>
        <p class="m-title" data-card-title>${esc(m.defaultTitle)}</p>
        <p class="m-text" data-card-text>${esc(m.defaultText)}</p>
      </div>
    </div>
    <ul class="map-list" aria-label="${esc(m.listLabel)}">
${COUNTRY_ORDER.map((k) => `      <li><button class="pill chip" type="button" data-country="${k}" aria-pressed="false">${esc(m.countries[k].name)}</button></li>`).join('\n')}
    </ul>
    <script type="application/json" id="map-data">${JSON.stringify(mapData).replace(/</g, '\\u003c')}</script>
  </section>

  <div class="cols" id="experience">
    <section aria-labelledby="experience-title" data-filter-scope data-collapsed="true">
      <div class="sec-h"><h2 id="experience-title">${esc(c.experience.title)}</h2><div class="tabs" role="group" aria-label="${esc(e.exp.filterLabel)}">${e.exp.filters.map(([k, t], i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('')}</div></div>
${roles}
      <p class="exp-more"><button type="button" class="more linkbtn" data-more data-label-more="${esc(e.exp.more(extraCount, extraWhere))}" data-label-less="${esc(e.exp.less)}" aria-expanded="false">${esc(e.exp.more(extraCount, extraWhere))}</button></p>
    </section>

    <aside class="side"><div class="stick">
      <div class="blk">
        <h2 class="side__h">${esc(e.side.openTitle)}</h2>
        <p>${esc(e.side.openText)}</p>
${CV_FILE[cvKey] ? `        <a class="btn" href="${root}${CV_FILE[cvKey]}" download>${esc(c.experience.cv)}</a>
        <p class="side__note">${esc(e.side.alsoIn)} ${otherCvs.map(([l, k]) => `<a href="${root}assets/cv/Sonia_Recuerda_CV_${k}.pdf" download>${l}</a>`).join(' · ')}</p>\n` : ''}      </div>
      <div class="blk">
        <h2 class="side__h">${esc(e.side.langTitle)}</h2>
        <ul class="list">${e.side.langs.map(([l, v]) => `<li>${esc(l)}<span>${esc(v)}</span></li>`).join('')}</ul>
      </div>
      <div class="blk">
        <h2 class="side__h">${esc(e.side.toolsTitle)}</h2>
        <p>${esc(e.side.tools)}</p>
      </div>
    </div></aside>
  </div>
</div>

<section class="help" id="services" aria-labelledby="services-title">
  <div class="wrap">
    <div class="lead">
      <div><p class="eyebrow">${esc(c.services.label)}</p><h2 id="services-title">${esc(c.services.title)}</h2></div>
      <p>${esc(e.help)}</p>
    </div>
    <ul class="grid3">
${c.services.items.map((s) => `      <li class="svc"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('\n')}
    </ul>
    <p class="help__foot"><a class="btn ghost" href="work/">${esc(c.services.more)} →</a></p>
  </div>
</section>

<div class="wrap">
  <section class="about" id="about" aria-labelledby="about-title">
${SHOW_IMAGES.aboutPhoto ? `    <figure class="about-photo">${pic(root, SHOW_IMAGES.aboutPhoto.replace(/^assets\/img\//, '').replace(/\.jpg$/, ''), 'jpg', `alt="Sònia Recuerda" width="640" height="800" loading="lazy" decoding="async"`)}</figure>\n` : ''}    <div class="body">
      <p class="eyebrow">${esc(c.about.label)}</p>
      <h2 id="about-title">${esc(c.about.title)}</h2>
${c.about.paragraphs.map((p) => `      <p>${esc(p)}</p>`).join('\n')}
      <p class="small">${esc(c.about.notes[0])}</p>
    </div>
  </section>
</div>

<section class="contact-band" id="contact" aria-labelledby="contact-title">
  <div class="wrap contact">
    <div class="intro">
      <p class="eyebrow">${esc(c.contact.label)}</p>
      <h2 id="contact-title">${esc(c.contact.title)}</h2>
      <p>${esc(c.contact.text)}</p>
      <p><a class="more" href="${LINKEDIN}" target="_blank" rel="noopener">${esc(c.contact.linkedin)} ↗</a></p>
      <div class="road" role="img" aria-label="${esc(e.contact.carAlt)}">
        ${pic(root, 'contact-car', 'png', `class="road__car" alt="" width="900" height="399" loading="lazy" decoding="async"`)}
        <img class="road__smoke road__smoke--a" src="${root}assets/img/contact-smoke.png" alt="" width="900" height="399" loading="lazy" decoding="async">
        <img class="road__smoke road__smoke--b" src="${root}assets/img/contact-smoke.png" alt="" width="900" height="399" loading="lazy" decoding="async">
      </div>
    </div>
    <form class="contact__form" action="https://api.web3forms.com/submit" method="POST" aria-label="${esc(c.contact.formTitle)}" novalidate
      data-sending="${esc(c.contact.sending)}" data-success="${esc(c.contact.success)}" data-error="${esc(c.contact.error)}" data-invalid="${esc(c.contact.invalid)}">
      <input type="hidden" name="access_key" value="${WEB3FORMS_KEY}">
      <input type="hidden" name="subject" value="${esc(c.contact.subject)}">
      <input type="hidden" name="from_name" value="soniarecuerda.github.io">
      <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
      <fieldset class="choices">
        <legend>${esc(c.contact.reason)}</legend>
${c.contact.reasons.map((o, i) => `        <label class="choice"><input type="radio" name="reason" value="${esc(o)}"${i === 0 ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('\n')}
      </fieldset>
      <label class="field" for="cf-name">${esc(c.contact.name)}<input id="cf-name" name="name" type="text" autocomplete="name" required></label>
      <label class="field" for="cf-email">${esc(c.contact.email)}<input id="cf-email" name="email" type="email" autocomplete="email" required></label>
      <label class="field" for="cf-message">${esc(c.contact.message)}<textarea id="cf-message" name="message" rows="5" required></textarea></label>
      <div class="contact__submit">
        <button class="btn" type="submit">${esc(c.contact.submit)}</button>
        <p class="contact__status" role="status" aria-live="polite"></p>
      </div>
      <p class="fine">${esc(c.contact.privacy)}</p>
    </form>
  </div>
</section>
</main>

${siteFooter(c, hrefs)}
${tabbar(c, e, { homeHref: '', workHref: 'work/', current: 'home' })}
</body>
</html>
`;
}

buildFonts();
ASSET_V.fonts = _h('assets/css/fonts.css');
writeFileSync(join(ROOT, 'index.html'), page(content.en));
mkdirSync(join(ROOT, 'pt'), { recursive: true });
writeFileSync(join(ROOT, 'pt/index.html'), page(content.pt));
mkdirSync(join(ROOT, 'work'), { recursive: true });
writeFileSync(join(ROOT, 'work/index.html'), workPage(content.en));
mkdirSync(join(ROOT, 'pt/work'), { recursive: true });
writeFileSync(join(ROOT, 'pt/work/index.html'), workPage(content.pt));
// robots.txt and sitemap.xml (pages stay out of search results while INDEXABLE is false, through the noindex tag)
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', '/pt/', '/work/', '/pt/work/'];
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(
  join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`,
);
console.log('Built index.html, pt/index.html, work pages, robots.txt, sitemap.xml and fonts.');
