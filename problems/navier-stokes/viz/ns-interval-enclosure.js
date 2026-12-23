/* Sampling against enclosing, for g(x) = x^2 - x + 0.3 on [0, 1]. Each of n cells [a, b] carries the box
   [a^2 - b + 0.3, b^2 - a + 0.3] of interval arithmetic. The sign of every lower edge is decided in whole numbers: with
   a = i/n it equals (10 i^2 - 10 (i + 1) n + 3 n^2) / (10 n^2), so the exact zero at n = 20 is not blurred by rounding.
   The magnifier shows one box with its edges rounded outward to a binary grid. */
Kit.register('ns-interval-enclosure', {
  tex: { g: 'g(x)=x^2-x+0.3', x: 'x', n: 'n', low: 'a^2-b+0.3', high: 'b^2-a+0.3', cell: '[a,b]', bits: '2^{-\\text{bits}}' },
  init: function (fig) {
    var fmt = Kit.fmt, clamp = Kit.clamp, lerp = Kit.lerp, NMAX = 64;
    function g(x) { return x * x - x + 0.3; }
    function lowInt(n, i) { return 10 * i * i - 10 * (i + 1) * n + 3 * n * n; }          // lower edge times 10 n^2
    function highInt(n, i) { return 10 * (i + 1) * (i + 1) - 10 * i * n + 3 * n * n; }   // upper edge times 10 n^2
    var worst = [0], bad = [0];                               // for each n: the lowest box, and how many boxes fail
    (function verify() {
      for (var n = 1; n <= NMAX; n++) {
        var at = 0, fails = 0;
        for (var i = 0; i < n; i++) {
          var lo = lowInt(n, i), hi = highInt(n, i), D = 10 * n * n;
          if (lo < lowInt(n, at)) at = i;
          if (lo <= 0) fails++;
          // the box must hold the graph: the largest and smallest values of g on the cell, times D
          var ga = 10 * i * i - 10 * i * n + 3 * n * n, gb = 10 * (i + 1) * (i + 1) - 10 * (i + 1) * n + 3 * n * n;
          var gm = 2 * i <= n && n <= 2 * (i + 1) ? 0.05 * D : Math.min(ga, gb);
          if (!(lo <= gm && Math.max(ga, gb) <= hi)) throw new Error('ns-interval-enclosure: box ' + i + ' of ' + n + ' does not enclose g');
        }
        worst.push(at); bad.push(fails);
        if ((fails === 0) !== (n >= 21)) throw new Error('ns-interval-enclosure: the check must fail up to n = 20 and pass from 21, n = ' + n);
      }
      if (lowInt(20, 10) !== 0) throw new Error('ns-interval-enclosure: the lower edge at n = 20, a = 1/2 must be exactly 0');
    })();

    var from = { n: 1, lo: [-0.7], hi: [1.3] }, now = 12, split = fig.tween(1), sweep = fig.tween(0);
    function lowOf(n, i) { return lowInt(n, i) / (10 * n * n); }
    function highOf(n, i) { return highInt(n, i) / (10 * n * n); }
    function shownBox(n, i, out) {                            // a new box opens from the old one that covered it
      var e = split.value, k = Math.min(from.n - 1, Math.floor((i + 0.5) / n * from.n));
      out[0] = lerp(from.lo[k], lowOf(n, i), e); out[1] = lerp(from.hi[k], highOf(n, i), e);
      return out;
    }
    function change(v) {
      if (v === now) return;
      var lo = [], hi = [], o = [0, 0], old = now;
      for (var i = 0; i < now; i++) { shownBox(now, i, o); lo.push(o[0]); hi.push(o[1]); }
      from = { n: now, lo: lo, hi: hi }; now = v;
      split.set(0); split.to(1, 480);
      if (bad[v]) sweep.set(0); else if (bad[old]) { sweep.set(0); sweep.to(1, 1500, 'inOutQuad'); }
    }
    var N = fig.slider({ label: 'Cells', tex: 'n', min: 1, max: NMAX, step: 1, value: 12, marks: [{ at: 20, color: 'red', title: '20' }, { at: 21, color: 'gold', title: '21' }], onInput: change });
    var dots = fig.toggle({ label: 'Sample points', value: false });
    var bits = fig.slider({ label: 'Rounding bits', min: 3, max: 12, step: 1, value: 6 });
    fig.onReset = function () { change(12); split.set(1); sweep.set(0); };
    var y0 = fig.follow(-0.1), y1 = fig.follow(0.44), z0 = fig.follow(-0.1), z1 = fig.follow(0.2), gridF = fig.follow(6);

    function magW(w) { return w < 640 ? 0 : Math.min(300, 0.27 * w); }
    var P = fig.plane({ x: [0, 1], y: [-0.1, 0.44], pad: { t: 16, r: 16, b: 30, l: 46 }, box: function (w, h) { return [0, 0, w - magW(w), h]; } });
    var Z = fig.plane({ x: [0, 1], y: [0, 1], pad: 0, box: function (w, h) { var m = Math.max(magW(w), 40); return [w - m + 14, 0.14 * h, w - 14, 0.8 * h]; } });
    var probe = fig.probe({ plane: P, crosshair: false, marker: false, rows: function (x) {
      var n = N.value, i = clamp(Math.floor(x * n), 0, n - 1), r = lowInt(n, i) <= 0;
      if (dots.value) return [['x', fmt((i + 0.5) / n, 3)], ['g', fmt(g((i + 0.5) / n), 4), 'blue']];
      return [[{ tex: 'cell' }, fmt(i / n, 3) + ', ' + fmt((i + 1) / n, 3)], [{ tex: 'high' }, fmt(highOf(n, i), 4)], [{ tex: 'low' }, fmt(lowOf(n, i), 4), r ? 'red' : 'teal']];
    } });

    function magnifier(i, dim) {
      var n = N.value, ctx = fig.ctx, lo = lowOf(n, i), hi = highOf(n, i), D = 10 * n * n, q = Math.pow(2, bits.value);
      // floor and ceiling of the exact fractions, in whole numbers
      var rl = Math.floor(lowInt(n, i) * q / D) / q, rh = Math.ceil(highInt(n, i) * q / D) / q, pad = 0.2 * (rh - rl);
      Z.view.y0 = z0.to(rl - pad).value; Z.view.y1 = z1.to(rh + pad).value; Z.update();
      var b = Z.box, col = lowInt(n, i) <= 0 ? 'red' : 'teal', rc = rl <= 0 ? 'red' : 'teal';
      ctx.save(); ctx.beginPath(); ctx.roundRect(b.l, b.t, b.w, b.h, 10); ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.clip();
      ctx.fillStyle = fig.color('muted', 0.05); ctx.fill();
      var bb = gridF.to(bits.value).value, lev = Math.floor(bb), step, k, y;
      for (var L = lev; L <= lev + 1; L++) {                   // the grid of representable numbers
        step = Math.pow(2, -L);
        var px = step / (Z.v.y1 - Z.v.y0) * b.h, a = clamp((px - 2) / 6, 0, 1) * (L > bb ? bb - lev : 1);
        if (a <= 0.01) continue;
        fig.stroke({ color: 'muted', width: 1, alpha: 0.42 * a }); ctx.beginPath();
        for (k = Math.ceil(Z.v.y0 / step); k * step <= Z.v.y1; k++) { y = Z.Y(k * step); ctx.moveTo(b.l, y); ctx.lineTo(b.r, y); }
        ctx.stroke();
      }
      var x0 = b.l + 0.2 * b.w, x1 = b.r - 0.2 * b.w, Yl = Z.Y(lo), Yh = Z.Y(hi), Rl = Z.Y(rl), Rh = Z.Y(rh);
      if (Z.v.y0 < 0 && Z.v.y1 > 0) { fig.line(b.l, Z.Y(0), b.r, Z.Y(0), { color: 'fg', width: 1.8 }); fig.text('0', b.l + 7, Z.Y(0) - 5, { size: 11.5, weight: 600 }); }
      fig.rect(x0, Yh, x1 - x0, Yl - Yh, { fill: col, alpha: 0.2 });
      fig.rect(x0, Rh, x1 - x0, Yh - Rh, { fill: 'violet', alpha: 0.22 });
      fig.rect(x0, Yl, x1 - x0, Rl - Yl, { fill: 'violet', alpha: 0.22 });
      ctx.beginPath();                                         // the piece of the graph inside this cell
      for (k = 0; k <= 24; k++) ctx[k ? 'lineTo' : 'moveTo'](lerp(x0, x1, k / 24), Z.Y(g((i + k / 24) / n)));
      fig.stroke({ color: 'blue', width: 2.4 }); ctx.stroke();
      fig.line(x0, Yl, x1, Yl, { color: col, width: 1.4, dash: [4, 3] }); fig.line(x0, Yh, x1, Yh, { color: col, width: 1.4, dash: [4, 3] });
      fig.line(x0 - 8, Rl, x1 + 8, Rl, { color: rc, width: 3 }); fig.line(x0 - 8, Rh, x1 + 8, Rh, { color: 'teal', width: 3 });
      var xa = x1 + 0.09 * b.w;
      if (Rl - Yl > 7) fig.arrow(xa, Yl, xa, Rl, { color: 'violet', width: 2, head: 7 });
      if (Yh - Rh > 7) fig.arrow(xa, Yh, xa, Rh, { color: 'violet', width: 2, head: 7 });
      ctx.restore();
      ctx.beginPath(); ctx.roundRect(b.l, b.t, b.w, b.h, 10); fig.stroke({ color: 'muted', width: 1.3, alpha: dim ? 0.4 : 0.9 }); ctx.stroke();
      fig.text(fmt(rh, 5), (x0 + x1) / 2, b.t - 10, { size: 12, mono: true, align: 'center', color: 'teal' });
      fig.text(fmt(rl, 5), (x0 + x1) / 2, b.b + 18, { size: 12, mono: true, align: 'center', color: rc });
      fig.mathText([{ tex: 'bits' }, ' = ' + fmt.sig(1 / q)], b.l + b.w / 2, b.b + 42, { size: 12, mono: true, align: 'center', color: 'muted' });
    }

    return function draw() {
      var n = N.value, narrow = fig.w < 640, ctx = fig.ctx, i, o = [0, 0], S = dots.value, w = worst[n], e = split.value;
      if (n !== now) change(n);
      var lo = Infinity, hi = 0.3;
      for (i = 0; i < n; i++) { lo = Math.min(lo, lowOf(n, i)); hi = Math.max(hi, highOf(n, i)); }
      P.view.y0 = y0.to(Math.min(-0.07, lo - 0.05)).value; P.view.y1 = y1.to(hi + 0.06).value; P.update();
      var b = P.box, zero = P.Y(0), sel = probe.active ? clamp(Math.floor(probe.x * n), 0, n - 1) : w;

      fig.rect(b.l, zero, b.w, Math.max(0, b.b - zero), { fill: 'red', alpha: 0.05 });
      P.grid({ xStep: 0.25 });
      P.axes({ edge: true, xStep: 0.25 });
      P.hline(0, { color: 'fg', width: 1.6 });
      fig.label('x', b.r, b.b - 4, { anchor: 'se', size: 14, color: 'muted' });

      if (!S) {
        if (e < 1) for (i = 0; i < from.n; i++) fig.rect(P.X(i / from.n), P.Y(from.hi[i]), b.w / from.n, P.Y(from.lo[i]) - P.Y(from.hi[i]), { color: 'muted', width: 1, alpha: 0.5 * (1 - e) });
        var gap = Math.min(1.5, b.w / n * 0.1);
        for (i = 0; i < n; i++) {
          shownBox(n, i, o);
          var red = lowInt(n, i) <= 0, x = P.X(i / n) + gap, bw = b.w / n - 2 * gap, top = P.Y(o[1]), H = P.Y(o[0]) - top;
          fig.rect(x, top, bw, H, { fill: red ? 'red' : 'teal', alpha: i === sel ? 0.36 : 0.18 });
          fig.rect(x, top, bw, H, { color: red ? 'red' : 'teal', width: i === sel ? 2.2 : 1.2, dash: red ? [4, 3] : null });
          fig.line(x, top + H, x + bw, top + H, { color: red ? 'red' : 'teal', width: 2.6 });
        }
      }
      P.plot(g, { color: 'blue', width: S ? 1.6 : 2.6, alpha: S ? 0.45 : 1, dash: S ? [2, 5] : null });
      if (S) for (i = 0; i < n; i++) fig.circle(P.X((i + 0.5) / n), P.Y(g((i + 0.5) / n)), n > 40 ? 3.2 : 4.4, { fill: 'blue', ring: 'stage', ringWidth: 1.5 });
      if (!S && sweep.value > 0 && !bad[n]) {
        P.plot(g, { color: 'gold', width: 9, alpha: 0.2, from: 0, to: sweep.value });
        P.plot(g, { color: 'gold', width: 4, from: 0, to: sweep.value });
        if (sweep.active) fig.circle(P.X(sweep.value), P.Y(g(sweep.value)), 6, { fill: 'gold', ring: 'stage' });
      }
      if (!narrow) {
        if (!S) {                                              // the lens lines from the box to the magnifier
          var bx = P.X((sel + 1) / n), z = Z.box;
          fig.line(bx, P.Y(highOf(n, sel)), z.l, z.t + 8, { color: 'muted', width: 1, dash: [3, 4], alpha: 0.8 });
          fig.line(bx, P.Y(lowOf(n, sel)), z.l, z.b - 8, { color: 'muted', width: 1, dash: [3, 4], alpha: 0.8 });
        }
        if (!S) magnifier(sel, false);
      }
      fig.label('g', (b.l + b.r) / 2, b.t + 4, { anchor: 'n', size: narrow ? 13 : 16, color: 'blue' });
      if (probe.active) return;
      fig.panel(S ? [['points above 0', n + ' of ' + n, 'blue'], ['proved', 'no', 'red']]
        : [['boxes above 0', (n - bad[n]) + ' of ' + n, bad[n] ? 'red' : 'teal'], ['lowest edge', fmt(lowOf(n, w), 4), bad[n] ? 'red' : 'teal'], ['proved', bad[n] ? 'no' : 'yes', bad[n] ? 'red' : 'gold']],
      { x: (b.l + b.r) / 2 - (narrow ? 76 : 88), y: b.t + (narrow ? 26 : 34), compact: false, size: narrow ? 11 : 12 });
    };
  }
});
