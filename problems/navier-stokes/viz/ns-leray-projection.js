/* The Leray projection on the unit torus. The field is a(x) = sum over eight modes of A_k cos(2 pi k.x + phase_k), which
   is the sum over k and -k of ahat(k) e^{2 pi i k.x}. Each A_k splits into a part along k, which carries all of the
   divergence -2 pi (k.A_k) sin(2 pi k.x + phase_k), and a part across k. The drawn field is a_perp + (1 - sigma) a_par.
   A wave takes only 96 values on the 96 by 96 grid, so its tables come from 96 cosines, and a change of one mode is
   added to the tables as a difference. */
Kit.register('ns-leray-projection', {
  tex: { k: 'k', a: '\\hat a', as: '\\hat a_\\sigma', perp: '\\hat a_\\perp', par: '\\hat a_\\parallel', kdot: 'k\\cdot\\hat a_\\sigma',
    sigma: '\\sigma', x1: 'x_1', x2: 'x_2', ang: '\\angle(k,\\hat a_\\sigma)' },
  init: function (fig) {
    var N = 96, G = N * N, NT = 400, HIST = 16, TAU = 2 * Math.PI, SPEED = 0.03, fmt = Kit.fmt;
    var K = [[2, 1], [1, 0], [0, 1], [1, 1], [1, -1], [-1, 2], [2, -2], [0, 3]];
    var A0 = [[2.1, -0.55], [0.7, 1.5], [1.5, 0.6], [0.9, -1.3], [1.2, 0.5], [1.1, 0.8], [0.8, 0.1], [0.7, -0.6]];
    var PH = [0.4, 1.9, 4.1, 2.8, 5.3, 0.9, 3.4, 1.2];
    var A = A0.map(function (a) { return a.slice(); });
    var cosT = [], sinT = [];
    for (var q = 0; q < 8; q++) {
      var ct = new Float32Array(N), st = new Float32Array(N);
      for (var n = 0; n < N; n++) { ct[n] = Math.cos(TAU * n / N + PH[q]); st[n] = Math.sin(TAU * n / N + PH[q]); }
      cosT.push(ct); sinT.push(st);
    }
    var perpX = new Float32Array(G), perpY = new Float32Array(G), parX = new Float32Array(G), parY = new Float32Array(G), dv = new Float32Array(G);
    var rev = 0;
    /* Add the wave of mode m with amplitude (ax, ay) to the tables. */
    function addMode(m, ax, ay) {
      var kx = K[m][0], ky = K[m][1], c = (kx * ax + ky * ay) / (kx * kx + ky * ky), px = c * kx, py = c * ky, ox = ax - px, oy = ay - py;
      var ct = cosT[m], st = sinT[m], d = -TAU * (kx * ax + ky * ay), g = 0;
      for (var j = 0; j < N; j++) {
        var idx = ((ky * j) % N + N) % N, step = (kx + N) % N;
        for (var i = 0; i < N; i++, g++) {
          var cs = ct[idx];
          perpX[g] += ox * cs; perpY[g] += oy * cs; parX[g] += px * cs; parY[g] += py * cs; dv[g] += d * st[idx];
          idx += step; if (idx >= N) idx -= N;
        }
      }
      rev++;
    }
    for (q = 0; q < 8; q++) addMode(q, A[q][0], A[q][1]);

    var sel = 0;
    var sig = fig.slider({ label: 'Projection', tex: 'sigma', min: 0, max: 1, step: 0.01, value: 0.5 });
    var next = fig.button({ label: 'Next mode', onClick: function () { choose((sel + 1) % 8); } });
    next.title = 'Or tap a dot in the frequency plane';
    var ease = fig.follow(0.5, { tau: 0.12 });

    /* Two squares side by side at every width, because the stage of a phone is wider than it is tall. */
    function sides(w, h) {
      var gap = w < 560 ? 8 : 28, m = w < 560 ? 6 : 14, s = Math.min(h - 2 * m, (w - gap - 2 * m) * 0.54), r = Math.min(h - 2 * m, w - gap - 2 * m - s);
      var x0 = (w - s - gap - r) / 2;
      return { s: s, x0: x0, y0: (h - s) / 2, r: r, rx: x0 + s + gap, ry: (h - r) / 2 };
    }
    var T = fig.plane({ x: [0, 1], y: [0, 1], pad: 0, box: function (w, h) { var L = sides(w, h); return [L.x0, L.y0, L.x0 + L.s, L.y0 + L.s]; } });
    var F = fig.plane({ x: [-3.4, 3.4], y: [-3.4, 3.4], pad: 0, box: function (w, h) { var L = sides(w, h); return [L.rx, L.ry, L.rx + L.r, L.ry + L.r]; } });
    var tip = fig.drag({ plane: F, x: A0[0][0], y: A0[0][1], r: 6, color: 'gold',
      constrain: function (x, y) { var r = Math.hypot(x, y), f = r > 3 ? 3 / r : 1; return [x * f, y * f]; },
      onDrag: function (x, y) { addMode(sel, x - A[sel][0], y - A[sel][1]); A[sel][0] = x; A[sel][1] = y; } });
    function choose(m) { sel = m; tip.x = A[m][0]; tip.y = A[m][1]; }
    function nearest(x, y) {
      var b = -1, bd = 0.45;
      for (var m = 0; m < 8; m++) { var d = Math.hypot(K[m][0] - x, K[m][1] - y); if (d < bd) { bd = d; b = m; } }
      return b;
    }
    var hov = fig.probe({ plane: F, crosshair: false, marker: false, pick: function (x, y) { var m = nearest(x, y); if (m >= 0) choose(m); } });
    fig.onReset = function () {
      for (var m = 0; m < 8; m++) { addMode(m, A0[m][0] - A[m][0], A0[m][1] - A[m][1]); A[m][0] = A0[m][0]; A[m][1] = A0[m][1]; }
      choose(0); seed();
    };

    /* Tracers: a ring buffer of past positions each. A tracer lives 2 to 6 seconds, so the wells never swallow them all. */
    var X = new Float32Array(NT * HIST), Y = new Float32Array(NT * HIST), len = new Int16Array(NT), life = new Float32Array(NT), head = 0, acc = 0, rng = 7;
    function rnd() { rng = (rng * 16807) % 2147483647; return rng / 2147483647; }
    function seed() {
      for (var i = 0; i < NT; i++) { X[i * HIST + head] = rnd(); Y[i * HIST + head] = rnd(); len[i] = 1; life[i] = 6 * rnd(); }
      for (var s = 0; s < 40; s++) step(0.03, ease.value, true);
    }
    function step(dt, sg, push) {
      var h0 = head, h1 = push ? (head + 1) % HIST : head, r = 1 - sg;
      for (var i = 0; i < NT; i++) {
        var o = i * HIST, x = X[o + h0], y = Y[o + h0];
        life[i] -= dt;
        if (life[i] < 0) { X[o + h1] = rnd(); Y[o + h1] = rnd(); len[i] = 1; life[i] = 2 + 4 * rnd(); continue; }
        var fx = x * N, fy = y * N, ix = fx | 0, iy = fy | 0, u = fx - ix, v = fy - iy;
        ix %= N; iy %= N;
        var jx = (ix + 1) % N, jy = (iy + 1) % N, a = iy * N + ix, b = iy * N + jx, c = jy * N + ix, d = jy * N + jx;
        var wa = (1 - u) * (1 - v), wb = u * (1 - v), wc = (1 - u) * v, wd = u * v;
        var vx = wa * (perpX[a] + r * parX[a]) + wb * (perpX[b] + r * parX[b]) + wc * (perpX[c] + r * parX[c]) + wd * (perpX[d] + r * parX[d]);
        var vy = wa * (perpY[a] + r * parY[a]) + wb * (perpY[b] + r * parY[b]) + wc * (perpY[c] + r * parY[c]) + wd * (perpY[d] + r * parY[d]);
        x += SPEED * vx * dt; y += SPEED * vy * dt;
        X[o + h1] = x - Math.floor(x); Y[o + h1] = y - Math.floor(y);
        if (push && len[i] < HIST) len[i]++;
      }
      head = h1;
    }
    seed();

    var cv = null, cctx = null, img = null, key = '', stillKey = '';
    fig.onRelease = function () { cv = null; key = ''; };
    function hex(c) { var v = parseInt(c.slice(1), 16); return [v >> 16, (v >> 8) & 255, v & 255]; }
    function divergence(sg) {
      if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = N; cctx = cv.getContext('2d'); img = cctx.createImageData(N, N); }
      var k = sg.toFixed(3) + '|' + rev + '|' + fig.c.red;
      if (k === key) return;
      key = k;
      var R = hex(fig.c.red), B = hex(fig.c.blue), D = img.data, amp = (1 - sg) / 38;
      for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
        var v = dv[j * N + i] * amp, c = v > 0 ? R : B, o = 4 * ((N - 1 - j) * N + i);
        D[o] = c[0]; D[o + 1] = c[1]; D[o + 2] = c[2]; D[o + 3] = 175 * (1 - Math.exp(-1.5 * Math.abs(v)));
      }
      cctx.putImageData(img, 0, 0);
    }
    fig.animate();

    return function draw() {
      var ctx = fig.ctx, sg = ease.to(sig.value).value, b = T.box, narrow = fig.w < 560, i, h;
      if (Kit.reducedMotion) { var sk = sg + '|' + rev; if (sk !== stillKey) { stillKey = sk; seed(); } }
      else if (fig.dt > 0) { acc += fig.dt; var push = acc >= 0.028; if (push) acc = 0; step(fig.dt, sg, push); }

      // Layer 1: the divergence. Layer 2: tapered streaks, four strokes from tail to head.
      divergence(sg);
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(cv, b.l, b.t, b.w, b.h);
      var BANDS = 4, per = HIST / BANDS;
      for (var bd = BANDS - 1; bd >= 0; bd--) {
        ctx.beginPath();
        for (i = 0; i < NT; i++) {
          var o = i * HIST, n = Math.min(len[i] - 1, (bd + 1) * per), from = bd * per;
          if (n <= from) continue;
          h = (head - from + 2 * HIST) % HIST;
          var x = X[o + h], y = Y[o + h];
          ctx.moveTo(b.l + x * b.w, b.b - y * b.h);
          for (var s = from + 1; s <= n; s++) {
            h = (head - s + 2 * HIST) % HIST;
            var x2 = X[o + h], y2 = Y[o + h];
            if (Math.abs(x2 - x) > 0.5 || Math.abs(y2 - y) > 0.5) ctx.moveTo(b.l + x2 * b.w, b.b - y2 * b.h); else ctx.lineTo(b.l + x2 * b.w, b.b - y2 * b.h);
            x = x2; y = y2;
          }
        }
        fig.stroke({ color: 'gold', width: (narrow ? 1.5 : 2.1) - 0.42 * bd, alpha: [0.95, 0.62, 0.34, 0.15][bd] });
        ctx.stroke();
      }
      fig.rect(b.l, b.t, b.w, b.h, { color: 'muted', width: 1, alpha: 0.6 });
      fig.label('x1', b.r - 6, b.b - 5, { anchor: 'se', color: 'muted', size: 13 });
      fig.label('x2', b.l + 6, b.t + 5, { anchor: 'nw', color: 'muted', size: 13 });

      // The frequency plane: the integer lattice, the eight modes, and the chosen one with its split.
      var f = F.box, u = f.w / 6.8, ox = F.X(0), oy = F.Y(0), m;
      ctx.beginPath();
      for (i = -3; i <= 3; i++) for (var j = -3; j <= 3; j++) { ctx.moveTo(F.X(i) + 1.3, F.Y(j)); ctx.arc(F.X(i), F.Y(j), 1.3, 0, TAU); }
      ctx.fillStyle = fig.color('muted', 0.55); ctx.fill();
      fig.line(f.l, oy, f.r, oy, { color: 'muted', width: 1, alpha: 0.3 });
      fig.line(ox, f.t, ox, f.b, { color: 'muted', width: 1, alpha: 0.3 });
      var over = hov.active ? nearest(hov.x, hov.y) : -1;
      for (m = 0; m < 8; m++) fig.circle(F.X(K[m][0]), F.Y(K[m][1]), m === over ? 7 : 4.5, { fill: m === sel ? 'violet' : 'stage', ring: 'violet', ringWidth: 1.6 });
      var kx = K[sel][0], ky = K[sel][1], kn = Math.hypot(kx, ky), ex = kx / kn, ey = ky / kn, ax = A[sel][0], ay = A[sel][1];
      var pr = ax * ex + ay * ey, px = pr * ex, py = pr * ey, qx = ax - px, qy = ay - py, rx = qx + (1 - sg) * px, ry = qy + (1 - sg) * py;
      // the line across k, where the projection lands
      F.segment(-5 * ey, 5 * ex, 5 * ey, -5 * ex, { color: 'gold', width: 1.2, dash: [2, 5], alpha: 0.75 });
      fig.arrow(ox, oy, F.X(kx), F.Y(ky), { color: 'violet', width: 2.6, head: 11 });
      // the removed part, from the projected tip to the full one
      F.segment(ax, ay, qx, qy, { color: 'red', width: 1.5, dash: [5, 4], alpha: 0.9 });
      if (Math.abs(pr) * u > 8) fig.arrow(ox, oy, F.X(px), F.Y(py), { color: 'red', width: 1.6, head: 7, alpha: 0.85 });
      if (Math.hypot(qx, qy) * u > 8) fig.arrow(ox, oy, F.X(qx), F.Y(qy), { color: 'gold', width: 1.4, head: 7, alpha: 0.7 });
      fig.line(ox, oy, F.X(ax), F.Y(ay), { color: 'gold', width: 1.4, alpha: 0.5 });
      fig.line(ox, oy, F.X(rx), F.Y(ry), { color: 'gold', width: 9, alpha: 0.16 });
      fig.arrow(ox, oy, F.X(rx), F.Y(ry), { color: 'gold', width: 3.6, head: 13 });
      // the right angle appears as sigma reaches 1
      var side = qx * ey - qy * ex > 0 ? 1 : -1, ra = Math.pow(sg, 6), c = 0.32;
      if (ra > 0.02) F.path([[c * ex, c * ey], [c * (ex + side * ey), c * (ey - side * ex)], [c * side * ey, -c * side * ex]], { color: 'fg', width: 1.5, alpha: ra });
      var ls = narrow ? 13 : 16;
      function tag(id, x, y, col, d) { var r = Math.hypot(x, y) || 1; fig.label(id, F.X(x) + d * x / r, F.Y(y) - d * y / r, { color: col, size: ls }); }
      tag('k', kx, ky, 'violet', 16);
      tag('a', ax, ay, 'gold', 18);
      if (!narrow && Math.hypot(qx, qy) * u > 40) fig.label('perp', F.X(qx * 0.62) - side * 15 * ex, F.Y(qy * 0.62) + side * 15 * ey, { color: 'gold', size: 14 });
      if (!narrow && Math.abs(pr) * u > 40) fig.label('par', F.X(px * 0.6) - side * 16 * ey, F.Y(py * 0.6) - side * 16 * ex, { color: 'red', size: 14 });
      var rl = Math.hypot(rx, ry), ang = rl > 1e-6 ? Math.acos(Kit.clamp((rx * ex + ry * ey) / rl, -1, 1)) * 180 / Math.PI : NaN;
      fig.panel([[{ tex: 'ang' }, ang === ang ? fmt(ang, 1) + '°' : '-', 'gold'], [{ tex: 'kdot' }, fmt(pr * kn * (1 - sg), 2), 'red']], { plane: F, at: 'sw', margin: 0, alpha: 0.8 });
    };
  }
});
