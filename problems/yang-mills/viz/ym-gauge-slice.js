/* Gauge fixing as one point on each orbit, a schematic. Circles are orbits. The slice is a curve in polar form whose
   radius r(t) is a cubic with r(0) = 0 and r(1) = 1 through two handles at t = 1/3 and 2/3, and whose angle is a
   quadratic through the same handles. It meets the orbit of radius c where r(t) = c, one or three times. On a wide
   stage a second panel unrolls r(t), so that the crossings are those of a curve with a horizontal line. */
Kit.register('ym-gauge-slice', {
  tex: { r: 'r', t: 't', c: 'c' },
  init: function (fig) {
    var PI = Math.PI, TAU = 2 * PI, END = 1.6, HOLD = 2.75;    // the slice's outer angle, and the angle of the orbit's handle
    var N = 240, rs = new Float64Array(N + 1), ph = new Float64Array(N + 1);
    var wide = function (w) { return w >= 640; };
    var D = fig.plane({ x: [-1.06, 1.06], y: [-1.06, 1.06], equal: true, pad: 4, box: function (w, h) { return wide(w) ? [0, 0, Math.min(w * 0.56, h + 90), h] : [0, 0, w, h]; } });
    var U = fig.plane({ x: [0, 1], y: [0, 1.06], pad: { t: 22, r: 26, b: 34, l: 34 }, box: function (w, h) { return wide(w) ? [Math.min(w * 0.56, h + 90), 0, w, h] : [0, 0, w, h]; } });
    var H = [{ r: 0.68, p: -0.95 }, { r: 0.46, p: 1.0 }], orbit = 0.57;

    function radius(t, a, b) { return 13.5 * a * t * (t - 2 / 3) * (t - 1) - 13.5 * b * t * (t - 1 / 3) * (t - 1) + 4.5 * t * (t - 1 / 3) * (t - 2 / 3); }
    function angle(t) { var u = 3 * t; return H[0].p * (u - 2) * (u - 3) / 2 - H[1].p * (u - 1) * (u - 3) + END * (u - 1) * (u - 2) / 2; }
    /* A slice leaves the center at once and stays inside the outer circle until its end. */
    function valid(a, b) {
      if (9 * a - 4.5 * b + 1 < 0.12) return false;
      for (var i = 1; i < 60; i++) { var r = radius(i / 60, a, b); if (r < 0.015 || r > 0.995) return false; }
      return true;
    }
    function crossings(c) {
      var out = [];
      for (var i = 0; i < N; i++) {
        if ((rs[i] - c) * (rs[i + 1] - c) >= 0 && rs[i] !== c) continue;
        var lo = i / N, hi = (i + 1) / N, s = rs[i] < c ? 1 : -1;
        for (var k = 0; k < 30; k++) { var m = (lo + hi) / 2; if ((radius(m, H[0].r, H[1].r) - c) * s < 0) lo = m; else hi = m; }
        out.push((lo + hi) / 2);
      }
      return out;
    }
    function tabulate() { for (var i = 0; i <= N; i++) { rs[i] = radius(i / N, H[0].r, H[1].r); ph[i] = angle(i / N); } }
    /* The radius below which every orbit is met once: the lowest value to which the curve returns after a peak. */
    function uniqueRadius() {
      var best = 1, peak = 0;
      for (var i = 1; i <= N; i++) { if (rs[i] > peak) peak = rs[i]; else if (rs[i] < peak - 1e-9 && rs[i] < best) best = rs[i]; }
      return best;
    }
    tabulate();
    for (var q = 1; q < 50; q++) if (crossings(q / 50 + 0.0013).length % 2 !== 1) console.error('ym-gauge-slice: even number of crossings at ' + q / 50);

    var go = fig.tween(0), trip = null;
    function handle(n) {
      var t = (n + 1) / 3, h = fig.drag({ plane: D, x: H[n].r * Math.cos(H[n].p), y: H[n].r * Math.sin(H[n].p), r: 8, color: 'gold',
        constrain: function (x, y) {
          var r = Kit.clamp(Math.hypot(x, y), 0.06, 0.95), p = Math.atan2(y, x), old = H[n].r, other = H[1 - n].r;
          p += TAU * Math.round((H[n].p - p) / TAU);
          p = Kit.clamp(p, -2.6, 2.6);
          var ok = function (v) { return n ? valid(other, v) : valid(v, other); };
          if (!ok(r)) { var good = old, bad = r; for (var k = 0; k < 14; k++) { var m = (good + bad) / 2; if (ok(m)) good = m; else bad = m; } r = good; }
          H[n].r = r; H[n].p = p; trip = null;
          return [r * Math.cos(p), r * Math.sin(p)];
        } });
      h.t = t;
      return h;
    }
    handle(0); handle(1);
    fig.drag({ plane: D, x: orbit * Math.cos(HOLD), y: orbit * Math.sin(HOLD), r: 7, color: 'fg',
      constrain: function (x, y) { orbit = Kit.clamp(x * Math.cos(HOLD) + y * Math.sin(HOLD), 0.08, 0.96); trip = null; return [orbit * Math.cos(HOLD), orbit * Math.sin(HOLD)]; } });
    fig.button({ label: 'Go around the orbit', onClick: function () {
      tabulate();
      var c = crossings(orbit), from = trip ? trip.to : angle(c[0]), step = TAU, to = from;
      c.forEach(function (t) { var d = ((angle(t) - from) % TAU + TAU) % TAU; if (d > 1e-6 && d < TAU - 1e-6 && d < step) step = d; });
      to = from + step;
      trip = { from: from, to: to };
      go.set(0); go.to(1, 500 + 400 * step / TAU, 'inOutCubic');
    } });
    fig.onReset = function () { H[0].r = 0.68; H[0].p = -0.95; H[1].r = 0.46; H[1].p = 1.0; orbit = 0.57; trip = null; go.set(0); };

    /* A crossing: filled teal when it is the only one, hollow red when it is not. */
    function mark(x, y, single, r) {
      if (single) fig.circle(x, y, r, { fill: 'teal', ring: 'stage', ringWidth: 1.5 });
      else { fig.circle(x, y, r, { fill: 'stage', ring: 'red', ringWidth: r > 4 ? 2.4 : 1.4 }); }
    }

    return function draw() {
      tabulate();
      var ctx = fig.ctx, big = wide(fig.w), cx = D.X(0), cy = D.Y(0), R = D.X(1) - cx, ru = uniqueRadius(), i;
      var c = crossings(orbit), one = c.length === 1;
      // orbits, with the disc of unique choice under them
      fig.circle(cx, cy, ru * R, { fill: 'violet', alpha: 0.1 });
      ctx.setLineDash([]); ctx.lineWidth = 1; ctx.strokeStyle = fig.color('muted', 0.42);
      ctx.beginPath();
      for (i = 1; i <= 10; i++) { ctx.moveTo(cx + i / 10 * R, cy); ctx.arc(cx, cy, i / 10 * R, 0, TAU); }
      ctx.stroke();
      ctx.setLineDash([7, 5]); ctx.lineWidth = 2; ctx.strokeStyle = fig.color('violet');
      ctx.beginPath(); ctx.arc(cx, cy, ru * R, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      ctx.lineWidth = 1.8; ctx.strokeStyle = fig.color('fg', 0.8);
      ctx.beginPath(); ctx.arc(cx, cy, orbit * R, 0, TAU); ctx.stroke();
      // the slice
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (i = 0; i <= N; i++) { var x = cx + R * rs[i] * Math.cos(ph[i]), y = cy - R * rs[i] * Math.sin(ph[i]); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.lineWidth = 8; ctx.strokeStyle = fig.color('gold', 0.16); ctx.stroke();
      ctx.lineWidth = 2.8; ctx.strokeStyle = fig.color('gold'); ctx.stroke(); ctx.lineJoin = 'miter';
      fig.circle(cx, cy, 3.5, { fill: 'gold' });
      for (i = 1; i < 10; i++) {
        if (Math.abs(i / 10 - orbit) < 0.03) continue;
        var o = crossings(i / 10 + 1e-7);
        o.forEach(function (t) { mark(cx + R * i / 10 * Math.cos(angle(t)), cy - R * i / 10 * Math.sin(angle(t)), o.length === 1, big ? 3 : 2.4); });
      }
      if (trip) {
        var at = trip.from + (trip.to - trip.from) * go.value;
        ctx.lineWidth = 5; ctx.strokeStyle = fig.color('fg', 0.45); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(cx, cy, orbit * R, -trip.from, -at, true); ctx.stroke(); ctx.lineCap = 'butt';
      }
      c.forEach(function (t) { mark(cx + R * orbit * Math.cos(angle(t)), cy - R * orbit * Math.sin(angle(t)), one, big ? 7 : 5.5); });
      if (trip) fig.circle(cx + R * orbit * Math.cos(at), cy - R * orbit * Math.sin(at), 4, { fill: 'fg', ring: 'stage', ringWidth: 1.5 });
      if (!big) return;

      // the slice unrolled: radius against position along it
      var b = U.box, yo = U.Y(orbit);
      fig.rect(b.l, U.Y(ru), b.w, b.b - U.Y(ru), { fill: 'violet', alpha: 0.1 });
      for (i = 1; i <= 10; i++) fig.line(b.l, U.Y(i / 10), b.r, U.Y(i / 10), { color: 'muted', width: 1, alpha: 0.28 });
      fig.line(b.l, U.Y(ru), b.r, U.Y(ru), { color: 'violet', width: 2, dash: [7, 5] });
      fig.line(b.l, yo, b.r, yo, { color: 'fg', width: 1.8, alpha: 0.8 });
      fig.line(b.l, b.b, b.r, b.b, { color: 'muted', width: 1.2 });
      fig.line(b.l, b.b, b.l, b.t, { color: 'muted', width: 1.2 });
      ctx.beginPath();
      for (i = 0; i <= N; i += 2) { if (i) ctx.lineTo(U.X(i / N), U.Y(rs[i])); else ctx.moveTo(U.X(0), U.Y(0)); }
      ctx.lineWidth = 2.5; ctx.strokeStyle = fig.color('gold'); ctx.stroke();
      c.forEach(function (t) {
        fig.line(U.X(t), yo, U.X(t), b.b, { color: one ? 'teal' : 'red', width: 1.25, dash: [3, 4], alpha: 0.8 });
        mark(U.X(t), yo, one, 7);
      });
      fig.label('r', b.l, b.t - 4, { anchor: 's', size: 15, color: 'muted' });
      fig.label('t', b.r, b.b + 6, { anchor: 'n', size: 15, color: 'muted' });
      fig.label('c', b.l - 9, yo, { anchor: 'e', size: 15, color: 'fg' });
    };
  }
});
