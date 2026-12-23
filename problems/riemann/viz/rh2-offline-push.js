/* A hypothetical zero rho = beta + i gamma, its mirror images, and the wave w(x) = -2 Re(x^rho / (rho (rho - 1))) that it
   adds, against the ceiling x^alpha. The vertical axis is sign(y) log10(1 + |y|). */
Kit.register('rh2-offline-push', {
  tex: { rho: '\\rho', bar: '\\bar\\rho', one: '1-\\rho', onebar: '1-\\bar\\rho', alpha: '\\alpha', ceil: 'x^{\\alpha}', wave: 'w(x)', half: '\\tfrac12', x: 'x', beta: '\\beta', gamma: '\\gamma' },
  init: function (fig) {
    var fmt = Kit.fmt, LN = Math.LN10, E0 = 1, E1 = 16, NMAX = 3600;
    var alpha = fig.slider({ label: 'Ceiling exponent', tex: 'alpha', min: 0.5, max: 0.9, step: 0.01, value: 0.6 });
    var split = function (w) { return Math.round(w < 560 ? 0.34 * w : Math.min(0.32 * w, 380)); };
    var Z = fig.plane({ x: [-0.06, 1.06], y: [-42, 42], pad: { t: 14, r: 10, b: 28, l: 30 }, box: function (w, h) { return [0, w < 560 ? 46 : 0, split(w), h]; } });
    var W = fig.plane({ x: [E0, E1], y: [-13, 13], pad: { t: 14, r: 18, b: 28, l: 44 }, box: function (w, h) { return [split(w), w < 560 ? 46 : 0, w, h]; } });
    var rho = fig.drag({ plane: Z, x: 0.8, y: 20, r: 8, color: 'red',
      constrain: function (x, y) { return [Kit.clamp(x, 0.5, 0.99), Kit.clamp(y, 5, 40)]; } });
    var top = fig.follow(12, { tau: 0.15 });
    var pop = fig.tween(1), had = true;
    var px = new Float64Array(NMAX + 1), py = new Float64Array(NMAX + 1);

    function slog(l) { return l > 15 ? l : Math.log10(1 + Math.pow(10, l)); }        // log10(1 + 10^l)
    function size(b, g) { return Math.hypot(b, g) * Math.hypot(b - 1, g) / 2; }       // the envelope is x^beta / size
    /* log10 x where the envelope meets x^alpha, and where the wave itself first crosses it. */
    function meet(b, g, a) { return b > a + 1e-9 ? Math.log10(size(b, g)) / (b - a) : Infinity; }
    function first(b, g, a) {
      var e = meet(b, g, a);
      if (!isFinite(e) || e > 1000) return e;
      var D = size(b, g), ph = Math.atan2(g, b) + Math.atan2(g, b - 1);
      var f = function (u) { return -Math.exp((b - a) * u) / D * Math.cos(g * u - ph) - 1; };
      var h = 0.04 / g, u = e * LN, k;
      for (k = 0; k < 4000 && f(u) < 0; k++) u += h;
      var lo = u - h, hi = u;
      for (k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (f(m) < 0) lo = m; else hi = m; }
      return hi / LN;
    }
    if (Math.abs(Math.pow(10, meet(0.8, 20, 0.6)) / 3.2e11 - 1) > 0.03) console.error('rh2-offline-push: the envelope meets the ceiling at 10^' + meet(0.8, 20, 0.6));

    return function draw() {
      var ctx = fig.ctx, a = alpha.value, b = rho.x, g = rho.y, D = size(b, g), lD = Math.log10(D), narrow = fig.w < 560, i;
      var zb = Z.box, wb = W.box;

      // the strip
      fig.rect(Z.X(0), zb.t, Z.X(1) - Z.X(0), zb.h, { fill: 'violet', alpha: 0.06 });
      fig.rect(Z.X(a), zb.t, Z.X(1) - Z.X(a), zb.h, { fill: 'red', alpha: 0.1 });
      Z.axes({ yAt: 'left', x: false, yStep: 20, color: 'muted' });
      Z.segment(-0.06, 0, 1.06, 0, { color: 'muted', width: 1, alpha: 0.6 });
      Z.vline(0, { color: 'muted', width: 1, dash: [4, 4], alpha: 0.7 }); Z.vline(1, { color: 'muted', width: 1, dash: [4, 4], alpha: 0.7 });
      Z.vline(0.5, { color: 'violet', width: 2 });
      Z.vline(a, { color: 'blue', width: 7, alpha: 0.14 }); Z.vline(a, { color: 'blue', width: 2 });
      fig.text('0', Z.X(0), zb.b + 16, { color: 'muted', size: 11.5, align: 'center' });
      fig.text('1', Z.X(1), zb.b + 16, { color: 'muted', size: 11.5, align: 'center' });
      var hx = Z.X(0.5), ax = Math.max(Z.X(a), hx + 15);
      fig.label('half', hx, zb.b + 13, { color: 'violet', size: 12, alpha: ax - hx < 15.5 && a < 0.505 ? 0 : 1 });
      fig.label('alpha', ax, zb.b + 13, { color: 'blue', size: 13.5 });
      var im = [[1 - b, g], [b, -g], [1 - b, -g]];
      ctx.beginPath(); ctx.moveTo(Z.X(b), Z.Y(g));
      ctx.lineTo(Z.X(1 - b), Z.Y(g)); ctx.lineTo(Z.X(1 - b), Z.Y(-g)); ctx.lineTo(Z.X(b), Z.Y(-g)); ctx.closePath();
      fig.stroke({ color: 'red', width: 1, alpha: 0.3, dash: [3, 4] }); ctx.stroke(); ctx.setLineDash([]);
      for (i = 0; i < 3; i++) fig.circle(Z.X(im[i][0]), Z.Y(im[i][1]), 5, { fill: 'red', alpha: 0.42 });
      fig.circle(Z.X(b), Z.Y(g), 16, { fill: 'red', alpha: 0.15 });
      var above = zb.t < Z.Y(g) - 34;
      fig.label('rho', Z.X(b), Z.Y(g) + (above ? -13 : 13), { anchor: above ? 's' : 'n', color: 'red', size: 16 });
      if (!narrow) {
        fig.label('onebar', Z.X(1 - b), Z.Y(g) + (above ? -8 : 8), { anchor: above ? 's' : 'n', color: 'red', size: 12, alpha: 0.7 });
        fig.label('one', Z.X(1 - b), Z.Y(-g) + (above ? 8 : -8), { anchor: above ? 'n' : 's', color: 'red', size: 12, alpha: 0.7 });
        fig.label('bar', Z.X(b), Z.Y(-g) + (above ? 8 : -8), { anchor: above ? 'n' : 's', color: 'red', size: 13, alpha: 0.7 });
      }

      // the wave against the ceiling
      var reach = 1.1 * Math.max(a * E1, b * E1 - lD, 3), t = top.to(reach).value;
      W.view.y0 = -t; W.view.y1 = t; W.update();
      var xt = [], yt = [], dx = narrow ? 5 : W.box.w < 560 ? 3 : 2, k;
      for (k = 1; k <= 16; k += dx) xt.push([k, fmt.pow10(k)]);
      for (k = -12; k <= 12; k += 4) if (Math.abs(k) < t - 0.4) yt.push([k, k ? (k < 0 ? '−' : '') + fmt.pow10(Math.abs(k)) : '0']);
      W.grid({ xTicks: xt, yTicks: yt }); W.axes({ edge: true, xTicks: xt, yTicks: yt });
      W.hline(0, { color: 'muted', width: 1, alpha: 0.7 });
      var ceil = function (e) { return slog(a * e); }, env = function (e) { return slog(b * e - lD); };
      W.fillBetween(t, ceil, E0, E1, { color: 'blue', alpha: 0.12 });
      W.fillBetween(env, function (e) { return -env(e); }, E0, E1, { color: 'red', alpha: 0.07 });
      W.plot(env, { color: 'red', width: 1.25, alpha: 0.45, dash: [4, 4] });
      W.plot(function (e) { return -env(e); }, { color: 'red', width: 1.25, alpha: 0.45, dash: [4, 4] });
      var ph = Math.atan2(g, b) + Math.atan2(g, b - 1), n = Math.min(NMAX, Math.ceil(g * (E1 - E0) * LN / (2 * Math.PI) * 18));
      for (i = 0; i <= n; i++) {
        var e = E0 + (E1 - E0) * i / n, c = -Math.cos(g * e * LN - ph), v = Math.abs(c) * Math.pow(10, b * e - lD);
        px[i] = W.X(e); py[i] = W.Y((c < 0 ? -1 : 1) * Math.log10(1 + v));
      }
      ctx.beginPath(); ctx.moveTo(px[0], py[0]);
      for (i = 1; i <= n; i++) ctx.lineTo(px[i], py[i]);
      ctx.lineJoin = 'bevel';
      W.clip(function () { fig.stroke({ color: 'red', width: narrow ? 0.9 : 1.3, alpha: 0.6 }); ctx.stroke(); });
      W.plot(ceil, { color: 'blue', width: 8, alpha: 0.14 }); W.plot(ceil, { color: 'blue', width: 2.6 });

      // what breaks through, lit
      var x1 = first(b, g, a), on = x1 < E1;
      if (on !== had) { had = on; if (on) { pop.set(0); pop.to(1, 600, 'outCubic'); } }
      if (on) {
        var i1 = Math.max(0, Math.floor((x1 - E0) / (E1 - E0) * n) - 2);
        ctx.save();
        ctx.beginPath(); ctx.moveTo(W.X(x1), wb.t);
        for (i = 0; i <= 40; i++) { var q = x1 - 0.02 + (E1 - x1 + 0.02) * i / 40; ctx.lineTo(W.X(q), W.Y(ceil(q))); }
        ctx.lineTo(wb.r, wb.t); ctx.closePath(); ctx.clip();
        ctx.beginPath(); ctx.moveTo(px[i1], py[i1]);
        for (i = i1 + 1; i <= n; i++) ctx.lineTo(px[i], py[i]);
        fig.stroke({ color: 'red', width: narrow ? 1.5 : 2.4 }); ctx.stroke();
        ctx.restore();
        var cx = W.X(x1), cy = W.Y(ceil(x1)), s = pop.value;
        fig.line(cx, cy, cx, wb.b, { color: 'fg', width: 1, alpha: 0.5, dash: [3, 4] });
        fig.circle(cx, cy, 24 * s + 26 * (1 - s), { fill: 'red', alpha: 0.12 }); fig.circle(cx, cy, 13, { fill: 'red', alpha: 0.24 });
        fig.circle(cx, cy, 5.5, { fill: 'fg', ring: 'red', ringWidth: 2.5 });
        var txt = 'x ≈ ' + fmt.sci(Number(Math.pow(10, x1).toPrecision(2))), hw = fig.measure(txt, 12.5, 600) / 2 + 6;
        var tx = Kit.clamp(cx, wb.l + hw + 2, wb.r - hw - 2), ty = narrow ? wb.t + 12 : wb.b - 15;
        fig.rect(tx - hw, ty - 10, 2 * hw, 20, { fill: 'stage', alpha: 0.88 });
        fig.text(txt, tx, ty, { size: 12.5, weight: 600, align: 'center', baseline: 'middle' });
      }
      ctx.lineJoin = 'round';
      fig.legend([{ color: 'blue', tex: 'ceil' }, { color: 'red', tex: 'wave' }], narrow ? { plane: W, at: 'sw', margin: 3 } : { plane: W, at: 'nw', dir: 'row' });
      fig.panel([fig.w < 560 ? [{ tex: 'alpha' }, fmt(a, 2), 'blue'] : null, [{ tex: 'beta' }, fmt(b, 2), 'red'], [{ tex: 'gamma' }, fmt(g, 1), 'red'], ['crosses', b <= a ? 'never' : on ? 'yes' : 'x > ' + fmt.pow10(16)]],
        fig.w < 560 ? { plane: W, x: 8, y: 4, compact: true } : { plane: W, x: wb.l + 8, y: wb.b - 96, compact: false });
    };
  }
});
