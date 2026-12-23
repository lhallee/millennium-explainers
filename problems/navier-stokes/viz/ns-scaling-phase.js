/* With friction (-Lap)^a in dimension d, the copy mu^(2a-1) u(mu x) of a flow is again a flow, and its energy is the old one
   times mu^(4a-2-d). The exponent is zero on the line a = (d+2)/4. A disk's area is the energy, so the copy's disk has radius
   R mu^((4a-2-d)/2). The swirls are schematic: the copy is mu times smaller and turns mu^(2a) times faster, capped at 12. */
Kit.register('ns-scaling-phase', {
  tex: { d: 'd', a: 'a', line: 'a=\\tfrac{d+2}{4}', mu: '\\mu', r: '\\mu^{4a-2-d}', u: 'u', um: 'u_\\mu' },
  init: function (fig) {
    var fmt = Kit.fmt, SNAP = [[2, 1, '2D, a = 1'], [3, 1, '3D, a = 1'], [3, 1.25, '3D, a = 5/4'], [3, 1.002, '3D, a = 501/500']];
    var x0 = 1.5, x1 = 4.5, a0 = 0.5, a1 = 1.75, from = [3, 1], goal = [3, 1], go = fig.tween(1), turn = [0, 0], last = 0;
    var P = fig.plane({ x: [x0, x1], y: [a0, a1], box: function (w, h) { return [0, 0, w - (w < 560 ? 132 : Math.min(400, w * 0.4)), h]; }, pad: { t: 14, r: 10, b: 38, l: 42 } });
    var pt = fig.drag({ plane: P, x: 3, y: 1, r: 7.5, color: 'gold',
      constrain: function (x, y) { return [Kit.clamp(x, x0, x1), Kit.clamp(y, a0, a1)]; },
      onDrag: function () { go.set(1); goal = null; } });
    SNAP.forEach(function (q) {
      fig.button({ label: q[2], onClick: function () { from = [pt.x, pt.y]; goal = q; go.set(0); go.to(1, 700, 'inOutCubic'); } });
    });
    var mu = fig.slider({ label: 'Shrink factor', tex: 'mu', min: 1, max: 16, step: 0.1, value: 4 });
    fig.onReset = function () { goal = null; go.set(1); pt.x = 3; pt.y = 1; };
    fig.animate();

    function swirl(cx, cy, R, ang, col) {
      var ctx = fig.ctx, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25), arms = R > 14 ? 5 : 3;
      g.addColorStop(0, fig.color(col, 0.5)); g.addColorStop(0.55, fig.color(col, 0.16)); g.addColorStop(1, fig.color(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, 2 * Math.PI); ctx.fill();
      for (var part = 0; part < 3; part++) {
        ctx.beginPath();
        for (var k = 0; k < arms; k++) {
          for (var i = 0; i <= 10; i++) {
            var q = (part + i / 10) / 3, r = R * (0.12 + 0.88 * q), th = ang + 2 * Math.PI * k / arms - 2.7 * Math.log(0.25 + q);
            if (i) ctx.lineTo(cx + r * Math.cos(th), cy - r * Math.sin(th)); else ctx.moveTo(cx + r * Math.cos(th), cy - r * Math.sin(th));
          }
        }
        fig.stroke({ color: col, width: Math.max(0.8, Math.min(2.6, R / 16) * (1 - 0.25 * part)), alpha: 0.95 - 0.27 * part }); ctx.stroke();
      }
    }

    function ring(x, y, r, style) { fig.stroke(style); fig.ctx.beginPath(); fig.ctx.arc(x, y, r, 0, 2 * Math.PI); fig.ctx.stroke(); fig.ctx.setLineDash([]); }

    return function draw() {
      var ctx = fig.ctx, narrow = fig.w < 560, b = P.box, i;
      if (goal) { var v = go.value; pt.x = Kit.lerp(from[0], goal[0], v); pt.y = Kit.lerp(from[1], goal[1], v); if (!go.active) goal = null; }
      var d = pt.x, a = pt.y, m = mu.value, ex = 4 * a - 2 - d; if (Math.abs(ex) < 1e-9) ex = 0;
      var ratio = Math.pow(m, ex), col = ex === 0 ? 'violet' : ex < 0 ? 'red' : 'blue';

      // washes: alpha grows with the distance from the line, measured on screen
      var lx = P.X(x0), ly = P.Y((x0 + 2) / 4), rx = P.X(x1), ry = P.Y((x1 + 2) / 4), L = Math.hypot(rx - lx, ry - ly);
      var nx = (ry - ly) / L, ny = -(rx - lx) / L, mx = (lx + rx) / 2, my = (ly + ry) / 2, D = b.h * 0.62;
      [['blue', 1], ['red', -1]].forEach(function (s) {
        var g = ctx.createLinearGradient(mx, my, mx + s[1] * nx * D, my + s[1] * ny * D), y = s[1] > 0 ? b.t : b.b;
        g.addColorStop(0, fig.color(s[0], 0.05)); g.addColorStop(1, fig.color(s[0], 0.5));
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.lineTo(rx, y); ctx.lineTo(lx, y); ctx.closePath(); ctx.fill();
      });
      for (i = 2; i <= 4; i++) fig.line(P.X(i), b.t, P.X(i), b.b, { color: 'fg', width: 1, alpha: 0.28 });
      fig.line(b.l, P.Y(1), b.r, P.Y(1), { color: 'fg', width: 1, alpha: 0.16 });
      P.axes({ edge: true, xTicks: [2, 3, 4], yStep: 0.25 });
      fig.line(lx, ly, rx, ry, { color: 'violet', width: 7, alpha: 0.16 });
      fig.line(lx, ly, rx, ry, { color: 'violet', width: 3, dash: [2, 5] });
      fig.label('line', P.X(narrow ? 2.45 : 2.3), P.Y(narrow ? 1.3 : 1.2), { anchor: 's', color: 'violet', size: narrow ? 13 : 17 });
      fig.label('d', (b.l + b.r) / 2, b.b + 27, { color: 'muted', size: 15 });
      fig.label('a', b.l - 32, (b.t + b.b) / 2, { color: 'muted', size: 15 });

      // from the point straight to the line: the missing or spare friction
      var yc = (d + 2) / 4;
      if (Math.abs(a - yc) > 0.004) fig.line(P.X(d), P.Y(a), P.X(d), P.Y(yc), { color: col, width: 2.4, dash: [5, 4] });
      SNAP.forEach(function (q) { fig.circle(P.X(q[0]), P.Y(q[1]), 4.5, { fill: 'stage', ring: 'gold', ringWidth: 1.8 }); });
      fig.circle(P.X(d), P.Y(a), 17, { fill: 'gold', alpha: 0.2 });
      fig.occRect(b.l, b.t, b.w, b.h);

      // the inset: swirls above, energy disks below
      var X0 = b.r + (narrow ? 10 : 26), W = fig.w - X0 - (narrow ? 2 : 10), H = fig.h, R = Math.min(W * 0.21, H * 0.15);
      var xa = X0 + W * 0.25, xb = X0 + W * 0.75, yv = H * 0.2, ye = H * 0.6;
      var dt = Kit.clamp(fig.t - last, 0, 0.05); last = fig.t;
      turn[0] += 0.5 * dt; turn[1] += 0.5 * dt * Math.min(12, Math.pow(m, 2 * a));
      swirl(xa, yv, R, turn[0], 'gold');
      swirl(xb, yv, R / m, turn[1], 'gold');
      ring(xb, yv, R, { color: 'muted', width: 1, dash: [3, 4], alpha: 0.7 });
      fig.label('u', xa, yv + R + 17, { color: 'gold', size: narrow ? 14 : 17 });
      fig.label('um', xb, yv + R + 17, { color: 'gold', size: narrow ? 14 : 17 });

      var rc = R * Math.sqrt(ratio), top = ye - R * 1.18, hh = 2.36 * R, hw = W * 0.235, big = rc > hw;
      fig.circle(xa, ye, R, { fill: 'gold', alpha: 0.28 });
      ring(xa, ye, R, { color: 'gold', width: 2.2 });
      ctx.save(); ctx.beginPath(); ctx.rect(xb - hw, top, 2 * hw, hh); ctx.clip();
      fig.circle(xb, ye, Math.min(rc, 4000), { fill: col, alpha: 0.42 });
      ring(xb, ye, Math.min(rc, 4000), { color: col, width: 2.2 });
      ctx.restore();
      ring(xb, ye, R, { color: 'gold', width: 1.4, dash: [4, 4] });
      if (big) for (i = -1; i <= 1; i += 2) fig.arrow(xb + i * (hw - 12), ye, xb + i * (hw + 1), ye, { color: col, width: 2, head: 7 });

      var yt = H * 0.84, val = ratio >= 1000 || ratio < 0.001 ? fmt.sig(ratio, 2) : fmt(ratio, ratio < 0.1 ? 4 : ratio < 10 ? 3 : 1);
      if (narrow) {
        fig.label('r', X0 + W / 2, yt - 6, { color: col, size: 14 });
        fig.text('= ' + val, X0 + W / 2, yt + 17, { color: col, size: 12.5, mono: true, align: 'center', baseline: 'middle' });
      } else fig.mathText([{ tex: 'r' }, ' = ' + val], X0 + W / 2, yt, { size: 12.5, mono: true, color: col, align: 'center' });
    };
  }
});
