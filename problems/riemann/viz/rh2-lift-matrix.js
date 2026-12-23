/* A lift as a matrix, in a model with plane lattices. Column i has a class Lambda_i of X and row j a class Lambda'_j of Y.
   The entry sums exp(-pi |v|^2) over the tensor product. The output is the sum over i of entry times F(Lambda_i) / |Gamma_i|. */
Kit.register('rh2-lift-matrix', {
  tex: (function () {
    var t = { F: 'F(\\Lambda_i)', out: '(\\operatorname{Lift}F)(\\Lambda^{\\prime}_j)', x: '\\otimes', th: '\\Theta_{ij}', G: '\\lvert\\Gamma_i\\rvert' }, i;
    for (i = 1; i <= 6; i++) t['a' + i] = '\\Lambda_' + i;
    for (i = 1; i <= 4; i++) t['b' + i] = '\\Lambda^{\\prime}_' + i;
    return t;
  })(),
  init: function (fig) {
    var fmt = Kit.fmt, HX = 1.0745699;
    // [s, k, order]: basis (s, 0), (k/s, 1/s), and the number of isometries of the lattice
    var X = [[1, 0, 8], [HX, HX * HX / 2, 12], [1.25, 0, 4], [1.12, 0.36, 2], [0.86, 0.3698, 4], [1.42, 0.55, 2]];
    var Y = [[HX, HX * HX / 2, 12], [1, 0, 8], [1.4, 0, 4], [1.2, 0.4, 2]];
    var F0 = [0.55, 0.9, 0.35, 0.7, 0.25, 0.6], F = F0.slice(), sel = [1, 0], first = true, lo = 0, hi = 1, T = null;
    var FF = F.map(function (v) { return fig.follow(v, { tau: 0.06 }); });

    function gram(l) { var s = l[0], k = l[1]; return [s * s, k, (k * k + 1) / (s * s)]; }
    var job = fig.job(function* () {
      var m = [], i, j, a, b, c, d;
      for (j = 0; j < 4; j++) {
        m.push([]);
        for (i = 0; i < 6; i++) {
          var g = gram(X[i]), k = gram(Y[j]), s = 0;
          for (a = -3; a <= 3; a++) for (b = -3; b <= 3; b++) for (c = -3; c <= 3; c++) for (d = -3; d <= 3; d++) {
            // |v|^2 = tr(g A k A^T) for A = (a b; c d)
            var p = a * a * k[0] + 2 * a * b * k[1] + b * b * k[2], q = a * c * k[0] + (a * d + b * c) * k[1] + b * d * k[2], r = c * c * k[0] + 2 * c * d * k[1] + d * d * k[2];
            s += Math.exp(-Math.PI * (g[0] * p + 2 * g[1] * q + g[2] * r));
          }
          m[j].push(s); yield (j * 6 + i) / 24;
        }
      }
      return m;
    }, { onDone: function (m) {
      T = m || job.result; lo = Infinity; hi = -Infinity;
      T.forEach(function (r) { r.forEach(function (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); }); });
      if (Math.abs(T[1][0] - Math.pow(1.0864348, 4)) > 1e-5) console.error('rh2-lift-matrix: square by square gives ' + T[1][0]);
    } });
    var play = fig.player({ duration: 5, loop: true, autoplay: true, value: 0, reduced: 1, label: 'Lift' });
    fig.onReset = function () { F = F0.slice(); sel = [1, 0]; first = true; };

    var g = {}, wide = true;
    var flat = { X: function (x) { return x; }, Y: function (y) { return -y; }, toWorld: function (x, y) { return [x, -y]; }, v: { x0: 0, x1: 100, y0: 0, y1: 100 }, box: { w: 1, h: 1 } };
    var hands = F.map(function (v, i) {
      var h = fig.drag({ plane: flat, x: 0, y: 0, r: 6, color: 'gold', constrain: function (x, y) {
        F[i] = Kit.clamp(fig.activeDrag === h ? (g.by + y) / g.bh : F[i] + 0.04 * ((x - h.x) + (y - h.y) > 0 ? 1 : -1), 0, 1);
        return [h.x, h.y];
      } });
      return h;
    });
    var V = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    fig.probe({ plane: V, crosshair: false, marker: false, pick: function (x, y) {
      var i = Math.floor((V.X(x) - g.x) / g.c), j = Math.floor((V.Y(y) - g.y) / g.r);
      if (i >= 0 && i < 6 && j >= 0 && j < 4) sel = [i, j];
    } });

    /* Lattice points within a disc or square of half-size q, with the basis cell filled in. */
    function tile(l, cx, cy, q, unit, color, big) {
      var c = fig.ctx, s = l[0], k = l[1] / s, t = 1 / s, a, b;
      function at(a, b) { return [cx + unit * (a * s + b * k), cy - unit * b * t]; }
      var o = at(-0.5, -0.5), p = at(0.5, -0.5), r = at(0.5, 0.5), u = at(-0.5, 0.5);
      if (big) { o = at(0, 0); p = at(1, 0); r = at(1, 1); u = at(0, 1); }
      c.beginPath(); c.moveTo(o[0], o[1]); c.lineTo(p[0], p[1]); c.lineTo(r[0], r[1]); c.lineTo(u[0], u[1]); c.closePath();
      c.fillStyle = fig.color(color, 0.22); c.fill();
      if (big) { fig.stroke({ color: color, width: 1.4, alpha: 0.8 }); c.stroke(); }
      c.beginPath();
      for (a = -5; a <= 5; a++) for (b = -4; b <= 4; b++) {
        var z = big ? at(a, b) : at(a + 0.5, b + 0.5), rad = big ? 2.8 : 1.5;
        if (Math.abs(z[0] - cx) > q - rad || Math.abs(z[1] - cy) > q - rad) continue;
        c.moveTo(z[0] + rad, z[1]); c.arc(z[0], z[1], rad, 0, 7);
      }
      c.fillStyle = fig.color(color, 0.95); c.fill();
    }
    function card(x, y, w, h, on, color) {
      var c = fig.ctx;
      c.beginPath(); c.roundRect(x, y, w, h, 6);
      c.fillStyle = fig.color(color, on ? 0.16 : 0.06); c.fill();
      fig.stroke({ color: on ? color : 'muted', width: on ? 1.8 : 1, alpha: on ? 1 : 0.4 }); c.stroke();
    }
    function glow(x, y, r, color, a) {
      var c = fig.ctx, q = c.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, fig.color(color, a)); q.addColorStop(1, fig.color(color, 0));
      c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, i, j, narrow = w < 560, v = play.value;
      wide = w >= 640;
      var foot = wide ? 14 : 34, ow = narrow ? 52 : 120, side = wide ? Math.min(330, w * 0.29) : 0, tl = narrow ? 38 : 54;
      g.x = ow + tl + 22; g.c = Math.min((w - g.x - side - 14) / 6, 118); g.bh = h * 0.17; g.by = 24 + g.bh; g.y = g.by + tl + 20; g.r = (h - foot - g.y) / 4;
      if (wide) { var slack = w - side - 14 - g.x - 6 * g.c; g.x += slack / 2; }
      var cs = Math.min(g.c, tl + 10), si = sel[0], sj = sel[1], right = g.x + 6 * g.c, k;

      // selected column and row
      fig.rect(g.x + si * g.c, g.by + 4, g.c, h - foot - g.by - 4, { fill: 'teal', alpha: 0.07 });
      fig.rect(g.x - tl - 14, g.y + sj * g.r, right - g.x + tl + 14, g.r, { fill: 'teal', alpha: 0.07 });

      // the input
      for (i = 0; i < 6; i++) {
        var cx = g.x + (i + 0.5) * g.c, f = FF[i].to(F[i]).value, bw = Math.min(34, g.c * 0.5), yb = g.by - f * g.bh;
        fig.rect(cx - bw / 2, g.by - g.bh, bw, g.bh, { fill: 'gold', alpha: 0.07 });
        fig.rect(cx - bw / 2, yb, bw, f * g.bh, { fill: 'gold', alpha: 0.75 });
        hands[i].x = cx; hands[i].y = -yb;
        fig.circle(cx, yb, 12, { fill: 'gold', alpha: 0.18 });
        var q = Math.min(tl, g.c - 6);
        card(cx - q / 2, g.by + 8, q, tl, i === si, 'violet');
        tile(X[i], cx, g.by + 8 + tl / 2, q / 2 - 2, tl * 0.27, 'violet');
      }
      fig.line(g.x, g.by + 0.5, right, g.by + 0.5, { color: 'muted', width: 1, alpha: 0.5 });
      for (j = 0; j < 4; j++) {
        var cy = g.y + (j + 0.5) * g.r, qy = Math.min(tl, g.r - 6);
        card(g.x - tl - 10, cy - qy / 2, tl, qy, j === sj, 'blue');
        tile(Y[j], g.x - 10 - tl / 2, cy, qy / 2 - 2, tl * 0.27, 'blue');
      }

      // the matrix, its pulses, and the output
      if (!T) { fig.text(Math.round(100 * job.progress) + '%', (g.x + right) / 2, g.y + 2 * g.r, { align: 'center', baseline: 'middle', color: 'muted' }); return; }
      if (v > 0.84) first = false;
      var y0 = g.by - 4, y1 = h - foot, fy = Kit.lerp(y0, y1, Kit.clamp(v / 0.42, 0, 1)), out = [], max = 0;
      for (j = 0; j < 4; j++) {
        var sum = 0, cap = 0;
        for (i = 0; i < 6; i++) { sum += T[j][i] * FF[i].value / X[i][2]; cap += hi / X[i][2]; }
        out.push(sum); max = Math.max(max, cap);
      }
      for (j = 0; j < 4; j++) for (i = 0; i < 6; i++) {
        var b = (T[j][i] - lo) / (hi - lo), x = g.x + i * g.c, y = g.y + j * g.r, mid = y + g.r / 2, near = v < 0.5 ? Math.max(0, 1 - Math.abs(fy - mid) / (0.9 * g.r)) : 0;
        ctx.beginPath(); ctx.roundRect(x + 3, y + 3, g.c - 6, g.r - 6, 5);
        ctx.fillStyle = fig.color('teal', 0.12 + 0.55 * b + 0.25 * near * FF[i].value); ctx.fill();
        if (i === si && j === sj) { fig.stroke({ color: 'teal', width: 7, alpha: 0.25 }); ctx.stroke(); fig.stroke({ color: 'fg', width: 2 }); ctx.stroke(); }
        if (g.c > 40 && !narrow) fig.text(fmt(T[j][i], 3), x + g.c / 2, mid, { align: 'center', baseline: 'middle', mono: true, size: 12, color: 'fg' });
      }
      if (v < 0.42) for (i = 0; i < 6; i++) glow(g.x + (i + 0.5) * g.c, fy, 10 + 22 * FF[i].value, 'gold', 0.85 * Math.min(1, 8 * (0.42 - v)));
      var ox = g.x - tl - 20, ol = Math.max(8, narrow ? 4 : ox - Math.min(ow, ox - 10));
      for (j = 0; j < 4; j++) {
        cy = g.y + (j + 0.5) * g.r;
        if (v > 0.36 && v < 0.84) for (i = 0; i < 6; i++) {
          var a = Kit.clamp((v - 0.36) / 0.44, 0, 1), s = a * a * (3 - 2 * a), wt = T[j][i] * FF[i].value / X[i][2];
          glow(Kit.lerp(g.x + (i + 0.5) * g.c, ox, s), cy, 7 + 60 * wt, 'gold', 0.8 * Math.min(1, 6 * a, 8 * (0.84 - v)));
        }
        var grow = first ? Kit.clamp((v - 0.62) / 0.22, 0, 1) : 1, len = (ox - ol) * out[j] / max * grow, th = Math.min(28, g.r * 0.5);
        fig.rect(ol, cy - th / 2, ox - ol, th, { fill: 'gold', alpha: 0.07 });
        fig.rect(ox - len, cy - th / 2, len, th, { fill: 'gold', alpha: j === sj ? 0.95 : 0.7 });
        fig.text(fmt(out[j], 3), ox - 2, cy + th / 2 + 9, { align: 'right', baseline: 'middle', color: 'gold', size: 11.5, weight: 600, alpha: grow });
      }
      fig.line(ox + 0.5, g.y, ox + 0.5, h - foot, { color: 'muted', width: 1, alpha: 0.5 });
      fig.label('F', g.x - 12, g.by - g.bh / 2, { anchor: 'e', color: 'gold', size: narrow ? 12.5 : 15 });
      fig.label('out', narrow ? 4 : ol, g.y - 12, { anchor: 'w', color: 'gold', size: narrow ? 11 : 14 });

      // the chosen pair
      var val = T[sj][si];
      if (wide) {
        var L = w - side + 6, W = side - 22, u = Math.min(W / 2 - 16, 120), my = h * 0.4, c1 = L + W / 2 - u / 2 - 14, c2 = L + W / 2 + u / 2 + 14;
        card(c1 - u / 2, my - u / 2, u, u, true, 'violet'); tile(X[si], c1, my, u / 2 - 3, u / 4.4, 'violet', true);
        card(c2 - u / 2, my - u / 2, u, u, true, 'blue'); tile(Y[sj], c2, my, u / 2 - 3, u / 4.4, 'blue', true);
        fig.label('x', (c1 + c2) / 2, my, { anchor: 'c', color: 'fg', size: 17 });
        fig.label('a' + (si + 1), c1, my - u / 2 - 14, { anchor: 'c', color: 'violet', size: 16 });
        fig.label('b' + (sj + 1), c2, my - u / 2 - 14, { anchor: 'c', color: 'blue', size: 16 });
        ctx.beginPath(); ctx.moveTo(c1, my + u / 2 + 6); ctx.quadraticCurveTo(c1, my + u / 2 + 26, (c1 + c2) / 2, my + u / 2 + 26); ctx.quadraticCurveTo(c2, my + u / 2 + 26, c2, my + u / 2 + 6);
        fig.stroke({ color: 'teal', width: 1.8 }); ctx.stroke();
        fig.panel([[{ tex: 'th' }, fmt(val, 4), 'teal'], [{ tex: 'G' }, fmt(X[si][2]), 'violet'], [{ tex: 'F' }, fmt(F[si], 2), 'gold']], { x: (c1 + c2) / 2 - 62, y: my + u / 2 + 38 });
      } else {
        fig.label('th', g.x, h - 14, { anchor: 'w', color: 'teal', size: 14 });
        fig.text('= ' + fmt(val, 4), g.x + 28, h - 14, { baseline: 'middle', color: 'teal', size: 12.5, weight: 600 });
        fig.label('G', g.x + 104, h - 14, { anchor: 'w', color: 'violet', size: 13 });
        fig.text('= ' + X[si][2], g.x + 132, h - 14, { baseline: 'middle', color: 'violet', size: 12.5, weight: 600 });
      }
    };
  }
});
