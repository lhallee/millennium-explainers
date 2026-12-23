/* The weights floor(n/r) of log n! as steps under the curve n/r, with the gaps {n/r} as red teeth. The slider carries the
   steps to the ramp n/r - 1. Below, the teeth weighted by Lambda(r) and added up, beside (1 - gamma_E) n. */
Kit.register('rh2-floor-ramp', {
  tex: { n: 'n', r: 'r', curve: 'n/r', floor: '\\lfloor n/r\\rfloor', ramp: 'n/r-1', sum: '\\sum_{r\\le n}\\Lambda(r)\\{n/r\\}', mark: '(1-\\gamma_E)\\,n' },
  init: function (fig) {
    var fmt = Kit.fmt, EG = 0.5772156649015329, N0 = 100, n = N0, TOP = 12.5, lam = [], q, i, k;
    for (q = 2; q <= 400; q++) {
      for (i = 2; i * i <= q && q % i; i++);
      if (i * i > q) i = q;
      for (k = q; k % i === 0; k /= i);
      if (k === 1) lam.push([q, Math.log(i)]);
    }
    function teeth(m) { var s = 0; for (var i = 0; i < lam.length && lam[i][0] <= m; i++) s += lam[i][1] * (m / lam[i][0] - Math.floor(m / lam[i][0])); return s; }
    if (Math.abs(teeth(100) - 34.82) > 6e-3 || Math.abs((1 - EG) * 100 - 42.28) > 6e-3) console.error('rh2-floor-ramp: teeth ' + teeth(100) + ', expected 34.82');

    var load = fig.tween(0); load.to(1, 2200);
    var morph = fig.slider({ label: 'Ramps', min: 0, max: 1, step: 0.01, value: 0, format: function (v) { return Math.round(100 * v) + '%'; } });
    var tf = fig.follow(0, { tau: 0.09 }), xf = fig.follow(Math.log(N0), { tau: 0.05 });
    fig.onReset = function () { n = N0; load.set(0); load.to(1, 1600); };
    function share(ln) { return 0.45 + 0.5 * (ln - Math.log(10)) / Math.log(40); }

    var P = fig.plane({ x: [0, 130], y: [0, TOP], box: function (w, h) { return [0, 0, w, h - 78]; }, pad: { t: 12, r: 22, b: 26, l: 42 } });
    var hand = fig.drag({ plane: P, x: N0, y: 1, r: 8, color: 'gold', constrain: function (x) {
      if (fig.activeDrag === hand) n = Math.round(10 * Math.pow(40, ((x - P.v.x0) / (P.v.x1 - P.v.x0) - 0.45) / 0.5));
      else n += x > hand.x ? 1 : x < hand.x ? -1 : 0;
      n = Kit.clamp(n, 10, 400);
      return [n, hand.y];
    } });
    fig.probe({ plane: P, crosshair: false, color: 'gold', snap: function (x) { x = Kit.clamp(Math.round(x), 1, n); return [x, level(x, tf.value)]; },
      rows: function (x) { return [[{ tex: 'r' }, fmt(x)], [{ tex: 'curve' }, fmt(n / x, 2), 'blue'], [{ tex: 'floor' }, fmt(Math.floor(n / x)), 'gold']]; } });
    function level(r, t) { return (1 - t) * Math.floor(n / r) + t * (n / r - 1); }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, t = tf.to(morph.value).value, i, k, j;
      P.view.x0 = 0; P.view.x1 = n / share(xf.to(Math.log(n)).value); P.update();
      P.grid({ yStep: 2 }); P.axes({ edge: true, yStep: 2 });
      var B = P.box, y0 = P.Y(0), lx = load.value, sweep = Kit.clamp(lx * 1.6, 0, 1), fallT = Kit.clamp((lx - 0.3) / 0.7, 0, 1), rCut = P.X(sweep * n);

      P.clip(function () {
        // one tooth for each level k: between the step and the curve on n/(k+1) < r <= n/k
        for (k = 1; k <= 14; k++) {
          var a = n / (k + 1), b = n / k, xa = P.X(a), xb = P.X(b), m = Math.max(2, Math.min(40, Math.ceil((xb - xa) / 4)));
          var up = [], lo = [];
          for (j = 0; j <= m; j++) {
            var r = a + (b - a) * j / m, c = n / r;
            up.push([P.X(r), P.Y(c - t)]); lo.push([P.X(r), P.Y((1 - t) * k + t * (c - 1))]);
          }
          ctx.beginPath(); ctx.moveTo(xa, y0);
          for (j = 0; j <= m; j++) ctx.lineTo(lo[j][0], lo[j][1]);
          ctx.lineTo(xb, y0); ctx.closePath();
          ctx.fillStyle = fig.color('gold', k % 2 ? 0.1 : 0.14); ctx.fill();
          if (t < 0.995) {
            ctx.beginPath(); ctx.moveTo(up[0][0], up[0][1]);
            for (j = 1; j <= m; j++) ctx.lineTo(up[j][0], up[j][1]);
            for (j = m; j >= 0; j--) ctx.lineTo(lo[j][0], lo[j][1]);
            ctx.closePath(); ctx.fillStyle = fig.color('red', 0.26); ctx.fill();
          }
          ctx.beginPath(); ctx.moveTo(lo[0][0], lo[0][1]);
          for (j = 1; j <= m; j++) ctx.lineTo(lo[j][0], lo[j][1]);
          fig.stroke({ color: 'gold', width: 9, alpha: 0.12 }); ctx.stroke();
          fig.stroke({ color: 'gold', width: 3 }); ctx.stroke();
          if (t < 0.6) fig.line(xb, P.Y(k - t), xb, P.Y(k - 1), { color: 'gold', width: 1, alpha: 0.4 * (1 - t) });
        }
        // the part of each tooth that counts: the prime powers
        ctx.beginPath();
        for (i = 0; i < lam.length && lam[i][0] <= n; i++) {
          var q = lam[i][0], u = n / q, x = P.X(q);
          if (u > TOP + 1) continue;
          ctx.moveTo(x, P.Y(u - t)); ctx.lineTo(x, P.Y(level(q, t)));
        }
        fig.stroke({ color: 'red', width: n > 150 ? 1.5 : 2.2, alpha: 0.95 }); ctx.stroke();
        P.plot(function (r) { return n / r - t; }, { from: Math.max(0.5, n / 16), to: P.v.x1, color: 'blue', width: 2.2 });
      });
      ctx.beginPath();
      for (i = 0; i < lam.length && lam[i][0] <= P.v.x1; i++) { ctx.moveTo(P.X(lam[i][0]), y0); ctx.lineTo(P.X(lam[i][0]), y0 - 5); }
      fig.stroke({ color: 'gold', width: 1.5 }); ctx.stroke();

      hand.x = n; hand.y = 1 - t;
      fig.line(P.X(n), y0, P.X(n), P.Y(1 - t), { color: 'gold', width: 1.2, dash: [3, 4], alpha: 0.7 });
      fig.circle(P.X(n), P.Y(1 - t), 16, { fill: 'gold', alpha: 0.2 });
      fig.label('n', P.X(n) + 13, P.Y(1 - t) - 12, { anchor: 'w', color: 'gold', size: 15 });
      fig.legend([{ color: 'blue', width: 2.2, tex: t > 0.5 ? 'ramp' : 'curve' }, { color: 'gold', width: 3, tex: t > 0.5 ? 'ramp' : 'floor' }].slice(t > 0.5 ? 1 : 0), { plane: P, at: 'ne' });

      // the bar: every tooth at a prime power, laid end to end
      var by = h - 48, bh = 18, x0 = B.l, bw = B.w, S = bw / (0.6 * n), s = 0, total = teeth(n) * (1 - t), mark = (1 - EG) * n;
      fig.rect(x0, by, bw, bh, { fill: 'muted', alpha: 0.1 });
      for (i = 0; i < lam.length && lam[i][0] <= n; i++) {
        q = lam[i][0]; u = n / q;
        var len = lam[i][1] * (u - Math.floor(u)) * (1 - t);
        if (len <= 0) continue;
        var go = Kit.clamp(fallT * 1.8 - 0.8 * q / n, 0, 1), e = go * go * (3 - 2 * go);
        if (go > 0) {
          var sx = P.X(q), sy = Math.max(B.t + 8, P.Y(Math.min(TOP, (u + level(q, t)) / 2))), lw = len * S;
          ctx.fillStyle = fig.color('red', (i % 2 ? 0.7 : 0.9) * Math.min(1, 3 * go));
          ctx.fillRect(Kit.lerp(sx, x0 + s * S, e), Kit.lerp(sy, by, e), Math.max(0.6, lw), Kit.lerp(4, bh, e));
        }
        s += len;
      }
      var mx = x0 + mark * S, ex = x0 + total * S;
      fig.line(mx, by - 7, mx, by + bh + 7, { color: 'blue', width: 7, alpha: 0.2 });
      fig.line(mx, by - 7, mx, by + bh + 7, { color: 'blue', width: 3 });
      fig.label('mark', mx + 9, by + bh / 2, { anchor: 'w', color: 'blue', size: narrow ? 12.5 : 14 });
      if (lx > 0.95) fig.text(fmt(total, 2), ex, by + bh + 13, { align: 'center', baseline: 'middle', color: 'red', size: 12.5, weight: 600 });
      fig.text(fmt(mark, 2), mx + 9, by + bh + 13, { baseline: 'middle', color: 'blue', size: 12.5, weight: 600 });
      fig.label('sum', x0, by + bh + 14, { anchor: 'w', color: 'red', size: narrow ? 11 : 13, alpha: ex - x0 > (narrow ? 150 : 175) || total < 0.01 ? 1 : 0 });
      if (load.active && rCut < P.X(n)) fig.line(rCut, B.t, rCut, y0, { color: 'red', width: 2, alpha: 0.5 });
    };
  }
});
