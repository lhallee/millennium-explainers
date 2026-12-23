/* The mirror test for K(t) = c1 e^(-E1 t) + c2 e^(-E2 t), with c1 = 1, E1 = 0.6, E2 = 1.8. Two times s and t face their
   images across t = 0. Solid arcs join each point to its own image (K(2s) and K(2t)), dashed arcs cross (K(s+t) twice).
   K(2s)K(2t) - K(s+t)^2 = c1 c2 (e^(-E1 s - E2 t) - e^(-E1 t - E2 s))^2, so its sign is the sign of c2. */
Kit.register('ym-reflection-positivity', {
  tex: { s: 's', t: 't', ms: '-s', mt: '-t', own: 'K(2s)\\,K(2t)', cross: 'K(s+t)^2', diff: '\\text{difference}', c1: 'c_1', c2: 'c_2', refl: '\\refl' },
  init: function (fig) {
    var E1 = 0.6, E2 = 1.8, S0 = 0.5, T0 = 1.5;
    function K(t, c) { return Math.exp(-E1 * t) + c * Math.exp(-E2 * t); }
    function gap(s, t, c) { return K(2 * s, c) * K(2 * t, c) - Math.pow(K(s + t, c), 2); }
    var worst = 0;
    for (var i = 1; i <= 12; i++) for (var j = 1; j <= 12; j++) {
      var s0 = i / 4, t0 = j / 4, cc = -0.4 + 0.1 * i;
      worst = Math.max(worst, Math.abs(gap(s0, t0, cc) - cc * Math.pow(Math.exp(-E1 * s0 - E2 * t0) - Math.exp(-E1 * t0 - E2 * s0), 2)));
    }
    if (worst > 1e-12) console.error('ym-reflection-positivity: the identity fails by', worst);

    var c2 = fig.slider({ label: 'Second weight', tex: 'c2', min: -0.4, max: 1, step: 0.01, value: 0.5, marks: [{ at: 0, color: 'violet', title: 'zero' }], snap: [0] });
    var P = fig.plane({ x: [-3.3, 3.3], y: [0, 1], pad: { t: 10, r: 14, b: 26, l: 14 }, box: function (w, h) { return [0, 0, w, h * 0.6]; } });
    function keep(x) { return [Kit.clamp(x, 0.1, 3), 0]; }
    var hs = fig.drag({ plane: P, x: S0, y: 0, r: 8, color: 'gold', constrain: keep });
    var ht = fig.drag({ plane: P, x: T0, y: 0, r: 8, color: 'gold', constrain: keep });

    function hatch(x, y, w, h) {
      var c = fig.ctx;
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      fig.stroke({ color: 'red', width: 1.3, alpha: 0.75 }); c.beginPath();
      for (var u = x - h; u < x + w; u += 7) { c.moveTo(u, y + h); c.lineTo(u + h, y); }
      c.stroke(); c.restore();
    }
    /* A quantity with a sign: teal and filled when it is at least 0, red, dashed, and hatched when it is negative. */
    function signed(x, y, w, h, ok) {
      if (ok) fig.rect(x, y, w, h, { fill: 'teal', alpha: 0.35, color: 'teal', width: 2 });
      else { hatch(x, y, w, h); fig.stroke({ color: 'red', width: 2, dash: [5, 3] }); fig.ctx.strokeRect(x, y, w, h); fig.ctx.setLineDash([]); }
    }

    return function draw() {
      var w = fig.w, h = fig.h, small = w < 620, c = c2.value, ctx = fig.ctx, s = hs.x, t = ht.x, b = P.box, ok = c >= 0;
      var y0 = P.Y(0), top = b.h - 8, mx = P.X(0), big = small ? 13 : 16;

      // the two half-lines and the mirror, which dims when the test fails
      var wash = ctx.createLinearGradient(b.l, 0, mx, 0);
      wash.addColorStop(0, fig.color('violet', 0)); wash.addColorStop(1, fig.color('violet', ok ? 0.14 : 0.04));
      ctx.fillStyle = wash; ctx.fillRect(b.l, b.t, mx - b.l, y0 - b.t);
      fig.line(b.l, y0, b.r, y0, { color: 'muted', width: 1.2 });
      if (ok) fig.line(mx, b.t, mx, y0 + 10, { color: 'violet', width: 9, alpha: 0.16 });
      fig.line(mx, b.t, mx, y0 + 10, { color: 'violet', width: ok ? 3 : 2, alpha: ok ? 1 : 0.45, dash: ok ? null : [6, 5] });
      fig.label('refl', mx + 9, b.t + 2, { anchor: 'nw', color: 'violet', size: small ? 14 : 18, alpha: ok ? 1 : 0.6 });

      // arcs, as thick as the correlation at their separation
      function arc(p, q, cross) {
        var v = K(p + q, c), xa = P.X(-q), xb = P.X(p), rx = (xb - xa) / 2, ry = top * Math.pow((p + q) / 6, 0.8);
        fig.stroke({ color: 'gold', width: 1 + (small ? 8 : 12) * Math.max(0, v), alpha: cross ? 0.42 : 0.92, dash: cross ? [9, 6] : null });
        ctx.lineCap = 'butt';
        ctx.beginPath(); ctx.ellipse((xa + xb) / 2, y0, rx, ry, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
      }
      arc(s, t, true); arc(t, s, true); arc(t, t, false); arc(s, s, false);
      [[s, 'ms'], [t, 'mt']].forEach(function (e) {
        fig.circle(P.X(-e[0]), y0, 7, { fill: 'stage', ring: 'gold', ringWidth: 2.2 });
      });
      var near = Math.abs(P.X(s) - P.X(t)) < 24, ly = y0 + 12;
      fig.label('s', P.X(s) - (near && s <= t ? 9 : near ? -9 : 0), ly, { anchor: 'n', color: 'gold', size: big });
      fig.label('t', P.X(t) + (near && s <= t ? 9 : near ? -9 : 0), ly, { anchor: 'n', color: 'gold', size: big });
      fig.label('ms', P.X(-s) + (near && s <= t ? 11 : near ? -11 : 0), ly, { anchor: 'n', color: 'gold', size: big, alpha: 0.75 });
      fig.label('mt', P.X(-t) - (near && s <= t ? 11 : near ? -11 : 0), ly, { anchor: 'n', color: 'gold', size: big, alpha: 0.75 });

      // bars: the product of the solid arcs, the square of the dashed one, and what is left
      var own = K(2 * s, c) * K(2 * t, c), cr = Math.pow(K(s + t, c), 2), d = own - cr;
      var by = h * 0.6 + (small ? 14 : 22), row = (h - by - (small ? 6 : 14)) / 3, bh = row * 0.6;
      var lx = small ? 88 : 150, sq = Math.min(small ? 46 : 92, h * 0.4 - 70), area = small ? w - 2 * sq - 34 : w - 2 * sq - 110, bw = area - lx - (small ? 12 : 30);
      var unit = bw / Math.max(own, cr), mid = by + bh / 2, z = small ? 11.5 : 15;
      fig.label('own', lx - 10, mid, { anchor: 'e', color: 'gold', size: z });
      fig.label('cross', lx - 10, mid + row, { anchor: 'e', color: 'gold', size: z });
      fig.label('diff', lx - 10, mid + 2 * row, { anchor: 'e', color: ok ? 'teal' : 'red', size: small ? 11.5 : 14 });
      fig.rect(lx, by, own * unit, bh, { fill: 'gold', alpha: 0.45, color: 'gold', width: 2 });
      fig.rect(lx, by + row, cr * unit, bh, { fill: 'gold', alpha: 0.1 });
      fig.stroke({ color: 'gold', width: 2, dash: [6, 4] }); ctx.strokeRect(lx, by + row, cr * unit, bh); ctx.setLineDash([]);
      var xa = lx + own * unit, xb = lx + cr * unit, dy = by + 2 * row, dw = Math.abs(d) * unit;
      [xa, xb].forEach(function (x) { fig.line(x, by + bh + 1, x, dy + bh, { color: ok ? 'teal' : 'red', width: 1, dash: [2, 3], alpha: 0.7 }); });
      if (dw > 0.4) signed(Math.min(xa, xb), dy, dw, bh, ok);
      else fig.line(xa, dy, xa, dy + bh, { color: 'teal', width: 2.5 });
      var txt = Math.abs(d) < 5e-7 ? '0' : Kit.fmt.signed(d, 4);
      fig.text(txt, Math.min(xa, xb) - 10, dy + bh / 2, { color: ok ? 'teal' : 'red', size: small ? 11.5 : 13, weight: 600, align: 'right', baseline: 'middle' });

      // the weights as areas of squares: a negative one is the area of nothing
      var qx = w - 2 * sq - (small ? 16 : 56), qy = h - (small ? 24 : 38), l1 = sq, l2 = sq * Math.sqrt(Math.abs(c));
      signed(qx, qy - l1, l1, l1, true);
      if (l2 > 0.5) signed(qx + sq + (small ? 8 : 20), qy - l2, l2, l2, ok);
      else fig.circle(qx + sq + (small ? 8 : 20), qy, 3, { fill: 'teal' });
      fig.label('c1', qx + l1 / 2, qy + 4, { anchor: 'n', color: 'teal', size: big });
      fig.label('c2', qx + sq + (small ? 8 : 20) + Math.max(l2, 14) / 2, qy + 4, { anchor: 'n', color: ok ? 'teal' : 'red', size: big });
    };
  }
});
