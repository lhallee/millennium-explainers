/* The Beale-Kato-Majda integral as a clock. With tau = 1 - t and peak vorticity tau^(-g), the hand shows
   I = int_0^t (1 - t')^(-g) dt' = (1 - tau^(1-g))/(1-g), or -log tau at g = 1. The upper plot is the peak against t. The
   lower one is the same integral on the logarithmic clock s = -log tau: dt = tau ds, so the area under
   tau^(1-g) = exp((g-1)s) up to s is again I. That area dies out for g < 1 and does not for g >= 1. One turn of the
   dial is 4 units of I. */
Kit.register('ns-bkm-clock', {
  tex: { w: '\\norm{\\omega}_{L^\\infty}=\\tau^{-\\gamma}', tw: '\\tau\\,\\norm{\\omega}_{L^\\infty}', t: 't', s: 's=-\\log\\tau', I: '\\int_0^t\\norm{\\omega}_{L^\\infty}dt\'',
    g: '\\gamma', stop: '\\tfrac{1}{1-\\gamma}' },
  init: function (fig) {
    var fmt = Kit.fmt, TAU = 2 * Math.PI, TURN = 4;
    var gS = fig.slider({ label: 'Rate', tex: 'g', min: 0.5, max: 1.3, step: 0.01, value: 1, snap: [1, 1.01], snapWithin: 0.004,
      marks: [{ at: 1, color: 'gold', title: 'unforced route' }, { at: 1.01, color: 'red', title: 'forced route, 1 + h' }] });
    var play = fig.player({ label: 'Log clock', min: 0, max: 12, duration: 12, value: 0, reduced: 0.5, format: function (v) { return 's = ' + fmt(v, 1); } });
    var gF = fig.follow(1, { tau: 0.12 }), yF = fig.follow(1.6, { tau: 0.15 });
    function split(w) { return Math.round(w * (w < 560 ? 0.54 : 0.56)); }
    var A = fig.plane({ x: [0, 1], y: [0, 12], box: function (w, h) { return [0, 0, split(w), Math.round(0.56 * h)]; }, pad: { t: 16, r: 14, b: 26, l: 38 } });
    var B = fig.plane({ x: [0, 12], y: [0, 1.6], box: function (w, h) { return [0, Math.round(0.56 * h), split(w), h]; }, pad: { t: 16, r: 14, b: 28, l: 38 } });
    function area(s, g) { var e = 1 - g; return Math.abs(e) < 1e-6 ? s : (1 - Math.exp(-e * s)) / e; }

    return function draw() {
      var ctx = fig.ctx, g = gF.to(gS.value).value, s = play.mapped, tau = Math.exp(-s), t = 1 - tau, I = area(s, g), narrow = fig.w < 560, i;
      var f = function (x) { return x < 1 ? Math.pow(1 - x, -g) : NaN; }, k = function (x) { return Math.exp((g - 1) * x); };

      // the peak against t, filled up to now; it leaves through the top of the frame at a red caret
      A.grid({ xStep: 0.25, yStep: 4 }); A.axes({ edge: true, xStep: narrow ? 0.5 : 0.25, yStep: 4, xLabel: 't' });
      A.fillBetween(function (x) { return Math.min(f(x), 13); }, 0, 0, Math.min(t, 0.99999), { color: 'teal', alpha: 0.3 });
      A.vline(1, { color: 'red', width: 1.5, dash: [5, 4] });
      var top = 1 - Math.pow(12, -1 / g);
      A.plot(f, { color: 'teal', width: 1.6, alpha: 0.45, from: 0, to: Math.min(0.9999, top + 0.01) });
      A.plot(f, { color: 'teal', width: 3.4, from: 0, to: Math.min(t, top + 0.01) });
      if (t < top) { fig.circle(A.X(t), A.Y(f(t)), 11, { fill: 'teal', alpha: 0.22 }); A.point(t, f(t), { color: 'teal', r: 5.5 }); }
      else {
        var qx = A.X(t), qy = A.box.t - 2;
        ctx.beginPath(); ctx.moveTo(qx, qy - 10); ctx.lineTo(qx - 7, qy); ctx.lineTo(qx + 7, qy); ctx.closePath(); ctx.fillStyle = fig.color('red'); ctx.fill();
        A.vline(t, { color: 'teal', width: 2 });
      }
      fig.label('w', A.box.l + 10, A.box.t + 6, { anchor: 'nw', color: 'teal', size: narrow ? 12 : 15 });

      // the same area on the log clock
      B.view.y1 = yF.to(Math.max(1.6, 1.12 * Math.exp((gS.value - 1) * 12))).value; B.update();
      B.grid({ xStep: narrow ? 6 : 3 }); B.axes({ edge: true, xStep: narrow ? 6 : 3, xLabel: 's', yStep: B.view.y1 < 2.5 ? 1 : B.view.y1 < 9 ? 2 : 10 });
      B.fillBetween(k, 0, 0, s, { color: g > 1.0001 ? 'red' : 'teal', alpha: 0.3 });
      B.plot(k, { color: 'teal', width: 1.6, alpha: 0.45 });
      B.plot(k, { color: 'teal', width: 3.2, from: 0, to: s });
      fig.circle(B.X(s), B.Y(k(s)), 10, { fill: 'teal', alpha: 0.22 }); B.point(s, k(s), { color: 'teal', r: 5 });
      fig.label('tw', B.box.r - 6, B.box.t - 4, { anchor: 'ne', color: 'teal', size: narrow ? 11 : 14 });

      // the dial
      var l = split(fig.w), cx = (l + fig.w) / 2, cy = fig.h / 2, R = Math.min((fig.w - l) / 2 - (narrow ? 20 : 34), fig.h / 2 - (narrow ? 34 : 42));
      var turns = I / TURN, laps = Math.floor(turns + 1e-9), fr = turns - laps, th = -Math.PI / 2 + TAU * fr, hot = laps > 0 && g > 0.9999;
      var bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.18);
      bg.addColorStop(0, fig.color('teal', 0.16)); bg.addColorStop(0.8, fig.color('teal', 0.05)); bg.addColorStop(1, fig.color('teal', 0));
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, TAU); ctx.fill();
      // full turns stay as thin rings, the newest outside; the current turn is the bright band
      var rings = Math.min(laps, 9);
      for (i = 0; i < rings; i++) { ctx.beginPath(); ctx.arc(cx, cy, R * (0.8 - 0.055 * i), 0, TAU); fig.stroke({ color: hot ? 'red' : 'teal', width: 2, alpha: 0.75 - 0.07 * i }); ctx.stroke(); }
      ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.91, 0, TAU); fig.stroke({ color: 'muted', width: R * 0.13, alpha: 0.13 }); ctx.stroke();
      if (fr > 1e-4) {
        ctx.beginPath(); ctx.arc(cx, cy, R * 0.91, -Math.PI / 2, th); fig.stroke({ color: 'teal', width: R * 0.13, alpha: 0.75 }); ctx.stroke();
      }
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); fig.stroke({ color: 'muted', width: 1.6 }); ctx.stroke();
      ctx.beginPath();
      for (i = 0; i < 40; i++) {
        var a = TAU * i / 40, r0 = R * (i % 10 === 0 ? 0.84 : i % 5 === 0 ? 0.9 : 0.95);
        ctx.moveTo(cx + R * Math.sin(a), cy - R * Math.cos(a)); ctx.lineTo(cx + r0 * Math.sin(a), cy - r0 * Math.cos(a));
      }
      fig.stroke({ color: 'fg', width: 1.2, alpha: 0.6 }); ctx.stroke();
      for (i = 0; i < 4; i++) fig.text(String(i), cx + (R + 12) * Math.sin(i * TAU / 4), cy - (R + 12) * Math.cos(i * TAU / 4), { color: 'muted', size: 12, align: 'center', baseline: 'middle' });

      // the gold stop for g < 1: solid in the turn where the hand meets it, hollow while turns are still to come
      if (g < 0.9995) {
        var stop = 1 / (1 - g), left = Math.floor(stop / TURN + 1e-9) - laps, sa = -Math.PI / 2 + TAU * ((stop / TURN) % 1), c = Math.cos(sa), d = Math.sin(sa);
        fig.line(cx + c * R * 0.76, cy + d * R * 0.76, cx + c * R * 1.05, cy + d * R * 1.05, { color: 'gold', width: 10, alpha: 0.22 });
        fig.line(cx + c * R * 0.76, cy + d * R * 0.76, cx + c * R * 1.05, cy + d * R * 1.05, { color: 'gold', width: 4, dash: left > 0 ? [3, 5] : null });
        fig.label('stop', cx + R * 0.6 * (0.878 * c - 0.479 * d), cy + R * 0.6 * (0.878 * d + 0.479 * c), { color: 'gold', size: narrow ? 12 : 16 });
      }
      // the hand
      var hx = Math.cos(th), hy = Math.sin(th), col = hot ? 'red' : 'fg', tail = -0.14 * R;
      fig.line(cx, cy, cx + hx * R * 0.86, cy + hy * R * 0.86, { color: col, width: 10, alpha: 0.14 });
      ctx.beginPath(); ctx.moveTo(cx + hx * R * 0.96, cy + hy * R * 0.96); ctx.lineTo(cx - hy * 4.5, cy + hx * 4.5); ctx.lineTo(cx + hx * tail, cy + hy * tail); ctx.lineTo(cx + hy * 4.5, cy - hx * 4.5); ctx.closePath();
      ctx.fillStyle = fig.color(col); ctx.fill();
      fig.circle(cx, cy, 6.5, { fill: col, ring: 'stage', ringWidth: 2 });

      fig.label('I', cx - 6, fig.h - (narrow ? 12 : 15), { anchor: 'e', color: 'teal', size: narrow ? 10.5 : 14 });
      fig.text('= ' + fmt(I, 2), cx, fig.h - (narrow ? 12 : 15), { color: 'teal', size: 12.5, mono: true, baseline: 'middle' });
      if (laps > 0) fig.text(laps + (laps === 1 ? ' full turn' : ' full turns'), cx, narrow ? 9 : 14, { color: hot ? 'red' : 'teal', size: 12.5, weight: 600, align: 'center', baseline: 'middle' });
    };
  }
});
