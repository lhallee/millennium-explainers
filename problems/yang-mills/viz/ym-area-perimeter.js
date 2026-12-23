/* What a Wilson loop pays: one tile per enclosed plaquette (area mode, the exact two-dimensional SU(2) law
   W = (I_2/I_1)^(RT)) or one piece of ribbon per boundary edge (perimeter mode, the comparison form exp(-2 kappa (R+T))).
   Doubling both sides makes four copies of the membrane and only two of the ribbon. */
Kit.register('ym-area-perimeter', {
  tex: { R: 'R', axis: 'R', T: 'T', y: '-\\log W(C)', area: '\\sigma RT', per: '2\\kappa(R+T)', sq: 'R=T', beta: '\\beta', kappa: '\\kappa' },
  init: function (fig) {
    var MAX = 12;
    function bessel(n, x) { var t = 1, k, s; for (k = 1; k <= n; k++) t *= x / 2 / k; s = t; for (k = 1; k < 40; k++) { t *= x * x / 4 / (k * (k + n)); s += t; } return s; }
    function w(b) { return bessel(2, b) / bessel(1, b); }
    if (Math.abs(w(1) - 0.2402) > 5e-5 || Math.abs(w(4) - 0.6580) > 5e-5 || Math.abs(w(8) - 0.8192) > 5e-5) console.error('ym-area-perimeter: Bessel check failed');

    var from = null;                          // the loop before a doubling, so that its copies can be outlined
    var mix = fig.tween(0), rf = fig.follow(3, { tau: 0.13 }), tf = fig.follow(3, { tau: 0.13 }), top = fig.follow(60, { tau: 0.15 });
    var mode = fig.select({ label: 'Loop pays for', options: [['area', 'Area'], ['per', 'Perimeter']], value: 'area', onInput: function (v) { mix.to(v === 'per' ? 1 : 0, 650); } });
    var beta = fig.slider({ label: 'Coupling', tex: 'beta', min: 0.5, max: 8, step: 0.1, value: 4 });
    var kappa = fig.slider({ label: 'Edge cost', tex: 'kappa', min: 0.05, max: 0.5, step: 0.01, value: 0.2 });
    var twice = fig.button({ label: 'Double both sides', onClick: function () {
      if (from) { corner.x = from[0]; corner.y = from[1]; from = null; } else { from = [corner.x, corner.y]; corner.x *= 2; corner.y *= 2; }
    } });
    var split = function (W) { return Math.round(W * 0.49); };
    var L = fig.plane({ x: [-0.9, 12.6], y: [-0.9, 12.6], equal: true, pad: 6, box: function (W, H) { return [0, 0, split(W), H]; } });
    var P = fig.plane({ x: [0, 12.4], y: [0, 60], pad: { t: 16, r: 14, b: 30, l: 38 }, box: function (W, H) { return [split(W), W < 600 ? 66 : 0, W, H]; } });   // on a phone the legend sits above the plot
    var corner = fig.drag({ plane: L, x: 3, y: 3, r: 8, color: 'gold', step: 1,
      constrain: function (x, y) { return [Kit.clamp(x, 1, MAX), Kit.clamp(y, 1, MAX)]; }, onDrag: function () { from = null; } });
    fig.onReset = function () { from = null; mix.set(0); };

    return function draw() {
      var R = corner.x, T = corner.y, r = rf.to(R).value, t = tf.to(T).value, k = mix.value, area = mode.value === 'area', narrow = fig.w < 600, ctx = fig.ctx, i, j;
      beta.show(area); kappa.show(!area);
      twice.setLabel(from ? 'Halve again' : 'Double both sides');
      twice.enable(Boolean(from) || (R <= 6 && T <= 6));
      var sigma = -Math.log(w(beta.value)), kap = kappa.value, s = L.sx, x0 = L.X(0), y0 = L.Y(0), xr = L.X(r), yt = L.Y(t), xm = (x0 + xr) / 2, ym = (y0 + yt) / 2, sz = narrow ? 13 : 17;

      // the lattice
      for (i = 0; i <= MAX; i++) {
        fig.line(L.X(i), y0, L.X(i), L.Y(MAX), { color: 'muted', width: 1, alpha: 0.2 });
        fig.line(x0, L.Y(i), L.X(MAX), L.Y(i), { color: 'muted', width: 1, alpha: 0.2 });
      }
      ctx.fillStyle = fig.color('muted', 0.5);
      for (i = 0; i <= MAX; i++) for (j = 0; j <= MAX; j++) ctx.fillRect(L.X(i) - 1.2, L.Y(j) - 1.2, 2.4, 2.4);

      // the membrane, one tile per plaquette, lit toward its middle
      if (k < 0.99) {
        fig.rect(x0, yt, xr - x0, y0 - yt, { fill: 'red', alpha: 0.12 * (1 - k) });
        for (i = 0; i < r; i++) for (j = 0; j < t; j++) {
          var a = s * 0.8 * Math.min(1, r - i, t - j), light = Math.sin(Math.PI * Math.min(1, (i + 0.5) / r)) * Math.sin(Math.PI * Math.min(1, (j + 0.5) / t));
          ctx.fillStyle = fig.color('red', (0.2 + 0.22 * light) * (1 - k));
          ctx.fillRect(L.X(i + 0.5) - a / 2, L.Y(j + 0.5) - a / 2, a, a);
        }
      }
      // the ribbon, one piece per edge
      if (k > 0.01) {
        var th = Math.max(3, s * 0.26), off = s * 0.34, g;
        fig.rect(x0 - off, yt - off, xr - x0 + 2 * off, y0 - yt + 2 * off, { color: 'blue', width: s * 0.55, alpha: 0.16 * k });
        ctx.fillStyle = fig.color('blue', 0.8 * k);
        for (i = 0; i < r; i++) { g = Math.min(1, r - i) * s * 0.78; ctx.fillRect(L.X(i + 0.5) - g / 2, y0 + off - th / 2, g, th); ctx.fillRect(L.X(i + 0.5) - g / 2, yt - off - th / 2, g, th); }
        for (j = 0; j < t; j++) { g = Math.min(1, t - j) * s * 0.78; ctx.fillRect(x0 - off - th / 2, L.Y(j + 0.5) - g / 2, th, g); ctx.fillRect(xr + off - th / 2, L.Y(j + 0.5) - g / 2, th, g); }
      }
      // the loop, with an arrow for its direction
      fig.rect(x0, yt, xr - x0, y0 - yt, { color: 'gold', width: 9, alpha: 0.16 });
      fig.rect(x0, yt, xr - x0, y0 - yt, { color: 'gold', width: 3 });
      fig.arrow(xm - 6, y0, xm + 7, y0, { color: 'gold', width: 3, head: narrow ? 8 : 11 });
      if (from) {
        if (k < 0.5) {
          fig.line(xm, y0, xm, yt, { color: 'fg', width: 2, dash: [6, 5] });
          fig.line(x0, ym, xr, ym, { color: 'fg', width: 2, dash: [6, 5] });
        }
        fig.circle(xm, ym, narrow ? 15 : 24, { fill: 'stage', ring: area ? 'red' : 'blue', ringWidth: 2 });
        fig.text(area ? '×4' : '×2', xm, ym + 0.5, { color: area ? 'red' : 'blue', size: narrow ? 13 : 18, weight: 700, align: 'center', baseline: 'middle' });
      }
      var lo = s * 0.5 * k + 7, up = t < 11.2;
      fig.label('R', xm, up ? yt - lo : yt + 8, { anchor: up ? 's' : 'n', color: 'gold', size: sz });
      fig.label('T', r < 11.2 ? xr + lo : xr - 8, ym, { anchor: r < 11.2 ? 'w' : 'e', color: 'gold', size: sz });

      // the cost of the loop as R grows, at this T, and for square loops
      var fa = function (x) { return sigma * x * T; }, fp = function (x) { return 2 * kap * (x + T); };
      var now = area ? fa(R) : fp(R), full = area ? Math.max(fa(MAX), sigma * 60) : 1.6 * fp(MAX), hue = area ? 'red' : 'blue';
      P.view.y1 = top.to(full * 1.08).value; P.update();
      P.grid({ xStep: narrow ? 4 : 2 });
      P.axes({ edge: true, xStep: narrow ? 4 : 2, yLabel: narrow ? null : 'y' });
      if (narrow) fig.label('y', P.box.l + 6, 4, { anchor: 'nw', color: 'muted', size: 13 });
      fig.label('axis', P.box.r + 2, P.box.b - 5, { anchor: 'se', color: 'muted', size: 14 });
      P.plot(function (x) { return area ? sigma * x * x : 4 * kap * x; }, { color: hue, width: 1.8, dash: [1, 5] });
      P.plot(fp, { color: 'blue', width: area ? 1.5 : 3, alpha: area ? 0.6 : 1 });
      P.plot(fa, { color: 'red', width: area ? 3 : 1.5, dash: [9, 6], alpha: area ? 1 : 0.6 });
      P.segment(R, 0, R, now, { color: 'gold', width: 1.5, dash: [3, 4] });
      P.segment(0, now, R, now, { color: 'gold', width: 1.5, dash: [3, 4] });
      if (from) P.point(from[0], area ? sigma * from[0] * from[1] : 2 * kap * (from[0] + from[1]), { color: 'muted', r: 5 });
      P.point(r, area ? sigma * r * t : 2 * kap * (r + t), { color: 'gold', r: 7 });
      var lg = narrow ? { x: P.box.l + 6, y: 24, size: 11.5 } : { plane: P, x: P.box.l + 6, y: P.box.t + 22, size: 13 };
      fig.legend([
        { color: 'red', tex: 'area', dash: [6, 4], width: area ? 3 : 1.5 },
        { color: 'blue', tex: 'per', width: area ? 1.5 : 3 },
        { color: hue, tex: 'sq', dash: [1, 4], width: 1.8 }
      ], lg);
      fig.text(Kit.fmt(now, 2), Math.max(P.X(R) + (R > 2 ? -10 : 0), P.box.l + (R > 2 ? 34 : 18)), P.Y(now) - (R > 2 ? 13 : 18), { color: 'gold', size: 12.5, weight: 700, align: R > 2 ? 'right' : 'center', baseline: 'middle' });
    };
  }
});
