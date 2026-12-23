/* The solutions of y^2 = f(x) modulo p on a p by p board, the number in each column, and the running count beside the
   line that gains one point per column. Every count is made here, from a table of squares. */
Kit.register('bsd-point-count-mod-p', {
  tex: { x: 'x', y: 'y', fx: 'f(x)', yy: 'y', cnt: '\\#E(\\FF_p)', p1: 'p+1', ap: 'a_p' },
  init: function (fig) {
    var CURVES = { n34: [-1156, 0, [2, 17]], c37: [-16, 16, [2, 37]], c32: [-1, 0, [2]] };
    var PRIMES = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], curve;
    function good(p) { var bad = CURVES[curve ? curve.value : 'n34'][2]; while (bad.indexOf(p) >= 0) p = PRIMES[PRIMES.indexOf(p) + 1]; return p; }
    var prime = fig.slider({ label: 'Prime p', values: PRIMES, value: 5, format: function (v) { return String(good(v)); }, onInput: function () { scan.pause(); scan.set(1); } });
    curve = fig.select({ label: 'Curve', options: [['n34', 'y² = x³ − 34²x'], ['c37', 'y² = x³ − 16x + 16'], ['c32', 'y² = x³ − x']], value: 'n34', onInput: function () { prime.set(good(prime.value)); } });
    var scan = fig.player({ label: 'Columns', duration: 5, autoplay: false, value: 1, format: function (v) { var p = good(prime.value); return Math.floor(v * p + 1e-9) + ' of ' + p; } });
    var memo = {}, key = '';
    function count(p, c) {
      var k = c + p; if (memo[k]) return memo[k];
      var a = CURVES[c][0], b = CURVES[c][1], roots = [], f = [], ys = [], run = [1], x, y;
      for (x = 0; x < p; x++) roots.push([]);
      for (y = 0; y < p; y++) roots[y * y % p].push(y);
      for (x = 0; x < p; x++) { var v = ((x * x * x + a * x + b) % p + p) % p; f.push(v); ys.push(roots[v]); run.push(run[x] + roots[v].length); }
      return (memo[k] = { p: p, f: f, ys: ys, run: run, n: run[p] });
    }
    /* The board is a square; the histogram hangs under it, column under column. */
    var G = {};
    function layout(w, h) {
      var small = w < 560, m = small ? 24 : 34, top = small ? 10 : 24, hist = small ? 26 : 44, gap = small ? 58 : 100;
      var side = Math.min(h - top - hist - (small ? 32 : 44), (w - m - gap) * (small ? 0.5 : 0.48));
      var cw = Math.min(w - m - side - gap - (small ? 12 : 60), 460), total = m + side + gap + cw;
      G.small = small; G.side = side; G.l = Math.max(m, (w - total) / 2 + m / 2); G.t = top; G.hist = hist;
      G.cl = G.l + side + (small ? 34 : 56); G.cr = Math.min(w - (small ? 62 : 100), G.cl + cw); G.b = G.t + side + (small ? 6 : 10) + hist;
    }
    var P = fig.plane({ x: [0, 1], y: [0, 1], pad: 0, box: function (w, h) { layout(w, h); return [G.l, G.t, G.l + G.side, G.b]; } });
    var W = fig.plane({ x: [0, 5], y: [0, 10], pad: 0, box: function (w, h) { layout(w, h); return [G.cl, G.t + (w < 560 ? 48 : 0), G.cr, G.b]; } });   // a phone keeps a band above for the readout
    var ymax = fig.follow(8, { tau: 0.1 });
    var probe = fig.probe({ plane: P, crosshair: false, marker: false, panel: 'ne', compact: true, rows: function (x) {
      var d = count(good(prime.value), curve.value), c = Kit.clamp(Math.floor(x * d.p), 0, d.p - 1), r = d.ys[c];
      return [[{ tex: 'x' }, String(c)], [{ tex: 'fx' }, String(d.f[c])], [{ tex: 'yy' }, r.length ? r.join(', ') : '-', 'blue']];
    } });

    return function draw() {
      var p = good(prime.value), d = count(p, curve.value), s = G.side / p, L = G.l, T = G.t, B = T + G.side, ctx = fig.ctx, i, j;
      var pos = scan.value * p, done = Math.floor(pos + 1e-9), hov = probe.active ? Kit.clamp(Math.floor(probe.x * p), 0, p - 1) : -1;
      ctx.setLineDash([]);
      /* Cells: rounded while they are large, else one slab cut by stage-colored lines. */
      ctx.fillStyle = fig.color('muted', 0.15);
      if (s > 11) {
        var g = Math.min(4, 0.1 * s), rr = Math.min(9, 0.2 * s); ctx.beginPath();
        for (i = 0; i < p; i++) for (j = 0; j < p; j++) ctx.roundRect(L + i * s + g / 2, T + j * s + g / 2, s - g, s - g, rr);
        ctx.fill();
      } else {
        ctx.beginPath(); ctx.roundRect(L, T, G.side, G.side, 4); ctx.fill();
        ctx.strokeStyle = fig.c.stage; ctx.lineWidth = s > 6 ? 1 : 0.6; ctx.beginPath();
        for (i = 1; i < p; i++) { ctx.moveTo(L + i * s, T); ctx.lineTo(L + i * s, B); ctx.moveTo(L, T + i * s); ctx.lineTo(L + G.side, T + i * s); }
        ctx.stroke();
      }
      if (hov >= 0) fig.rect(L + hov * s, T, s, G.b - T, { fill: 'blue', alpha: 0.18 });
      /* Points: a column falls into place over the three columns behind the scan line. */
      var tail = Math.max(1, 0.06 * p), r = Math.max(1.5, Math.min(13, 0.32 * s)), pass;
      for (pass = s > 5 ? 0 : 1; pass < 2; pass++) {
        ctx.beginPath();
        for (i = 0; i < p && i < pos; i++) {
          var q = scan.value >= 1 ? 1 : Kit.ease.outCubic(Kit.clamp((pos - i) / tail, 0, 1)), rad = (pass ? r : 1.55 * r) * (0.4 + 0.6 * q);
          for (j = 0; j < d.ys[i].length; j++) {
            var cx = L + (i + 0.5) * s, cy = B - (d.ys[i][j] + 0.5) * s; cy = T + (cy - T) * q;
            ctx.moveTo(cx + rad, cy); ctx.arc(cx, cy, rad, 0, 2 * Math.PI);
          }
        }
        ctx.fillStyle = pass ? fig.c.blue : fig.color('blue', 0.17); ctx.fill();
      }
      /* Histogram: one block for each solution in the column. */
      var ht = B + (G.small ? 6 : 10), u = G.hist / 2, gx = Math.min(4, 0.18 * s);
      fig.line(L, ht + u, L + G.side, ht + u, { color: 'grid', width: 1 });
      fig.line(L, ht + G.hist, L + G.side, ht + G.hist, { color: 'muted', width: 1 });
      ctx.fillStyle = fig.color('blue', 0.8); ctx.beginPath();
      for (i = 0; i < p && i < pos; i++) for (j = 0; j < d.ys[i].length; j++) ctx.rect(L + i * s + gx / 2, ht + G.hist - (j + 1) * u + 1, s - gx, u - 2);
      ctx.fill();
      for (i = 1; i < 3; i++) fig.text(String(i), L - 7, ht + G.hist - i * u, { color: 'muted', size: 11, align: 'right', baseline: 'middle' });
      var st = p < 12 ? 1 : p < 30 ? 5 : 20;
      for (i = 0; i < p; i += G.small && p < 12 ? 2 : st) {
        fig.text(String(i), L - 7, B - (i + 0.5) * s, { color: 'muted', size: 11, align: 'right', baseline: 'middle' });
        fig.text(String(i), L + (i + 0.5) * s, ht + G.hist + 13, { color: 'muted', size: 11, align: 'center' });
      }
      if (!G.small) { fig.label('y', L - 26, T + 8, { anchor: 'c', color: 'muted', size: 14 }); fig.label('x', L + G.side + 12, ht + G.hist, { anchor: 'c', color: 'muted', size: 14 }); }
      if (scan.value > 0 && scan.value < 1) fig.line(L + pos * s, T - 4, L + pos * s, ht + G.hist, { color: 'fg', width: 1.6, alpha: 0.8 });

      /* The running count against one point per column. */
      W.view.x1 = p; W.view.y1 = ymax.to(1.18 * (Math.max(d.n, p + 1))).value; W.update();
      var step = Kit.math.niceStep(W.v.y1, W.box.h, 60);
      W.grid({ xStep: st, yStep: Math.max(1, step) }); W.axes({ edge: true, xStep: G.small ? Math.max(2, 2 * st) : st, yStep: Math.max(1, step) });
      W.segment(0, 1, p, p + 1, { color: 'violet', width: 2, dash: [6, 5] });
      var xs = [0], ys = [1];
      for (i = 1; i <= done; i++) { xs.push(i); ys.push(d.run[i]); }
      if (done < p) { xs.push(pos); ys.push(d.run[done] + (d.run[done + 1] - d.run[done]) * (pos - done)); }
      W.path(xs, ys, { color: 'blue', width: 9, alpha: 0.15 }); W.path(xs, ys, { color: 'blue', width: 3 });
      var e = xs.length - 1, now = scan.value >= 1 ? d.n : d.run[done];
      W.point(xs[e], ys[e], { color: 'blue', r: 6 });
      /* The ruler: p+1, the count, and the gap between them. */
      var X = W.box.r + 12, y1 = W.Y(p + 1), y2 = W.Y(ys[e]), a = p + 1 - d.n;
      fig.line(X, W.Y(0), X, W.box.t, { color: 'muted', width: 1.2 });
      fig.line(X - 5, y1, X + 5, y1, { color: 'violet', width: 3 }); fig.line(X - 5, y2, X + 5, y2, { color: 'blue', width: 3 });
      if (scan.value >= 1 && Math.abs(y1 - y2) > 3) fig.line(X, y1, X, y2, { color: 'blue', width: 5, alpha: 0.55 });
      var la = y1, lb = y2, need = 17;
      if (Math.abs(la - lb) < need) { var mid = (la + lb) / 2, up = lb <= la ? 1 : -1; la = mid + up * need / 2; lb = mid - up * need / 2; }
      fig.text(String(p + 1), X + 10, la, { color: 'violet', size: 13, weight: 600, baseline: 'middle' });
      fig.text(String(now), X + 10, lb, { color: 'blue', size: 13, weight: 600, baseline: 'middle' });
      fig.panel([[{ tex: 'p1' }, String(p + 1), 'violet'], [{ tex: 'cnt' }, String(now), 'blue'], [{ tex: 'ap' }, scan.value >= 1 ? Kit.fmt(a) : '…', 'blue']], { plane: fig.w < 560 ? { box: { l: W.box.l, t: 2, r: fig.w, b: 60, w: fig.w - (W.box.l), h: 58 } } : W, at: 'nw', margin: fig.w < 560 ? 0 : 10, id: 'sum' });
    };
  }
});
