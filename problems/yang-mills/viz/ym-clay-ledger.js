/* The four features of the prize text as slabs: three under existence, one under the mass gap. Filled teal means proved
   and hollow dashed red means open. Moving to 2026 fills the first three in turn, and the fourth lifts, stays empty, and settles. */
Kit.register('ym-clay-ledger', {
  tex: { H: 'H', D: '\\Delta', g: 'g', r: '1/r' },
  init: function (fig) {
    var ITEMS = [
      { name: 'axioms', proved: true, to: 'infinite-volume-and-its-phases', chapter: 'Chapter 8' },
      { name: 'local fields', proved: true, to: 'is-it-yang-mills', chapter: 'Chapter 9' },
      { name: 'short distance', proved: true, to: 'is-it-yang-mills', chapter: 'Chapter 9' },
      { name: 'mass gap', proved: false, to: 'the-mass-gap', chapter: 'Chapter 11' }
    ];
    function filled(i, late) { return late && ITEMS[i].proved; }
    var counts = [false, true].map(function (l) { return [0, 1, 2, 3].filter(function (i) { return filled(i, l); }).length; });
    if (counts[0] !== 0 || counts[1] !== 3) console.error('ym-clay-ledger: wrong number of filled slabs', counts);

    var late = fig.toggle({ label: 'November 2026 (off: the year 2000)', value: true, onInput: function (v) {
      if (v) clock.to(1, 2600, 'linear'); else clock.to(0, 700, 'linear');
    } });
    var go = fig.button({ label: 'Open Chapter 11', onClick: function () { fig.goTo(ITEMS[sel].to); } });
    var clock = fig.tween(1), sel = 3, hover = -1, G = [];
    var raise = ITEMS.map(function (_, i) { return fig.follow(i === sel ? 1 : 0, { tau: 0.1 }); });
    fig.onReset = function () { clock.set(1); sel = 3; };

    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    function hit(x, y) {
      var px = x * fig.w, py = (1 - y) * fig.h;
      for (var i = 0; i < G.length; i++) if (px >= G[i].x && px <= G[i].x + G[i].w + G[i].d && py >= G[i].y - G[i].d && py <= G[i].y + G[i].h) return i;
      return -1;
    }
    var probe = fig.probe({ plane: S, crosshair: false, marker: false, pick: function (x, y) { var i = hit(x, y); if (i >= 0) sel = i; } });

    function poly(pts, fill, alpha, edge) {
      var c = fig.ctx;
      c.beginPath();
      for (var i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
      c.closePath();
      if (fill) { c.fillStyle = fig.color(fill, alpha); c.fill(); }
      if (edge) { fig.stroke(edge); c.lineJoin = 'round'; c.stroke(); c.setLineDash([]); }
    }

    /* Emblems, drawn in a box of half-width s about (x, y). */
    var EMBLEM = [
      function (x, y, s, col) {   // the forward cone
        var c = fig.ctx;
        poly([x, y + s, x - s * 0.95, y - s * 0.65, x + s * 0.95, y - s * 0.65], col, 0.22);
        fig.line(x, y + s, x - s * 0.95, y - s * 0.65, { color: col, width: 2.2 }); fig.line(x, y + s, x + s * 0.95, y - s * 0.65, { color: col, width: 2.2 });
        c.beginPath(); c.ellipse(x, y - s * 0.65, s * 0.95, s * 0.3, 0, 0, 2 * Math.PI); c.fillStyle = fig.color(col, 0.3); c.fill();
        fig.stroke({ color: col, width: 2.2 }); c.stroke();
        fig.circle(x, y + s, 3, { fill: col });
      },
      function (x, y, s, col) {   // smeared points
        [[-0.55, 0.3, 0.62], [0.5, 0.45, 0.5], [0.12, -0.45, 0.7]].forEach(function (p) {
          for (var k = 4; k > 0; k--) fig.circle(x + p[0] * s, y + p[1] * s, p[2] * s * k / 4, { fill: col, alpha: 0.13 });
          fig.circle(x + p[0] * s, y + p[1] * s, 3, { fill: col });
        });
      },
      function (x, y, s, col) {   // the coupling falls toward short distance
        var c = fig.ctx, w = 1.35 * s;
        fig.arrow(x - w, y + s, x + w + 5, y + s, { color: 'muted', width: 1.4, head: 6 });
        fig.arrow(x - w, y + s, x - w, y - s - 3, { color: 'muted', width: 1.4, head: 6 });
        fig.stroke({ color: col, width: 2.8 }); c.beginPath();
        for (var i = 0; i <= 24; i++) { var u = i / 24; c.lineTo(x - w * 0.86 + 1.8 * w * u, y + s - 0.3 * s / (0.17 + u)); }
        c.stroke();
      },
      function (x, y, s, col) {   // vacuum, empty interval, continuum
        var w = s * 0.8, y0 = y + s, y1 = y - s * 0.05, i;
        fig.line(x - w, y0, x + w, y0, { color: 'violet', width: 1.4, alpha: 0.6 }); fig.circle(x, y0, 4, { fill: 'violet' });
        for (i = 0; i < 6; i++) fig.line(x - w, y1 - i * s * 0.19, x + w, y1 - i * s * 0.19, { color: 'violet', width: 2, alpha: 1 - 0.13 * i });
        fig.line(x + w + 9, y0, x + w + 9, y1, { color: col, width: 1.6, dash: [3, 3] });
        fig.line(x + w + 5, y0, x + w + 13, y0, { color: col, width: 1.6 }); fig.line(x + w + 5, y1, x + w + 13, y1, { color: col, width: 1.6 });
        fig.label('D', x + w + 17, (y0 + y1) / 2, { anchor: 'w', color: col, size: fig.w < 620 ? 13 : 17 });
      }
    ];

    /* A slab: an empty dashed shell, and inside it a solid block that rises from the bottom as f goes from 0 to 1. */
    function slab(i, x, y, w, h, d, f, lift, strong) {
      var c = fig.ctx, done = f > 0.995, small = fig.w < 620, col = done ? 'teal' : 'red';
      // the shadow stays on the ground while the slab rises
      c.fillStyle = fig.color('muted', 0.1); c.beginPath(); c.ellipse(x + w / 2 + d / 2, y + h + 5, w * 0.52, 5 + 0.1 * lift, 0, 0, 2 * Math.PI); c.fill();
      y -= lift;
      G[i] = { x: x, y: y, w: w, h: h, d: d };
      var frontP = [x, y, x + w, y, x + w, y + h, x, y + h], topP = [x, y, x + d, y - d, x + w + d, y - d, x + w, y], sideP = [x + w, y, x + w + d, y - d, x + w + d, y + h - d, x + w, y + h];
      poly([x, y + h, x, y, x + d, y - d, x + w + d, y - d, x + w + d, y + h - d, x + w, y + h], 'stage', 1);
      if (f > 0) {
        var t = y + h * (1 - f);
        poly([x, t, x + w, t, x + w, y + h, x, y + h], 'teal', 0.17);
        poly([x, t, x + d, t - d, x + w + d, t - d, x + w, t], 'teal', 0.42);
        poly([x + w, t, x + w + d, t - d, x + w + d, y + h - d, x + w, y + h], 'teal', 0.3);
        if (!done) fig.line(x, t, x + w, t, { color: 'teal', width: 2 });
      } else {
        // hollow: the inner back edges show through
        var in0 = { color: 'red', width: 1, dash: [3, 4], alpha: 0.4 };
        fig.line(x + d, y - d, x + d, y + h - d, in0); fig.line(x + d, y + h - d, x + w + d, y + h - d, in0); fig.line(x, y + h, x + d, y + h - d, in0);
      }
      var edge = { color: col, width: strong ? 2.8 : 1.8, dash: done ? null : [7, 5] };
      poly(topP, null, 0, edge); poly(sideP, null, 0, edge); poly(frontP, null, 0, edge);
      var s = h * 0.3;
      EMBLEM[i](x + (small ? s * 1.5 + 8 : w * 0.24), y + h / 2, s, col);
      fig.text(ITEMS[i].name, x + (small ? 3 * s + 20 + (i === 3 ? 12 : 0) : w * 0.45), y + h / 2, { color: 'fg', size: small ? 11 : 13, weight: 600, baseline: 'middle' });
      var mx = x + w - (small ? 0 : 26), my = y + h / 2;
      if (small) return;
      if (done) {
        fig.circle(mx, my, 10, { fill: 'teal' });
        fig.stroke({ color: 'stage', width: 2.4 }); c.beginPath(); c.moveTo(mx - 4.5, my); c.lineTo(mx - 1, my + 4); c.lineTo(mx + 5, my - 4); c.stroke();
      } else { fig.stroke({ color: 'red', width: 2, dash: [4, 3] }); c.beginPath(); c.arc(mx, my, 9, 0, 2 * Math.PI); c.stroke(); c.setLineDash([]); }
    }

    return function draw() {
      var w = fig.w, h = fig.h, small = w < 620, T = clock.value, c = fig.ctx, i;
      hover = probe.active ? hit(probe.x, probe.y) : -1;
      var m = small ? 10 : Math.max(34, (w - 900) / 2), gap = small ? 26 : 74, d = small ? 9 : 20, sw = (w - 2 * m - gap - 2 * d) / 2;
      var top = small ? 44 : 72, fork = small ? 34 : 56, sh = (h - top - fork) / 3 - d - (small ? 5 : 8), step = sh + d + (small ? 5 : 8);
      var x1 = m, x2 = m + sw + d + gap;
      fig.text('existence', x1 + (sw + d) / 2, small ? 20 : 30, { color: T > 0.8 ? 'teal' : 'muted', size: 13, weight: 600, align: 'center' });
      fig.text('mass gap', x2 + (sw + d) / 2, small ? 20 : 30, { color: 'red', size: 13, weight: 600, align: 'center' });
      fig.line(x2 - gap / 2, top - d - 8, x2 - gap / 2, h - 16, { color: 'muted', width: 1, dash: [2, 5], alpha: 0.7 });

      // the subsequence: one line from the construction, several possible ends
      var fx = x1 + sw / 2, fy = top + 3 * step - d + (small ? 0 : 2), fe = h - (small ? 9 : 14), spread = small ? 24 : 46;
      if (T > 0.6) {
        var al = Kit.clamp((T - 0.6) / 0.15, 0, 1), fm = fy + (fe - fy) * 0.35;
        fig.line(fx, fy, fx, fm, { color: 'red', width: 1.5, alpha: al });
        for (i = -1; i <= 1; i++) {
          fig.stroke({ color: 'red', width: 1.5, dash: [4, 3], alpha: al }); c.beginPath(); c.moveTo(fx, fm); c.quadraticCurveTo(fx + i * spread, fm, fx + i * spread, fe - 4); c.stroke(); c.setLineDash([]);
          fig.circle(fx + i * spread, fe, 4, { fill: 'stage', ring: 'red', ringWidth: 1.6 });
        }
        fig.text('subsequence', fx + spread + 12, fe, { color: 'red', size: small ? 11 : 12, weight: 500, alpha: al, baseline: 'middle' });
      }

      // back to front: a lower slab overlaps the depth of the one above
      for (i = 0; i < 4; i++) {
        var f = ITEMS[i].proved ? Kit.ease.inOutCubic(Kit.clamp((T - 0.22 * i) / 0.25, 0, 1)) : 0;
        var hop = i === 3 && clock.active && late.value ? Math.sin(Math.PI * Kit.clamp((T - 0.68) / 0.32, 0, 1)) : 0;
        var up = raise[i].to(i === sel ? 1 : i === hover ? 0.5 : 0).value * (small ? 4 : 8) + hop * (small ? 12 : 26);
        slab(i, i < 3 ? x1 : x2, top + (i < 3 ? i : 0) * step, sw, sh, d, f, up, i === sel || i === hover);
      }

      // the chosen slab, named with its status word
      var it = ITEMS[sel], ok = filled(sel, late.value), px = x2, py = top + step + (small ? 6 : 22), pw = sw + d, ph = Math.min(small ? 74 : 112, h - py - 14);
      fig.rect(px, py, pw, ph, { fill: 'muted', alpha: 0.07 });
      fig.line(px, py, px, py + ph, { color: ok ? 'teal' : 'red', width: 4, dash: ok ? null : [6, 4] });
      var tx = px + (small ? 12 : 22), ps = small ? 20 : 30;
      fig.text(it.name, tx, py + ps, { color: 'fg', size: 13, weight: 600 });
      fig.text(ok ? 'proved' : 'open', tx, py + ps + (small ? 19 : 26), { color: ok ? 'teal' : 'red', size: 13, weight: 600 });
      fig.text(it.chapter, tx, py + ps + (small ? 38 : 52), { color: 'muted', size: 12, weight: 500 });
      go.setLabel('Open ' + it.chapter);
    };
  }
});
