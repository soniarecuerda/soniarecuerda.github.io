// Generates index.html (EN), pt/index.html (PT) and the font files.
// Usage: cd src && npm install && npm run build

import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { content, COUNTRY_ORDER, LINKEDIN, LETRICIA, SHOW_IMAGES, INDEXABLE, WEB3FORMS_KEY } from './content.mjs';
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
    ['@fontsource/space-grotesk', '500.css'],
    ['@fontsource/dm-sans', '400.css'],
    ['@fontsource/dm-sans', '500.css'],
  ];
  const fontsDir = join(ROOT, 'assets/fonts');
  mkdirSync(fontsDir, { recursive: true });
  let css = '/* Self-hosted fonts (Space Grotesk, DM Sans) from Fontsource, SIL Open Font License. */\n';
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
  writeFileSync(join(ROOT, 'assets/css/fonts.css'), css);
}

// ---------- page ----------
function page(c, other) {
  const isPt = c.lang.startsWith('pt');
  const root = isPt ? '../' : '';
  const otherHref = isPt ? '../' : 'pt/';
  const m = c.map;
  const svg = buildMapSvg({ title: m.svgTitle, desc: m.svgDesc });
  const mapData = {};
  const CASE_SLUGS = { burkina: 'burkina-faso', mozambique: 'mozambique', france: 'france', colombia: 'colombia', brazil: 'brazil', spain: 'spain' };
  for (const k of COUNTRY_ORDER) mapData[k] = { ...m.countries[k], url: CASE_SLUGS[k] ? `${root}cases/${CASE_SLUGS[k]}/` : null };
  const nav = [
    ['services', c.nav.services],
    ['work', c.nav.work],
    ['experience', c.nav.experience],
    ['about', c.nav.about],
    ['contact', c.nav.contact],
  ];
  const L = c.work.letricia;
  const A = c.work.automation;

  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.meta.title)}</title>
<meta name="description" content="${esc(c.meta.description)}">
${INDEXABLE ? '' : '<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${SITE}${c.path}">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="pt-BR" href="${SITE}/pt/">
<link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(c.meta.title)}">
<meta property="og:description" content="${esc(c.meta.description)}">
<meta property="og:url" content="${SITE}${c.path}">
<meta property="og:locale" content="${isPt ? 'pt_BR' : 'en_US'}">
<meta name="theme-color" content="#F5F3EE">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/fonts/space-grotesk-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/css/fonts.css">
<link rel="stylesheet" href="${root}assets/css/site.css">
<script src="${root}assets/js/site.js" defer></script>
</head>
<body id="top">
<a class="skip-link label" href="#main">${esc(c.nav.skip)}</a>

<header class="site-header">
  <div class="container site-header__inner">
    <a class="site-header__name label" href="#top">Sònia Recuerda</a>
    <div class="site-header__right">
      <nav class="site-nav" id="site-nav" aria-label="${esc(c.nav.menu)}">
        <ul class="site-nav__list">
${nav.map(([id, t]) => `          <li><a class="label" href="#${id}">${esc(t)}</a></li>`).join('\n')}
        </ul>
      </nav>
      <p class="lang-switch label"><span class="visually-hidden">${esc(c.nav.langLabel)}: </span><a href="${isPt ? otherHref : './'}"${isPt ? ' hreflang="en" lang="en"' : ' aria-current="page"'}>EN</a> <span aria-hidden="true">|</span> <a href="${isPt ? './' : otherHref}"${isPt ? ' aria-current="page"' : ' hreflang="pt-BR" lang="pt-BR"'}>PT</a></p>
      <button class="menu-toggle label" type="button" aria-expanded="false" aria-controls="site-nav" data-label-open="${esc(c.nav.menu)}" data-label-close="${esc(c.nav.close)}">${esc(c.nav.menu)}</button>
    </div>
  </div>
</header>

<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="container">
      <p class="label label--blue">${esc(c.hero.label)}</p>
      <h1 class="display hero__title" id="hero-title">${esc(c.hero.title)}</h1>
      <div class="hero__text">
        <p class="h3">${esc(c.hero.lead)}</p>
        <p class="body muted">${esc(c.hero.body)}</p>
      </div>
      <div class="hero__actions">
        <a class="btn btn--primary" href="#contact">${esc(c.hero.cta)}</a>
        <a class="btn btn--secondary" href="${LINKEDIN}" target="_blank" rel="noopener">${esc(c.hero.linkedin)}</a>
      </div>

      <div class="map" data-map>
        <div class="map__head">
          <h2 class="label label--blue">${esc(m.label)}</h2>
          <p class="label muted">${esc(m.meta)}</p>
        </div>
        <div class="map__figure">
          ${svg}
          <div class="map__card" aria-live="polite">
            <p class="label label--blue map__card-meta" data-card-meta></p>
            <p class="h3 map__card-title" data-card-title>${esc(m.defaultTitle)}</p>
            <p class="body muted map__card-text" data-card-text>${esc(m.defaultText)}</p>
            <p class="map__card-link" data-card-link hidden><a href="#">${esc(m.caseLabel)} →</a></p>
          </div>
        </div>
        <ul class="map__list" aria-label="${esc(m.listLabel)}">
${COUNTRY_ORDER.map((k) => `          <li><button class="chip label" type="button" data-country="${k}" aria-pressed="false">${esc(m.countries[k].name)}</button></li>`).join('\n')}
        </ul>
        <script type="application/json" id="map-data">${JSON.stringify(mapData).replace(/</g, '\\u003c')}</script>
      </div>
    </div>
  </section>

  <section class="section" id="services" aria-labelledby="services-title">
    <div class="container">
      <div class="section__head">
        <p class="label label--blue">${esc(c.services.label)}</p>
        <h2 class="h2" id="services-title">${esc(c.services.title)}</h2>
      </div>
      <ol class="service-list section__body">
${c.services.items
  .map(
    (s, i) => `        <li class="service">
          <p class="label label--blue" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
          <h3 class="h3">${esc(s.title)}</h3>
          <p class="body muted">${esc(s.text)}</p>
        </li>`,
  )
  .join('\n')}
      </ol>
    </div>
  </section>

  <section class="section" id="work" aria-labelledby="work-title">
    <div class="container">
      <article class="project" aria-labelledby="letricia-title">
        <div class="section__head">
          <h2 class="label label--blue" id="work-title">${esc(c.work.label)}</h2>
          <div class="project__heading">
            <h3 class="h2" id="letricia-title">${esc(L.title)}</h3>
            <p class="label muted">${esc(L.meta)}</p>
          </div>
        </div>
${SHOW_IMAGES.letricia ? `        <figure class="project__figure section__body">
          <img src="${root}assets/img/letricia-store.jpg" alt="${esc(L.imageAlt)}" width="954" height="668" loading="lazy" decoding="async">
          <figcaption class="label muted">${esc(L.caption)}</figcaption>
        </figure>
` : ''}        <div class="project__details section__body">
          <p class="h3">${esc(L.lead)}</p>
          <p class="label muted">${esc(L.whatLabel)}</p>
          <ul class="dash-list body">
${L.bullets.map((b) => `            <li>${esc(b)}</li>`).join('\n')}
          </ul>
          <p><a class="btn btn--secondary" href="${LETRICIA}" target="_blank" rel="noopener">${esc(L.link)}</a></p>
        </div>
      </article>

      <article class="project project--secondary" aria-labelledby="automation-title">
        <div class="section__head">
          <p class="label muted">${esc(A.label)}</p>
          <div class="project__heading">
            <h3 class="h2 h2--small" id="automation-title">${esc(A.title)}</h3>
            <p class="label muted">${esc(A.meta)}</p>
          </div>
        </div>
        <div class="project__details section__body">
          <p class="h3">${esc(A.lead)}</p>
          <p class="body muted">${esc(A.text)}</p>
${A.demo ? `          <p><a class="btn btn--secondary" href="${root}demo/onboarding/${isPt ? '?lang=pt' : ''}">${esc(A.demo)}</a></p>
` : ''}        </div>
      </article>
    </div>
  </section>

  <section class="section" id="experience" aria-labelledby="experience-title">
    <div class="container">
      <div class="section__head">
        <p class="label label--blue">${esc(c.experience.label)}</p>
        <h2 class="h2" id="experience-title">${esc(c.experience.title)}</h2>
      </div>
      <ol class="exp-list">
${c.experience.items
  .map(
    (e) => `        <li class="exp">
          <p class="label muted exp__meta">${esc(e.meta)}</p>
          <div class="exp__role">
            <h3 class="h3">${esc(e.role)}</h3>
            <p class="body muted">${esc(e.text)}</p>
${e.caseLink ? `            <p class="exp__link"><a href="${root}${e.caseLink.href}">${esc(c.experience.caseLabel)} →</a></p>\n` : ''}          </div>
        </li>`,
  )
  .join('\n')}
      </ol>
    </div>
  </section>

  <section class="section" id="tools" aria-labelledby="tools-title">
    <div class="container tools">
      <h2 class="label label--blue" id="tools-title">${esc(c.tools.label)}</h2>
      <div class="tools__col">
        <h3 class="h3">${esc(c.tools.toolsTitle)}</h3>
        <p class="body muted">${esc(c.tools.toolsText)}</p>
      </div>
      <div class="tools__col">
        <h3 class="h3">${esc(c.tools.langTitle)}</h3>
        <p class="body muted">${esc(c.tools.langText)}</p>
      </div>
    </div>
  </section>

  <section class="section" id="about" aria-labelledby="about-title">
    <div class="container">
      <div class="section__head">
        <p class="label label--blue">${esc(c.about.label)}</p>
        <h2 class="h2" id="about-title">${esc(c.about.title)}</h2>
      </div>
      <div class="about${SHOW_IMAGES.photo ? '' : ' about--no-photo'}">
${SHOW_IMAGES.photo ? `        <img class="about__photo" src="${root}assets/img/sonia.jpg" alt="${esc(c.about.photoAlt)}" width="302" height="378" loading="lazy" decoding="async">
` : ''}        <div class="about__text">
${c.about.paragraphs.map((p) => `          <p class="body">${esc(p)}</p>`).join('\n')}
${c.about.notes.map((p) => `          <p class="body muted">${esc(p)}</p>`).join('\n')}
        </div>
      </div>
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <div class="container contact__inner">
      <div class="contact__text">
        <p class="label">${esc(c.contact.label)}</p>
        <h2 class="display" id="contact-title">${esc(c.contact.title)}</h2>
        <p class="body">${esc(c.contact.text)}</p>
        <p><a class="btn btn--inverse" href="${LINKEDIN}" target="_blank" rel="noopener">${esc(c.contact.linkedin)}</a></p>
      </div>
      <form class="contact__form" action="https://api.web3forms.com/submit" method="POST" aria-label="${esc(c.contact.formTitle)}" novalidate
        data-sending="${esc(c.contact.sending)}" data-success="${esc(c.contact.success)}" data-error="${esc(c.contact.error)}" data-invalid="${esc(c.contact.invalid)}">
        <input type="hidden" name="access_key" value="${WEB3FORMS_KEY}">
        <input type="hidden" name="subject" value="${esc(c.contact.subject)}">
        <input type="hidden" name="from_name" value="soniarecuerda.github.io">
        <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
        <div class="field">
          <label class="label" for="cf-name">${esc(c.contact.name)}</label>
          <input id="cf-name" name="name" type="text" autocomplete="name" required>
        </div>
        <div class="field">
          <label class="label" for="cf-email">${esc(c.contact.email)}</label>
          <input id="cf-email" name="email" type="email" autocomplete="email" required>
        </div>
        <div class="field">
          <label class="label" for="cf-message">${esc(c.contact.message)}</label>
          <textarea id="cf-message" name="message" rows="6" required></textarea>
        </div>
        <div class="contact__submit">
          <button class="btn btn--inverse" type="submit">${esc(c.contact.submit)}</button>
          <p class="contact__status" role="status" aria-live="polite"></p>
        </div>
        <p class="contact__note">${esc(c.contact.privacy)}</p>
      </form>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container site-footer__inner">
    <p class="label">${esc(c.footer.copy)}</p>
    <ul class="site-footer__links">
      <li><a class="label" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></li>
      <li><a class="label" href="#top">${esc(c.footer.top)}</a></li>
    </ul>
  </div>
</footer>
</body>
</html>
`;
}

buildFonts();
writeFileSync(join(ROOT, 'index.html'), page(content.en, content.pt));
mkdirSync(join(ROOT, 'pt'), { recursive: true });
writeFileSync(join(ROOT, 'pt/index.html'), page(content.pt, content.en));
console.log('Built index.html, pt/index.html and fonts.');
