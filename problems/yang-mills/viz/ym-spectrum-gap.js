/* A free scalar field as a model. Left: its spectrum, the vacuum at 0 and a continuum with weight sqrt(E^2 - D^2) above D.
   Right: the correlation (D/t) K_1(D t) in Euclidean time, on logarithmic axes, against the massless 1/t^2. The bright part
   of the continuum is the weight times e^{-Et}: at a long time only the bottom of the spectrum is left. */
Kit.register('ym-spectrum-gap', {
  tex: { E: 'E', D: '\\Delta', D0: '\\Delta=0', vac: '\\Omega', t: 't', free: 't^{-2}', curve: '\\tfrac{\\Delta}{t}K_1(\\Delta t)', decay: 'e^{-\\Delta t}' },
  init: function (fig) {
    var E1 = 5, T0 = 0.1, T1 = 20, Y0 = 1e-8, Y1 = 300, fmt = Kit.fmt, YT = [1e-8, 1e-6, 1e-4, 1e-2, 1, 100];
    /* log(x K_1(x)), from the fits of Abramowitz and Stegun 9.8.7 and 9.8.8. */
    function logxK1(x) {
      if (x <= 0) return 0;
      if (x <= 2) {
        var y = x * x / 4, a = x * x / 14.0625;
        var i1 = x * (0.5 + a * (0.87890594 + a * (0.51498869 + a * (0.15084934 + a * (0.02658733 + a * (0.00301532 + a * 0.00032411))))));
        return Math.log(x * Math.log(x / 2) * i1 + 1 + y * (0.15443144 + y * (-0.67278579 + y * (-0.18156897 + y * (-0.01919402 + y * (-0.00110404 - y * 0.00004686))))));
      }
      var z = 2 / x;
      return -x + 0.5 * Math.log(x) + Math.log(1.25331414 + z * (0.23498619 + z * (-0.0365562 + z * (0.01504268 + z * (-0.00780353 + z * (0.00325614 - z * 0.00068245))))));
    }
    function corr(t, d) { return Math.exp(logxK1(d * t)) / (t * t); }
    if (Math.abs(corr(1, 1) - 0.6019) > 5e-5 || Math.abs(Math.log10(corr(10, 0) / corr(1, 0)) + 2) > 1e-9) console.error('ym-spectrum-gap: correlation check failed');

    var cut = function (w) { return Math.max(126, w * 0.34); };
    var S = fig.plane({ x: [0, 1], y: [-0.55, E1], pad: { t: 14, r: 6, b: 12, l: 26 }, box: function (w, h) { return [0, 0, cut(w), h]; } });
    var P = fig.plane({ x: [T0, T1], y: [Y0, Y1], xLog: true, yLog: true, pad: { t: 14, r: 16, b: 30, l: 46 }, box: function (w, h) { return [cut(w) + 6, 0, w, h]; } });
    var slider = fig.slider({ label: 'Bottom of the continuum', tex: 'D', min: 0, max: 3, step: 0.05, value: 1.5, onInput: function (v) { edge.y = v; } });
    var edge = fig.drag({ plane: S, x: 0.3, y: 1.5, r: 8, color: 'violet',
      constrain: function (x, y) { return [0.3, y < 0.07 ? 0 : Math.min(y, 3)]; }, onDrag: function (x, y) { slider.set(y); } });
    var probe = fig.drag({ plane: P, x: 3, y: corr(3, 1.5), r: 7, color: 'violet', constrain: function (x) { return [Kit.clamp(x, T0, T1), 1]; } });
    var gap = fig.follow(1.5, { tau: 0.09 });
    var N = 70, xs = new Float64Array(N + 2), ys = new Float64Array(N + 2);

    /* The continuum as a profile: its width at height E is the weight, damped by e^{-(E - D) t}, scaled to its largest value. */
    function profile(d, t, st) {
      var top = 0, i, E, v;
      for (i = 0; i <= N; i++) {
        E = d + (E1 - d) * (i / N) * (i / N);
        v = Math.sqrt(Math.max(0, E * E - d * d)) * Math.exp(-(E - d) * t);
        xs[i] = v; ys[i] = E; if (v > top) top = v;
      }
      for (i = 0; i <= N; i++) xs[i] = 0.06 + 0.9 * xs[i] / top;
      xs[N + 1] = 0.06; ys[N + 1] = E1;
      S.path(xs, ys, st);
    }

    return function draw() {
      var d = gap.to(edge.y).value, narrow = fig.w < 600, b = S.box, q = P.box, t = probe.x, sz = narrow ? 13 : 15;
      if (Math.abs(d - edge.y) < 1e-3) d = edge.y;
      var open = d > 0.02, ax = S.X(0.06), y0 = S.Y(0), yd = S.Y(d);
      // the energy axis
      fig.arrow(ax, S.Y(-0.35), ax, b.t - 6, { color: 'muted', width: 1.3, head: 8 });
      for (var e = 0; e < 5; e++) {
        fig.line(ax - 4, S.Y(e), ax, S.Y(e), { color: 'muted', width: 1 });
        fig.text(String(e), ax - (e ? 10 : 19), S.Y(e), { color: 'muted', size: 11.5, align: 'right', baseline: 'middle' });
      }
      fig.label('E', ax - 8, b.t - 6, { anchor: 'ne', color: 'muted', size: 14 });
      // the continuum, and the part of it that is left at time t
      fig.rect(ax, b.t, b.r - ax, Math.max(0, yd - b.t), { fill: 'violet', alpha: 0.12 });
      profile(d, 0, { color: 'violet', fill: 'violet', fillAlpha: 0.1, width: 1.25, alpha: 0.45, close: true });
      profile(d, t, { color: 'violet', fill: 'violet', fillAlpha: 0.5, width: 1.8, close: true });
      fig.line(ax, yd, b.r, yd, { color: 'violet', width: 2.5 });
      // the empty interval
      var gx = S.X(0.72), mid = (y0 + yd) / 2;
      if (y0 - yd > 20) {
        fig.arrow(gx, mid, gx, yd + 3, { color: 'fg', width: 1.8, head: 8 });
        fig.arrow(gx, mid, gx, y0, { color: 'fg', width: 1.8, head: 8 });
        fig.line(gx - 10, y0, gx + 10, y0, { color: 'fg', width: 1.8 });
        fig.label('D', gx - 10, mid, { anchor: 'e', color: 'fg', size: sz + 5 });
      } else if (!open) fig.label('D0', gx, y0 + 5, { anchor: 'n', color: 'fg', size: sz });
      // the vacuum: one point, whatever the gap
      fig.circle(ax, y0, 16, { fill: 'violet', alpha: 0.14 });
      fig.circle(ax, y0, 10.5, { fill: 'violet', alpha: 0.28 });
      fig.circle(ax, y0, 6, { fill: 'violet', ring: 'stage', ringWidth: 2 });
      fig.label('vac', ax + 14, y0 + 5, { anchor: 'nw', color: 'violet', size: sz });

      // the correlation
      P.grid({ xTicks: [0.1, 1, 10], yTicks: YT });
      P.axes({ edge: true, xTicks: [[0.1, '0.1'], [1, '1'], [10, '10']], yTicks: YT.map(function (v) { return [v, v === 1 ? '1' : fmt.pow10(Math.round(Math.log10(v)))]; }) });
      fig.label('t', q.r - 2, q.b - 5, { anchor: 'se', color: 'muted', size: 14 });
      var f = function (x) { return corr(x, d); }, g = function (x) { return 1 / (x * x); };
      if (open) P.fillBetween(g, function (x) { return Math.max(f(x), Y0); }, T0, T1, { color: 'violet', alpha: 0.09 });
      P.plot(g, { color: 'blue', width: open ? 1.8 : 8, dash: open ? [7, 5] : null, alpha: open ? 1 : 0.35 });
      P.plot(function (x) { var y = f(x); return y > Y0 / 100 ? y : NaN; }, { color: 'violet', width: 3 });
      var tg = narrow ? 7 : 9;
      fig.label('free', P.X(tg), P.Y(g(tg)) - 6, { anchor: 'sw', color: 'blue', size: sz + 1 });
      if (d > 0.45) {
        var tl = 13;
        while (f(tl) < 3e-6) tl *= 0.95;
        var dx = P.X(tl) - 10, dw = fig.labelSize('decay', sz + 2).w, gx2 = P.X(t);
        if (dx > gx2 - 4 && dx - dw < gx2 + 4 && gx2 - dw > q.l + 14) dx = gx2 - 8;   // keep clear of the probe's guide line
        fig.label('decay', dx, P.Y(f(tl)), { anchor: 'e', color: 'violet', size: sz + 2 });
      }
      // the probe rides the curve, or waits at the floor when the curve has dived out of the window
      var v = corr(t, d);
      probe.y = Kit.clamp(v, Y0, Y1);
      fig.line(P.X(t), q.t, P.X(t), q.b, { color: 'fg', width: 1, dash: [3, 4], alpha: 0.4 });
      if (P.Y(probe.y) - P.Y(g(t)) > 24) fig.arrow(P.X(t), P.Y(g(t)) + 3, P.X(t), P.Y(probe.y) - 10, { color: 'violet', width: 1.8, head: 8 });
      if (narrow) {
        fig.text('t = ' + fmt.sig(t), q.l + 8, q.b - 28, { color: 'fg', size: 11.5, weight: 600 });
        fig.text(v < 1e-30 ? '< 10⁻³⁰' : fmt.sig(v), q.l + 8, q.b - 11, { color: 'violet', size: 11.5, weight: 700 });
      } else fig.panel([['t', fmt.sig(t)], [{ tex: 'curve' }, v < 1e-30 ? '< 10⁻³⁰' : fmt.sig(v), 'violet'], [{ tex: 'free' }, fmt.sig(1 / (t * t)), 'blue']],
        { plane: P, at: 'sw' });
    };
  }
});
