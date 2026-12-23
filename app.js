'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const short = p => p.short || p.name;
let quiet = false; // the Pause motion button on the landing page
// On gen-pug.com every view is its own page (tools/build-site.mjs sets data-page); in the preview they are # links.
const PAGE = document.documentElement.dataset.page;
const FILES = { work: './', sandbox: 'sandbox.html', map: 'map.html', about: 'about.html', 'seiryoku-zenyo-labs': 'magi-vision-case-study.html', medusa: 'medusa-case-study.html', 'justworks-payapp': 'payapp-case-study.html', 'justworks-payments': 'new-payments-experience-case-study.html', lifecycle: 'lifecycle-case-study.html', haddad: 'haddad-case-study.html' };
const to = id => PAGE ? FILES[id] : '#' + id;
if (PAGE) $('#index').after($('#toc')); // the built page ships it nested under the open project
if (PAGE) for (const id of ['grid', 'index', 'toc', 'chips', 'bits', 'city', 'spots', 'thread', 'cv', 'v-project']) $('#' + id)?.replaceChildren(); // the built page ships with this content already in place

/* ---------- projects ---------- */
const SITE_STEPS = [[0, 'First screen', 'One line on what Magi is, and one button.'], [3.18, 'Meet the company', 'Two athletes grapple beside the text as you read.'], [6.92, 'See the problem', 'Why grappling is hard for a computer to follow.'], [10.22, 'Look inside the app', 'A preview of the web app.'], [14.52, 'Visit the shop', 'Hoodies, crewnecks and stickers.'], [20.1, 'Check the details', 'Fabric, fit and print before you buy.']];
// newest first
const PROJECTS = [
  { id: 'seiryoku-zenyo-labs', scene: 'mg', name: 'Seiryoku Zenyo Labs', status: 'Shipping 2027', line: 'Computer Vision for grappling sports.', does: 'Product, UX/UI, prototyping',
    call: 'Magi finds the moments. A person decides which ones matter.',
    role: 'Co-founder, product and experience design', team: 'Magi Vision, a web app for combat-sports gyms', when: '2026 to now, shipping 2027',
    ai: 'I prototype the web app in working code with Claude Code. The brief and the design decisions are mine.',
    problem: 'Rounds get filmed, but the few seconds worth seeing are buried in minutes of footage. Finding them by hand is a chore, and sharing them is another.',
    did: ['Designed the web app from sign-in to shared reel: Home, match analysis, highlights and export', 'Prototyped each flow in code so it could be clicked, not only looked at', 'Designed the empty states, phone layouts and coach review emails around it', 'Designed the website, its site map and the sweaters'],
    now: 'The web app ships in 2027. Until then it is open by invite at app.magivision.io. The app is blurred here on purpose, and the data in it is made up.', locked: true,
    show: ['assets/magi-preview.mp4', 'A blurred preview of the web app on a laptop and a phone. More of the design work is in the case study.', 'wide-clip'],
    open: [
      ['h', 'The website: magivision.io', 'Website'],
      ['p', 'Most people meet Magi here first. One page explains the company, the problem and the product, and a second page is the shop. Gym owners get one clear thing to do, which is to join the alpha.'],
      ['flow', 'laptop', 'assets/magi-site.mp4', 1.6, 'The live website, from the first screen to the shop.', SITE_STEPS],
      ['fig', 'assets/magi-site-phone.mp4', 'The same site on a phone.', 'phone'],
      ['h', 'Two pages, one path'],
      ['sitemap', 'magivision.io', [['Home', '/', ['First screen, join the alpha', 'Company', 'Problem', 'Team', 'Demo of the web app', 'Dojos we film with', 'Contact']], ['Shop', '/shop', ['Zip-up hoodie', 'Vintage crewneck', 'Terry crewneck', 'Holographic sticker', 'T-shirts, coming soon', 'Keychains, coming soon', 'Who makes this']], ['Web app', 'app.magivision.io', ['By invite', 'Home', 'Match analysis', 'Highlights and export']]]],
      ['go', 'Visit magivision.io', 'https://magivision.io'],
      ['h', 'The sweaters', 'Sweaters'],
      ['p', 'The front carries the Magi wordmark, caught mid-motion. The back is the pentacle from the logo, lit like a scan, with three short lines: “The first record of grappling was written on a tomb wall. The next one is Magi.”'],
      ['goods', [['Vintage crewneck', 'Snow wash cotton', 'assets/crew-vintage-1.webp', 'assets/crew-vintage-2.webp'], ['Terry crewneck', 'Black French terry', 'assets/crew-terry-1.webp', 'assets/crew-terry-2.webp'], ['Zip-up hoodie', 'Vintage black, boxy fit', 'assets/zip-hoodie-1.webp', 'assets/zip-hoodie-2.webp']]],
      ['go', 'See them in the shop', 'https://magivision.io/shop'],
    ] },
  { id: 'medusa', scene: 'md', name: 'Medusa', status: 'Shipped 2026', line: 'Marketplace experience for dispensaries.', does: 'UX/UI, user flows, design systems',
    call: 'Treat every dispensary as a community you can talk to.',
    role: 'Founding designer', team: 'iOS and web, for adults 21+', when: 'Joined 2024, live at medusa.so in 2026',
    problem: 'Turn to Stone is a cannabis discovery and delivery platform for Arizona and NYC. People needed dispensaries they could find, trust and talk to.',
    did: ['Proto-personas, journey and flow mapping, and a site map before any screen was drawn', 'Low- to high-fidelity iOS screens and a component library', 'The front door of the web marketplace'],
    now: 'I was in the room from conception to launch. It is live at medusa.so.', locked: true },
  { id: 'justworks-payapp', scene: 'pa', name: 'Justworks PayApp', short: 'Justworks PayApp', status: 'Shipped 2025', line: 'Roles and permissions for an internal payments tool.', does: 'UX research, product design',
    call: 'Let teams grant their own access, safely, without waiting on engineering.',
    role: 'Product design intern', team: 'An 11-person team', when: 'Designed summer 2024, deployed 2025',
    problem: 'An internal platform that moves money needed roles and permissions. Without them, every access change meant engineering stepping in.',
    did: ['Ran open-ended empathy interviews with PayOps and IT, and took apart a competitor, Modern Treasury', 'Built personas, site maps, user flows and low- to high-fidelity prototypes', 'Went 0 to 1 against a hard deadline'],
    now: 'It was deployed in 2025, so teams can provision their own access.', locked: true },
  { id: 'justworks-payments', scene: 'jw', name: 'Justworks Payments Experience Overhaul', short: 'Justworks Payments', status: 'Shipped 2025', line: 'One place to create, approve and track payments.', does: 'Workshops, product design',
    call: 'One place for payments, in place of three.',
    role: 'Product design intern', team: 'Design, Product, Engineering and BizOps', when: 'Designed summer 2024, shipped 2025',
    problem: 'Admins had to jump between invoices, the Payments Center and employee pages to create and manage payments.',
    did: ['Turned BizOps customer research into prioritized opportunities and How Might We statements', 'Ran timed wireframing workshops with the design team, then aligned on one direction in FigJam', 'Validated high-fidelity flows with Product, Engineering and BizOps'],
    now: 'Admins can create and manage payments in one place. It shipped to customers.', locked: true },
  { id: 'lifecycle', scene: 'lc', name: 'LIFECYCLE', status: 'Case study 2024', line: 'A wellness app for the habits people want.', does: 'UX research, UX/UI, motion',
    call: 'Stop tracking where time went. Support the habits people want.',
    role: 'Designer, researcher, motion, voice', team: 'A team of four designers', when: '4 months, Creative Conscience Gold', we: true,
    problem: 'People have a difficult time managing their day-to-day lives because of so many outside stressors. The original app logged how long they spent in each place, with weak hierarchy, no instructions and no clear end goal.',
    did: ['Desk research, a heuristic evaluation, a competitor review and empathy interviews', 'Three personas, their journeys, and one feature designed for each: Habits, Nutrition and Affirm', 'Paper sketches, wireframes and a clickable prototype, tested with people from age 12 to 66', 'A design system, a final presentation and the film'],
    now: 'LIFECYCLE is a case study, so it was tested but never launched. It won Creative Conscience Gold.',
    film: ['934941627', 'assets/lc-film.webp', 'LIFECYCLE, live with purpose', 'The case study film, 1 min 39 s, made with Claire Jung.'] },
];
// case studies that live in the sandbox instead of the Work list
const SIDE = [{ id: 'haddad', side: true, name: 'Haddad Brands', status: 'Produced 2025', line: 'Packaging a factory can print without asking a question.',
  call: 'One layout for every size, language and feature.',
  role: 'Assistant packaging designer', team: "Levi's, Lacoste, Nike and Ralph Lauren programs", when: 'Apr 2025 to Mar 2026',
  problem: 'The flashers, tags and labels on kids clothing have to look right on the shelf, print correctly in another country and read correctly in two languages. Nothing can be left for the printer to guess.',
  did: ["Detailed and revised the mechanicals for the Levi's Boys belt loop flasher", 'Worked with the Haddad Brands Canada team so the English and French copy met the French-language rules in Quebec', 'Drew all 16 feature strips at both sizes', 'Set the paper, ink, foil and dieline specs'],
  now: 'One mechanical covers two sizes, two languages and sixteen feature combinations.',
  cover: ['assets/polo-pack.webp', 'Polo Ralph Lauren boyshort two-pack in three colorways'] }];
const ALL = [...PROJECTS, ...SIDE];

/* ---------- animated scenes, shared by thumbnails, project pages and the sandbox ---------- */
const svgURI = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
document.documentElement.style.setProperty('--mark', svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARKS.medusa.vb}"><path transform="${MARKS.medusa.tr}" d="${MARKS.medusa.d}"/></svg>`));

const arcPath = i => { // five segments, 72 degrees each, with a gap
  const a = (-90 + i * 72 + 8) * Math.PI / 180, b = (-90 + (i + 1) * 72 - 8) * Math.PI / 180, R = 132;
  return `M${160 + R * Math.cos(a)} ${160 + R * Math.sin(a)}A${R} ${R} 0 0 1 ${160 + R * Math.cos(b)} ${160 + R * Math.sin(b)}`;
};
const ARC = ['#3f8fb5', '#b9a67c', '#4b4a45', '#cf9a33', '#8aa632'];
const guilloche = () => Array.from({ length: 9 }, (_, k) => {
  let d = ''; for (let t = 0; t <= 360; t += 2) { const a = t * Math.PI / 180, r = 118 + k * 9 + 26 * Math.sin(12 * a + k * .5); d += (t ? 'L' : 'M') + (200 + r * Math.cos(a)).toFixed(1) + ' ' + (200 + r * Math.sin(a)).toFixed(1); }
  return `<path d="${d}Z"/>`;
}).join('');
const PAY = [['Contractor invoice', '$1,200'], ['Team offsite', '$640'], ['Signing bonus', '$2,500']];
const PERMS = ['View payments', 'Create payments', 'Approve payments'];

const POINTER = '<svg class="ptr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 11-7 1-4 7z"/></svg>';
const ROLES = [['Viewer', 1], ['Creator', 2], ['Approver', 3]];
const SCENE = {
  mg: () => `<video muted loop playsinline autoplay poster="assets/hypercut.jpg" src="assets/hypercut.mp4"></video><img class="logo" src="assets/magi-white.svg" alt="Magi">`,
  jw: () => `<div class="slab"></div>${['Invoices', 'Payments Center', 'Employee page'].map((t, i) => `<div class="paper p${i}"><b>${t}</b><i></i><i></i></div>`).join('')}
    <div class="one"><h3>Payments</h3>${PAY.map(([a, b]) => `<div class="row"><span>${a}</span><em>${b}</em><b class="ok">Approve</b></div>`).join('')}</div>${POINTER}`,
  pa: () => `<svg class="note" viewBox="0 0 400 400" aria-hidden="true">${guilloche()}</svg><div class="badge"><div class="roles">${ROLES.map(([n]) => `<b>${n}</b>`).join('')}</div>${PERMS.map(p => `<div class="perm"><span>${p}</span><i class="sw"></i></div>`).join('')}</div>${POINTER}`,
  md: () => `<canvas aria-hidden="true"></canvas><div class="face"></div>`,
  lc: () => `${['nutrition', 'home', 'affirm'].map((n, i) => `<div class="cell c${i}">${(i === 1 ? ['home', 'checkin', 'scanner', 'letter'] : [n]).map(f => `<img src="assets/lcs-${f}.webp" alt="">`).join('')}</div>`).join('')}`,
};
const point = (s, t, tap) => { const p = $('.ptr', s); if (!t || !s.isConnected) return p.classList.remove('on'); const a = s.getBoundingClientRect(), b = t.getBoundingClientRect(); p.style.transform = `translate(${b.left - a.left + b.width * .55}px, ${b.top - a.top + b.height * .5}px)`; p.classList.add('on'); p.classList.toggle('tap', !!tap); };
const LOOPS = { // step number -> state, one step every 900ms
  jw: (s, n) => { n %= 13; s.classList.toggle('together', n > 1 && n < 12); const rows = $$('.row', s), i = Math.floor((n - 4) / 2), on = n > 3 && n < 10; rows.forEach((r, k) => { const d = n >= 5 + k * 2 && n < 12; r.classList.toggle('done', d); $('.ok', r).textContent = d ? 'Approved' : 'Approve'; }); point(s, on && $('.ok', rows[i]), n % 2); },
  pa: (s, n) => { n %= 9; const i = Math.min(2, Math.floor(n / 3)), role = Math.max(0, Math.floor((n - 1) / 3)); $$('.roles b', s).forEach((b, k) => b.classList.toggle('on', k === role)); $$('.perm', s).forEach((p, k) => p.classList.toggle('on', k < ROLES[role][1])); point(s, $$('.roles b', s)[i], n % 3 === 1); },
  lc: (s, n) => { const k = Math.floor(n / 3) % 4; s.dataset.k = k; $$('.c1 img', s).forEach((m, i) => m.classList.toggle('up', i === k)); },
};
/* slow, grainy gradients drawn on the GPU: Medusa's mint, and the light gray and blue behind the whole site */
const MINT = `vec3 c=mix(vec3(.035,.045,.085),vec3(.05,.42,.42),smoothstep(.1,.75,a));c=mix(c,vec3(.12,.94,.72),smoothstep(.45,1.,a*b*1.35));c=mix(c,vec3(.36,.22,.68),smoothstep(.55,1.,(1.-a)*b)*.85);c=mix(c,vec3(.86,1.,.9),smoothstep(.82,1.1,a*b*1.25)*.7);float amp=.2;`;
const SKY = `vec3 c=mix(vec3(.90,.925,.96),vec3(.99,.995,1.),smoothstep(.1,.8,a));float lo=smoothstep(.40,1.16,u.x*.72+(1.-u.y)*.66+.13*sin(t*.21+u.y*3.));vec3 blue=mix(vec3(.46,.68,1.),vec3(.27,.53,1.),smoothstep(.75,1.45,u.x*.8+(1.-u.y)*.75));c=mix(c,blue,lo*smoothstep(-.1,.75,b*.55+a*.5));float amp=.06;`;
function gradient(c, color = MINT, max = 1500) {
  const g = c.getContext('webgl', { antialias: false, alpha: false }); if (!g) return null; // the CSS gradient behind it stays visible
  const sh = (t, src) => { const x = g.createShader(t); g.shaderSource(x, src); g.compileShader(x); return x; }, pr = g.createProgram();
  g.attachShader(pr, sh(g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  g.attachShader(pr, sh(g.FRAGMENT_SHADER, `precision highp float;uniform vec2 r;uniform float t;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=(u-.5)*vec2(r.x/r.y,1.)*1.5;
    for(float i=1.;i<4.;i++){q.x+=.55/i*sin(i*1.7*q.y+t*.42+i);q.y+=.5/i*cos(i*1.5*q.x+t*.36+i*2.);}
    float a=.5+.5*sin(q.x*1.6+q.y),b=.5+.5*cos(q.y*1.9-q.x*.7+t*.2);
    ${color}
    float n=h(gl_FragCoord.xy+fract(floor(t*12.)*.137)*91.);c+=(n-.5)*amp;gl_FragColor=vec4(c,1.);}`));
  g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null; g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const l = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0); const R = g.getUniformLocation(pr, 'r'), T = g.getUniformLocation(pr, 't');
  return t => { const w = Math.min(max, c.clientWidth * Math.min(1.5, devicePixelRatio || 1)) | 0, k = c.clientHeight * w / (c.clientWidth || 1) | 0; if (!w) return 0; if (c.width !== w || c.height !== k) { c.width = w; c.height = k; } g.viewport(0, 0, w, k); g.uniform2f(R, w, k); g.uniform1f(T, t / 1000 + 8); g.drawArrays(g.TRIANGLES, 0, 3); return w; };
}
{ // behind every page: about 25 frames a second, and still when the tab is hidden or motion is turned down
  const c = $('#sky'), draw = gradient(c, SKY, 1900); let last = 0;
  if (draw) { c.classList.add('on'); if (calm) { const once = () => draw(9000); once(); addEventListener('resize', once); } else { const f = t => { if (t - last > 38 && !quiet) { last = t; draw(t * .55); } requestAnimationFrame(f); }; requestAnimationFrame(f); } }
}
function flow(s) {
  const draw = gradient($('canvas', s)); if (!draw) return; let was = false, last = 0, first = true, wide = 0;
  const f = t => { if (s.isConnected) was = true; else if (was) return $('canvas', s).getContext('webgl').getExtension('WEBGL_lose_context')?.loseContext(); if (was && (first || $('canvas', s).clientWidth !== wide || s.live && !quiet) && t - last > 40) { last = t; first = !draw(calm ? 0 : t); wide = $('canvas', s).clientWidth; } requestAnimationFrame(f); }; requestAnimationFrame(f);
}
const seen = new IntersectionObserver(es => es.forEach(e => {
  e.target.live = e.isIntersecting;
  $$('video', e.target).forEach(v => (v.wanted = e.isIntersecting) && !calm ? !v.held && !quiet && v.play().catch(() => {}) : v.pause());
}), { rootMargin: '80px' });
const looping = [];
function stage(kind, cls = '') {
  const s = el('div', { className: `stage ${kind} ${kind === 'md' ? '' : 'grain'} ${cls}`, innerHTML: SCENE[kind]() });
  if (LOOPS[kind]) { const o = { s, n: calm ? 6 : looping.length * 2, f: LOOPS[kind] }; looping.push(o); o.f(s, o.n); s.live = true; }
  if (kind === 'md') flow(s);
  seen.observe(s); return s;
}
if (!calm) setInterval(() => { if (!document.hidden && !quiet) for (const o of looping) if (o.s.isConnected && o.s.live) o.f(o.s, ++o.n); }, 900);


/* the landing page: a snow leopard, then the work. Every thumbnail plays while it is on screen */
let scene = null;
if ($('#grid')) {
  const home = $('#v-work');
  PROJECTS.forEach(p => { const s = stage(p.scene), title = el('b', { textContent: short(p) }); if (p.locked) title.append(nda('NDA, preview only')); const go = to(p.id), a = el('a', { className: 'tile', href: go }, el('span', { className: 'name' }, el('span', { className: 'yr', textContent: p.status.replace(/\D+/, '') }), title, el('span', { className: 'line', textContent: p.line }), el('span', { className: 'does', textContent: p.does })), el('span', { className: 'wide is-' + p.scene }, s)); $('#grid').append(a); });
  const track = $('#cat'), poke = $('#poke'), cat = ASCII.leopard(track, (x, y) => { poke.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`; }); let clock = .2, last = 0, raf = 0;
  const step = t => { raf = 0; if (home.hidden || quiet || !track.near) return; const dt = Math.min(.05, (t - last) / 1000); clock += dt * cat.pace(dt); last = t; cat.draw(clock); raf = requestAnimationFrame(step); };
  const wake = () => { if (!calm && !quiet && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const lay = () => { if (home.hidden) return; cat.lay(); cat.draw(clock); wake(); };
  const go = e => { if (calm || quiet) return; cat.burst(e.target === track ? [e.offsetX, e.offsetY] : null); wake(); };
  const touch = matchMedia('(hover: none), (max-width: 900px)'), word = () => { const w = touch.matches ? 'tap' : 'click'; poke.textContent = w + ' me!'; poke.setAttribute('aria-label', (touch.matches ? 'Tap' : 'Click') + ' the snow leopard to make it run faster'); }; word(); touch.addEventListener('change', word);
  track.onclick = e => { if (cat.hit(e.offsetX, e.offsetY)) go(e); }; poke.onclick = go; track.addEventListener('pointermove', e => { track.style.cursor = !calm && !quiet && cat.hit(e.offsetX, e.offsetY) ? 'pointer' : ''; });
  new IntersectionObserver(([e]) => { track.near = e.isIntersecting; wake(); }).observe(track); document.addEventListener('quiet', wake);
  scene = wake; new ResizeObserver(lay).observe(track); document.fonts?.load('600 9px "IBM Plex Mono"').then(lay).catch(() => {});
}
if (calm) $('#hold').hidden = true;
$('#hold').onclick = e => { quiet = !quiet; document.body.classList.toggle('still', quiet); e.target.textContent = quiet ? 'Play motion' : 'Pause motion'; $$('video').forEach(v => quiet ? v.pause() : v.wanted && !v.held && v.play().catch(() => {})); document.dispatchEvent(new Event('quiet')); };

/* ---------- case studies: blocks of content, and the password gate for NDA work ---------- */
const opened = {};
// says up front that a project is under NDA, so nobody clicks expecting the whole study
function nda(t) { const n = el('span', { className: 'nda' }); n.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'; n.append(t); return n; }
// jumping to a step needs the whole file in hand, because not every host can serve a video from the middle
const files = {};
const whole = (v, src) => { if (src.startsWith('data:') || location.protocol === 'file:') { v.src = src; return; } (files[src] ||= fetch(src).then(r => { if (!r.ok) throw r; return r.blob(); }).then(b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b.type.startsWith('video') ? b : new Blob([b], { type: 'video/mp4' })); })).catch(() => src)).then(u => { v.src = u; if (v.wanted && !v.held && !calm) v.play().catch(() => {}); }); };
const isFilm = src => /^data:video|\.mp4$/.test(src);
const device = (kind, media, ratio) => { const d = el('div', { className: 'device ' + (kind === 'phone' ? 'mob' : kind) }, el('div', { className: 'glass' }, media)); if (ratio) d.style.setProperty('--a', ratio); return d; };
const BLOCK = {
  h: (t, menu) => { const h = el('h2', { textContent: t }); if (menu) h.menu = menu; return h; },
  p: t => el('p', { textContent: t }),
  note: t => el('p', { className: 'aside', textContent: t }),
  list: a => el('dl', { className: 'points' }, ...a.map(([b, t]) => el('div', {}, el('dt', { textContent: b }), el('dd', { textContent: t })))),
  steps: a => el('ol', { className: 'steps' }, ...a.map(t => el('li', { textContent: t }))),
  quotes: a => el('div', { className: 'quotes' }, ...a.map(([q, by]) => el('blockquote', {}, el('p', { textContent: `“${q}”` }), el('cite', { textContent: by })))),
  two: (a, x, b, y) => el('div', { className: 'pairs' }, ...[[a, x], [b, y]].map(([h, l]) => el('div', {}, el('h3', { textContent: h }), el('ul', {}, ...l.map(t => el('li', { textContent: t })))))),
  choice: (no, yes) => el('div', { className: 'choice' }, ...[no, yes].map(([k, h, t, src], i) => { const d = el('div', { className: i ? 'yes' : 'no' }, el('small', { textContent: k }), el('h3', { textContent: h }), el('p', { textContent: t })); if (src) d.append(el('img', { src, alt: `${k}: ${h}` })); return d; })),
  // kind is 'phone' or 'laptop' for a mockup, or 'small' / 'mid' for a plain picture. ratio is the screen's width over height; part is [start, end] seconds to loop
  art: l => el('div', { className: 'art' }, ...l.map(([src, t, h]) => { const f = el('figure', {}, el('img', { src, alt: t }), el('figcaption', { textContent: t })); f.style.setProperty('--h', h); return f; })),
  fig: (src, cap, kind = '', ratio, part) => {
    const film = isFilm(src), m = film ? el('video', { src, muted: true, loop: !part, playsInline: true, preload: 'metadata', controls: calm }) : el('img', { src, alt: cap }), dev = kind === 'phone' || kind === 'laptop';
    if (film) m.setAttribute('aria-label', cap);
    if (part) { m.removeAttribute('src'); whole(m, src); m.onloadedmetadata = () => { m.currentTime = part[0]; }; m.ontimeupdate = () => { if (m.currentTime >= part[1] || m.currentTime < part[0] - .5) m.currentTime = part[0]; }; m.onended = () => { m.currentTime = part[0]; m.play().catch(() => {}); }; }
    const f = el('figure', { className: 'shot ' + (dev ? 'in-' + kind : kind) }, dev ? device(kind, m, ratio) : m, el('figcaption', { textContent: cap })); if (film) seen.observe(f); return f;
  },
  // an end-to-end prototype in a mockup: the current step lights up as it plays, and each step is a button that jumps to it
  flow: (kind, src, ratio, cap, steps) => {
    const v = el('video', { muted: true, loop: true, playsInline: true, preload: 'auto' }); whole(v, src); v.setAttribute('aria-label', cap); v.held = calm;
    const go = i => { v.currentTime = steps[i][0] + .02; paint(); if (!calm) { v.held = false; v.play().catch(() => {}); } };
    const lis = steps.map(([, t, d], i) => { const b = el('button', { type: 'button', onclick: () => go(i) }, el('i'), el('b', { textContent: t }), el('span', { textContent: d })); b.setAttribute('aria-label', `Step ${i + 1}: ${t}. ${d}`); return el('li', {}, b); });
    const now = el('p', { className: 'now-step' }), hold = el('button', { type: 'button', className: 'hold', onclick: () => { v.held = !v.paused; v.held ? v.pause() : v.play().catch(() => {}); } }); now.setAttribute('aria-hidden', true);
    let on = -1; const paint = () => {
      const t = v.currentTime; let k = 0; steps.forEach((s, i) => { if (t >= s[0]) k = i; }); const end = k + 1 < steps.length ? steps[k + 1][0] : v.duration || steps[k][0] + 4;
      lis[k].style.setProperty('--t', Math.min(1, Math.max(0, (t - steps[k][0]) / (end - steps[k][0]))));
      if (k !== on) { on = k; lis.forEach((l, i) => { l.className = i === k ? 'on' : i < k ? 'done' : ''; i === k ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); }); now.replaceChildren(el('b', { textContent: steps[k][1] }), steps[k][2]); }
    };
    v.ontimeupdate = paint; const say = () => { hold.textContent = v.paused ? 'Play' : 'Pause'; }; v.onplay = v.onpause = say; paint(); say();
    const f = el('figure', { className: 'flow is-' + kind }, device(kind, v, ratio), el('div', { className: 'side' }, el('ol', {}, ...lis), now, hold), el('figcaption', { textContent: cap })); f.style.setProperty('--a', ratio);
    seen.observe(f); return f;
  },
  // the film loads from Vimeo only once someone presses play. If the page isn't allowed to show Vimeo, it links there instead
  film: (id, poster, title, cap) => {
    const url = 'https://vimeo.com/' + id, f = el('figure', { className: 'movie' }), box = el('div', { className: 'reel' });
    const face = say => [el('img', { src: poster, alt: '' }), el('span', { textContent: say })];
    const link = say => { const a = el('a', { href: url, target: '_blank', rel: 'noopener' }, ...face(say)); a.setAttribute('aria-label', `${say}: ${title}`); box.replaceChildren(a); };
    const b = el('button', { type: 'button', onclick: () => {
      const no = e => { if (/vimeo/.test(e.blockedURI)) { removeEventListener('securitypolicyviolation', no); link('Watch on Vimeo'); $('a', box).focus(); } }; addEventListener('securitypolicyviolation', no);
      box.replaceChildren(el('iframe', { src: `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`, title, allow: 'autoplay; fullscreen; picture-in-picture', allowFullscreen: true }));
    } }, ...face('Play the film')); b.setAttribute('aria-label', 'Play the film: ' + title); box.append(b);
    f.append(box, el('figcaption', {}, cap + ' ', el('a', { className: 'go', href: url, target: '_blank', rel: 'noopener', textContent: 'Watch on Vimeo' }))); return f;
  },
  // a site map: each page is a column, its sections listed in the order they appear
  sitemap: (root, cols) => el('figure', { className: 'tree' }, el('b', { className: 'root', textContent: root }), el('div', {}, ...cols.map(([t, u, l]) => el('section', {}, el('b', { textContent: t }), el('small', { textContent: u }), el('ul', {}, ...l.map(x => el('li', { textContent: x }))))))),
  goods: a => el('div', { className: 'goods' }, ...a.map(([t, d, ...f]) => el('figure', {}, el('div', {}, ...f.map((s, i) => el('img', { src: s, alt: `${t}, ${i ? 'back' : 'front'}`, loading: 'lazy' }))), el('figcaption', {}, el('b', { textContent: t }), ' ' + d)))),
  go: (t, href) => el('p', {}, el('a', { className: 'go', href, target: '_blank', rel: 'noopener', textContent: t })),
  devices: a => el('div', { className: 'devices' }, ...a.map(x => BLOCK.fig(...x))),
};
// the menu uses the same few section names in every project, so only headings that carry one are listed
function sections(list) { $('#toc').replaceChildren(...list.map(([t, n]) => el('li', {}, el('button', { type: 'button', textContent: t, onclick: () => { const f = n.nextElementSibling, mock = f?.matches('.flow'); (mock ? f : n).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: mock ? 'center' : 'start' }); } })))); } // a prototype is centred so the whole device shows
const heads = () => $$('#v-project :is(.open-part, .case) h2').filter(h => h.menu).map(h => [h.menu, h]);
function story(box, blocks) {
  box.replaceChildren(...blocks.map(([k, ...a]) => BLOCK[k](...a)));
  sections([['Overview', $('#v-project h1')], ...heads()]);
}
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function unlock(id, pw) { // null means a wrong password; anything else that fails throws
  const f = await (await fetch(`locked/${id}.json`)).json(), S = crypto.subtle;
  const base = await S.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  const key = await S.deriveKey({ name: 'PBKDF2', salt: bytes(f.salt), iterations: f.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  try { return JSON.parse(new TextDecoder().decode(await S.decrypt({ name: 'AES-GCM', iv: bytes(f.iv) }, key, bytes(f.data)))); } catch { return null; }
}
let pass = ''; // kept for this visit only, so one entry opens every study
function gate(box, p) {
  const input = el('input', { type: 'password', id: 'case-pass', autocomplete: 'off', required: true }), go = el('button', { className: 'solid', textContent: 'Open the case study' }), msg = el('p', { className: 'aside', textContent: 'It covers the research, what I rejected, and the real screens. Email me for the password.' }); msg.setAttribute('aria-live', 'polite');
  const attempt = async pw => {
    go.disabled = true; go.textContent = 'Opening';
    try { const c = await unlock(p.id, pw); if (c) { pass = pw; opened[p.id] = c; if (box.isConnected) story(box, c); return; } pass = ''; msg.textContent = "That password didn't work. Check for capitals, or email me for a new one."; }
    catch { msg.textContent = "The case study couldn't load. Refresh the page and try again."; }
    go.disabled = false; go.textContent = 'Open the case study';
  };
  const form = el('form', { className: 'gate', onsubmit: e => { e.preventDefault(); attempt(input.value); } }, el('h2', { textContent: 'The full case study is under NDA' }), msg, el('label', { htmlFor: 'case-pass', textContent: 'Password' }), el('div', {}, input, go));
  box.replaceChildren(form); sections([['Overview', $('#v-project h1')], ...heads(), ['Case study', form]]); if (pass) attempt(pass);
}

/* ---------- project pages ---------- */
function project(p) {
  const v = $('#v-project'), i = PROJECTS.indexOf(p), next = PROJECTS[(i + 1) % PROJECTS.length], up = p.side ? ['sandbox', '← Sandbox'] : ['work', '← Work'];
  const h = el('h1', {}, p.name + ' '); h.append(el('span', { textContent: '/ ' + p.status }));
  const hero = p.cover ? el('div', { className: 'hero wide cover' }, el('img', { src: p.cover[0], alt: p.cover[1] })) : p.film ? BLOCK.film(...p.film) : el('div', { className: 'hero wide is-' + p.scene }, stage(p.scene));
  const pair = (a, b) => el('div', {}, el('dt', { textContent: a }), el('dd', { textContent: b }));
  const sect = (t, body) => el('div', {}, el('h2', { textContent: t }), body);
  const kids = [el('a', { className: 'back', href: to(up[0]), textContent: up[1] }), h, el('p', { className: 'tag', textContent: p.line }), hero,
    el('dl', { className: 'facts' }, pair('Role', p.role), pair('With', p.team), pair('When', p.when), ...(p.ai ? [pair('How I used AI', p.ai)] : [])),
    el('div', { className: 'decision' }, el('p', { textContent: 'The decision that shaped it' }), el('p', { className: 'big', textContent: p.call })),
    el('div', { className: 'two' }, sect('The problem', el('p', { textContent: p.problem })), sect(p.we ? 'What we did' : 'What I did', el('ul', {}, ...p.did.map(x => el('li', { textContent: x }))))),
    sect('Where it landed', el('p', { textContent: p.now })), ...(p.show ? [BLOCK.fig(...p.show)] : [])];
  if (p.open) kids.push(el('div', { className: 'case open-part' }, ...p.open.map(([k, ...a]) => BLOCK[k](...a))));
  const body = el('div', { className: 'case' }); kids.push(body);
  kids.push(el('p', { className: 'more' }, p.side ? el('a', { className: 'go', href: to('sandbox'), textContent: 'Back to the sandbox' }) : el('a', { className: 'go', href: to(next.id), textContent: `Next: ${short(next)}` })));
  v.className = 'view sheet proj'; v.replaceChildren(...kids);
  if (CASES[p.id]) story(body, CASES[p.id]); else if (opened[p.id]) story(body, opened[p.id]); else gate(body, p);
}

/* ---------- sandbox: agency work, freelance projects and experiments ---------- */
if ($('#bits')) {
  // [file, title, project, kinds, what it is, link]
  const KANO = ['@kanomartialarts on Instagram', 'https://www.instagram.com/kanomartialarts/'], HADDAD = ['Read the full case study', to('haddad')];
  const SANDBOX = [
    ['kano.mp4', 'Kano reel', 'Kano Martial Arts, 2025 to now', ['Motion', 'Art direction'], 'A reel for the dojo, part of the social and marketing direction I do there: enrollment campaigns, belt promotions, team features and events.', KANO],
    ['aiedu.mp4', 'You Create The Future', 'aiEDU, FIT capstone, 2024', ['Motion'], 'aiEDU is a website that aims to teach school-age children how to use AI responsibly. Through our new campaign, “You Create The Future”, we are improving the literacy of AI through social media, animatronic teachers in the classroom, OOH and virtual posters. This is the dawn of a new era of tech but with the help of a mentor, You Create The Future.', ['Watch the film on Vimeo', 'https://vimeo.com/944954743'], 'aiedu.webp'],
    ['grips.webp', 'Get your grips, control the chaos', 'Kano Martial Arts', ['Art direction'], 'A poster for the dojo.', KANO],
    ['crew-vintage-2.webp', 'Vintage crewneck', 'Magi Vision', ['Apparel'], 'The back print: the pentacle from the logo, lit like a scan.', ['See the set', to('seiryoku-zenyo-labs')]],
    ['zip-hoodie-1.webp', 'Zip-up hoodie', 'Magi Vision', ['Apparel'], 'The Magi wordmark, caught mid-motion, across a vintage black zip-up.', ['See the set', to('seiryoku-zenyo-labs')]],
    ['polo-pack.webp', 'Boyshort two-pack', 'Haddad Brands, Polo Ralph Lauren', ['Packaging'], 'A window carton in English and French, in three colorways. This mockup is rendered from the flat artwork.', HADDAD],
    ['goldkey.webp', 'Good Omens', 'Personal work', ['Drawing'], 'Drawing came first and still feeds the rest of the work. This one won a Scholastic Gold Key and was shown at the Met.', ['@genpugdesign on Instagram', 'https://www.instagram.com/genpugdesign']],
    ['mushin.mp4', 'Try Jiu Jitsu', 'Mushin Jiu Jitsu', ['Motion', 'Art direction'], 'Motion design and art direction for a promotional film.'],
    ['kano-kids.webp', 'Kano Kids is back', 'Kano Martial Arts', ['Art direction'], 'A poster announcing the return of the kids judo classes.', KANO],
    ['polo-close.webp', 'Boyshort two-pack, up close', 'Haddad Brands, Polo Ralph Lauren', ['Packaging'], 'The window shows the waistband, so the product does the selling. This mockup is rendered from the flat artwork.', HADDAD],
    ['kano-sign.webp', 'Storefront window', 'Kano Martial Arts', ['Art direction'], 'The lettering on the dojo window.', KANO],
  ];
  const media = (f, alt, big) => { const m = isFilm(f) ? el('video', { src: 'assets/' + f, muted: true, loop: true, playsInline: true, controls: big, preload: 'metadata' }) : el('img', { src: 'assets/' + f, alt }); if (isFilm(f)) m.setAttribute('aria-label', alt); return m; };
  const box = el('dialog', { id: 'viewer' }); let cur = 0; $('#v-sandbox').append(box); box.setAttribute('aria-label', 'Sandbox piece');
  const inView = () => cards.filter(c => !c.hidden).map(c => c.n);
  const show = n => {
    cur = n; const [f, t, by, , d, link, still] = SANDBOX[n], m = /vimeo\.com\/\d+/.test(link?.[1]) ? BLOCK.film(link[1].split('/').pop(), 'assets/' + (still || f), t, '') : media(f, t, true), l = inView(), at = l.indexOf(n), step = (k, name) => el('button', { type: 'button', textContent: name, disabled: l.length < 2, onclick: () => { show(l[(at + k + l.length) % l.length]); $(k < 0 ? '.prev' : '.next', box).focus(); }, className: k < 0 ? 'prev' : 'next' });
    const text = el('div', { className: 'what' }, el('h2', { textContent: t }), el('p', { className: 'kind', textContent: by }), el('p', { textContent: d })); if (link) { const a = el('a', { className: link[1] === to('haddad') ? 'solid' : 'go', href: link[1], textContent: link[0], onclick: () => { if (link[1] === to('haddad')) box.close(); } }); if (/^http/.test(link[1])) { a.target = '_blank'; a.rel = 'noopener'; } text.append(el('p', {}, a)); }
    const nav = el('div', { className: 'steps-nav' }, el('span', { textContent: `${at + 1} of ${l.length}` }), step(-1, 'Previous'), step(1, 'Next'), el('button', { type: 'button', className: 'shut', textContent: 'Close', onclick: () => box.close() }));
    text.append(nav); box.replaceChildren(el('div', { className: 'pic' }, m), text); box.classList.toggle('has-film', m.matches('.movie')); if (!box.open) box.showModal(); if (m.matches('video') && !calm) m.play().catch(() => {}); if (m.matches('.movie')) $('.reel button', m)?.click(); // opening the piece starts the film
  };
  box.onclick = e => { if (e.target === box) box.close(); }; box.onclose = () => { $('video', box)?.pause(); $('iframe', box)?.remove(); if (!$('#v-sandbox').hidden) cards[cur].focus(); };
  box.onkeydown = e => { const k = { ArrowLeft: 'prev', ArrowRight: 'next' }[e.key]; if (k && e.target.tagName !== 'VIDEO') $('.' + k, box).click(); };
  const cards = SANDBOX.map(([f, t, by, kinds], n) => { const c = el('button', { type: 'button', className: 'piece', onclick: () => show(n) }, media(f, ''), el('b', { textContent: t }), el('span', { textContent: by })); if (isFilm(f)) { c.classList.add('film'); $('video', c).removeAttribute('aria-label'); } const plays = /vimeo\.com\/\d+/.test(SANDBOX[n][5]?.[1]); if (plays) { const w = el('span', { className: 'poster' }); c.firstChild.replaceWith(w); w.append(media(f, ''), el('i')); $('i', w).innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>'; } c.setAttribute('aria-label', `${t}, ${by}. ${plays ? 'Play the film' : 'Open'}`); c.kinds = kinds; c.n = n; seen.observe(c); return c; });
  $('#bits').append(...cards);
  const kinds = ['All', ...new Set(SANDBOX.flatMap(b => b[3]))], bs = kinds.map(k => el('button', { type: 'button', onclick: () => { bs.forEach((b, i) => b.setAttribute('aria-pressed', kinds[i] === k)); cards.forEach(c => c.hidden = k !== 'All' && !c.kinds.includes(k)); } }, k, el('span', { textContent: k === 'All' ? cards.length : cards.filter(c => c.kinds.includes(k)).length })));
  bs.forEach((b, i) => b.setAttribute('aria-pressed', !i)); $('#chips').append(...bs);
}

/* ---------- notes: public through the notes sheet (NOTES_URL), shared inside a connected preview, this browser only otherwise ---------- */
const NOTES_URL = 'https://script.google.com/macros/s/AKfycbwY3MIMVzhpQawExRO5YE4WEpMqiE4IK-zHBDyVtbLJSs9SDm-DYfTTPrmmZZ7D5NLrsA/exec'; // the web app address of tools/notes-receiver.gs. Empty: notes stay in the visitor's own browser, and the page says so
const Notes = (() => {
  const KEY = 'genpug.notes', subs = []; let list = [], db = null, mode = 'wait';
  const tell = () => subs.forEach(f => f(list, mode)), tidy = l => l.filter(n => n && typeof n.text === 'string' && n.text.trim()).sort((a, b) => (b.at || 0) - (a.at || 0));
  const local = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }, keep = l => { try { localStorage.setItem(KEY, JSON.stringify(l.slice(-40))); } catch {} };
  const goLocal = () => { if (mode !== 'shared') { mode = 'local'; list = tidy(local()); tell(); } };
  const pull = async () => { const r = await (await fetch(NOTES_URL)).json(), had = new Set(r.notes.map(n => n.id)), mine = local().filter(n => n.sent && !had.has(n.id)); mode = 'public'; list = tidy([...r.notes, ...mine.map(n => ({ ...n, waiting: true }))]); tell(); };
  const boot = async () => {
    if (NOTES_URL && !window.claude?.use) { if (location.protocol === 'file:') return; /* the site build: never save visitors' notes into the page itself */ try { await pull(); } catch { mode = 'down'; list = []; tell(); } return; }
    if (!window.claude?.use) return goLocal();
    const timer = setTimeout(goLocal, 10000);
    try {
      db = await claude.use('db'); if (!db) { clearTimeout(timer); return goLocal(); }
      db.collection('notes').onSnapshot(s => { clearTimeout(timer); mode = 'shared'; list = tidy(s.docs.map(d => ({ ...d.data(), id: d.id }))); tell(); }, () => { clearTimeout(timer); mode = 'x'; goLocal(); });
    } catch { clearTimeout(timer); goLocal(); }
  };
  const add = async n => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    if (mode === 'shared') return db.doc('notes/' + id).set(n);
    if (mode === 'public') { const r = await (await fetch(NOTES_URL, { method: 'POST', body: JSON.stringify({ ...n, id }) })).json(); if (!r.ok) throw Error(r.why || ''); if (!r.shown) keep([...local(), { ...n, id, sent: true }]); list = tidy([{ ...n, id, waiting: !r.shown }, ...list]); return tell(); }
    const next = [...local(), { ...n, id }]; keep(next); list = tidy(next); tell();
  };
  return { on: f => { subs.push(f); f(list, mode); }, add, boot };
})();

/* ---------- the map ---------- */
if ($('#city')) {
  const SPOTS = [
    { id: 'rockaway', x: 1010, y: 1382, n: 'Rockaway Beach', act: 'Surfing', dx: -34, dy: -62, a: 'end' },
    { id: 'bryant', x: 365, y: 531, n: 'Bryant Park', act: 'Ice skating', dx: 42, dy: -48 },
    { id: 'chelsea', x: 268, y: 562, n: 'Chelsea Piers', act: 'Ice skating', dx: -44, dy: -40, a: 'end' },
    { id: 'laguardia', x: 549, y: 580, n: 'LaGuardia CC', act: 'Anatomy and Physiology', dx: 54, dy: 22 },
    { id: 'kano', x: 330, y: 568, n: 'Kano Martial Arts', act: 'Judo and BJJ', dx: -46, dy: 78, a: 'end' },
    { id: 'usta', x: 891, y: 551, n: 'Billie Jean King Tennis Center', tag: 'Billie Jean King', act: 'Tennis', dx: 46, dy: -50 },
    { id: 'krystek', x: 911, y: 929, n: 'Krystek', act: 'Judo and BJJ', dx: 50, dy: -16 },
  ];
  // where each place is, its own site, and its history, one fact at a time: [title, what to know, [[link name, url], …]]
  const MORE = {
    rockaway: { at: 'Surf beaches at Beach 66 to 70, 87 to 92 and 110 to 111 Streets, Queens', site: ['NYC Parks', 'https://www.nycgovparks.org/facilities/beaches/4'], topics: [
      ['Surfing is Hawaiian, and very old', 'It was he\'e nalu, wave sliding, long before anyone sold a surfboard. The oldest known board dates to the 1600s and belonged to a princess.', [['History.com on early Hawaiian surfers', 'https://www.history.com/articles/women-surfers-1600s-hawaii-princess-gidget']]],
      ['Who was Duke Kahanamoku?', 'He took surfing from Waikiki to the rest of the world, and there is much more to him than the statue.', [['PBS American Masters', 'https://www.pbs.org/wnet/americanmasters/duke-kahanamoku-hawaii-history-surfing/21608/']]],
      ['Paddling out here for the first time', 'Only some blocks are open to surfing. Check which before you go.', [['Surf beaches and hours', 'https://www.nycgovparks.org/facilities/beaches/4']]]] },
    bryant: { at: '42nd Street and 6th Avenue, Manhattan', site: ['bryantpark.org', 'https://bryantpark.org/activities/the-rink'], topics: [
      ['People skated on bones first', 'Around 5,000 years ago, people in what is now Finland strapped animal bones to their feet to cross frozen lakes. It saved energy. The fun came later.', [['Live Science on the first skates', 'https://www.livescience.com/2202-5-000-year-origin-ice-skating.html']]],
      ['Skating here is free if you have skates', 'You reserve a time first, and rentals cost extra.', [['Book the rink', 'https://bryantpark.org/activities/the-rink']]]] },
    chelsea: { at: 'Pier 61, 23rd Street at the Hudson River, Manhattan', site: ['chelseapiers.com', 'https://www.chelseapiers.com/skyrink-chelsea'], topics: [
      ['Skating as dance', 'Ice Theatre of New York treats the ice like a stage.', [['Ice Theatre of New York', 'https://icetheatre.org/']]],
      ['Who gets to skate?', 'Figure Skating in Harlem teaches girls to skate and backs them in school too.', [['Figure Skating in Harlem', 'https://www.figureskatinginharlem.org/']]],
      ['Ice all year', 'Sky Rink is indoors and open year round, so you can start in July.', [['Public skating times', 'https://www.chelseapiers.com/skyrink-chelsea']]]] },
    laguardia: { at: '31-10 Thomson Avenue, Long Island City, Queens', site: ['laguardia.edu', 'https://www.laguardia.edu/'], topics: [
      ['Where do the 33 vertebrae go?', 'Nine of them fuse into your sacrum and tailbone as you grow up. This textbook is free and really good.', [['OpenStax, The Vertebral Column', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column']]],
      ['Anatomy was art first', 'In 1543 Andreas Vesalius published drawings of skeletons posing in landscapes. As a designer, I can\'t stop looking at them.', [['Vesalius at the National Library of Medicine', 'https://www.nlm.nih.gov/exhibition/historicalanatomies/vesalius_home.html']]]] },
    kano: { at: '149 West 27th Street, Manhattan', site: ['kanomartialartsnyc.com', 'https://kanomartialartsnyc.com/'], topics: [
      ['Judo started with a few mats in a temple', 'Jigoro Kano was in his early twenties when he opened the Kodokan in Tokyo in 1882. The dojo here carries his name.', [['The Kodokan', 'https://www.kodokan.org/'], ['Judo history from the IJF', 'https://ijf.org/page/history-and-culture/13/from-martial-art-to-olympic-sport-part-1']]],
      ['What does "judo" mean?', 'The gentle way. Ask anyone who has just been thrown how gentle it is.', [['Try a class at Kano', 'https://kanomartialartsnyc.com/']]]] },
    usta: { at: 'Flushing Meadows Corona Park, Queens', site: ['ntc.usta.com', 'https://ntc.usta.com/'], topics: [
      ['Equal prize money since 1973', 'The US Open was the first of the four majors to pay women and men the same, after Billie Jean King pushed for it. The other three took until 2001, 2006 and 2007.', [['How it happened', 'https://sports.yahoo.com/lot-hard-thanks-billie-jean-102344899.html'], ['Billie Jean King on equality', 'https://www.billiejeanking.com/equality/']]],
      ['The players who built their own tour', 'King and the other founders started the Women\'s Tennis Association in 1973 too. It was a busy summer.', [['About the WTA', 'https://www.wtatennis.com/about']]],
      ['You can play here', 'It is a public tennis center for most of the year, not only two weeks of the US Open.', [['Courts and lessons', 'https://ntc.usta.com/'], ['Free tennis for NYC kids, NYJTL', 'https://www.nyjtl.org/']]]] },
    krystek: { at: '96-25 Linden Boulevard, Ozone Park, Queens', site: ['krystekjudo.com', 'https://www.krystekjudo.com/'], topics: [
      ['How judo turned into jiu jitsu', 'Mitsuyo Maeda left Japan, took on challengers across the world and settled in Brazil. The Gracie family built their art from what he brought. Historians still argue about who taught whom.', [['Maeda at Japan\'s National Diet Library', 'https://www.ndl.go.jp/brasil/e/column/kodekoma.html'], ['The Gracie Barra version', 'https://graciebarra.com/news/the-origins-of-jiu-jitsu-the-history-behind-the-art/']]],
      ['Curious about your first class?', 'Wear something you can move in, tap early, and ask questions. Everyone was new once.', [['Classes at Krystek', 'https://www.krystekjudo.com/']]]] },
  };
  const svg = $('#city'), NS = 'http://www.w3.org/2000/svg', heat = {}, marks = {}; let cur = SPOTS[4], notes = [], mode = 'wait', fact = 0, box = null, raf = 0;
  const trip = a => a.map((s, i) => { if (!i) return `M${s.x} ${s.y}`; const p = a[i - 1], dx = s.x - p.x, dy = s.y - p.y; return `Q${(p.x + s.x) / 2 + dy * .16} ${(p.y + s.y) / 2 - dx * .16} ${s.x} ${s.y}`; }).join(''); // one dotted line through every stop
  svg.innerHTML = `<defs>${['h1'].map((h, i) => `<radialGradient id="${h}"><stop offset="0" stop-color="${i ? '#ff2e7e' : '#1f6bff'}" stop-opacity=".95"/><stop offset=".3" stop-color="${i ? '#ff6fa6' : '#3f86ff'}" stop-opacity=".55"/><stop offset=".62" stop-color="${i ? '#ff9ac1' : '#7fb0ff'}" stop-opacity=".26"/><stop offset="1" stop-color="#2a7bff" stop-opacity="0"/></radialGradient>`).join('')}</defs>
    ${Object.values(CITY.land).map(d => `<path class="land" d="${d}"/>`).join('')}<path class="sub" d="${CITY.sub}"/><path class="train" d="${CITY.sub}"/><path class="way" d="${trip(['chelsea', 'kano', 'bryant', 'laguardia', 'usta', 'krystek', 'rockaway'].map(i => SPOTS.find(s => s.id === i)))}"/><g id="heat"></g><g id="pts"></g>`;
  for (const s of SPOTS) {
    const h = document.createElementNS(NS, 'g'); h.innerHTML = `<circle cx="${s.x}" cy="${s.y}" r="100" fill="url(#h1)"/>`; $('#heat', svg).append(h); heat[s.id] = h;
    const p = document.createElementNS(NS, 'g'); p.setAttribute('class', 'pt'); p.setAttribute('role', 'button'); p.setAttribute('tabindex', '0'); p.setAttribute('aria-label', `${s.n}, ${s.act}`);
    const e = s.a === 'end';
    p.innerHTML = `<line class="lead" x2="${s.dx}" y2="${s.dy}"/><circle r="22" fill="transparent"/><circle class="halo" r="9"/><circle class="dot" r="3.5"/><text x="${s.dx + (e ? -6 : 6)}" y="${s.dy + 2}" text-anchor="${e ? 'end' : 'start'}">${s.tag || s.n}<tspan x="${s.dx + (e ? -6 : 6)}" dy="17" style="font-weight:400;opacity:.8">${s.act}</tspan></text>`;
    p.onclick = () => choose(s); p.onkeydown = k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); choose(s); } };
    $('#pts', svg).append(p); marks[s.id] = p;
    $('#spots').append(el('button', { type: 'button', textContent: s.n, onclick: () => choose(s) }));
  }
  const pxW = () => svg.clientWidth || 800, pxH = () => svg.clientHeight || 620;
  const fit = (cx, cy, w, h) => { const r = pxW() / pxH(); if (w / h < r) w = h * r; else h = w / r; return [cx - w / 2, cy - h / 2, w, h]; };
  // the whole city, with room in pixels above the top stops and below the last one for their labels
  const tight = () => pxW() < 520, home = () => { const w = pxW(), h = pxH(), k = Math.max(tight() ? 1290 / w : Math.max(1290 / w, 760 / (w - 330)), 880 / (h - 120)), H = h * k; return fit(tight() ? 600 : 636, 531 - 84 * k + H / 2, w * k, H); };
  const apply = b => { box = b; svg.setAttribute('viewBox', b.join(' ')); const k = b[2] / pxW(), near = home()[2] / b[2]; svg.classList.toggle('in', near > 1.02); svg.closest('.city').classList.toggle('tight', tight()); svg.classList.toggle('near', near > 2.2); $('#z-in').disabled = near > 8.9; $('#z-out').disabled = near < 1.02; for (const s of SPOTS) marks[s.id].setAttribute('transform', `translate(${s.x} ${s.y}) scale(${k})`); };
  // stay between the whole city and street level, and never lose the map off the edge
  const hold = ([x, y, w, h]) => { const [X, Y, W, H] = home(), k = Math.max(W / 9, Math.min(W, w)) / w; x += w * (1 - k) / 2; y += h * (1 - k) / 2; w *= k; h *= k; return [Math.max(X, Math.min(X + W - w, x)), Math.max(Y, Math.min(Y + H - h, y)), w, h]; };
  function fly(to) { const a = box, b = hold(to), t0 = performance.now(); cancelAnimationFrame(raf); if (!a || calm) return apply(b); const f = t => { const k = Math.max(0, Math.min(1, (t - t0) / 380)), e = 1 - Math.pow(1 - k, 3); apply(a.map((v, i) => v + (b[i] - v) * e)); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
  const near = (k, px = pxW() / 2, py = pxH() / 2, b = box) => { const [x, y, w, h] = b, u = px / pxW(), v = py / pxH(), n = Math.max(home()[2] / 9, Math.min(home()[2], w / k)), q = n / w; return [x + w * u * (1 - q), y + h * v * (1 - q), n, h * q]; }; // zoom by k around a point on screen
  let was = 0; const ro = new ResizeObserver(() => { const w = svg.clientWidth, h = svg.clientHeight; if (!w) return; cancelAnimationFrame(raf); const [X, , W] = home(); if (!box || !was) apply(home()); else { const cx = box[0] + box[2] / 2, cy = box[1] + box[3] / 2, n = W / was; apply(hold([cx - W / n / 2, cy - W / n * h / w / 2, W / n, W / n * h / w])); } was = W / box[2]; }); ro.observe(svg);
  const settle = () => { was = home()[2] / box[2]; }, step = k => { fly(near(k)); was = Math.max(1, Math.min(9, home()[2] / box[2] * k)); };
  $('#z-in').onclick = () => step(1.8); $('#z-out').onclick = () => step(1 / 1.8);
  // fingers: pinch to zoom, drag to move once zoomed in, double tap to zoom. Mouse: drag, and pinch on a trackpad
  const down = new Map(); let grab = null, moved = false, tap = 0;
  const at = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, start = () => { const f = [...down.values()]; grab = f.length ? { b: box, f: f.map(p => [...p]) } : null; };
  svg.addEventListener('pointerdown', e => { if (e.button) return; cancelAnimationFrame(raf); if (!down.size) moved = false; down.set(e.pointerId, at(e)); start(); });
  addEventListener('pointermove', e => {
    if (!down.has(e.pointerId) || !grab) return; down.set(e.pointerId, at(e)); const f = [...down.values()], o = grab.f, mid = a => a.length > 1 ? [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2] : a[0], span = a => Math.max(20, Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1])), [ax, ay] = mid(o), [bx, by] = mid(f);
    if (!moved && f.length < 2 && Math.hypot(bx - ax, by - ay) < 6) return; moved = true; const b = f.length > 1 ? near(span(f) / span(o), ax, ay, grab.b) : grab.b, k = b[2] / pxW(); apply(hold([b[0] - (bx - ax) * k, b[1] - (by - ay) * k, b[2], b[3]])); settle();
  });
  const lift = e => { if (!down.delete(e.pointerId)) return; start(); if (e.type === 'pointerup' && !moved && !down.size && !e.target.closest?.('.pt')) { if (e.timeStamp - tap < 320) { const [x, y] = at(e); fly(near(2, x, y)); was = Math.min(9, home()[2] / box[2] * 2); tap = 0; } else tap = e.timeStamp; } };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
  svg.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true); // the end of a drag is not a choice
  svg.addEventListener('touchmove', e => { if (e.cancelable && (e.touches.length > 1 || svg.classList.contains('in'))) e.preventDefault(); }, { passive: false });
  svg.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); cancelAnimationFrame(raf); apply(hold(near(Math.exp(-e.deltaY * .012), ...at(e)))); settle(); }, { passive: false });
  let g0 = null; svg.addEventListener('gesturestart', e => { e.preventDefault(); g0 = down.size ? null : box; }); svg.addEventListener('gesturechange', e => { e.preventDefault(); if (g0) { apply(hold(near(e.scale, ...at(e), g0))); settle(); } }); // Safari on a Mac

  // under the map: the place, and its history one fact at a time
  const ext = ([t, href]) => el('a', { href, target: '_blank', rel: 'noopener', textContent: t }), arrow = d => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  $('#place').innerHTML = `<header><h2 id="pl-n"></h2><p class="act" id="pl-a"></p><p class="where" id="pl-w"></p></header>
    <div class="history" role="group" aria-label="History"><div id="fact" aria-live="polite"></div><div class="turn"><button type="button" id="f-back" aria-label="Previous fact">${arrow('M19 12H5M11 6l-6 6 6 6')}</button><span id="f-n"></span><button type="button" id="f-next" aria-label="Next fact">${arrow('M5 12h14M13 6l6 6-6 6')}</button></div></div>`;
  function turn(by) {
    const F = MORE[cur.id].topics; fact = (fact + by + F.length) % F.length; const [t, d, links] = F[fact], b = el('div', { className: 'fact' + (by < 0 ? ' back' : '') }, el('h3', { textContent: t }), el('p', { textContent: d }), el('p', { className: 'links' }, ...links.map(ext)));
    $('#fact').replaceChildren(b); $('#f-n').textContent = `${fact + 1} of ${F.length}`;
  }
  $('#f-back').onclick = () => turn(-1); $('#f-next').onclick = () => turn(1);
  $(".history").onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); turn(d); } };

  function choose(s) {
    cur = s; fact = 0; if (box && home()[2] / box[2] > 1.02) fly([s.x - box[2] / 2, s.y - box[3] / 2, box[2], box[3]]); // zoomed in: bring the place to the middle, keep the zoom
    for (const x of SPOTS) marks[x.id].classList.toggle('sel', x === s); $$('#spots button').forEach((b, i) => b.setAttribute('aria-pressed', SPOTS[i] === s)); $('#pl-n').textContent = s.n; $('#pl-a').textContent = s.act;
    $('#pl-w').replaceChildren(MORE[s.id].at + '. ', ext(MORE[s.id].site), ' · ', ext(['Directions', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.n + ', ' + MORE[s.id].at.replace(/^Surf.*Streets/, 'Rockaway Beach') + ', New York')])); turn(0);
  }

  // the wall: one for the whole page, whichever place is chosen. A blank note to write on, then everyone's, newest first
  const ago = at => { const m = Math.round((Date.now() - at) / 60000); return !(m >= 1) ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
  const tone = n => [...String(n.id || n.text)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  $('#wall').innerHTML = `<h2 id="wall-h">Leave a note</h2><p class="state" id="note-state" aria-live="polite"></p><div class="pins" id="pins" role="region" aria-labelledby="wall-h" tabindex="0"><form class="pin write" id="note-form"><textarea id="note-text" rows="4" maxlength="240" required aria-label="Your note" placeholder="What's a hobby you could talk about for hours?"></textarea><input id="note-name" maxlength="40" autocomplete="name" placeholder="Your name (optional)" aria-label="Your name (optional)"><input class="trap" id="note-web" tabindex="-1" autocomplete="off" aria-hidden="true"><button id="note-send">Stick it up</button></form></div>`;
  const text = $('#note-text'), name = $('#note-name'), send = $('#note-send'), state = $('#note-state'), pins = $('#pins'), store = { get: k => { try { return sessionStorage.getItem(k) || ''; } catch { return ''; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  text.value = store.get('draft.note'); name.value = store.get('draft.name'); text.oninput = () => store.set('draft.note', text.value); name.oninput = () => store.set('draft.name', name.value);
  const list = () => pins.replaceChildren($('#note-form'), ...notes.map(n => { const h = tone(n), d = el('article', { className: 'pin' }, el('p', { textContent: n.text }), el('small', { textContent: `${n.name || 'Anonymous'}, ${ago(n.at)}` })); d.style.setProperty('--tilt', ((h >> 3) % 7 - 3) * .5 + 'deg'); if (n.waiting) d.append(el('small', { textContent: 'Only you can see this until it is approved.' })); return d; }));
  function form() {
    send.disabled = mode === 'wait' || mode === 'down'; state.className = 'state';
    state.textContent = { local: 'For now, your note is saved only in this browser.', shared: 'Anyone who can open this page can read your note.', public: 'Public. Anyone who visits can read it.', down: "The notes didn't load. Refresh to try again." }[mode] || 'Connecting.';
  }
  $('#note-form').onsubmit = async e => {
    e.preventDefault(); const t = text.value.trim(); if (!t || send.disabled || $('#note-web').value) return; send.disabled = true; send.textContent = 'Posting…';
    try { await Notes.add({ text: t, name: name.value.trim(), at: Date.now() }); store.set('draft.note', ''); text.value = ''; form(); pins.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); $('article', pins)?.classList.add('new'); }
    catch (err) { form(); state.className = 'state bad'; state.textContent = err.message === 'link' ? 'Notes can\'t include links. Yours is still here to edit.' : "That didn't stick. Your note is still here, so try again in a minute."; }
    send.textContent = 'Stick it up'; send.disabled = mode === 'wait' || mode === 'down';
  };
  Notes.on((l, m) => { const changed = m !== mode; notes = l; mode = m; list(); if (changed) form(); });
  choose(cur); Notes.boot();
}

/* ---------- about ---------- */
if ($('#portrait')) {
ASCII.picture($('#portrait'), PORTRAIT.split('\n'), calm);
const CV = {
  Experience: [['Aug 2026 – now', 'UX Research Assistant', 'Sago'], ['May 2026 – now', 'Co-founder, Product and Experience Design', 'Seiryoku Zenyo Labs'], ['Mar 2026 – now', 'Product Validation Expert', 'micro1. AI model evaluation'], ['2018 – now', 'Freelance Designer', 'genpugdesign'], ['Apr 2025 – Mar 2026', 'Assistant Packaging Designer', "Haddad Brands. Levi's, Nike, Ralph Lauren, Lacoste"], ['Oct 2024 – Apr 2025', 'Product Research and Design Intern', 'StreamerStakes'], ['Sep 2024 – May 2025', 'Founding Designer', 'Medusa Solutions'], ['May – Aug 2024', 'Product Design Intern, Payments', 'Justworks'], ['Mar – May 2023', 'Graphic Design Fellow', 'One Atmosphere 33, FIT applied arts research lab'], ['Sep 2022 – Feb 2023', 'Graphic Design Intern', 'Think Royln']],
  'Education and awards': [['2022 – 2024', 'BFA, Advertising and Digital Design', 'Fashion Institute of Technology'], ['2020 – 2022', 'AAS, Communication Design', 'Fashion Institute of Technology'], ['Award', 'Creative Conscience Gold', 'LIFECYCLE'], ['Award', 'Scholastic Art and Writing Gold Key', 'Exhibited at the Met']],
};
for (const [t, rows] of Object.entries(CV)) $('#cv').append(el('h2', { textContent: t }), el('ul', {}, ...rows.map(([a, b, c]) => el('li', {}, el('span', { textContent: a }), el('b', { textContent: b }), el('span', { textContent: c })))));
}

/* ---------- small things: clock, dancers, routing ---------- */
/* the three little people from the first version of this site. Each has two poses and swaps between them */
const CREW = [[' \\o\n |\\\n < \\', '  o/\n  |\\\n / >'], [' o)\n (|\n ))', ' (o\n |)\n (('], [' o/\n<X\n/ \\', ' \\o\n X>\n/ \\']];
$$('.crew').forEach(n => n.replaceChildren(...CREW.map(two => el('div', {}, ...two.map(t => el('pre', { textContent: t }))))));
const clock = () => { const t = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).format(new Date()); $$('.now').forEach(n => n.textContent = t); }; clock(); setInterval(clock, 15000);

/* ---------- menu extras and the dot-matrix header ---------- */
const ICON = { work: 'M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z', sandbox: 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10', map: 'M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', about: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.5 3.5-7 8-7s8 2.5 8 7' };
for (const a of $$('.rail > a')) if (!$('svg', a)) a.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[a.dataset.v]}"/></svg>`);
/* the Work dropdown: closed until you open it. Opening a project shows where you are in the list */
const narrow = matchMedia('(max-width: 900px)');
const fold = open => { $('.rail').classList.toggle('unfolded', open); $('#fold').setAttribute('aria-expanded', open); };
$('#fold').onclick = () => fold(!$('.rail').classList.contains('unfolded'));
$('.rail').addEventListener('click', e => { if (narrow.matches && e.target.closest('ul')) fold(false); });
document.addEventListener('pointerdown', e => { if (narrow.matches && !e.target.closest('.rail')) fold(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && narrow.matches && $('.rail').classList.contains('unfolded')) { fold(false); $('#fold').focus(); } });
narrow.addEventListener('change', () => fold(false));
$('#index').append(...PROJECTS.map(p => { const a = el('a', { href: to(p.id) }, el('span', { className: 'who', textContent: short(p) }), p.locked ? nda('NDA') : '', el('span', { textContent: p.status.slice(-4) })); a.dataset.v = p.id; return el('li', {}, a); }));
const prog = () => { const m = document.documentElement; document.body.style.setProperty('--p', Math.min(1, scrollY / Math.max(1, m.scrollHeight - innerHeight))); document.body.classList.toggle('scrolled', scrollY > 6); document.body.classList.toggle('end', scrollY > 6 && m.scrollHeight - innerHeight - scrollY < 170); }; addEventListener('scroll', prog, { passive: true }); prog();

if ($('#dots')) { // the name as a grid of dots that part around the cursor
  const c = $('#dots'), g = c.getContext('2d'); let pts = [], W = 0, H = 0, mx = -999, my = -999, raf = 0, still = 0;
  const lay = () => {
    const r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!r.width) return; W = r.width; H = r.height; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const o = el('canvas', { width: W, height: H }), x = o.getContext('2d', { willReadFrequently: true }), step = W < 600 ? 2.5 : 6; let fs = H * 1.24; x.font = `700 ${fs}px "Space Grotesk", sans-serif`; fs = Math.min(fs, fs * (W - 4) / x.measureText('GENEVIEVE PUGLISSI').width); x.font = `700 ${fs}px "Space Grotesk", sans-serif`; x.textBaseline = 'middle'; x.fillText('GENEVIEVE PUGLISSI', 0, H * .53);
    const px = x.getImageData(0, 0, W | 0, H | 0), w = px.width; pts = []; for (let y = step / 2; y < H; y += step) for (let q = step / 2; q < W; q += step) if (px.data[((y | 0) * w + (q | 0)) * 4 + 3] > 120) pts.push({ x: q, y, dx: 0, dy: 0 }); pts.s = step * .4; still = 0; go();
  };
  const frame = () => {
    raf = 0; g.clearRect(0, 0, W, H); let move = 0;
    for (const p of pts) { const ax = p.x - mx, ay = p.y - my, d = Math.hypot(ax, ay) || 1, k = d < 90 ? Math.pow(1 - d / 90, 2) * 34 : 0; const vx = (ax / d * k - p.dx) * .16, vy = (ay / d * k - p.dy) * .16; p.dx += vx; p.dy += vy; move += Math.abs(vx) + Math.abs(vy); const off = Math.hypot(p.dx, p.dy); g.fillStyle = off > 9 ? '#ff2e7e' : off > 1.5 ? '#2f7bff' : '#0c1530'; g.beginPath(); g.arc(p.x + p.dx, p.y + p.dy, pts.s, 0, 7); g.fill(); }
    still = move < 1 ? still + 1 : 0; if (still < 3) go();
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(frame); };
  if (!calm) { c.onpointermove = e => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; still = 0; go(); }; c.onpointerleave = () => { mx = my = -999; still = 0; go(); }; }
  const ro = new ResizeObserver(lay); ro.observe(c); document.fonts?.load('700 40px "Space Grotesk"').then(lay).catch(() => {});
}

const VIEWS = ['work', 'sandbox', 'map', 'about'];
function route(first) {
  const h = PAGE || location.hash.slice(1), p = ALL.find(x => x.id === h), v = p ? 'project' : VIEWS.includes(h) ? h : 'work';
  if (p) project(p); else $('#toc').replaceChildren();
  // the Index menu keeps the project list and tucks the open project's sections under its name
  const nest = document.body.dataset.menu === 'index', mine = $$('#index a').find(a => a.dataset.v === h);
  if (p?.side) $('.rail > a[data-v=sandbox]').after($('#toc')); else if (p && nest) { mine.after($('#toc')); } else $('#index').after($('#toc'));
  fold(!!p && !p.side && !narrow.matches);
  $('#toc').hidden = !p; $('#toc').classList.toggle('side', !!p?.side); $('#index').hidden = !!p && !nest;
  $$('.view').forEach(s => s.hidden = s.id !== 'v-' + v);
  document.body.dataset.view = v; if (v === 'work') scene?.();
  $$('.rail a').forEach(a => a.dataset.v === (a.closest('#index') ? h : p ? (p.side ? 'sandbox' : 'work') : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (first !== true) scrollTo(0, 0);
}
if (PAGE) { if (PAGE === 'work' && location.hash === '#about') location.replace(FILES.about); } else addEventListener('hashchange', route); // #about is an old link on gen-pug.com
route(true);
