/* psi(x) rebuilt from the zeros of zeta. Left: the critical line with the first 200 zeros (heights on a power scale, so all
   of them fit) and a bracket that includes N of them. Right: the partial explicit formula over the staircase, with the
   latest twelve waves on a shelf that recedes behind it. */
Kit.register('rh2-zero-chorus', {
  tex: { psi: '\\psi(x)', sum: 'x-\\sum_{\\lvert\\gamma\\rvert\\le\\gamma_N}\\frac{x^{\\rho}}{\\rho}-\\cdots', brief: 'x-\\sum\\frac{x^{\\rho}}{\\rho}-\\cdots', half: '\\Re s=\\tfrac12', x: 'x', N: 'N', gamma: '\\gamma' },
  init: function (fig) {
    var M = Kit.math, fmt = Kit.fmt, Z = Kit.zeros, NZ = 200, K = 2200, XA = 2, XB = 60, UA = Math.log(XA), UB = Math.log(XB), L2P = Math.log(2 * Math.PI), GM = 400, POW = 0.6;
    var steps = M.psiSteps(XB), xs = new Float64Array(K + 1), sums = [], pxs = new Float64Array(K + 1), i;
    var first = new Float32Array(K + 1);
    for (i = 0; i <= K; i++) {
      xs[i] = Math.exp(UA + (UB - UA) * i / K);
      first[i] = xs[i] - L2P - 0.5 * Math.log(1 - 1 / (xs[i] * xs[i]));
    }
    sums.push(first);
    if (Math.abs(M.explicitPsi(30, 0) - (30 - L2P)) > 1e-3) console.error('rh2-zero-chorus: with no zeros the curve is not x - log(2 pi)');
    fig.job(function* () {
      for (var k = 0; k < NZ; k++) {
        var g = Z[k], r = Math.hypot(0.5, g), ph = Math.atan2(g, 0.5), prev = sums[k], a = new Float32Array(K + 1);
        for (var j = 0; j <= K; j++) a[j] = prev[j] - 2 * Math.sqrt(xs[j]) / r * Math.cos(g * (UA + (UB - UA) * j / K) - ph);
        sums.push(a);
        yield k / NZ;
      }
    });

    var P = fig.player({ label: 'Zeros', min: 0, max: NZ, value: 20 / NZ, duration: 16, pace: function (u, n) { return n < 16 ? 1 : n / 16; },
      format: function (n) { return 'N = ' + Math.round(n); }, reduced: 20 / NZ });
    var count = fig.follow(20, { tau: 0.16 });
    var colW = function (w) { return Math.round(w < 560 ? 74 : Kit.clamp(0.2 * w, 120, 230)); };
    var L = fig.plane({ x: [0, 1], y: [0, 1], pad: { t: 34, r: 8, b: 26, l: 34 }, box: function (w, h) { return [0, 0, colW(w), h]; } });
    var Q = fig.plane({ x: [XA, XB], y: [0, 60], pad: { t: 0, r: 18, b: 28, l: 40 },
      box: function (w, h) { return [colW(w), Math.round(0.27 * h), w, h]; } });
    var h2 = function (g) { return Math.pow(g / GM, POW); };
    var grab = fig.drag({ plane: L, x: 0.5, y: h2(Z[19]), r: 7, color: 'teal',
      constrain: function (x, y) {
        var now = Math.round(P.mapped), g = GM * Math.pow(Kit.clamp(y, 0, 1), 1 / POW), n = Kit.upperBound(Z, g + 0.2);
        if (fig.activeDrag !== grab) n = Kit.clamp(now + (y > grab.y || x > grab.x ? 1 : -1), 0, NZ);
        n = Math.min(n, NZ);
        P.pause(); P.seek(n);
        return [0.5, n ? h2(Z[n - 1]) : 0];
      } });

    function trace(row, next, f) {
      var ctx = fig.ctx;
      ctx.beginPath();
      for (var j = 0; j <= K; j++) {
        var v = row[j]; if (next) v += f * (next[j] - v);
        ctx[j ? 'lineTo' : 'moveTo'](pxs[j], Q.Y(v));
      }
    }
    /* Wave k as a thin line, drawn with height amp px at the right end; every fourth sample while that is smooth. */
    function wave(k, dx, y, squeeze, amp, style) {
      var ctx = fig.ctx, g = Z[k], jump = g < 90 ? 6 : g < 200 ? 3 : 2, b = Q.box, mid = (b.l + b.r) / 2, s0 = amp / Math.sqrt(XB);
      ctx.beginPath();
      for (var j = 0; j <= K; j += jump) {
        var X = mid + (pxs[j] - mid) * squeeze + dx;
        ctx[j ? 'lineTo' : 'moveTo'](X, y + s0 * Math.sqrt(xs[j]) * Math.cos(g * (UA + (UB - UA) * j / K)));
      }
      fig.stroke(style); ctx.stroke();
    }

    return function draw() {
      var ctx = fig.ctx, target = P.mapped, n = P.playing ? (count.set(target), target) : count.to(Math.round(target)).value;
      n = Kit.clamp(n, 0, NZ);
      var ready = sums.length - 1, ns = Math.min(n, ready), n0 = Math.min(Math.floor(ns), ready), f = ns - n0, narrow = fig.w < 560, k, b = Q.box, lb = L.box;
      for (k = 0; k <= K; k++) pxs[k] = Q.X(xs[k]);

      // the critical line: lit up to the bracket
      var vx = L.X(0.5), yN = L.Y(n >= 1 ? h2(Kit.lerp(Z[Math.floor(n) - 1], Z[Math.min(NZ - 1, Math.floor(n))], n % 1)) : 0);
      fig.rect(lb.l, lb.t, lb.w, lb.h, { fill: 'violet', alpha: 0.06 });
      fig.rect(lb.l, yN, lb.w, lb.b - yN, { fill: 'teal', alpha: 0.1 });
      fig.line(vx, lb.t, vx, lb.b, { color: 'violet', width: 7, alpha: 0.13 }); fig.line(vx, lb.t, vx, lb.b, { color: 'violet', width: 2 });
      fig.label('half', vx, lb.t - 8, { anchor: 's', color: 'violet', size: 12 });
      [0, 20, 50, 100, 200, 400].forEach(function (g) {
        var y = L.Y(h2(g));
        fig.line(lb.l - 5, y, lb.l, y, { color: 'muted', width: 1 });
        fig.text(String(g), lb.l - 8, y, { color: 'muted', size: 11, align: 'right', baseline: 'middle' });
      });
      for (k = NZ - 1; k >= 0; k--) {
        var y = L.Y(h2(Z[k])), on = Kit.clamp(n - k, 0, 1), wide = narrow ? 7 : 10, r = Kit.clamp(4.6 - 0.05 * k, 1.1, 4.4);
        if (k >= 30) { fig.line(vx - wide, y, vx + wide, y, { color: 'teal', width: 1, alpha: 0.16 + 0.6 * on }); continue; }
        if (on > 0) fig.circle(vx, y, r + 4, { fill: 'teal', alpha: 0.2 * on });
        fig.circle(vx, y, r, { fill: 'teal', alpha: 0.3 + 0.7 * on });
      }
      // bracket
      var bl = lb.l + 3, br = lb.r - 3;
      fig.line(bl, yN, br, yN, { color: 'teal', width: 2 });
      fig.line(bl, yN, bl, yN + Math.min(9, lb.b - yN), { color: 'teal', width: 2 }); fig.line(br, yN, br, yN + Math.min(9, lb.b - yN), { color: 'teal', width: 2 });
      grab.x = 0.5; grab.y = (lb.b - yN) / lb.h;
      fig.circle(vx, yN, 13, { fill: 'teal', alpha: 0.18 });

      // the shelf: the newest wave in front, eleven older ones going back
      var top = 16, shelf = b.t - 18, gap = (shelf - top - 6) / 11, last = Math.ceil(n) - 1;
      for (k = Math.max(0, last - 12); k <= last; k++) {
        var depth = n - 1 - k, enter = Kit.clamp(n - k, 0, 1), back = Kit.clamp(depth, 0, 12), fade = Kit.clamp(12 - back, 0, 1);
        var near = 1 - back / 13;
        wave(k, back * (narrow ? 1 : 2.5), shelf - back * gap, 1 - 0.016 * back, 9 * (0.45 + 0.55 * near), { color: 'teal', width: 0.8 + 1.1 * near, alpha: (0.14 + 0.5 * near * near) * enter * fade });
        // the newest one also slides down into the sum
        if (enter < 1) {
          var mv = Kit.ease.inOutQuad(enter);
          wave(k, 0, Kit.lerp(shelf, b.b - 0.55 * b.h, mv), 1, 9, { color: 'teal', width: 2, alpha: 0.7 * Math.sin(Math.PI * enter) });
        }
      }

      // the staircase and the sum in front of it
      Q.grid({ xStep: 10, yStep: 20 }); Q.axes({ edge: true, xTicks: [2, 10, 20, 30, 40, 50, 60], yStep: 20 });
      Q.stairs(steps.xs, steps.ys, { color: 'gold', width: 8, alpha: 0.1 }); Q.stairs(steps.xs, steps.ys, { color: 'gold', width: 2, alpha: 0.65 });
      trace(sums[n0], f > 0 && sums[n0 + 1], f);
      Q.clip(function () {
        fig.stroke({ color: 'teal', width: 8, alpha: 0.14 }); ctx.stroke();
        fig.stroke({ color: 'teal', width: 2.4 }); ctx.stroke();
      });
      fig.occSeg(b.l, b.b, b.r, b.t);
      fig.legend([{ color: 'teal', tex: narrow ? 'brief' : 'sum' }, { color: 'gold', tex: 'psi', alpha: 0.65 }], { plane: Q, at: 'se', size: narrow ? 11 : 13 });
      if (!narrow) fig.text('N = ' + Math.round(n), b.l + 14, b.t + 26, { color: 'teal', size: 12.5, weight: 700 });
      if (ready < n) fig.text('adding waves', b.r - 8, b.t + 14, { color: 'muted', align: 'right' });
    };
  }
});
