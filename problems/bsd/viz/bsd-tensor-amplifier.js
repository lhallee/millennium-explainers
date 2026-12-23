/* Adding 3 modulo 5 with k tensor copies of the test. The right shift has rank fraction 1 for every k, each wrong shift
   2^(-k), so the wrong sum is 4 * 2^(-k). Inset: the general bounds, right at least 1 - k t^(-10) and wrong sum at most
   l^t (1 - delta)^k, against k on a logarithmic axis, with the mark at k = t^2. */
Kit.register('bsd-tensor-amplifier', {
  tex: { k: 'k', sum: '4\\cdot2^{-k}', each: '2^{-k}', one: '1', wrong: '\\ell^{\\,t}(1-\\delta)^k', right: '1-k\\,t^{-10}', t2: 'k=t^2', two: '2', zero: '0', h1: '\\tfrac12', dl: '\\delta', t: 't' },
  init: function (fig) {
    var ks = fig.slider({ label: 'Factors', tex: 'k', min: 1, max: 12, step: 1, value: 1 });
    var rs = fig.select({ label: 'Right shift', options: ['0', '1', '2', '3', '4'], value: '3' });
    var es = fig.select({ label: 'Prime ℓ', options: ['2', '3', '5'], value: '2' });
    var ds = fig.slider({ label: 'Loss', tex: 'dl', min: 0.02, max: 0.5, step: 0.01, value: 0.1 });
    var ts = fig.slider({ label: 'Size', tex: 't', min: 5, max: 40, step: 1, value: 20 });
    var kf = fig.follow(1, { tau: 0.22 }), good = [], TAU = 2 * Math.PI;
    for (var q = 0; q < 5; q++) good.push(fig.follow(q === 3 ? 1 : 0, { tau: 0.16 }));
    function split(w) { return Math.round(w * (w < 620 ? 0.58 : 0.57)); }
    var P = fig.plane({ x: [0, 600], y: [-14, 8], pad: 0, box: function (w, h) { return w < 620 ? [split(w) + 34, 28, w - 8, h - 30] : [split(w) + 62, 52, w - 32, h - 48]; } });
    /* a glass prism on the elliptical ring: rounded front, elliptical top */
    function col(x, base, rx, ry, H, name, al) {
      var c = fig.ctx, g;
      if (al < 0.01) return;
      g = c.createRadialGradient(x, base, 1, x, base, rx * 2.1); g.addColorStop(0, fig.color(name, 0.35 * al)); g.addColorStop(1, fig.color(name, 0));
      c.save(); c.translate(0, base * (1 - ry / rx)); c.scale(1, ry / rx); c.fillStyle = g; c.fillRect(x - 2.2 * rx, base - 2.2 * rx, 4.4 * rx, 4.4 * rx); c.restore();
      g = c.createLinearGradient(x - rx, 0, x + rx, 0); g.addColorStop(0, fig.color(name, 0.75 * al)); g.addColorStop(0.3, fig.color(name, 0.34 * al)); g.addColorStop(0.75, fig.color(name, 0.5 * al)); g.addColorStop(1, fig.color(name, 0.85 * al));
      c.beginPath(); c.moveTo(x - rx, base - H); c.lineTo(x - rx, base); c.ellipse(x, base, rx, ry, 0, Math.PI, 0, true); c.lineTo(x + rx, base - H); c.ellipse(x, base - H, rx, ry, 0, 0, Math.PI, false); c.closePath();
      c.fillStyle = fig.color('stage', 0.8 * al); c.fill(); c.fillStyle = g; c.fill(); fig.stroke({ color: name, width: 1.3, alpha: al }); c.stroke();
      c.beginPath(); c.ellipse(x, base - H, rx, ry, 0, 0, TAU); c.fillStyle = fig.color('stage', al); c.fill(); c.fillStyle = fig.color(name, 0.78 * al); c.fill(); c.stroke();
    }

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, sm = w < 620, W = split(w), k = ks.value, kv = kf.to(k).value, r = Number(rs.value), i, a, y;
      var f = Math.pow(2, -kv), prev = Math.pow(2, -Math.max(0, k - 1));
      var gw = sm ? 15 : 26, gx = W - (sm ? 26 : 62), cx = (gx - (sm ? 14 : 40)) / 2 + (sm ? 2 : 14), R = Math.min((gx - (sm ? 34 : 70)) / 2, sm ? 90 : 230) - (sm ? 14 : 20), Ry = R * (sm ? 0.42 : 0.3), H = h * (sm ? 0.42 : 0.47), cy = h - Ry - (sm ? 46 : 58);
      // the ring of shifts
      c.beginPath(); c.ellipse(cx, cy, R * 1.28, Ry * 1.42, 0, 0, TAU); c.fillStyle = fig.color('muted', 0.09); c.fill(); fig.stroke({ color: 'muted', width: 1, alpha: 0.35 }); c.stroke();
      c.beginPath(); c.ellipse(cx, cy, R, Ry, 0, 0, TAU); fig.stroke({ color: 'muted', width: 1.3, dash: [3, 5], alpha: 0.8 }); c.stroke(); c.setLineDash([]);
      var order = [0, 1, 2, 3, 4].map(function (j) { a = -Math.PI / 2 + (j - 0.5) * TAU / 5 + Math.PI; return { j: j, side: Math.abs(Math.cos(a)) > 0.8 ? (Math.cos(a) < 0 ? -1 : 1) : 0, x: cx + R * Math.cos(a), y: cy + Ry * Math.sin(a) }; }).sort(function (p, s) { return p.y - s.y; });
      order.forEach(function (o) {
        var g = good[o.j].to(o.j === r ? 1 : 0).value, sc = 0.84 + 0.2 * (o.y - cy + Ry) / (2 * Ry), rx = (sm ? 13 : 28) * sc, ry = rx * 0.36, hh = H * sc;
        if (g < 0.99) {                                          // the full height, and the half that has just been removed
          fig.stroke({ color: 'red', width: 1, dash: [3, 4], alpha: 0.45 * (1 - g) }); c.beginPath(); c.ellipse(o.x, o.y - hh, rx, ry, 0, 0, TAU); c.moveTo(o.x - rx, o.y - hh); c.lineTo(o.x - rx, o.y); c.moveTo(o.x + rx, o.y - hh); c.lineTo(o.x + rx, o.y); c.stroke(); c.setLineDash([]);
          var fade = Kit.clamp(k - kv, 0, 1);
          if (fade > 0.02) col(o.x + (1 - fade) * rx * 1.3, o.y - hh * prev / 2, rx, ry, hh * prev / 2, 'red', 0.45 * fade * (1 - g));
          col(o.x, o.y, rx, ry, hh * f, 'red', 1 - g);
        }
        col(o.x, o.y, rx, ry, hh, 'teal', g);
        fig.text(String(o.j), o.x + o.side * (rx + (sm ? 7 : 13)), o.side ? o.y + ry * 0.7 : o.y + ry + (sm ? 11 : 15), { size: sm ? 12.5 : 13, weight: 600, align: 'center', baseline: 'middle', color: o.j === r ? 'teal' : 'red' });
      });
      // one chip for each tensor factor
      var cs = sm ? 9 : 16, cg = sm ? 3 : 6, x0 = sm ? 26 : 44, yc = sm ? 14 : 26;
      fig.label('k', x0 - (sm ? 6 : 10), yc, { anchor: 'e', color: 'fg', size: sm ? 14 : 18 });
      for (i = 0; i < 12; i++) {
        var on = Kit.clamp(kv - i + 0.02, 0, 1), X = x0 + i * (cs + cg);
        fig.rect(X, yc - cs / 2, cs, cs, { color: 'muted', width: 1, alpha: 0.4 });
        if (on > 0) { c.fillStyle = fig.color('fg', 0.6 * on); c.fillRect(X, yc - cs / 2, cs, cs); }
      }
      // gauge of the wrong sum, from 0 to 2
      var gt = sm ? 54 : 84, gb = h - (sm ? 34 : 54), gy = gb - (gb - gt) * Math.min(1, 2 * f), g1 = c.createLinearGradient(gx, 0, gx + gw, 0);
      g1.addColorStop(0, fig.color('red', 0.8)); g1.addColorStop(0.35, fig.color('red', 0.4)); g1.addColorStop(1, fig.color('red', 0.75));
      fig.rect(gx, gt, gw, gb - gt, { fill: 'muted', alpha: 0.1 }); c.fillStyle = g1; c.fillRect(gx, gy, gw, gb - gy);
      fig.rect(gx, gt, gw, gb - gt, { color: 'muted', width: 1.3 }); fig.line(gx - 4, gy, gx + gw + 4, gy, { color: 'red', width: 2.4 });
      [[2, 'two'], [1, 'one'], [0, 'zero']].forEach(function (m) { y = gb - (gb - gt) * m[0] / 2; fig.line(gx + gw, y, gx + gw + 4, y, { color: 'muted', width: 1.2 }); if (!sm) fig.label(m[1], gx + gw + 7, y, { anchor: 'w', id: 'g' + m[0], size: 13, color: 'muted' }); });
      fig.label('sum', gx + gw / 2 + (sm ? 4 : 0), gt - 6, { anchor: 's', color: 'red', size: sm ? 12.5 : 17 });
      fig.text(k <= 2 ? String(4 / Math.pow(2, k)) : '1/' + Math.pow(2, k - 2), gx + gw / 2, gb + (sm ? 14 : 20), { color: 'red', size: 12.5, weight: 600, mono: true, align: 'center', baseline: 'middle' });

      // the general bounds
      var t = ts.value, d = ds.value, l = Number(es.value), K = t * t, xm = K * 1.45, A = t * Math.log(l) / Math.LN10, B = Math.log(1 - d) / Math.LN10, v = A + K * B, lo = Math.min(-4, Math.max(-60, A + xm * B)), hi = Math.max(3, A * 1.12);
      P.view.x0 = 0; P.view.x1 = xm; P.view.y0 = lo - 1; P.view.y1 = hi + (hi - lo) * 0.06; if (P.update) P.update();
      var L = P.X(0), Rr = P.X(xm), T = P.Y(P.view.y1), Bm = P.Y(P.view.y0), st = hi - lo > 40 ? 20 : hi - lo > 16 ? 10 : 5, zc = Kit.clamp(-A / B, 0, xm);
      c.save(); c.beginPath(); c.rect(L, T, Rr - L, Bm - T); c.clip();
      var g2 = c.createLinearGradient(0, P.Y(0), 0, Bm); g2.addColorStop(0, fig.color('teal', 0.2)); g2.addColorStop(1, fig.color('teal', 0.03)); c.fillStyle = g2; c.fillRect(P.X(zc), P.Y(0), Rr - P.X(zc), Bm - P.Y(0));
      for (i = Math.ceil(lo / st) * st; i <= hi; i += st) fig.line(L, P.Y(i), Rr, P.Y(i), { color: 'muted', width: 1, alpha: 0.22 });
      fig.line(P.X(K), T, P.X(K), Bm, { color: 'muted', width: 1.3, dash: [4, 4] });
      fig.line(L, P.Y(0), Rr, P.Y(0), { color: 'teal', width: 8, alpha: 0.16 }); fig.line(L, P.Y(0), Rr, P.Y(0), { color: 'teal', width: 2.6 });
      fig.line(L, P.Y(A), Rr, P.Y(A + xm * B), { color: 'red', width: 8, alpha: 0.15 }); fig.line(L, P.Y(A), Rr, P.Y(A + xm * B), { color: 'red', width: 2.6 });
      c.restore();
      fig.line(L, T, L, Bm, { color: 'muted', width: 1.4 }); fig.line(L, Bm, Rr, Bm, { color: 'muted', width: 1.4 });
      for (i = Math.ceil(lo / st) * st; i <= hi; i += st) {
        var e = String(Math.abs(i)).split('').map(function (ch) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]; }).join('');
        fig.text(i === 0 ? '1' : '10' + (i < 0 ? '⁻' : '') + e, L - 5, P.Y(i), { mono: true, size: sm ? 11 : 12, color: 'muted', align: 'right', baseline: 'middle' });
      }
      if (v >= lo - 1) fig.circle(P.X(K), P.Y(v), sm ? 4.5 : 6, { fill: 'red', ring: 'stage', ringWidth: 2 });
      fig.label('t2', P.X(K), Bm + 5, { anchor: 'n', color: 'muted', size: sm ? 12 : 15 });
      fig.label('k', L + (Rr - L) * 0.32, Bm + 5, { anchor: 'n', id: 'kx', color: 'muted', size: sm ? 13 : 16 });
      fig.label('wrong', Rr, T - (sm ? 4 : 8), { anchor: 'se', color: 'red', size: sm ? 12.5 : 17 });
      fig.label('right', Rr - 3, P.Y(0) - 6, { anchor: 'se', color: 'teal', size: sm ? 12 : 16 });
      var ex = Math.floor(v), man = Math.pow(10, v - ex), es2 = String(Math.abs(ex)).split('').map(function (ch) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]; }).join('');
      var s = man.toFixed(0) === '10' ? '9.9' : man.toFixed(1); s += (sm ? '×10' : ' × 10') + (ex < 0 ? '⁻' : '') + es2;
      if (v >= lo - 1) fig.text(s, P.X(K) - (sm ? 7 : 11), P.Y(v) + (sm ? 5 : 8), { color: 'red', mono: true, size: sm ? 11 : 12.5, weight: 600, align: 'right', baseline: 'middle' });
    };
  }
});
