/* The Fock weight |z|^(2a) exp(-|z|^2), scaled to peak 1, as a surface of revolution whose ridge is the circle of radius
   sqrt(a), over its cross-section. Beside it log a! and the inert prime sum of Q(i), 2 sum (a/p) log p over the primes
   p <= a with p = 3 mod 4, on one logarithmic scale. */
Kit.register('rh2-fock-rings', {
  tex: { a: 'a', fact: '\\log a!', sum: '\\sum_{p}\\tfrac{2a}{p}\\log p', root: '\\sqrt a', weight: '|z|^{2a}e^{-|z|^2}' },
  init: function (fig) {
    var fmt = Kit.fmt, AM = 200, F = new Float64Array(AM + 1), G = new Float64Array(AM + 1), xs = [], ys = [], gx = [], gy = [], i, c = 0;
    for (i = 2; i <= AM; i++) {
      F[i] = F[i - 1] + Math.log(i);
      if (i % 4 === 3) { for (var d = 3, pr = true; d * d <= i; d += 2) if (i % d === 0) pr = false; if (pr) c += 2 * Math.log(i) / i; }
      G[i] = i * c;
      xs.push(i); ys.push(Math.max(1, F[i]));
      if (G[i] > 0) { gx.push(i); gy.push(G[i]); }
    }
    if (Math.abs(F[200] - 863.232) > 0.01) console.error('rh2-fock-rings: log 200! is not 863.232');
    var A = fig.slider({ label: 'Order', tex: 'a', min: 1, max: AM, step: 1, value: 40, scale: 'log', marks: [1, 10, 100] });
    var la = fig.follow(Math.log(40), { tau: 0.14 });
    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), narrow = false, az = 35, el = 25, ox = 0, oy = 0, R = 1;
    S.pan = function (dx, dy) { az = Kit.clamp(az - dx * 0.16, 10, 60); el = Kit.clamp(el + dy * 0.16, 12, 50); fig.redraw(); };
    S.zoom = function () {};
    S.panZoom = true;
    fig.onReset = function () { az = 35; el = 25; };
    var P = fig.plane({ x: [2, 200], y: [1, 8000], xLog: true, yLog: true, pad: { t: 14, r: 4, b: 26, l: 40 },
      box: function (w, h) { return [0.57 * w, 0, w < 560 ? 0.83 * w : 0.84 * w, h]; } });
    // the stage shows radii up to 4 + sqrt(a), so the ring sits at the fraction r/(4 + r) of it
    var ring = fig.drag({ plane: S, x: 0, y: 0, r: 7, color: 'blue', constrain: function (x) {
      var a;
      if (!fig.activeDrag) a = A.value + (x > ring.x ? 1 : x < ring.x ? -1 : 0);
      else { var f = Kit.clamp((x - ox) / R, 0.05, 0.9), r = 4 * f / (1 - f); a = Math.round(r * r); }
      A.set(Kit.clamp(a, 1, AM));
      return [ring.x, ring.y];
    } });
    var NS = 44, NB = 9, sect = [], px = new Float64Array((NS + 1) * (NB + 1)), py = new Float64Array(px.length), hs = new Float64Array(NB + 1), rs = new Float64Array(NB + 1);
    var dp = new Float64Array(NS), sd = new Float64Array(NS), tone = [], NT = 32;
    for (i = 0; i < NS; i++) sect.push(i);
    function farther(p, q) { return dp[q] - dp[p]; }

    function circle(r, z, style) {
      var ctx = fig.ctx, se = Math.sin(el * Math.PI / 180), ce = Math.cos(el * Math.PI / 180);
      ctx.beginPath(); ctx.ellipse(ox, oy - z * ce, r, r * se, 0, 0, 2 * Math.PI); fig.stroke(style); ctx.stroke(); ctx.setLineDash([]);
    }
    function column(x, w, v, color, y0) {
      var ctx = fig.ctx, y = P.Y(Math.max(1, v)), dx = 0.32 * w, dy = -0.2 * w;
      fig.rect(x, y, w, y0 - y, { fill: 'stage' }); fig.rect(x, y, w, y0 - y, { fill: color, alpha: 0.62 });
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y + dy); ctx.lineTo(x + w + dx, y + dy); ctx.lineTo(x + w, y); ctx.closePath();
      ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color(color, 0.92); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + dx, y + dy); ctx.lineTo(x + w + dx, y0 + dy); ctx.lineTo(x + w, y0); ctx.closePath();
      ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color(color, 0.36); ctx.fill();
      fig.line(x, y, x + w, y, { color: color, width: 2 });
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, k, j, n;
      narrow = w < 560;
      S.view.x1 = w; S.view.y0 = h; S.view.y1 = 0; S.update(); S.panZoom = !narrow;
      var a = Math.exp(la.to(Math.log(A.value)).value), rp = Math.sqrt(a), D = Math.PI / 180, ca = Math.cos(az * D), sa = Math.sin(az * D), ce = Math.cos(el * D), se = Math.sin(el * D);
      ox = 0.28 * w; R = Math.min(0.265 * w, 0.62 * h); oy = 0.42 * h;
      var u = R / (4 + rp), H = 0.2 * h, base = 0.93 * h, hc = 0.2 * h;

      // floor, with the circles of radius 5, 10, 15
      ctx.beginPath(); ctx.ellipse(ox, oy, R, R * se, 0, 0, 2 * Math.PI); ctx.fillStyle = fig.color('muted', 0.07); ctx.fill();
      for (k = 5; k <= 15; k += 5) if (k * u < R) circle(k * u, 0, { color: 'muted', width: 1, alpha: 0.4 });
      for (k = 0; k < 4; k++) { var th = k * Math.PI / 4 - az * D; fig.line(ox - R * Math.cos(th), oy + R * se * Math.sin(th), ox + R * Math.cos(th), oy - R * se * Math.sin(th), { color: 'muted', width: 1, alpha: 0.16 }); }

      // the ridge: sectors from far to near, and within each its bands from far to near
      var r0 = Math.max(0, rp - 1.8), r1 = rp + 1.8;
      for (j = 0; j <= NB; j++) { rs[j] = r0 + (r1 - r0) * j / NB; hs[j] = rs[j] > 0 ? Math.exp(2 * a * Math.log(rs[j] / rp) - rs[j] * rs[j] + a) : 0; }
      for (k = 0; k <= NS; k++) {
        var t = 2 * Math.PI * k / NS, X = Math.cos(t), Y = Math.sin(t), U = X * ca - Y * sa, V = X * sa + Y * ca;
        for (j = 0; j <= NB; j++) { n = k * (NB + 1) + j; px[n] = ox + u * rs[j] * U; py[n] = oy - u * rs[j] * V * se - H * hs[j] * ce; }
      }
      for (k = 0; k < NS; k++) { var mid = 2 * Math.PI * (k + 0.5) / NS + az * D; dp[k] = Math.sin(mid); sd[k] = Math.cos(mid); }
      sect.sort(farther);
      for (k = 0; k <= NT; k++) tone[k] = fig.color('blue', Math.round(1000 * Kit.lerp(0.1, 0.95, k / NT)) / 1000);
      var under = fig.color('stage', 0.86);
      for (k = 0; k < NS; k++) {
        var s = sect[k], dep = dp[s], side = sd[s];
        for (var q = 0; q < NB; q++) {
          j = dep > 0 ? NB - 1 - q : q; n = s * (NB + 1) + j;
          if (hs[j] < 0.004 && hs[j + 1] < 0.004) continue;
          var slope = (hs[j + 1] - hs[j]) * 1.5, lit = (0.75 + slope * (0.55 * dep + 0.6 * side)) / Math.sqrt(1 + slope * slope);
          ctx.beginPath(); ctx.moveTo(px[n], py[n]); ctx.lineTo(px[n + 1], py[n + 1]); ctx.lineTo(px[n + NB + 2], py[n + NB + 2]); ctx.lineTo(px[n + NB + 1], py[n + NB + 1]); ctx.closePath();
          ctx.fillStyle = under; ctx.fill();
          ctx.fillStyle = tone[Math.round(NT * Kit.clamp((0.06 + 0.62 * lit) / 0.85, 0, 1))]; ctx.fill();
        }
      }
      circle(rp * u, H, { color: 'blue', width: 1.6, alpha: 0.95 });

      // the section below, on the same horizontal scale
      var ex = ox + rp * u, ey = oy - H * ce, m = 80;
      fig.line(ex, ey, ex, base, { color: 'muted', width: 1, dash: [3, 4], alpha: 0.7 }); fig.line(2 * ox - ex, ey, 2 * ox - ex, base, { color: 'muted', width: 1, dash: [3, 4], alpha: 0.7 });
      ctx.beginPath(); ctx.moveTo(ox - R, base);
      for (k = 0; k <= 2 * m; k++) { var r = Math.abs(k / m - 1) * (4 + rp); ctx.lineTo(ox + (k / m - 1) * R, base - hc * (r > 0 ? Math.exp(2 * a * Math.log(r / rp) - r * r + a) : 0)); }
      ctx.lineTo(ox + R, base); fig.stroke({ color: 'blue', width: 2.2 }); ctx.stroke();
      ctx.fillStyle = fig.color('blue', 0.16); ctx.fill();
      fig.line(ox - R, base, ox + R, base, { color: 'muted', width: 1.25 });
      fig.circle(ox, base, 2.5, { fill: 'muted' });
      fig.arrow(ox, base + 9, ex, base + 9, { color: 'muted', width: 1.25, head: 6 });
      fig.label('root', (ox + ex) / 2, base - 3, { anchor: 's', color: 'fg', size: narrow ? 11 : 13 });
      fig.label('weight', 10, 8, { anchor: 'nw', color: 'blue', size: narrow ? 11.5 : 15 });
      ring.x = ex; ring.y = ey;

      // both sizes on one logarithmic scale
      var pb = P.box, ai = Kit.clamp(Math.round(a), 1, AM), y0 = pb.b;
      P.grid({ yTicks: [1, 10, 100, 1000], xTicks: [2, 10, 50, 200] }); P.axes({ edge: true, xTicks: [2, 10, 50, 200], yTicks: [1, 10, 100, 1000] });
      P.path(xs, ys, { color: 'blue', width: 1.25, alpha: 0.35 }); P.path(gx, gy, { color: 'gold', width: 1.25, alpha: 0.35 });
      ctx.save(); ctx.beginPath(); ctx.rect(pb.l, 0, P.X(Math.max(2, a)) - pb.l, h); ctx.clip();
      P.path(xs, ys, { color: 'blue', width: 2.5 }); P.path(gx, gy, { color: 'gold', width: 2.5 });
      ctx.restore();
      fig.label('a', pb.r, pb.b - 4, { anchor: 'se', color: 'fg', size: 14 });
      var x0 = P.outer.r + (narrow ? 4 : 12), cw = Math.min(42, (w - x0 - 14) / 2.7), xb = x0 + 1.4 * cw;
      if (a >= 2) {
        P.segment(a, 1, a, 1400, { color: 'muted', width: 1, dash: [3, 4] });
        fig.circle(P.X(a), P.Y(Math.max(1, F[ai])), 4, { fill: 'blue', ring: 'stage', ringWidth: 1.5 });
        if (G[ai] > 1) fig.circle(P.X(a), P.Y(G[ai]), 4, { fill: 'gold', ring: 'stage', ringWidth: 1.5 });
      }
      column(x0, cw, F[ai], 'blue', y0); column(xb, cw, G[ai], 'gold', y0);
      fig.panel(narrow ? [['log a!', fmt(F[ai], 1), 'blue'], ['sum', fmt(G[ai], 1), 'gold']] : [[{ tex: 'a' }, fmt(ai)], [{ tex: 'fact' }, fmt(F[ai], 1), 'blue'], [{ tex: 'sum' }, fmt(G[ai], 1), 'gold']], { plane: P, x: pb.l + 6, y: pb.t + 2, compact: false });
    };
  }
});
