/* Tuned trajectories of a toy map, a schematic for SU(3). One step sends u = 1/g^2 to u - 2 b0 log b and w to
   w / b^2 + 0.3 / u^2. A lattice with N steps to go starts at height 1 and u = 1 + 2 b0 N log b, so every path lands on
   the violet line u = 1. The small panel at the left magnifies the landing heights for N = 2 to 12. */
Kit.register('ym-rg-trajectory', {
  tex: { u: '1/g^2', w: 'w', bar: '\\bar\\beta', N: 'N', b: 'b_k' },
  init: function (fig) {
    var TWO_B0 = 33 / (24 * Math.PI * Math.PI), BAR = 1, GAMMA = 0.3, NMAX = 12;
    function cost(b) { return TWO_B0 * Math.log(b); }
    function path(b, N, u) {
      var p = [[u, 1]], w = 1, c = cost(b);
      for (var k = 0; k < N; k++) { w = w / (b * b) + GAMMA / (u * u); u -= c; p.push([u, w]); }
      return p;
    }
    function tuned(b, N) { return BAR + N * cost(b); }
    function family(b) {
      var f = { paths: {}, land: [], limit: 0 };
      for (var N = 2; N <= NMAX; N++) { f.paths[N] = path(b, N, tuned(b, N)); f.land[N] = f.paths[N][N][1]; }
      f.limit = path(b, 40, tuned(b, 40))[40][1];
      return f;
    }
    var fam = { 3: family(3), 5: family(5) };
    if (Math.abs(cost(3) - 0.1531) > 5e-5) console.error('ym-rg-trajectory: step ' + cost(3));
    if (Math.abs(fam[3].land[4] - 0.24723) > 5e-6) console.error('ym-rg-trajectory: landing at N = 4 is ' + fam[3].land[4]);
    for (var n = 2; n <= 10; n++) {
      var l = fam[3].land, ratio = (l[n + 2] - l[n + 1]) / (l[n + 1] - l[n]);
      if (!(Math.abs(ratio) < 0.12)) console.error('ym-rg-trajectory: difference ratio ' + ratio + ' at N = ' + n);
    }

    var count = fig.slider({ label: 'Steps', tex: 'N', min: 2, max: NMAX, step: 1, value: 6, onInput: function (v) { off = 0; run.set(1); } });
    var block = fig.select({ label: 'Block factor', options: [['3', '3'], ['5', '5']], value: '3', onInput: function () { off = 0; } });
    var run = fig.player({ label: 'Coarsening', duration: 4, value: 1, autoplay: false, format: function (u) { return 'k = ' + Math.floor(u * count.value + 1e-6); } });
    var off = 0;                                      // how far the start is from its tuned value
    var side = function (w) { return w < 640 ? Math.round(0.33 * w) : Math.round(0.29 * w); };
    var P = fig.plane({ x: [0.62, 3.2], y: [0, 1.08], pad: { t: 12, r: 18, b: 32, l: 14 }, box: function (w, h) { return [side(w), 0, w, h]; } });
    var I = fig.plane({ x: [1.3, 12.7], y: [0, 1], pad: { t: 30, r: 8, b: 32, l: 14 }, box: function (w, h) { return [0, h * 0.12, side(w), h]; } });
    var right = fig.follow(tuned(3, NMAX) + 0.38, { tau: 0.15 }), start = fig.follow(tuned(3, 6), { tau: 0.1 });
    var handle = fig.drag({ plane: P, x: tuned(3, 6), y: 1, r: 8, color: 'blue',
      constrain: function (x) {
        var t = tuned(Number(block.value), count.value);
        off = Kit.clamp(x - t, -0.3, 0.34);
        if (Math.abs(off) < 0.025) off = 0;
        return [t + off, 1];
      } });
    fig.onReset = function () { off = 0; };

    /* A path up to position s, measured in steps. */
    function trail(p, s, style) {
      var ctx = fig.ctx, k = Math.floor(s), f = s - k;
      ctx.beginPath(); ctx.moveTo(P.X(p[0][0]), P.Y(p[0][1]));
      for (var i = 1; i <= k && i < p.length; i++) ctx.lineTo(P.X(p[i][0]), P.Y(p[i][1]));
      var tip = p[Math.min(k, p.length - 1)];
      if (f > 0 && k + 1 < p.length) { tip = [Kit.lerp(p[k][0], p[k + 1][0], f), Kit.lerp(p[k][1], p[k + 1][1], f)]; ctx.lineTo(P.X(tip[0]), P.Y(tip[1])); }
      fig.stroke(style); ctx.stroke(); ctx.setLineDash([]);
      return tip;
    }

    return function draw() {
      var b = Number(block.value), N = count.value, F = fam[b], ctx = fig.ctx, phone = fig.w < 640, i, k;
      P.view.x1 = right.to(tuned(b, NMAX) + 0.38).value; P.update();
      var u0 = tuned(b, N) + off;
      if (fig.activeDrag === handle) start.set(u0);
      handle.x = start.to(u0).value;
      var hit = off === 0, bx = P.box, xb = P.X(BAR), p = path(b, N, handle.x);

      P.axes({ edge: true, y: false, xStep: phone ? 1 : 0.5 });
      fig.label('u', bx.r, bx.b - 5, { anchor: 'se', size: 14, color: 'muted' });
      fig.line(xb, bx.t, xb, bx.b, { color: 'violet', width: 8, alpha: 0.14 });
      fig.line(xb, bx.t, xb, bx.b, { color: 'violet', width: 2.5 });
      fig.label('bar', xb, bx.t, { anchor: 'nw', dx: 7, dy: -4, size: 15, color: 'violet' });

      // the family, dim, then the chosen path
      for (i = 2; i <= NMAX; i++) {
        trail(F.paths[i], i, { color: 'blue', width: 1.25, alpha: i === N && hit ? 0 : 0.26 });
        fig.circle(P.X(F.paths[i][0][0]), P.Y(1), 2.6, { fill: 'blue', alpha: 0.4 });
      }
      var s0 = run.value * N, kk = Math.floor(s0), s = Math.min(N, kk + Kit.ease.inOutCubic(s0 - kk));
      if (s < N) trail(p, N, { color: 'blue', width: 1.25, alpha: 0.35, dash: [2, 4] });
      var cut = hit ? s : Math.min(s, N - 1);
      trail(p, cut, { color: 'blue', width: 7, alpha: 0.16 });
      var tip = trail(p, cut, { color: 'blue', width: 2.6 });
      if (!hit && s > N - 1) {
        var f = s - (N - 1), q = p[N - 1], e = p[N];
        tip = [Kit.lerp(q[0], e[0], f), Kit.lerp(q[1], e[1], f)];
        fig.line(P.X(q[0]), P.Y(q[1]), P.X(tip[0]), P.Y(tip[1]), { color: 'red', width: 2.6, dash: [5, 4] });
      }
      for (k = 1; k <= Math.min(N, s); k++) if (k < N) fig.circle(P.X(p[k][0]), P.Y(p[k][1]), phone ? 3 : 4, { fill: 'blue', ring: 'stage', ringWidth: 1.5 });
      var done = s >= N, X = P.X(tip[0]), Y = P.Y(tip[1]);
      if (!done) fig.circle(X, Y, 6, { fill: 'blue', ring: 'stage', ringWidth: 2 });
      else if (hit) fig.circle(X, Y, 6, { fill: 'teal', ring: 'stage', ringWidth: 2 });
      else {
        fig.circle(X, Y, 6, { fill: 'stage', ring: 'red', ringWidth: 2.4 });
        fig.line(X, Y + 13, xb, Y + 13, { color: 'red', width: 1.25 });
        fig.line(X, Y + 9, X, Y + 17, { color: 'red', width: 1.25 });
      }

      // the magnifier: landing heights against N, in a window that holds the largest difference
      var hi = F.land[2], lo = F.limit, m = (hi - lo) * 0.35, ib = I.box;
      I.view.y0 = lo - m; I.view.y1 = hi + m; I.update();
      var yl = P.Y(lo - m), yh = P.Y(hi + m), o = I.outer, top = ib.t - 6, xe = xb - 9;
      ctx.beginPath(); ctx.moveTo(ib.r, top); ctx.lineTo(xe, yh); ctx.lineTo(xe, yl); ctx.lineTo(ib.r, ib.b); ctx.closePath();
      ctx.fillStyle = fig.color('teal', 0.07); ctx.fill();
      fig.line(ib.r, top, xe, yh, { color: 'muted', width: 1, alpha: 0.5 }); fig.line(ib.r, ib.b, xe, yl, { color: 'muted', width: 1, alpha: 0.5 });
      fig.rect(xe, yh, 18, Math.max(3, yl - yh), { color: 'muted', width: 1 });
      fig.rect(ib.l, top, ib.w, ib.b - top, { fill: 'stage' });
      fig.rect(ib.l, top, ib.w, ib.b - top, { color: 'muted', width: 1, alpha: 0.7 });
      fig.line(ib.l, I.Y(lo), ib.r, I.Y(lo), { color: 'teal', width: 2 });
      for (i = 2; i <= NMAX; i++) {
        var on = i === N && hit && done;
        fig.line(I.X(i), I.Y(F.land[i]), I.X(i), I.Y(lo), { color: 'teal', width: 1.25, alpha: 0.6 });
        fig.circle(I.X(i), I.Y(F.land[i]), on ? 6 : phone ? 2.8 : 3.6, { fill: 'teal', alpha: on ? 1 : 0.6, ring: 'stage', ringWidth: 1.5 });
        if (i === 2 || i === 7 || i === 12) fig.text(String(i), I.X(i), ib.b + 16, { color: 'muted', size: 11.5, align: 'center' });
      }
      fig.label('N', (I.X(7) + I.X(12)) / 2, ib.b + 12, { anchor: 'c', size: 13, color: 'muted' });
      fig.text(Kit.fmt(lo, 4), ib.r - 6, I.Y(lo) + 14, { color: 'teal', size: phone ? 11 : 12, mono: true, align: 'right' });
      fig.label('w', o.l + 14, top - 4, { anchor: 'sw', size: 14, color: 'muted' });
    };
  }
});
