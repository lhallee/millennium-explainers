/* Lattice prices against the curvature of a smooth field, over the unit square. The field is A1 = 0,
   A2 = (2 x1 + sin(2 pi x1) cos(2 pi x2) / (2 pi)) Z in SU(2), a sample of ours, abelian by choice. So a plaquette turns by
   an exact line integral Theta and costs 1 - cos(Theta/2). Tiles stand at that price divided by a^4, and the surface is
   F^2/8 with F = 2 + cos(2 pi x1) cos(2 pi x2). */
Kit.register('ym-wilson-lattice', {
  tex: { a: 'a', dens: '\\tfrac12\\lVert F_{12}\\rVert_{\\lieg}^2', price: 'a^{-4}\\bigl(1-\\tfrac1m\\Re\\Tr U_{\\plaq}\\bigr)', plaq: 'U_{\\plaq}', x1: 'x_1', x2: 'x_2' },
  init: function (fig) {
    var TAU = 2 * Math.PI, SIZES = [4, 8, 16, 32, 64], AZ = 35 * Math.PI / 180, EL = 25 * Math.PI / 180;
    function F(x, y) { return 2 + Math.cos(TAU * x) * Math.cos(TAU * y); }
    function dens(x, y) { var f = F(x, y); return f * f / 8; }
    /* Line integral of A2 up the edge from (x, y) of length a. */
    function edge(x, y, a) { return 2 * x * a + Math.sin(TAU * x) * (Math.sin(TAU * (y + a)) - Math.sin(TAU * y)) / (TAU * TAU); }
    var tables = SIZES.map(function (n) {
      var a = 1 / n, t = new Float64Array(n * n);
      for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
        var s = Math.sin((edge((i + 1) * a, j * a, a) - edge(i * a, j * a, a)) / 4);
        t[j * n + i] = 2 * s * s / (a * a * a * a);
      }
      return t;
    });
    var gaps = tables.map(function (t, k) {
      var n = SIZES[k], g = 0;
      for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) g = Math.max(g, Math.abs(t[j * n + i] - dens((i + 0.5) / n, (j + 0.5) / n)));
      return g;
    });
    if (Math.abs(gaps[2] / gaps[3] - 4) > 0.3 || Math.abs(gaps[3] / gaps[4] - 4) > 0.3) console.error('ym-wilson-lattice: the gap does not fall by 4', gaps);

    var level = 0, old = 0, settle = fig.tween(1), pick = [0.6, 0.6];
    var mesh = fig.slider({ label: 'Lattice spacing', tex: 'a', values: [0, 1, 2, 3, 4], value: 0, format: function (k) { return '1/' + SIZES[Math.round(k)]; } });
    fig.onReset = function () { level = old = 0; settle.set(1); pick = [0.6, 0.6]; };

    var G = { ox: 0, oy: 0, u: 1, z: 1 }, sa = Math.sin(AZ), ca = Math.cos(AZ), se = Math.sin(EL), ce = Math.cos(EL);
    // x1 runs right and toward the reader, x2 runs right and away
    function X(x, y) { return G.ox + G.u * ((x - 0.5) * ca + (y - 0.5) * sa); }
    function Y(x, y, z) { return G.oy + G.u * se * ((x - 0.5) * sa - (y - 0.5) * ca) - G.z * ce * z; }
    function height(k, i, j) {
      var n = SIZES[k], h = tables[k][j * n + i];
      if (settle.value >= 1) return h;
      var m = SIZES[old];
      return Kit.lerp(tables[old][Math.floor((j + 0.5) * m / n) * m + Math.floor((i + 0.5) * m / n)], h, settle.value);
    }

    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    fig.probe({ plane: S, crosshair: false, marker: false, pick: function (wx, wy) {
      // the front tile under the pointer: solve for the floor point at each tile's own height
      var px = wx * fig.w, py = (1 - wy) * fig.h, n = SIZES[level], best = -Infinity;
      for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
        var p = (px - G.ox) / G.u, q = (py - G.oy + G.z * ce * height(level, i, j)) / (G.u * se);
        var x = 0.5 + p * ca + q * sa, y = 0.5 + p * sa - q * ca;
        if (x >= i / n && x < (i + 1) / n && y >= j / n && y < (j + 1) / n && i - j > best) { best = i - j; pick = [(i + 0.5) / n, (j + 0.5) / n]; }
      }
    } });

    function quad(x0, y0, x1, y1, z) {
      var c = fig.ctx;
      c.moveTo(X(x0, y0), Y(x0, y0, z)); c.lineTo(X(x1, y0), Y(x1, y0, z)); c.lineTo(X(x1, y1), Y(x1, y1, z)); c.lineTo(X(x0, y1), Y(x0, y1, z)); c.closePath();
    }
    var B = 32, lines = 16;   // the surface is drawn in 16 bands from back to front, each with 32 samples

    /* The tiles over one band of x2, in the pieces that lie below (or above) the surface. */
    function tiles(band, above) {
      var c = fig.ctx, n = SIZES[level], split = Math.max(1, lines / n), rows = Math.max(1, n / lines), m = n * split, i, j;
      c.beginPath();
      for (var r = rows - 1; r >= 0; r--) {
        var fy = band * rows + r, y0 = fy / (lines * rows), y1 = (fy + 1) / (lines * rows);
        j = Math.floor((fy + 0.5) * n / (lines * rows));
        for (var k = 0; k < m; k++) {
          i = Math.floor(k / split);
          var h = height(level, i, j);
          if ((h >= dens((k + 0.5) / m, (y0 + y1) / 2)) === above) quad(k / m, y0, (k + 1) / m, y1, h);
        }
      }
      c.fillStyle = fig.color('gold', above ? 0.5 : 0.34); c.fill();
    }

    return function draw() {
      var w = fig.w, h = fig.h, small = w < 620, c = fig.ctx, i, j, k;
      var want = Math.round(mesh.value);
      if (want !== level) { old = level; level = want; settle.set(0); settle.to(1, 850, 'inOutCubic'); }
      var n = SIZES[level], a = 1 / n, si = Math.min(n - 1, Math.floor(pick[0] * n)), sj = Math.min(n - 1, Math.floor(pick[1] * n));
      var zone = small ? w * 0.72 : w * 0.7;
      G.u = Math.min(zone / 1.44, h * 1.02); G.z = Math.min(h * 0.44, G.u * 0.55); G.ox = small ? zone * 0.52 : zone * 0.53; G.oy = h - G.u * se * 0.7 - (small ? 22 : 28);

      // the lattice on the floor: gold edges on muted sites
      c.beginPath(); quad(0, 0, 1, 1, 0); c.fillStyle = fig.color('gold', 0.05); c.fill();
      fig.stroke({ color: 'gold', width: n > 16 ? 0.6 : 1.4, alpha: n > 16 ? 0.4 : 0.6 }); c.beginPath();
      for (i = 0; i <= n; i++) {
        c.moveTo(X(i * a, 0), Y(i * a, 0, 0)); c.lineTo(X(i * a, 1), Y(i * a, 1, 0));
        c.moveTo(X(0, i * a), Y(0, i * a, 0)); c.lineTo(X(1, i * a), Y(1, i * a, 0));
      }
      c.stroke();
      if (n <= 8) for (j = 0; j <= n; j++) for (i = 0; i <= n; i++) fig.circle(X(i * a, j * a), Y(i * a, j * a, 0), small ? 1.4 : 2.2, { fill: 'muted' });
      var x0 = si * a, y0 = sj * a, x1 = x0 + a, y1 = y0 + a, sh = height(level, si, sj);
      c.beginPath(); quad(x0, y0, x1, y1, 0); c.fillStyle = fig.color('gold', 0.35); c.fill(); fig.stroke({ color: 'gold', width: 2.5 }); c.stroke();
      [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(function (p) {
        fig.line(X(p[0], p[1]), Y(p[0], p[1], 0), X(p[0], p[1]), Y(p[0], p[1], sh), { color: 'gold', width: 1.2, dash: [3, 4], alpha: 0.75 });
      });

      // surface and tiles, back to front
      for (var band = lines - 1; band >= 0; band--) {
        var v0 = band / lines, v1 = (band + 1) / lines;
        tiles(band, false);
        c.beginPath();
        for (k = 0; k <= B; k++) c.lineTo(X(k / B, v1), Y(k / B, v1, dens(k / B, v1)));
        for (k = B; k >= 0; k--) c.lineTo(X(k / B, v0), Y(k / B, v0, dens(k / B, v0)));
        c.closePath(); c.fillStyle = fig.color('blue', 0.2); c.fill();
        fig.stroke({ color: 'blue', width: 1.1, alpha: 0.6 }); c.beginPath();
        for (k = 0; k <= B; k++) c.lineTo(X(k / B, v0), Y(k / B, v0, dens(k / B, v0)));
        for (k = 0; k <= lines; k += 2) { c.moveTo(X(k / lines, v1), Y(k / lines, v1, dens(k / lines, v1))); c.lineTo(X(k / lines, v0), Y(k / lines, v0, dens(k / lines, v0))); }
        c.stroke();
        tiles(band, true);
      }
      if (n <= 16) {
        fig.stroke({ color: 'gold', width: n === 16 ? 0.7 : 1.5, alpha: n === 16 ? 0.5 : 0.8 }); c.beginPath();
        for (j = 0; j < n; j++) for (i = 0; i < n; i++) quad(i * a, j * a, (i + 1) * a, (j + 1) * a, height(level, i, j));
        c.stroke();
      }
      c.beginPath(); quad(x0, y0, x1, y1, sh); c.fillStyle = fig.color('gold', 0.9); c.fill(); fig.stroke({ color: 'fg', width: 2 }); c.stroke();
      if (n > 16) fig.circle(X(x0 + a / 2, y0 + a / 2), Y(x0 + a / 2, y0 + a / 2, sh), 7, { fill: false, ring: 'fg', ringWidth: 2 });
      var ls = small ? 12 : 15;
      fig.label('x1', X(0.5, 0), Y(0.5, 0, 0) + 8, { anchor: 'ne', color: 'muted', size: ls });
      fig.label('x2', X(1, 0.5), Y(1, 0.5, 0) + 8, { anchor: 'nw', color: 'muted', size: ls });

      // the chosen plaquette, enlarged, with the element on each edge as a dial
      var s = small ? Math.min(w * 0.17, 62) : Math.min(w * 0.13, 128), qx = w - s - (small ? 26 : 58), qy = small ? 26 : 56, r = small ? 9 : 17;
      var th = [0, edge(x1, y0, a), 0, edge(x0, y0, a)], net = th[1] - th[3];
      var mid = [[qx + s / 2, qy + s], [qx + s, qy + s / 2], [qx + s / 2, qy], [qx, qy + s / 2]];
      c.fillStyle = fig.color('gold', 0.14); c.fillRect(qx, qy, s, s);
      fig.stroke({ color: 'gold', width: 3 }); c.strokeRect(qx, qy, s, s);
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (p) { fig.circle(qx + p[0] * s, qy + p[1] * s, small ? 3 : 4.5, { fill: 'muted', ring: 'stage' }); });
      function dial(x, y, R, ang, strong) {
        fig.circle(x, y, R, { fill: 'stage', ring: 'gold', ringWidth: strong ? 2 : 1.4 });
        c.beginPath(); c.moveTo(x, y); c.arc(x, y, R, 0, -ang, ang > 0); c.closePath(); c.fillStyle = fig.color('gold', 0.35); c.fill();
        fig.line(x, y, x + R, y, { color: 'muted', width: 1 });
        fig.line(x, y, x + R * Math.cos(ang), y - R * Math.sin(ang), { color: 'gold', width: strong ? 3 : 2.2 });
      }
      for (i = 0; i < 4; i++) dial(mid[i][0], mid[i][1], r, th[i], false);
      if (!small) {
        dial(qx + s / 2, qy + s / 2 - 4, r * 1.15, net, true);
        fig.label('plaq', qx + s / 2, qy + s / 2 + r + 1, { anchor: 'n', color: 'gold', size: 12 });
      }

      // the two heights at the chosen tile, side by side
      var top = qy + s + r + (small ? 16 : 34), bot = h - (small ? 12 : 26), real = dens(x0 + a / 2, y0 + a / 2), scale = (bot - top - 16) / 1.2, bw = small ? 15 : 26;
      var xa = qx + s / 2 - bw - (small ? 5 : 10), xb = qx + s / 2 + (small ? 5 : 10);
      fig.line(xa - 8, bot, xb + bw + 8, bot, { color: 'muted', width: 1.2 });
      fig.rect(xa, bot - sh * scale, bw, sh * scale, { fill: 'gold', alpha: 0.5, color: 'gold', width: 2 });
      fig.rect(xb, bot - real * scale, bw, real * scale, { fill: 'blue', alpha: 0.18, color: 'blue', width: 2 });
      fig.text(Kit.fmt(sh, 3), xa + bw + 1, bot - sh * scale - 7, { color: 'gold', size: small ? 11 : 12.5, weight: 600, align: 'right' });
      fig.text(Kit.fmt(real, 3), xb - 1, bot - real * scale - 7, { color: 'blue', size: small ? 11 : 12.5, weight: 600 });
      fig.legend([{ color: 'gold', fill: true, tex: 'price' }, { color: 'blue', fill: true, tex: 'dens' }], { x: small ? 4 : 14, y: small ? 0 : 8, size: small ? 11 : 14, bg: false });
    };
  }
});
