/* Remainder of the smoothed prime-power sum after its main terms, sampled at x = log X = i log(1e5)/576 from the point counts of the
   curves 37a and 389a. Zeros on the line keep it in a band. A quadruple 1 +- b +- i tau adds a term of size e^(bx)/|b + i tau|^2.
   r holds first differences in thousandths. Zeros were computed with mpmath. */
(function () {
  var DATA = {
    '37': { z: [5.0032, 6.8704, 8.0143, 9.9331, 10.7751, 11.7573, 12.9584, 15.6039, 16.192, 17.1417, 18.0637, 18.7872, 19.8148, 21.3228, 22.6204, 23.3283, 24.1692, 25.6572, 26.8145, 27.3391, 28.1902, 29.0297, 29.2817],
      r: '0 -12 -13 -13 -14 -14 -14 -15 -15 -16 -16 -16 -17 -17 -18 -18 -18 -19 -19 -20 -20 -20 -21 -21 -22 -21 -23 -23 -23 -23 -24 -25 -24 -26 -25 -22 -12 -13 -13 -14 -14 -15 -15 -15 -16 -16 -16 -17 -18 -17 -18 -19 -19 -19 -20 -19 1 1 1 0 0 0 -1 -2 -1 -3 -2 -3 -3 -4 -4 -5 -5 -5 -6 -6 -6 -7 -8 -7 -9 -2 4 4 3 2 3 2 1 1 1 0 0 0 -1 -1 -2 -2 1 3 2 2 2 1 0 -6 -7 -7 -8 -8 -10 -16 -17 -17 -17 -18 -19 -18 -20 -19 -19 1 1 1 0 0 -1 -1 -1 4 5 6 5 4 4 4 3 3 3 4 9 8 8 7 7 7 6 6 6 5 5 4 4 3 3 3 2 1 -4 -4 -5 -5 2 2 1 1 1 0 -1 -8 -15 -15 -14 -7 -10 -12 -12 -12 -13 -13 -13 -14 -12 -13 -13 -14 -10 1 2 -2 -3 -3 -4 2 10 13 20 19 20 18 16 17 16 15 15 4 7 14 13 13 12 6 2 1 -7 -10 -10 -10 -10 -13 -15 -13 0 2 1 -1 -3 -4 -5 -5 -9 -10 -14 -30 -27 -15 -6 0 9 7 8 5 3 0 0 9 8 11 8 9 8 9 0 -1 -16 -14 -5 3 7 2 -3 -12 -12 -12 -1 1 0 -1 1 5 5 8 16 15 13 11 6 6 6 2 -5 7 7 0 1 5 5 7 6 -6 -6 -7 0 1 -2 3 6 10 3 -2 -2 -7 -14 -10 -6 -8 -16 -26 -30 -30 -31 -21 -26 -20 -6 -3 -9 -6 3 4 12 17 18 18 20 25 31 28 29 26 16 13 11 18 18 11 4 6 1 11 0 -9 -13 -15 -24 -24 -22 -16 -12 -2 5 2 1 -3 1 0 -1 11 11 5 -10 -13 -27 -32 -23 -10 -6 3 3 4 4 7 6 1 -6 -10 -9 -6 -9 -2 3 -2 -1 4 13 15 11 11 18 9 16 25 22 11 10 15 0 -5 -18 -17 -13 -11 -6 0 5 7 5 0 -2 5 14 4 -7 -11 -7 1 3 7 -2 -6 -2 6 7 -5 -19 -11 -7 -8 -11 -13 -12 -5 -8 -8 -2 -5 -3 1 1 -1 -10 -12 -2 2 7 17 24 12 10 5 9 8 2 3 3 -3 -15 -13 4 10 5 4 2 14 7 7 0 -3 -7 -1 11 15 15 14 6 8 2 8 -2 -8 -8 -6 -1 -9 -12 2 -5 -5 -2 -10 -2 -6 -7 1 -8 -13 -25 -30 -22 -27 -22 -21 -18 -7 -12 -5 5 8 14 21 16 18 26 20 18 16 18 22 23 19 27 14 8 5 4 6 8 -2 -8 4 9 -1 -8 -9 1 -6 -19 -18 -19 -18 -11 -7 -2 6 5 -10 -21 -11 -17 -7 -9 -5 -10 -6 -9 -8 -1 -5 -2 6 6 9 5 6 12 11 10 13 13 8 7 4 11 2 4 0 3' },
    '389': { z: [2.8761, 4.4169, 5.7934, 6.986, 7.4749, 8.6332, 9.6331, 10.3514, 11.1109, 11.9335, 12.6672, 13.6249, 15.5056, 15.9116, 16.2501, 17.1799, 17.8677, 18.6909, 19.2734, 19.8612, 20.4477, 22.2135, 22.4594, 23.012, 23.9327, 24.5549, 25.867, 26.2596, 26.7497, 27.5482, 28.3195, 28.7004, 29.1321, 29.7315],
      r: '0 11 10 9 9 8 7 6 5 5 3 3 2 2 0 0 -1 -2 -3 -3 -4 -5 -6 -7 -7 -9 -9 -9 -11 -12 -12 -13 -14 -14 -16 -12 -3 -4 -4 -6 -6 -8 -8 -8 -10 -10 -11 -12 -13 -14 -14 -15 -16 -17 -18 -17 -5 -5 -6 -7 -8 -9 -9 -10 -11 -12 -12 -14 -14 -15 -15 -17 -17 -18 -19 -20 -20 -22 -22 -23 -23 -16 -6 -6 -8 -8 -10 -10 -10 -12 -12 -13 -14 -15 -16 -16 -17 -18 -1 8 7 7 6 5 4 -3 -5 -5 -6 -6 -8 -3 -4 -5 -6 -7 -7 -8 -9 -10 -10 6 5 4 4 3 2 1 0 8 11 9 9 9 7 7 6 5 4 5 10 9 13 27 26 26 25 24 12 7 6 5 5 4 2 3 1 2 10 10 9 8 9 8 7 5 -2 -4 -4 2 8 8 5 -4 -6 -8 -9 -10 -10 -12 -12 -8 2 1 0 0 -1 4 2 -16 -20 -21 -22 -21 -20 -23 -31 -31 -32 -30 -24 -26 -26 -27 -28 -32 -30 -24 -24 -26 -25 -23 -22 -22 -14 -9 -4 -5 -6 -1 8 9 21 21 21 23 26 26 25 26 32 31 35 39 38 36 35 30 25 25 24 25 23 14 12 9 9 8 -3 -4 -4 -10 -6 -7 -4 -3 7 4 4 -4 0 -3 -4 -4 4 2 2 1 -1 -5 -5 -5 -7 -6 -5 -1 5 -1 -9 -10 -3 -3 -7 -4 -3 0 -1 -7 -13 -10 -11 -11 -9 -6 -8 -6 -4 0 1 1 -3 -2 -1 10 7 -4 -13 -8 -1 -8 -17 -13 -6 -12 -21 -20 -17 -20 -19 -17 -18 -16 -16 -13 -8 -8 -4 -6 -4 -8 -3 4 6 14 14 12 5 5 5 -1 8 14 15 14 12 14 26 16 8 -5 -6 12 18 15 14 17 9 0 -1 1 -2 -5 -4 -4 -10 -19 -6 7 14 16 32 48 48 36 36 36 34 24 21 23 14 4 12 -1 -4 -13 -15 -3 -7 -14 -17 -16 -5 -11 -13 -13 -9 -4 -5 -14 -5 0 7 2 -6 -10 -14 -22 -23 -27 -22 -15 -15 -21 -31 -42 -41 -44 -44 -48 -46 -42 -31 -22 -13 1 10 14 10 6 6 10 5 -6 2 3 2 20 16 6 5 -1 -1 6 15 18 13 15 20 14 17 18 15 19 19 20 25 23 17 12 25 40 35 28 19 23 16 12 10 10 4 -5 -9 -13 -4 -11 -1 1 6 5 -2 -12 -8 -3 -6 -16 -18 -22 -21 -16 -14 0 8 9 -1 7 4 -3 -1 -2 -2 -4 -4 -5 -11 -3 -11 -3 3 16 21 22 11 0 9 8 12 3 -12 -12 -5 -3 -8 -15 -19 -15 -11 -11 -11 -5 -4 -8 -21 -31 -45 -43 -32 -16 -22 -26 -21 -12 -15 -21 -17 -19 -20 -12 -6 -2 -3 9 15 28 33 31 23 29 37 30 24 29 16 5 11 13 10 8 9 -8 -11 -5 -5 -1 4 6 10' }
  };
  Kit.register('bsd-zero-line-explorer', {
    tex: { re: '\\Re s', one: '1', x: 'x=\\log X', beta: '\\beta', tau: '\\tau', rho: 'R(x)+\\rho\\text{-terms}', R: 'R(x)' },
    init: function (fig) {
      var XM = Math.log(1e5), n = 577, sets = {}, id;
      for (id in DATA) {
        var v = 0, lo = 0, hi = 0, r = new Float64Array(n); DATA[id].r.split(' ').forEach(function (s, i) { v += +s; r[i] = v / 1000; lo = Math.min(lo, r[i]); hi = Math.max(hi, r[i]); });
        sets[id] = { z: DATA[id].z, r: r, lo: lo - 0.15, hi: hi + 0.15 };
      }
      var xs = new Float64Array(n), ys = new Float64Array(n); for (var q = 0; q < n; q++) xs[q] = XM * q / (n - 1);
      var curve = fig.select({ label: 'Conductor', options: [['37', '37'], ['389', '389']], value: '37' });
      var xm = fig.slider({ label: 'X up to', min: 3, max: XM, step: 0.01, value: Math.log(1e4), format: function (t) { return String(Math.round(Math.exp(t))).replace(/([0-9])([0-9]{3})$/, '$1,$2'); } });
      var back = fig.tween(0.25), going = false, auto = false;
      function split(w) { return Math.round(w * (w < 620 ? 0.38 : 0.36)); }
      var S = fig.plane({ x: [0, 2], y: [-30, 30], pad: 0, box: function (w, h) { var s = w < 620; return [0 + (s ? 24 : 48), 0 + (s ? 12 : 22), split(w) - (s ? 8 : 20), h - (s ? 24 : 42)]; } });
      var F = fig.plane({ x: [0, Math.log(1e4)], y: [-2, 1], pad: 0, box: function (w, h) { var s = w < 620; return [split(w) + (s ? 32 : 56), 0 + (s ? 22 : 38), w - (s ? 12 : 34), h - (s ? 24 : 42)]; } });
      var ghost = fig.drag({ plane: S, x: 1.25, y: 5, r: 8, color: 'red', constrain: function (x, y) { var b = Kit.clamp(x - 1, -0.6, 0.6); return [1 + (Math.abs(b) < 0.02 ? 0 : b), Kit.clamp(y, 2, 28)]; }, onDrag: function () { if (!auto) going = false; } });
      fig.button({ label: 'Return to the line', onClick: function () { back.set(ghost.x - 1); back.to(0, 1600, 'inOutCubic'); going = true; } });
      fig.onReset = function () { going = false; back.set(0.25); };
      var y0 = fig.follow(-2, { tau: 0.16 }), y1 = fig.follow(2, { tau: 0.16 }), xf = fig.follow(Math.log(1e4), { tau: 0.12 });

      function wave(b, t, x) { // 2 Re [e^((b + it)x) / (b + it)^2]
        var d = b * b + t * t, e = 2 * Math.exp(b * x) / (d * d); return e * ((b * b - t * t) * Math.cos(t * x) + 2 * b * t * Math.sin(t * x));
      }
      return function draw() {
        if (going) { auto = true; ghost.set(1 + back.value, ghost.y); auto = false; if (!back.active) going = false; }
        var c = fig.ctx, w = fig.w, h = fig.h, small = w < 620, D = sets[curve.value], b = ghost.x - 1, t = ghost.y, off = Math.abs(b) > 1e-6, X1 = xf.to(xm.value).value, i, g, mn = D.lo, mx = D.hi;
        for (i = 0; i < n; i++) { ys[i] = D.r[i] + wave(b, t, xs[i]) + (off ? wave(-b, t, xs[i]) : 0); if (xs[i] <= X1) { mn = Math.min(mn, ys[i]); mx = Math.max(mx, ys[i]); } }
        var pd = (mx - mn) * 0.1; F.view.x1 = X1; F.view.y0 = y0.to(mn - pd).value; F.view.y1 = y1.to(mx + pd).value;

        // the strip
        var l = S.X(0), r = S.X(2), top = S.Y(30), bot = S.Y(-30), mid = S.X(1);
        g = c.createLinearGradient(l, 0, r, 0); g.addColorStop(0, fig.color('violet', 0.03)); g.addColorStop(0.5, fig.color('violet', 0.2)); g.addColorStop(1, fig.color('violet', 0.03)); c.fillStyle = g; c.fillRect(l, top, r - l, bot - top);
        fig.line(l, top, l, bot, { color: 'muted', width: 1.2, alpha: 0.6 }); fig.line(r, top, r, bot, { color: 'muted', width: 1.2, alpha: 0.6 }); fig.line(l, S.Y(0), r, S.Y(0), { color: 'muted', width: 1, alpha: 0.5 });
        fig.line(mid, top, mid, bot, { color: 'violet', width: 9, alpha: 0.16 }); fig.line(mid, top, mid, bot, { color: 'violet', width: 2.4 });
        c.beginPath(); D.z.forEach(function (z) { if (z > 29.7) return; [z, -z].forEach(function (s) { var y = S.Y(s); c.moveTo(mid + (small ? 2.8 : 4.4), y); c.arc(mid, y, small ? 2.8 : 4.4, 0, 2 * Math.PI); }); });
        c.fillStyle = fig.color('teal'); c.fill(); fig.stroke({ color: 'stage', width: 1 }); c.stroke();
        var tk = { color: 'muted', size: small ? 11 : 12.5, weight: 500, align: 'center', baseline: 'middle' };
        [0, 1, 2].forEach(function (k) { fig.text(String(k), S.X(k), bot + (small ? 12 : 14), k === 1 ? { color: 'violet', size: tk.size, weight: 600, align: 'center', baseline: 'middle' } : tk); });
        tk.align = 'right'; [-20, 0, 20].forEach(function (k) { fig.text(k < 0 ? '−' + -k : String(k), l - 5, S.Y(k), tk); });
        if (!small) fig.label('re', mid, bot + 31, { color: 'fg', size: 14 });

        // the ghost and its mirrors
        var gx = S.X(1 + b), gm = S.X(1 - b), gy = S.Y(t), gn = S.Y(-t), R = small ? 4.5 : 7;
        c.beginPath(); c.rect(Math.min(gx, gm), gy, Math.abs(gx - gm), gn - gy); fig.stroke({ color: 'red', width: 1.2, alpha: 0.55, dash: [3, 4] }); c.stroke(); c.setLineDash([]);
        [[gx, gy, 1], [gm, gy, 0], [gx, gn, 0], [gm, gn, 0]].forEach(function (p) {
          var gr = c.createRadialGradient(p[0], p[1], 1, p[0], p[1], R * 3.4); gr.addColorStop(0, fig.color('red', p[2] ? 0.6 : 0.35)); gr.addColorStop(1, fig.color('red', 0)); c.beginPath(); c.arc(p[0], p[1], R * 3.4, 0, 2 * Math.PI); c.fillStyle = gr; c.fill();
          if (!p[2]) fig.circle(p[0], p[1], R * 0.8, { fill: 'stage', ring: 'red', ringWidth: 2.2 });
        });
        var side = gx + (small ? 40 : 90) < r ? 1 : -1;
        var gt = (1 + b).toFixed(2) + ' + ' + t.toFixed(1) + 'i', tx = side > 0 ? Math.min(gx + 12, r - (small ? 62 : 80)) : Math.max(l + 3, gx - (small ? 72 : 95)), tw = fig.measure(gt, small ? 11.5 : 14, 600), tyy = gy - (small ? 18 : 24);
        c.beginPath(); c.roundRect(tx - 5, tyy - (small ? 8 : 11), tw + 10, small ? 16 : 22, 6); c.fillStyle = fig.color('stage', 0.88); c.fill();
        fig.text(gt, tx, tyy, { color: 'red', size: small ? 11.5 : 14, weight: 600, align: 'left', baseline: 'middle' });

        // the remainder and its band
        var a0 = F.X(0), a1 = F.X(X1), at = F.Y(F.view.y1), ab = F.Y(F.view.y0), bt = F.Y(D.hi), bb = F.Y(D.lo);
        g = c.createLinearGradient(0, bt, 0, bb); g.addColorStop(0, fig.color('teal', 0.3)); g.addColorStop(0.5, fig.color('teal', 0.14)); g.addColorStop(1, fig.color('teal', 0.3)); c.fillStyle = g; c.fillRect(a0, bt, a1 - a0, bb - bt);
        fig.line(a0, bt, a1, bt, { color: 'teal', width: 1.3, alpha: 0.8 }); fig.line(a0, bb, a1, bb, { color: 'teal', width: 1.3, alpha: 0.8 });
        c.save(); c.beginPath(); c.rect(a0, at - 2, a1 - a0, ab - at + 4); c.clip(); c.lineJoin = 'round';
        function trace(arr) { c.beginPath(); for (var k = 0; k < n && (k === 0 || xs[k - 1] <= X1); k++) c[k ? 'lineTo' : 'moveTo'](F.X(xs[k]), F.Y(arr[k])); }
        // the part outside the band is filled down to its edge
        c.save(); c.beginPath(); c.rect(a0, at - 2, a1 - a0, bt - at + 2); c.rect(a0, bb, a1 - a0, ab - bb + 2); c.clip();
        trace(ys); c.lineTo(a1, F.Y((D.lo + D.hi) / 2)); c.lineTo(a0, F.Y((D.lo + D.hi) / 2)); c.closePath(); c.fillStyle = fig.color('red', 0.28); c.fill();
        trace(ys); fig.stroke({ color: 'red', width: 10, alpha: 0.2 }); c.stroke(); c.restore();
        trace(ys); fig.stroke({ color: 'red', width: 2.2, alpha: 0.95 }); c.stroke();
        trace(D.r); fig.stroke({ color: 'blue', width: 7, alpha: 0.13 }); c.stroke(); fig.stroke({ color: 'blue', width: 2 }); c.stroke();
        c.restore();
        fig.line(a0, at, a0, ab, { color: 'muted', width: 1.4 }); fig.line(a0, ab, a1, ab, { color: 'muted', width: 1.4 });
        tk.align = 'center'; for (i = 0; i <= X1 + 1e-6; i += small ? 3 : 2) fig.text(String(i), F.X(i), ab + (small ? 12 : 14), tk);
        var st = nice((F.view.y1 - F.view.y0) / 4); tk.align = 'right';
        for (i = Math.ceil(F.view.y0 / st); i * st <= F.view.y1; i++) { var tv = i * st, ty = F.Y(tv); fig.line(a0 - 4, ty, a0, ty, { color: 'muted', width: 1.2 }); fig.text((tv < 0 ? '−' : '') + String(+Math.abs(tv).toFixed(2)), a0 - 7, ty, tk); }
        fig.label('R', a0 + 6, at - (small ? 10 : 15), { anchor: 'w', color: 'blue', size: small ? 12.5 : 16 });
        fig.label('rho', a0 + (small ? 48 : 70), at - (small ? 10 : 15), { anchor: 'w', color: 'red', size: small ? 12.5 : 16 });
        if (!small) fig.label('x', (a0 + a1) / 2, ab + 31, { color: 'fg', size: 14 });
      };
      function nice(s) { var e = Math.pow(10, Math.floor(Math.log(s) / Math.LN10)), m = s / e; return e * (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10); }
    }
  });
})();
