/* The toy profile W(y) = (-y2, y1)/(1+|y|^2) has speed r/(1+r^2), so u = tau^(-1/2) W(x/sqrt(tau)) with tau = exp(-s) has
   speed r/(tau+r^2) at |x| = r. One set of streaks, spread evenly in log|y|, serves both stages: at |y| on the right and at
   |x| = sqrt(tau)|y| on the left. The violet square has side sqrt(tau) in x, which is side 1 in y, and the rays join its
   corners. The profile does not solve the equations. The three exponents are the ones for three dimensions. */
Kit.register('ns-self-similar-zoom', {
  tex: { u: 'u(x,t)', w: 'W(y)', rt: '\\sqrt\\tau', one: '1', s: 's', pk: '\\max|u|', gr: '\\|\\nabla u\\|_{L^2}', en: '\\int_{|x|\\le\\sqrt\\tau}|u|^2' },
  init: function (fig) {
    var fmt = Kit.fmt, YM = 6, NA = 420, rnd = 7, arcs = [], i;
    function rand() { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; }
    for (i = 0; i < NA; i++) arcs.push([0.12 * Math.pow(80 / 0.12, (i + rand()) / NA), 2 * Math.PI * ((i * 0.618034) % 1), 0.35 + 0.5 * rand()]);
    var play = fig.player({ label: 'Zoom time', tex: 's', min: 0, max: 8, duration: 10, value: 0, reduced: 0.25, format: function (v) { return fmt(v, 2); } });
    var exps = fig.toggle({ label: 'Exponents', value: false });

    // one stage: |coordinate| <= half, core radius c in the same units, tone maps y/(1+y^2) to the opacity
    function stage(l, t, S, half, c, tone) {
      var ctx = fig.ctx, cx = l + S / 2, cy = t + S / 2, k = S / 2 / half, Rm = S * 0.72, g, j, part;
      ctx.save(); ctx.beginPath(); ctx.rect(l, t, S, S); ctx.clip();
      ctx.fillStyle = fig.color('muted', 0.05); ctx.fillRect(l, t, S, S);
      g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Rm);
      g.addColorStop(0, fig.color('gold', 0));
      for (j = -8; j <= 20; j++) {
        var y = Math.pow(1.35, j), at = y * c * k / Rm;
        if (at >= 1) break;
        g.addColorStop(at, fig.color('gold', tone(y / (1 + y * y))));
      }
      var ye = Rm / (c * k);
      g.addColorStop(1, fig.color('gold', tone(ye / (1 + ye * ye))));
      ctx.fillStyle = g; ctx.fillRect(l, t, S, S);
      // streaks: a thin tail, then a bright head
      for (part = 0; part < 3; part++) {
        ctx.beginPath();
        for (j = 0; j < NA; j++) {
          var A = arcs[j], r = A[0] * c * k;
          if (r > Rm || r < 5) continue;
          var th = A[1] + A[2] * part / 3;
          ctx.moveTo(cx + r * Math.cos(th), cy - r * Math.sin(th));
          ctx.arc(cx, cy, r, -th, -th - A[2] / 3, true);
        }
        fig.stroke({ color: 'fg', width: 0.7 + 0.45 * part, alpha: 0.1 + 0.2 * part }); ctx.stroke();
      }
      ctx.restore();
      fig.rect(l, t, S, S, { color: 'muted', width: 1.2, alpha: 0.8 });
    }

    return function draw() {
      var narrow = fig.w < 560, s = play.mapped, q = Math.exp(-s / 2), gap = narrow ? 24 : Math.min(110, fig.w * 0.1), m = narrow ? 3 : 14;
      var S = Math.min((fig.w - gap - 2 * m) / 2, fig.h - 66), l1 = (fig.w - gap) / 2 - S, l2 = (fig.w + gap) / 2, t = (fig.h - S) / 2 + 4, cy = t + S / 2;
      stage(l1, t, S, 1, q, function (v) { v /= q; return 0.95 * v * v / (v * v + 3); });
      stage(l2, t, S, YM, 1, function (v) { return 0.85 * Math.pow(2 * v, 1.6); });
      fig.occRect(l1, t, S, S); fig.occRect(l2, t, S, S);

      // the lens
      var c1 = l1 + S / 2, c2 = l2 + S / 2, h1 = q * S / 4, h2 = S / (4 * YM);
      [0, 4].forEach(function (g) { var h = Math.exp(-g / 2) * S / 4; if (Math.abs(g - s) > 0.05) fig.rect(c1 - h, cy - h, 2 * h, 2 * h, { color: 'violet', width: 1.2, dash: [2, 4], alpha: 0.65 }); });
      for (var k = -1; k <= 1; k += 2) {
        fig.line(c1 + h1, cy + k * h1, c2 - h2, cy + k * h2, { color: 'stage', width: 4, alpha: 0.6 });
        fig.line(c1 + h1, cy + k * h1, c2 - h2, cy + k * h2, { color: 'violet', width: 1.8 });
      }
      fig.rect(c1 - h1, cy - h1, 2 * h1, 2 * h1, { fill: 'violet', alpha: 0.05 });
      fig.rect(c1 - h1, cy - h1, 2 * h1, 2 * h1, { color: 'violet', width: 2.4 });
      fig.rect(c2 - h2, cy - h2, 2 * h2, 2 * h2, { color: 'violet', width: 2.4 });
      var z = narrow ? 20 : 25;
      fig.rect(c1 - z / 2 - 2, cy - h1 - z - 1, z + 4, z - 3, { fill: 'stage', alpha: 0.82 });
      fig.rect(c2 - z / 3, cy - h2 - z - 1, 2 * z / 3, z - 3, { fill: 'stage', alpha: 0.82 });
      fig.label('rt', c1, cy - h1 - 4, { anchor: 's', color: 'violet', size: narrow ? 13 : 16 });
      fig.label('one', c2, cy - h2 - 4, { anchor: 's', color: 'violet', size: narrow ? 13 : 16 });

      fig.label('u', c1, t - 17, { color: 'gold', size: narrow ? 14 : 17 });
      fig.label('w', c2, t - 17, { color: 'gold', size: narrow ? 14 : 17 });
      [[l1, '1'], [l2, '6']].forEach(function (e) {
        [[0, '\u2212' + e[1], 'left'], [S / 2, '0', 'center'], [S, e[1], 'right']].forEach(function (n) {
          fig.line(e[0] + n[0], t + S, e[0] + n[0], t + S + 5, { color: 'muted', width: 1.2 });
          fig.text(n[1], e[0] + n[0], t + S + 15, { color: 'muted', size: 11.5, align: n[2], baseline: 'middle' });
        });
      });

      if (!exps.value) return;
      // logs of the three norms against s, all set to 1 at s = 0: straight lines of slope 1/2, 1/4, and -1/2
      var w = narrow ? S - 8 : S * 0.6, h = narrow ? S * 0.44 : S * 0.38, x = l2 + S - w - (narrow ? 4 : 10), y = t + S - h - (narrow ? 4 : 10);
      fig.rect(x, y, w, h, { fill: 'stage', alpha: 0.95 });
      fig.rect(x, y, w, h, { color: 'muted', width: 1 });
      var gl = x + 10, gr = x + w - (narrow ? 58 : 92), gm = y + h / 2, u = (h / 2 - 14) / 4;
      fig.line(gl, gm, gr, gm, { color: 'muted', width: 1, alpha: 0.7 });
      fig.line(gl + (gr - gl) * s / 8, y + 8, gl + (gr - gl) * s / 8, y + h - 8, { color: 'fg', width: 1, alpha: 0.35 });
      [['pk', 0.5, 'gold', 3, null], ['gr', 0.25, 'teal', 2.2, [7, 3]], ['en', -0.5, 'blue', 1.6, null]].forEach(function (c) {
        fig.line(gl, gm, gr, gm - 8 * c[1] * u, { color: c[2], width: c[3], dash: c[4] || undefined });
        fig.circle(gl + (gr - gl) * s / 8, gm - s * c[1] * u, narrow ? 3 : 4.5, { fill: c[2], ring: 'stage', ringWidth: 1.5 });
        fig.label(c[0], gr + 6, gm - 8 * c[1] * u, { anchor: 'w', color: c[2], size: narrow ? 9.5 : 13 });
      });
    };
  }
});
