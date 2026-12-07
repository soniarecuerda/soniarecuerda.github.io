#!/usr/bin/env python3
"""Builds the case pages in /cases/<slug>/index.html.
Run from the repository root: python3 src/build_cases.py
Content lives in CASES below. Only facts Sònia has confirmed go here."""
import html, json, os, re, hashlib

_here = os.path.dirname(os.path.abspath(__file__))
CSS_V = hashlib.sha1(open(os.path.join(_here, '..', 'assets', 'css', 'site.css'), 'rb').read()).hexdigest()[:8]
INDEXABLE = bool(re.search(r'export const INDEXABLE\s*=\s*true', open(os.path.join(_here, 'content.mjs'), encoding='utf-8').read()))

CASES = [
  dict(slug='burkina-faso', name='Burkina Faso', years='2026',
    headline='What do patients say when you actually ask them?',
    context='A public hospital supported by Médecins Sans Frontières (MSF), 2026. I led the community health, health promotion and social work department.',
    problem='The project had no solid community strategy, so what the hospital detected was not being resolved in the community.',
    role='Health promotion, community engagement and social work manager. A team of 12 and four local partner associations.',
    stops=[
      ('Find the gap', 'Used interviews, coordination meetings and HMIS data to see where the gap between the hospital and the community was.'),
      ('Ask the patients', 'Built the 2026 patient satisfaction survey from scratch: protocol proposal, questionnaire review and enumerator training. 85 interviews collected in KoboToolbox.'),
      ('Reorganise the team', 'Reorganised the team’s roles around demand (blood donation, hand hygiene, rising maternity admissions) and set up an annual training calendar for the team and the four partner associations.'),
      ('Make the case', 'Proposed a full scale-up of the community and social work strategies, with a budget I prepared, plus a wayfinding and signage system for the hospital.'),
      ('Plan what comes next', 'Ran the work plan and indicators with weekly, monthly and quarterly reports, and wrote the handover and annual planning documents.'),
    ],
    stats=[('85','interviews in the 2026 patient satisfaction survey'),('12','people in the team I led'),('~10,000','people reached by the partner associations’ activities in seven months')],
    result=None,
    tools='KoboToolbox, HMIS, Excel, logical framework.'),
  dict(slug='mozambique', name='Mozambique', years='2025',
    headline='How do you hand over a community health network without it falling apart?',
    context='Northern Mozambique, 2025. Médecins Sans Frontières (MSF) was closing its project, and the community health component had to pass to the Ministry of Health.',
    problem='135 community health workers across 3 districts depended on MSF’s coordination. A rushed handover would stop follow-up, and a displacement emergency during the year added pressure.',
    role='I led the exit strategy for the community health component, with a team of 39 people across the 3 districts.',
    stops=[
      ('Plan the exit', 'Planned the exit in phases, with each party’s responsibilities agreed with the Ministry of Health.'),
      ('Lead the team on the ground', 'Managed a team of 39 people across the 3 districts while the handover was prepared.'),
      ('Document everything', 'Documented processes, tools and training materials so the work could continue without MSF.'),
      ('Respond to the emergency', 'Led the emergency response for internally displaced people and adapted the plan to the epidemiological data.'),
      ('Hand over', '135 community health workers handed over to the Ministry, with documented processes and tools.'),
    ],
    stats=[('135','community health workers handed over to the Ministry of Health'),('39','people in the team I managed during the transition'),('3','districts, with processes, tools and training materials documented')],
    result=None,
    tools='Work plan and indicators in Excel, process documentation, training materials.'),
  dict(slug='france', name='France', years='2023–2025',
    headline='From field work in northern France to recruiting volunteers remotely from Brazil.',
    context='Refugee Women’s Centre, a grassroots organisation supporting displaced women and families in Calais and Grande-Synthe. Field work in 2023; part-time remote recruitment from Belo Horizonte in 2024–2025.',
    problem='Women and families needed shelter, protection follow-up and access to services, day and night, and the field team depended on a steady flow of new volunteers.',
    role='Humanitarian worker in 2023, then recruitment officer working remotely for the team in Calais.',
    stops=[
      ('Find shelter', 'Coordinated access to public and private shelters, including NGOs and families hosting people.'),
      ('Follow up cases', 'Followed up protection cases and organised transport and access to public health and legal services.'),
      ('Distribute', 'Ran distributions of food and hygiene kits.'),
      ('Recruit from Brazil', 'Defined profiles, screened applications and ran interviews across time zones, tracking candidates in a spreadsheet.'),
      ('Onboard', 'Prepared welcome packs and onboarding for each new volunteer. 20 to 50 volunteers recruited and onboarded.'),
    ],
    stats=[('20–50','volunteers recruited and onboarded remotely, across time zones')],
    result='This work inspired my <a href="../../demo/onboarding/">onboarding automation demo</a>.',
    tools='Spreadsheets, application forms, shared calendar, onboarding materials.'),
  dict(slug='colombia', name='Colombia', years='2023–2024',
    headline='Running a donor-funded project where the road is the hardest part.',
    context='Tumaco, on the Pacific coast of Colombia, 2023–2024. Movimiento por la Paz (MPDL), a Spanish development NGO, with a project funded by the Spanish Agency for International Development Cooperation (AECID).',
    problem='Trainings on human rights, leadership and women’s economic autonomy had to reach remote rural communities, and the donor needed reliable monitoring and reporting.',
    role='Project Administration Support Officer.',
    stops=[
      ('Get there', 'Organised the logistics of every activity: travel, venues and suppliers in rural areas.'),
      ('Train with communities', 'Trainings with community organisations of the Alto and Bajo Mira, including Indigenous reserves and coffee and cacao producers.'),
      ('Keep the records', 'Kept the project databases up to date and supported monitoring.'),
      ('Report to the donor', 'Supported the reports to the donor.'),
    ],
    stats=None,
    result='Trainings on rights, leadership and economic autonomy delivered with community organisations in remote territories, with the records the donor needed.',
    tools='Excel databases, donor reporting templates.'),
  dict(slug='brazil', name='Brazil', years='2022–today',
    headline='Listening, tracking and pricing: three ways of making projects work in Belo Horizonte.',
    context='Three experiences in the same city: TETO, an NGO working in informal settlements (2022–2023), Providens, a social organisation running a municipal foster family service (2024), and Letrícia, a handmade ceramics brand I co-run (since 2025).',
    problem='Communities’ needs had to be understood before acting, a municipal project needed tight monitoring of deadlines and budget, and a small brand needed prices based on real costs.',
    role='Community engagement coordinator, then assistant project manager, and now co-running a small brand.',
    stops=[
      ('Listen first', 'Coordinated participatory diagnostics on water, housing and sanitation in informal settlements, and returned the results to the communities.'),
      ('Track a public service', 'Monitored a municipal foster family project: budget follow-up, deadlines and results reports.'),
      ('Move the shop', 'Moved Letrícia’s online shop to a new platform.'),
      ('Price on real costs', 'Built the cost and mark-up model for each piece.'),
    ],
    stats=None,
    result='Diagnostics done with the communities, a public service monitored against its budget and deadlines, and a brand whose prices come from its real costs.',
    tools='Participatory diagnosis tools, Excel, Nuvemshop.'),
  dict(slug='spain', name='Spain', years='2017–2022',
    headline='Running social projects on a fixed municipal grant.',
    context='Barcelona area: a city council programme for older people, the Spanish Red Cross (2021) and Fundació Pere Tarrés, a social education foundation where I was project manager (2021–2022).',
    problem='Several projects, staff and volunteers had to run on a fixed municipal budget, with reports and audit documentation for the funder.',
    role='Community worker at a city council, social projects coordinator at the Spanish Red Cross, and project manager at Fundació Pere Tarrés.',
    stops=[
      ('Plan the projects', 'Planned the centre’s community, education and health promotion projects.'),
      ('Control the budget', 'Controlled the budget: purchase requests, invoices and suppliers.'),
      ('Organise the people', 'Organised staff and volunteer rotas.'),
      ('Report and audit', 'Prepared the reports to the municipal funder and the documentation for audits.'),
      ('Welcome families', 'At the Red Cross, coordinated the reception service for migrant families: interviews, kits, access to shelter and integration workshops, with the city’s social services.'),
    ],
    stats=None,
    result='Projects run on a fixed public budget, with reports and audit documentation delivered to the funder.',
    tools='Excel, grant reporting, rota planning.'),
]

CSS = '\n  .case { padding-bottom: 64px; }\n  .case__top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding: 24px 0; border-bottom: 1px solid var(--line); }\n  .case__top a { text-decoration: none; font-weight: 500; }\n  .case__nav { display: flex; flex-wrap: wrap; gap: 8px 20px; font-size: 14px; }\n  .case__nav span { color: var(--muted); }\n  .case__nav [aria-current] { color: var(--ink); font-weight: 500; text-decoration: underline; text-underline-offset: 4px; }\n  .case__hero { padding: 56px 0 40px; display: flex; flex-direction: column; gap: 20px; }\n  .case__hero h1 { font-family: var(--font-display); font-weight: 500; font-size: clamp(40px, 5.6vw, 80px); line-height: .98; letter-spacing: -0.02em; max-width: 980px; }\n  .k { font-size: 13px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }\n  .k--blue { color: var(--blue); }\n  .cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 40px; padding: 72px 0; border-bottom: 1px solid var(--line); }\n  .cols > div { display: flex; flex-direction: column; gap: 12px; }\n  .route { padding: 72px 0; display: flex; flex-direction: column; gap: 32px; border-bottom: 1px solid var(--line); }\n  .route h2 { font-family: var(--font-display); font-weight: 500; font-size: clamp(30px, 3.4vw, 48px); line-height: 1.05; margin-top: 12px; }\n  .road-wrap { overflow-x: auto; }\n  .road { position: relative; min-width: 760px; height: 150px; }\n  .road::before { content: ""; position: absolute; left: 0; right: 0; bottom: 30px; border-top: 2px solid var(--ink); }\n  .road::after { content: ""; position: absolute; left: 0; right: 0; bottom: 14px; border-top: 2px dashed #b9b5ac; }\n  .dot { position: absolute; bottom: 24px; width: 14px; height: 14px; margin-left: -7px; border-radius: 50%; border: 2px solid var(--ink); background: var(--paper); }\n  .dot.is-done { background: var(--ink); }\n  .car { position: absolute; bottom: 32px; width: 180px; margin-left: -90px; transition: left 1.1s ease-in-out; }\n  .stops { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; }\n  .stop { min-height: 64px; padding: 12px 16px; text-align: left; border: 2px solid var(--ink); border-radius: 8px; background: var(--paper); color: var(--ink); font: inherit; font-size: 15px; line-height: 1.3; cursor: pointer; }\n  .stop small { display: block; font-size: 12px; letter-spacing: .08em; text-transform: uppercase; opacity: .8; }\n  .stop[aria-pressed="true"] { background: var(--ink); color: var(--paper); }\n  .detail { border: 2px solid var(--ink); border-radius: 8px; padding: 28px; display: flex; flex-direction: column; gap: 10px; max-width: 760px; }\n  .detail h3 { font-family: var(--font-display); font-weight: 500; font-size: 26px; line-height: 1.15; }\n  .stats__k { padding-top: 72px; }\n  .stats__k + .stats { padding-top: 24px; }\n  .stats { padding: 72px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 40px; border-bottom: 1px solid var(--line); }\n  .stats b { display: block; font-family: var(--font-display); font-weight: 500; font-size: clamp(64px, 8vw, 112px); line-height: 1; }\n  .stats span { color: var(--muted); }\n  .case__foot { padding: 40px 0 0; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; font-size: 15px; color: var(--muted); }\n  .next { display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; border: 2px solid var(--ink); border-radius: 999px; color: var(--ink); text-decoration: none; font-weight: 500; }\n  .next:hover { background: var(--ink); color: var(--paper); }\n  .result { padding: 72px 0; border-bottom: 1px solid var(--line); display: flex; flex-direction: column; gap: 12px; }\n  .result p:last-child { font-family: var(--font-display); font-weight: 500; font-size: clamp(24px, 2.6vw, 34px); line-height: 1.2; max-width: 900px; }\n  .result a { color: var(--blue); }\n  /* 4x4 */\n  .wheel { transform-box: fill-box; transform-origin: center; animation: spin .7s linear infinite paused; }\n  .ant { transform-box: fill-box; transform-origin: 0 100%; animation: sway 1.1s ease-in-out infinite alternate; }\n  .puff { transform-box: fill-box; transform-origin: center; opacity: 0; animation: puff 1.35s ease-out infinite; display: none; }\n  .car-body { transform-box: fill-box; transform-origin: 50% 100%; }\n  .car.is-moving .wheel { animation-play-state: running; }\n  .car.is-moving .puff { display: inline; }\n  .car.is-moving .car-body { animation: susp 1.5s ease-in-out infinite; }\n  .car.is-braking .car-body { animation: brake .7s ease-out 1; }\n  @keyframes spin { to { transform: rotate(360deg); } }\n  @keyframes susp { 0%,100% { transform: translateY(0) rotate(0); } 22% { transform: translateY(-4px) rotate(-.7deg); } 48% { transform: translateY(1px) rotate(.5deg); } 74% { transform: translateY(-2px) rotate(.2deg); } }\n  @keyframes brake { 0% { transform: rotate(0); } 35% { transform: translateY(2px) rotate(1.6deg); } 70% { transform: rotate(-.6deg); } 100% { transform: rotate(0); } }\n  @keyframes sway { from { transform: rotate(-5deg); } to { transform: rotate(6deg); } }\n  @keyframes puff { 0% { opacity: .7; transform: translate(0,0) scale(.5); } 100% { opacity: 0; transform: translate(-60px,-16px) scale(1.6); } }\n  @media (max-width: 640px) { .case__hero { padding: 32px 0 24px; } .case__hero h1 { font-size: clamp(30px, 8.6vw, 38px); line-height: 1.05; } .cols, .route, .stats, .result { padding: 40px 0; gap: 28px; } .road { min-width: 0; height: 110px; } .car { width: 120px; margin-left: -60px; } .car-svg { width: 120px; height: auto; } .stops { grid-template-columns: 1fr 1fr; } .stop { min-height: 56px; font-size: 14px; } .detail { padding: 20px; } .detail h3 { font-size: 22px; } .stats b { font-size: 56px; } .case__nav { gap: 6px 16px; } }\n  @media (prefers-reduced-motion: reduce) { .car { transition: none; } .wheel, .ant, .puff, .car-body { animation: none !important; } .puff { display: none !important; } }\n'
CAR = '<svg class="car-svg" viewBox="0 0 560 240" width="180" height="77" aria-hidden="true" style="display: block; overflow: visible"><g fill="none" stroke="#141414" stroke-linecap="round" stroke-linejoin="round"><g><circle class="puff" cx="70" cy="222" r="10" stroke-width="3"></circle><circle class="puff" cx="62" cy="226" r="8" stroke-width="3" style="animation-delay: .45s"></circle><circle class="puff" cx="76" cy="218" r="9" stroke-width="3" style="animation-delay: .9s"></circle></g><g class="car-body"><path class="ant" d="M462,122 L478,26" stroke-width="2.5"></path><circle cx="58" cy="138" r="34" stroke-width="5" fill="#f5f3ee"></circle><circle cx="58" cy="138" r="29" stroke-width="7" stroke-dasharray="5 5"></circle><circle cx="58" cy="138" r="15" stroke-width="3.5"></circle><path d="M86,48 L300,48 M96,48 L96,58 M150,48 L150,58 M204,48 L204,58 M258,48 L258,58 M292,48 L292,58" stroke-width="4"></path><rect x="102" y="20" width="34" height="28" rx="4" stroke-width="4" fill="#f5f3ee"></rect><path d="M108,26 L130,42 M130,26 L108,42" stroke-width="2.5"></path><rect x="140" y="20" width="34" height="28" rx="4" stroke-width="4" fill="#f5f3ee"></rect><path d="M146,26 L168,42 M168,26 L146,42" stroke-width="2.5"></path><rect x="182" y="28" width="96" height="20" rx="10" stroke-width="4" fill="#f5f3ee"></rect><path d="M206,28 L206,48 M230,28 L230,48 M254,28 L254,48" stroke-width="2.5"></path><path d="M74,72 Q74,58 88,58 L304,58 Q314,58 318,66 L344,118 L462,122 Q478,123 481,136 L484,180 Q484,192 472,192 L446,192 A52,52 0 0 0 342,192 L196,192 A52,52 0 0 0 92,192 L82,192 Q74,192 74,184 Z" stroke-width="5" fill="#f5f3ee"></path><rect x="90" y="70" width="80" height="42" rx="5" stroke-width="3.5"></rect><rect x="182" y="70" width="70" height="42" rx="5" stroke-width="3.5"></rect><path d="M264,70 L306,70 Q310,70 312,74 L330,112 L264,112 Z" stroke-width="3.5"></path><path d="M100,104 L120,78 M112,104 L126,86 M192,104 L210,80 M276,104 L294,78" stroke-width="2" stroke="#8a867d"></path><path d="M176,66 L176,186 M258,66 L258,188" stroke-width="3"></path><path d="M226,128 L244,128 M308,128 L326,128" stroke-width="4"></path><path d="M78,120 L462,124 M196,178 L342,178 M350,122 Q410,116 472,126" stroke-width="2.5"></path><path d="M474,134 L482,134 L483,150 L475,150 Z" stroke-width="3" fill="#141414"></path><path d="M76,132 L84,132 L84,156 L76,156" stroke-width="3"></path><path d="M334,108 L326,92 L316,92 L318,104 Z" stroke-width="3.5" fill="#f5f3ee"></path><path d="M360,160 L360,124 L334,62 L334,44 L352,44" stroke-width="11"></path><path d="M360,160 L360,124 L334,62 L334,44 L352,44" stroke-width="4" stroke="#f5f3ee"></path><path d="M482,140 L500,140 L500,190 L484,190 M482,164 L500,164" stroke-width="5"></path><rect x="58" y="178" width="26" height="12" rx="3" stroke-width="4" fill="#f5f3ee"></rect><path d="M84,194 A60,60 0 0 1 204,194 M334,194 A60,60 0 0 1 454,194" stroke-width="6"></path><path d="M90,192 L90,218 L98,218 L98,192" stroke-width="3.5" fill="#f5f3ee"></path><path d="M204,196 L332,196 M214,204 L222,196 M234,204 L242,196 M254,204 L262,196 M274,204 L282,196 M294,204 L302,196 M314,204 L322,196" stroke-width="2.5"></path></g><g class="wheel"><circle cx="144" cy="198" r="38" stroke-width="5" fill="#f5f3ee"></circle><circle cx="144" cy="198" r="34" stroke-width="8" stroke-dasharray="7 6"></circle><circle cx="144" cy="198" r="21" stroke-width="3.5"></circle><circle cx="144" cy="198" r="7" stroke-width="3"></circle><path d="M144,177 L144,184 M144,212 L144,219 M123,198 L130,198 M158,198 L165,198 M129,183 L134,188 M154,208 L159,213 M159,183 L154,188 M134,208 L129,213" stroke-width="3"></path></g><g class="wheel"><circle cx="394" cy="198" r="38" stroke-width="5" fill="#f5f3ee"></circle><circle cx="394" cy="198" r="34" stroke-width="8" stroke-dasharray="7 6"></circle><circle cx="394" cy="198" r="21" stroke-width="3.5"></circle><circle cx="394" cy="198" r="7" stroke-width="3"></circle><path d="M394,177 L394,184 M394,212 L394,219 M373,198 L380,198 M408,198 L415,198 M379,183 L384,188 M404,208 L409,213 M409,183 L404,188 M384,208 L379,213" stroke-width="3"></path></g></g></svg>'

def e(s): return html.escape(s, quote=True)

def page(i, c):
    nxt = CASES[(i + 1) % len(CASES)]
    nav = ''.join(
        f'<a href="../{x["slug"]}/" aria-current="page">{e(x["name"])}</a>' if x is c else f'<a href="../{x["slug"]}/">{e(x["name"])}</a>'
        for x in CASES)
    n = len(c['stops'])
    lefts = [round(8 + k * (84 / (n - 1))) for k in range(n)]
    stops = [{'left': lefts[k], 'title': t, 'text': d} for k, (t, d) in enumerate(c['stops'])]
    if c['stats']:
        mid = '<p class="k k--blue stats__k">Result</p><section class="stats">' + ''.join(f'<div><b>{e(a)}</b><span>{e(b)}</span></div>' for a, b in c['stats']) + '</section>'
        if c['result']:
            mid += f'<section class="result"><p class="k">Also</p><p>{c["result"]}</p></section>'
    else:
        mid = f'<section class="result"><p class="k k--blue">Result</p><p>{c["result"]}</p></section>'
    ROBOTS = '' if INDEXABLE else '<meta name="robots" content="noindex">'
    data = json.dumps(stops, ensure_ascii=False).replace('<', '\\u003c')
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(c['name'])} · {e(c['headline'])} · Sònia Recuerda</title>
<meta name="description" content="{e(c['headline'])} A case from Sònia Recuerda’s work in {e(c['name'])}, {e(c['years'])}.">
{ROBOTS}
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../assets/css/fonts.css">
<link rel="stylesheet" href="../../assets/css/site.css?v={CSS_V}">
<style>{CSS}</style>
</head>
<body>
<main class="case">
<div class="container">
<header class="case__top">
  <a href="../../#experience">← Sònia Recuerda</a>
  <nav class="case__nav" aria-label="Countries">{nav}</nav>
</header>
<section class="case__hero">
  <p class="k k--blue">Case · {e(c['name'])} · {e(c['years'])}</p>
  <h1>{e(c['headline'])}</h1>
</section>
<section class="cols">
  <div><p class="k">Situation</p><p>{e(c['context'])}</p></div>
  <div><p class="k">The challenge</p><p>{e(c['problem'])}</p></div>
  <div><p class="k">Task · my role</p><p>{e(c['role'])}</p></div>
</section>
<section class="route">
  <div>
    <p class="k k--blue">Action · step by step</p>
    <h2>Pick a stop and the 4x4 drives there.</h2>
  </div>
  <div class="road-wrap"><div class="road" id="road"><div class="car" id="car" style="left: {lefts[0]}%">
{CAR}
  </div></div></div>
  <div class="stops" id="stops"></div>
  <div class="detail" aria-live="polite"><p class="k" id="d-k"></p><h3 id="d-title"></h3><p id="d-text"></p></div>
</section>
{mid}
<footer class="case__foot">
  <p>Tools: {e(c['tools'])}</p>
  <a class="next" href="../{nxt['slug']}/">Next case: {e(nxt['name'])} →</a>
</footer>
<p class="site-footer__credits case__credits">Website designed by Sònia Recuerda with Claude · Illustrations by Letícia Naves</p>
</div>
</main>
<script>
(function () {{
  var P = {data};
  var road = document.getElementById('road'), car = document.getElementById('car'), stops = document.getElementById('stops');
  var dots = [], btns = [], cur = 0, t;
  P.forEach(function (p, i) {{
    var d = document.createElement('div'); d.className = 'dot'; d.style.left = p.left + '%'; road.insertBefore(d, car); dots.push(d);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'stop';
    var s = document.createElement('small'); s.textContent = 'Stop ' + (i + 1);
    b.appendChild(s); b.appendChild(document.createTextNode(p.title));
    b.addEventListener('click', function () {{ go(i); }}); stops.appendChild(b); btns.push(b);
  }});
  function show(i) {{
    dots.forEach(function (d, k) {{ d.classList.toggle('is-done', k <= i); }});
    btns.forEach(function (b, k) {{ b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); }});
    document.getElementById('d-k').textContent = 'Stop ' + (i + 1) + ' of ' + P.length;
    document.getElementById('d-title').textContent = P[i].title;
    document.getElementById('d-text').textContent = P[i].text;
  }}
  function go(i) {{
    if (i === cur) return;
    cur = i; show(i); clearTimeout(t);
    car.classList.remove('is-braking'); car.classList.add('is-moving');
    car.style.left = P[i].left + '%';
    t = setTimeout(function () {{ car.classList.remove('is-moving'); void car.offsetWidth; car.classList.add('is-braking'); }}, 1100);
  }}
  show(0);
}})();
</script>
</body>
</html>
"""

if __name__ == '__main__':
    for i, c in enumerate(CASES):
        os.makedirs(f'cases/{c["slug"]}', exist_ok=True)
        with open(f'cases/{c["slug"]}/index.html', 'w', encoding='utf-8') as f:
            f.write(page(i, c))
    print('Built', ', '.join(c['slug'] for c in CASES))
