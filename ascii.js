'use strict';
/* Two pieces of ASCII: a snow leopard breaking up into characters (landing page) and a picture that parts around the cursor (about page). */
window.ASCII = (() => {
  const mono = '"IBM Plex Mono", ui-monospace, monospace', dpr = () => Math.min(2, devicePixelRatio || 1);
  /* a snow leopard at a gallop, in stop motion. The head is solid dots; toward the tail the body breaks up into characters, and characters burst off it
     with every stride. Measurements are in meters with the ground at y = 0. Each pose is worked out the first time it is needed */
  function leopard(c, place) { // place(x, y) is told where the top of the cat is, pose by pose
    const g = c.getContext('2d'), SIZES = 10, POSES = 12, HOLD = .09, TAU = Math.PI * 2, INK = ['#0a2a7a', '#3d63c4', '#1f6bff', '#ff2e7e'], GLYPHS = '#%*+x=/<>:', BITS = 340, LIFE = 15;
    const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }, mix = (a, b, t) => a + (b - a) * t, soft = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    const bend = (a, b, l1, l2, side) => { const dx = b[0] - a[0], dy = b[1] - a[1], D = Math.hypot(dx, dy) || .001, d = Math.min(l1 + l2 - .002, D), x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)) * side, ux = dx / D, uy = dy / D; return [a[0] + ux * x - uy * h, a[1] + uy * x + ux * h]; };
    // where each paw is, every eighth of a stride, measured from the hip or shoulder. 0 is full stretch, .5 is all four paws gathered under the body
    const HIND = [[-.56, -.2], [-.46, -.27], [-.18, -.24], [.18, -.2], [.42, -.1], [.3, 0], [.02, 0], [-.32, 0]], FORE = [[.58, -.3], [.42, -.04], [.14, 0], [-.16, 0], [-.4, -.08], [-.32, -.2], [-.02, -.24], [.36, -.32]];
    const key = (K, p) => { p = ((p % 1) + 1) % 1 * 8; const i = Math.floor(p), f = p - i, k = n => K[(i + n + 8) % 8]; return [0, 1].map(m => { const a = k(-1)[m], b = k(0)[m], d = k(1)[m], e = k(2)[m], v = b + .5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); return m ? Math.min(0, v) : v; }); };
    const BODY = 0, LEG = 1, HEAD = 2, TAIL = 3;
    const build = p => {
      const out = [], add = (a, b, r1, r2, z, far, part) => out.push([a[0], a[1], b[0], b[1], r1, r2, z, far, part]), open = Math.cos(TAU * p), rise = .045 * Math.cos(TAU * 2 * p), tip = .035 * Math.sin(TAU * p);
      const rump = [mix(-.3, -.5, (open + 1) / 2), -.56 - rise + tip], chest = [mix(.24, .36, (open + 1) / 2), -.57 - rise - tip], mid = [(rump[0] + chest[0]) / 2, (rump[1] + chest[1]) / 2 - .05 + .07 * open], neck = [chest[0] + .2, chest[1] - .1 + .02 * open], skull = [neck[0] + .15, neck[1] - .05 + .03 * open];
      const up = (a, b, l, turn) => { const dx = a[0] - b[0], dy = a[1] - b[1], d = Math.hypot(dx, dy) || 1, s = Math.sin(turn), k = Math.cos(turn); return [b[0] + (dx * k - dy * s) / d * l, b[1] + (dx * s + dy * k) / d * l]; };
      for (const far of [1, 0]) {
        const z = far ? -.12 : .1, q = p - far * .07, hip = [rump[0] + .03, rump[1] + .03], blade = [chest[0] + .02, chest[1] + .05], h = key(HIND, q), f = key(FORE, q), toe = [hip[0] + h[0], h[1] - .035], hock = up(hip, toe, .16, -.5), knee = bend(hip, hock, .25, .24, -1), paw = [blade[0] + f[0], f[1] - .035], wrist = up(blade, paw, .07, -.12), elbow = bend(blade, wrist, .235, .235, 1);
        add(hip, knee, .125, .062, z, far, LEG); add(knee, hock, .056, .03, z, far, LEG); add(hock, toe, .029, .029, z, far, LEG); add(toe, [toe[0] + .05, toe[1] + .004], .034, .027, z, far, LEG);
        add(blade, elbow, .1, .046, z, far, LEG); add(elbow, wrist, .043, .03, z, far, LEG); add(wrist, paw, .03, .03, z, far, LEG); add(paw, [paw[0] + .05, paw[1] + .004], .034, .027, z, far, LEG);
      }
      add(rump, mid, .13, .1, 0, 0, BODY); add(mid, chest, .1, .14, 0, 0, BODY); add(chest, neck, .125, .078, .01, 0, BODY); add(neck, skull, .078, .08, .03, 0, BODY);
      add(skull, [skull[0] + .035, skull[1]], .102, .09, .07, 0, HEAD); add([skull[0] + .07, skull[1] + .034], [skull[0] + .112, skull[1] + .036], .06, .047, .085, 0, HEAD); add([skull[0] - .03, skull[1] - .09], [skull[0] - .06, skull[1] - .128], .036, .026, .12, 0, HEAD); add([skull[0] + .04, skull[1] - .09], [skull[0] + .025, skull[1] - .122], .028, .02, 0, 1, HEAD);
      let a = [rump[0] - .1, rump[1] - .03]; for (let i = 0; i < 11; i++) { const w = 3.02 + .42 * Math.sin(TAU * p - i * .5) * Math.min(1, .3 + i / 6), b = [a[0] + Math.cos(w) * .092, a[1] + Math.sin(w) * .092]; add(a, b, .05, i === 10 ? .042 : .052, -.03, 0, TAIL); a = b; }
      out.skull = skull; return out;
    };
    let W = 0, H = 0, k = 1, S = 0, d = 0, X0 = 0, Y0 = 0, tw = 0, gw = 0, cache = [], dots = [], type = [], mx = -999, my = -999, pull = 0, want = 0, shown = -1, rush = 0, sparks = [], box = [0, 0, 0, 0];
    const sheet = (n, w, col, each) => { const a = document.createElement('canvas'); a.width = w * n; a.height = w; const x = a.getContext('2d'); x.fillStyle = col; for (let i = 0; i < n; i++) each(x, i); return a; };
    const lay = () => {
      W = c.clientWidth; H = c.clientHeight; if (!W) return; k = dpr(); c.width = Math.round(W * k); c.height = Math.round(H * k); S = Math.min(H * .7, W / 2.7); d = Math.max(2.4, S * .0172); X0 = W / 2 + S * .12; Y0 = H / 2 + S * .4; cache = []; shown = -1; tw = Math.ceil(d * k) + 2; const F = Math.max(8, d * 2.4); gw = Math.ceil(F * 1.5 * k);
      dots = INK.map(col => sheet(SIZES, tw, col, (x, i) => { x.beginPath(); x.arc((i + .5) * tw, tw / 2, d * k * (.16 + .34 * i / (SIZES - 1)), 0, 7); x.fill(); }));
      type = INK.map(col => sheet(GLYPHS.length, gw, col, (x, i) => { x.font = `600 ${F * k}px ${mono}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(GLYPHS[i], (i + .5) * gw, gw / 2); }));
    };
    const pose = n => cache[n] ||= (() => { // each cell: x, y in meters, dot size, ink
      const L = build(n / POSES), cells = [], u = d / S, e = [L.skull[0] + .076, L.skull[1] - .016];
      for (let r = -Math.ceil(1 / u); r <= 0; r++) for (let q = -Math.ceil(1.75 / u); q <= Math.ceil(1.05 / u); q++) {
        const x = q * u, y = r * u; let top = -9, m0 = null, nx0 = 0, ny0 = 0, nz0 = 0;
        for (const l of L) { const dx = l[2] - l[0], dy = l[3] - l[1], t = Math.max(0, Math.min(1, ((x - l[0]) * dx + (y - l[1]) * dy) / (dx * dx + dy * dy || 1))), R = l[4] + (l[5] - l[4]) * t, nx = (x - l[0] - dx * t) / R, ny = (y - l[1] - dy * t) / R, m = nx * nx + ny * ny; if (m < 1) { const nz = Math.sqrt(1 - m), h = l[6] + nz * R; if (h > top) { top = h; m0 = l; nx0 = nx; ny0 = ny; nz0 = nz; } } }
        if (!m0) continue;
        const far = m0[7]; let den = .2 + .75 * (1 - Math.max(0, nx0 * .4 - ny0 * .6 + nz0 * .7)), ink = far ? 1 : 0;
        if (m0[8] === BODY || m0[8] === LEG && nz0 > .5 && !far) { const gx = Math.round((x - L[0][0]) / .15), gy = Math.round((y + 3) / .13 - (gx & 1) * .5), z = gx * 13.7 + gy * 71.3; if (Math.hypot(x - L[0][0] - (gx + (hash(z) - .5) * .4) * .15, y + 3 - (gy + (gx & 1) * .5 + (hash(z + 5) - .5) * .4) * .13) < .036) den += .6; } // loose spots
        if (m0[8] === HEAD && Math.hypot(x - e[0], y - e[1]) < u * .75) { ink = 3; den = 1; }
        cells.push(x, y, Math.max(0, Math.min(SIZES - 1, Math.round(den * SIZES) - 1)), ink);
      }
      const ys = cells.filter((_, i) => i % 4 === 1), xs = cells.filter((_, i) => i % 4 === 0); cells.box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; cells.head = [L.skull[0], L.skull[1] - .15]; return cells;
    })();
    const draw = t => { // t in seconds. Between poses only the cursor and a click's sparks move anything
      const tick = Math.floor(t / HOLD); if (!W || tick === shown && Math.abs(want - pull) < .01 && pull < .02 && !sparks.length) return; const turned = tick !== shown; shown = tick; g.clearRect(0, 0, c.width, c.height); pull += (want - pull) * .25; const R = S * .36;
      const put = (set, w, i, x, y, ink) => { if (pull > .02) { const dx = x - mx, dy = y - my, l = Math.hypot(dx, dy) || 1; if (l < R) { const f = (1 - l / R) ** 2 * R * .8 * pull; x += dx / l * f; y += dy / l * f; ink = f > R * .3 ? 3 : f > 3 ? 2 : ink; } } g.drawImage(set[ink], i * w, 0, w, w, Math.round(x * k - w / 2), Math.round(y * k - w / 2), w, w); };
      const at = n => pose((n % POSES + POSES) % POSES), P = at(tick); if (turned) { box = [X0 + P.box[0] * S, Y0 + P.box[1] * S, X0 + P.box[2] * S, Y0 + P.box[3] * S]; place?.(Math.round(X0 + P.head[0] * S), Math.round(Y0 + P.head[1] * S - 8)); }
      for (let a = 0; a < P.length; a += 4) { // the further back, the more of the body has come loose
        const x = P[a], y = P[a + 1], loose = .92 * soft(.2, -1, x), q = Math.round(x * S / d), r = Math.round(y * S / d), z = hash(q * 3.1 + r * 7.7 + (tick >> 1) * .37);
        if (z > loose) put(dots, tw, P[a + 2], X0 + x * S, Y0 + y * S, P[a + 3]); else if (!(q % 2) && !(r % 2)) put(type, gw, Math.floor(hash(q * 5.3 + r * 2.9 + (tick >> 1)) * GLYPHS.length), X0 + x * S, Y0 + y * S, P[a + 3]);
      }
      for (let j = 0; j < BITS; j++) { // the burst: each character leaves the body on a push-off, flies outward, and the wind takes it
        const life = LIFE * (.6 + hash(j) * .8) | 0, cycle = Math.floor((tick + hash(j + 40) * life) / life), age = tick + Math.floor(hash(j + 40) * life) - cycle * life, seed = j * 7.13 + cycle * 3.77; if (age < 0) continue;
        const B = at(tick - age), n = Math.floor(hash(seed) * B.length / 4) * 4, x = B[n], y = B[n + 1], a = age * HOLD, kick = .75 + .6 * Math.max(0, Math.cos(TAU * ((tick - age) / POSES - .92))), dx = x + .1, dy = y + .5, l = Math.hypot(dx, dy) || 1, go = (1 - Math.exp(-2 * a)) / 2, vx = dx / l * .9 * kick * hash(seed + 1) - .75 - .5 * hash(seed + 3), vy = (dy / l * 1.15 + (hash(seed + 2) - .5) * 1.1) * kick;
        g.globalAlpha = Math.min(1, 1.5 * (1 - age / life)); put(type, gw, Math.floor(hash(seed + 4 + (age >> 1)) * GLYPHS.length), X0 + (x + vx * go) * S, Y0 + (y + vy * go) * S, hash(seed + 5) > .93 ? 3 : hash(seed + 6) > .6 ? 2 : 0);
      }
      const now = performance.now(); sparks = sparks.filter(s => now - s.t < s.life);
      for (const s of sparks) { const a = (now - s.t) / 1000, far = (1 - Math.exp(-3.4 * a)) / 3.4; g.globalAlpha = Math.min(1, 1.7 * (1 - (now - s.t) / s.life)); put(type, gw, (s.n + (a * 9 | 0)) % GLYPHS.length, s.x + s.vx * far, s.y + s.vy * far, s.ink); }
      g.globalAlpha = 1;
    };
    // a click: a small ring of characters bursts out, and the cat speeds up for a few seconds. More clicks add up, to a limit
    const burst = from => {
      if (!W) return; const P = pose((shown % POSES + POSES) % POSES), t = performance.now(), [cx, cy] = from || [(box[0] * .4 + box[2] * .6), (box[1] + box[3]) / 2]; rush = Math.min(2.6, rush + 1.3);
      for (let i = 0; i < 90; i++) { const n = Math.floor(Math.random() * P.length / 4) * 4, near = from && i < 45, x = near ? cx : X0 + P[n] * S, y = near ? cy : Y0 + P[n + 1] * S, w = near ? Math.random() * TAU : Math.atan2(y - cy, x - cx) + (Math.random() - .5) * .7, v = S * (1.3 + Math.random() * 2.4); sparks.push({ t, life: 500 + Math.random() * 650, x, y, vx: Math.cos(w) * v, vy: Math.sin(w) * v, n: Math.random() * GLYPHS.length | 0, ink: Math.random() < .34 ? 3 : Math.random() < .5 ? 2 : 0 }); }
      sparks = sparks.slice(-360);
    };
    const pace = dt => { rush *= Math.exp(-dt / 2.4); return 1 + rush; }, hit = (x, y) => x > box[0] - 6 && x < box[2] + 6 && y > box[1] - 6 && y < box[3] + 6;
    c.onpointermove = e => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; want = 1; }; c.onpointerleave = c.onpointercancel = () => { want = 0; };
    return { lay, draw, burst, pace, hit };
  }
  // a picture made of characters. They part around the cursor the way the dots in the header do, then drift home
  function picture(c, rows, calm) {
    const g = c.getContext('2d'); let pts = [], mx = -999, my = -999, raf = 0, still = 0, W = 0, H = 0, size = 0;
    const lay = () => {
      W = c.clientWidth; H = c.clientHeight; if (!W) return; c.width = W * dpr(); c.height = H * dpr(); g.setTransform(dpr(), 0, 0, dpr(), 0, 0); const sx = W / rows[0].length, sy = H / rows.length; size = sy * 1.42; pts = [];
      rows.forEach((l, r) => [...l].forEach((ch, q) => { if (ch !== ' ') pts.push({ ch, a: '.:'.includes(ch) ? .7 : 1, x: (q + .5) * sx, y: (r + .5) * sy, dx: 0, dy: 0 }); })); still = 0; go();
    };
    const frame = () => {
      raf = 0; g.clearRect(0, 0, W, H); g.font = `600 ${size}px ${mono}`; g.textAlign = 'center'; g.textBaseline = 'middle'; let move = 0;
      for (const p of pts) { const ax = p.x - mx, ay = p.y - my, d = Math.hypot(ax, ay) || 1, k = d < 95 ? Math.pow(1 - d / 95, 2) * 62 : 0, vx = (ax / d * k - p.dx) * .14, vy = (ay / d * k - p.dy) * .14; p.dx += vx; p.dy += vy; move += Math.abs(vx) + Math.abs(vy); const off = Math.hypot(p.dx, p.dy); g.fillStyle = off > 14 ? '#ff2e7e' : off > 2 ? '#1f6bff' : `rgba(10,42,122,${p.a})`; g.fillText(p.ch, p.x + p.dx, p.y + p.dy); }
      still = move < 1 ? still + 1 : 0; if (still < 3) go();
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(frame); };
    if (!calm) { c.onpointermove = e => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; still = 0; go(); }; c.onpointerleave = c.onpointercancel = () => { mx = my = -999; still = 0; go(); }; }
    new ResizeObserver(lay).observe(c); document.fonts?.load(`600 12px "IBM Plex Mono"`).then(lay).catch(() => {});
  }
  return { picture, leopard };
})();
