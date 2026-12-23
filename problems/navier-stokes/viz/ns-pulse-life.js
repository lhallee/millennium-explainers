/* The relay of pulses. One pulse has log amplitude A(z) = -N + g z - (nu/3) z^3 with N = (2/3) g zp and peak time
   zp = sqrt(g/nu), so that A = 0 at the peak. Pulse i runs at z = t - i D. Near its peak the flux exp(2A) is close to a
   Gaussian of standard deviation sg = 1/sqrt(4 nu zp), and the spacing D = 2.2 sg makes the sum level to a few percent at
   about sqrt(2 pi)/2.2 = 1.14. Three strips share the time axis: crests in a shear flow (each packet drawn at its own
   peak time, slope proportional to z), the arcs A, and the fluxes with their sum. */
Kit.register('ns-pulse-life', {
  tex: { t: 't', g: 'g', nu: '\\nu', A: 'A(\\zeta)', mN: '-N', flux: 'e^{2A}', sum: '\\sum e^{2A}' },
  init: function (fig) {
    var fmt = Kit.fmt, i;
    function span(g, nu, n) { var zp = Math.sqrt(g / nu), sg = 1 / Math.sqrt(4 * nu * zp); return { zp: zp, D: 2.2 * sg, T: (n - 1) * 2.2 * sg + 2 * zp }; }
    var d0 = span(2, 0.2, 6), T = d0.T;
    var play = fig.player({ label: 'Time', duration: 14, reduced: (d0.zp + 2 * d0.D) / d0.T, format: function (u) { return fmt(u * T, 1); } });
    var gs = fig.slider({ label: 'Growth', tex: 'g', min: 1, max: 4, step: 0.1, value: 2 });
    var ns = fig.slider({ label: 'Viscosity', tex: 'nu', min: 0.05, max: 0.5, step: 0.01, value: 0.2 });
    var ps = fig.slider({ label: 'Pulses', min: 1, max: 12, step: 1, value: 6 });
    var gf = fig.follow(2, { tau: 0.1 }), nf = fig.follow(0.2, { tau: 0.1 }), Tf = fig.follow(d0.T, { tau: 0.14 }), ff = fig.follow(0, { tau: 0.08 });
    var PAD = { t: 8, r: 18, b: 8, l: 46 };
    var CUTS = [0, 0.29, 0.6, 1], PHONE = [0, 0, 0.44, 1];      // strip edges as fractions of the height; a phone has no top strip
    function strip(a) { return function (w, h) { var y = w < 640 ? PHONE : CUTS; return [0, Math.round(y[a] * h), w, Math.round(Math.max(y[a + 1], 0.1) * h)]; }; }
    var W = fig.plane({ x: [0, T], y: [-1, 1], pad: PAD, box: strip(0) });
    var M = fig.plane({ x: [0, T], y: [-8, 0.8], pad: PAD, box: strip(1) });
    var F = fig.plane({ x: [0, T], y: [0, 1.4], pad: { t: 10, r: 18, b: 28, l: 46 }, box: strip(2) });

    return function draw() {
      var g = gf.to(gs.value).value, nu = nf.to(ns.value).value, n = ps.value, q = span(g, nu, n), zp = q.zp, D = q.D, N = 2 / 3 * g * zp;
      T = Tf.to(q.T).value;
      F.view.y1 = fig.w < 640 ? 2 : 1.4; F.update();   // room for the legend above the sum on a phone
      var narrow = fig.w < 640, ctx = fig.ctx, t = play.value * T, f = ff.to(Kit.clamp(Math.round((t - zp) / D), 0, n - 1)).value, k;
      function A(z) { return -N + g * z - nu / 3 * z * z * z; }
      function flux(z) { return z < -zp || z > 2.2 * zp ? 0 : Math.exp(2 * A(z)); }
      W.view.x1 = M.view.x1 = F.view.x1 = T; M.view.y0 = -1.75 * N; M.view.y1 = 0.2 * N; W.update(); M.update(); F.update();
      function near(j) { return Kit.clamp(1 - Math.abs(j - f), 0, 1); }

      if (!narrow) {
        // The shear: speed proportional to height, as dashes that drift and a profile of arrows at the left.
        var b = W.box, my = (b.t + b.b) / 2, hh = b.h / 2 - 4;
        ctx.fillStyle = fig.color('blue', 0.06); ctx.fillRect(b.l, b.t, b.w, b.h);
        for (k = -4; k <= 4; k++) {
          fig.stroke({ color: 'blue', width: 1.2, alpha: k ? 0.3 : 0.18, dash: [18, 16] }); ctx.lineDashOffset = -(t / T * 14) * k * 9;
          ctx.beginPath(); ctx.moveTo(b.l, my - hh * k / 4.4); ctx.lineTo(b.r, my - hh * k / 4.4); ctx.stroke();
        }
        ctx.setLineDash([]); ctx.lineDashOffset = 0;
        var x0 = b.l + 44;
        fig.line(x0, my - hh, x0, my + hh, { color: 'blue', width: 1.3, alpha: 0.7 });
        for (k = -4; k <= 4; k++) if (k) fig.arrow(x0, my - hh * k / 4.4, x0 + k * 9.5, my - hh * k / 4.4, { color: 'blue', width: 2.4, head: 8 });
        // The crests. Their spacing along the flow is fixed, so a steeper tilt packs them closer.
        W.clip(function () {
          ctx.lineCap = 'round';
          for (i = 0; i < n; i++) {
            var z = t - i * D, amp = z < -0.4 * zp || z > 2 * zp ? 0 : Math.exp(0.42 * A(z));
            if (amp < 0.03) continue;
            var c = W.X(zp + i * D), tilt = 1.25 * z / zp, wide = 11, foc = 0.55 + 0.45 * near(i);
            for (var m = -3; m <= 3; m++) {
              var e = Math.exp(-m * m / 5);
              for (k = 0; k < 3; k++) {
                var y = hh * [0.42, 0.66, 0.88][k];
                fig.line(c + m * wide - tilt * y, my + y, c + m * wide + tilt * y, my - y, { color: 'teal', width: 2.4, alpha: amp * e * foc * 0.42 });
              }
            }
          }
          ctx.lineCap = 'butt';
        });
      }

      // The arcs.
      M.hline(0, { color: 'muted', width: 1, alpha: 0.6 });
      M.hline(-N, { color: 'muted', width: 1, alpha: 0.6, dash: [3, 4] });
      M.axes({ edge: true, xTicks: [], yTicks: [[0, '0'], { at: -N, tex: 'mN' }] });
      for (i = 0; i < n; i++) {
        (function (j) {
          var s = near(j);
          M.plot(function (x) { return A(x - j * D); }, { from: Math.max(0, j * D - 0.6 * zp), to: Math.min(T, j * D + 2.1 * zp), color: 'teal', width: 1.3 + 1.7 * s, alpha: 0.32 + 0.68 * s });
        })(i);
      }
      for (i = 0; i < n; i++) M.point(zp + i * D, 0, { color: 'gold', r: 3.2 + 2.3 * near(i) });

      // The fluxes and their sum.
      F.grid({ xTicks: [], yTicks: [0.5, 1] });
      F.axes({ edge: true, yTicks: [[0, '0'], [1, '1']], xLabel: 't' });
      for (i = 0; i < n; i++) {
        (function (j) {
          var fn = function (x) { return flux(x - j * D); }, a = Math.max(0, j * D - 0.5 * zp), z = Math.min(T, j * D + 2.1 * zp), s = near(j);
          if (t > a) F.fillBetween(fn, 0, a, Math.min(z, t), { color: 'teal', alpha: 0.2 + 0.2 * s });
          F.plot(fn, { from: a, to: z, color: 'teal', width: 1.4 + s, alpha: 0.45 + 0.4 * s });
        })(i);
      }
      function sum(x) { for (var j = 0, S = 0; j < n; j++) S += flux(x - j * D); return S; }
      F.plot(sum, { from: 0, to: T, color: 'gold', width: 2.4, alpha: 0.42 });
      if (t > 0) F.plot(sum, { from: 0, to: t, color: 'gold', width: 3.4 });

      // One cursor through all strips.
      var X = F.X(t);
      fig.line(X, narrow ? M.box.t : W.box.t, X, F.box.b, { color: 'fg', width: 1.2, alpha: 0.55 });
      var fi = Kit.clamp(Math.round((t - zp) / D), 0, n - 1), av = A(t - fi * D);
      if (av > M.view.y0) M.point(t, av, { color: 'teal', r: 5.5 });
      F.point(t, sum(t), { color: 'gold', r: 5.5 });
      fig.label('A', M.box.r - 2, M.Y(0) + 5, { anchor: 'ne', color: 'teal', size: narrow ? 13 : 15 });
      fig.legend([{ color: 'teal', width: 2, tex: 'flux' }, { color: 'gold', width: 3.2, tex: 'sum' }], { plane: F, at: 'ne', dir: narrow ? 'row' : 'col', size: narrow ? 11.5 : 13 });
    };
  }
});
