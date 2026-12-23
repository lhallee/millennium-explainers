/* Where each part of the conjecture is proved, as a relief map in perspective. Rows: E/Q of rank 0 or 1, E/Q of rank 2 or
   more, abelian varieties over a number field, and over a global function field. Columns: rank equality, Sha finite, the
   leading term. Tiles rise when their proof appears; in December 2026 three are not fully raised, and one is over Q. */
Kit.register('bsd-scope-map', {
  tex: { c0: '\\ralg=\\ran', c1: '\\#\\Sha<\\infty', c2: 'L^{(r)}(E,1)/r!', c3: 'L^{(r)}(E,1)', E0: 'E/\\QQ,\\ r\\le1', E1: 'E/\\QQ,\\ r\\ge2', A0: 'A/k,\\ \\text{number}', A1: 'A/K,\\ \\text{function}' },
  init: function (fig) {
    var STOPS = ['1977', '1990', 'October 2026', 'December 2026'];
    // since: the stop at which the tile is proved (9: never); part: the stop from which it is partial
    var T = [
      [{ since: 1, part: 0, date: '1990', text: 'Gross-Zagier 1986, Kolyvagin 1990, for analytic rank 0 or 1', early: 'Coates-Wiles 1977: complex multiplication and L(E,1) not 0' },
        { since: 1, date: '1990', text: 'Kolyvagin 1990, for analytic rank 0 or 1' },
        { since: 2, date: 'Oct 2026', text: 'October 2026: Selmer corank 0 or 1 at one prime' }],
      [{ since: 3, date: 'Dec 2026', text: 'December 2026: every elliptic curve over Q' },
        { since: 3, date: 'Dec 2026', text: 'December 2026: every elliptic curve over Q' },
        { since: 9, hero: true, text: 'Open: no proof that the ratio of the two sides is even rational' }],
      [{ since: 9, text: 'Open in general, special cases over multiquadratic fields' },
        { since: 3, date: 'Dec 2026', text: 'December 2026: every abelian variety over a number field' },
        { since: 9, text: 'Open in general, special cases only' }],
      [{ since: 3, date: 'Dec 2026', text: 'December 2026: abelian varieties over global function fields' },
        { since: 3, date: 'Dec 2026', text: 'December 2026: abelian varieties over global function fields' },
        { since: 3, date: 'Dec 2026', text: 'December 2026: the full formula, over global function fields' }]
    ];
    var ROW = ['E0', 'E1', 'A0', 'A1'], sel = [1, 2], P = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), quads = [];
    var ts = fig.slider({ label: 'Date', min: 0, max: 3, step: 1, values: [0, 1, 2, 3], value: 3, format: function (v) { return STOPS[Math.round(v)]; } });
    T.forEach(function (r) { r.forEach(function (t) { t.up = fig.follow(t.since <= 3 ? 1 : 0, { tau: 0.2 }); t.mid = fig.follow(0, { tau: 0.2 }); }); });
    fig.onReset = function () { sel = [1, 2]; };
    fig.probe({ plane: P, crosshair: false, marker: false, pick: function (x, y) {
      var px = P.X(x), py = P.Y(y);
      for (var i = quads.length - 1; i >= 0; i--) { var q = quads[i].q, inside = false; for (var a = 0, b = 3; a < 4; b = a++) if ((q[a][1] > py) !== (q[b][1] > py) && px < (q[b][0] - q[a][0]) * (py - q[a][1]) / (q[b][1] - q[a][1]) + q[a][0]) inside = !inside; if (inside) { sel = [quads[i].r, quads[i].c]; return; } }
    } });

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, sm = w < 620, now = Math.round(ts.value), i, j, g;
      var foot = sm ? 42 : 58, head = sm ? 27 : 42, W = Math.min(w - (sm ? 8 : 60), 1080), lab = sm ? 92 : 150, X0 = (w - W) / 2;
      var cx = X0 + lab + (W - lab) / 2, half = (W - lab) / 2, yT = head + (sm ? 9 : 16), yB = h - foot - (sm ? 7 : 14), PER = 0.2;
      // u in [-1, 1] across, v in [0, 1] from back to front, z up
      function pt(u, v, z) { var s = 1 / (1 + PER * (1 - v)), f = (s - 1 / (1 + PER)) / (1 - 1 / (1 + PER)); return [cx + u * half * s, yT + (yB - yT) * f - z * s]; }
      function poly(p) { c.beginPath(); for (var k = 0; k < p.length; k++) c[k ? 'lineTo' : 'moveTo'](p[k][0], p[k][1]); c.closePath(); }
      var Z = sm ? 9 : 19, gu = sm ? 0.022 : 0.018, gv = 0.022;
      // the ground
      poly([pt(-1.02, -0.02, 0), pt(1.02, -0.02, 0), pt(1.02, 1.02, 0), pt(-1.02, 1.02, 0)]); c.fillStyle = fig.color('muted', 0.1); c.fill();
      if (now === 3) { var m0 = pt(2 / 3, 0.375, 0), rad = half * 0.52; g = c.createRadialGradient(m0[0], m0[1], 4, m0[0], m0[1], rad); g.addColorStop(0, fig.color('red', 0.6)); g.addColorStop(1, fig.color('red', 0)); c.fillStyle = g; c.fillRect(m0[0] - rad, m0[1] - rad, 2 * rad, 2 * rad); }
      quads = [];
      for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) {
        var t = T[i][j], done = now >= t.since, up = t.up.to(done ? 1 : 0).value, mid = t.mid.to(!done && t.part != null && now >= t.part ? 1 : 0).value, z = Z * (up + 0.42 * mid * (1 - up)), op = Math.max(0, 1 - up - mid), hot = sel[0] === i && sel[1] === j;
        var ua = -1 + 2 * j / 3 + gu, ub = -1 + 2 * (j + 1) / 3 - gu, va = i / 4 + gv, vb = (i + 1) / 4 - gv, q = [pt(ua, va, z), pt(ub, va, z), pt(ub, vb, z), pt(ua, vb, z)], b2 = pt(ub, vb, 0), b3 = pt(ua, vb, 0);
        quads.push({ q: q, r: i, c: j });
        if (op > 0.01) {                                         // a recess: dark back lip, hatched floor
          var strong = t.hero ? 1 : 0.55;
          poly(q); c.fillStyle = fig.color('stage', op); c.fill(); c.fillStyle = fig.color('red', 0.17 * strong * op); c.fill();
          c.save(); c.clip(); c.beginPath(); var hh = q[2][1] - q[0][1]; for (var s = q[3][0] - hh; s < q[2][0]; s += sm ? 8 : 12) { c.moveTo(s, q[2][1]); c.lineTo(s + hh, q[0][1]); }
          fig.stroke({ color: 'red', width: sm ? 1.2 : 1.6, alpha: 0.6 * strong * op }); c.stroke();
          var lip = sm ? 4 : 7; g = c.createLinearGradient(0, q[0][1], 0, q[0][1] + lip * 1.8); g.addColorStop(0, fig.color('fg', 0.3 * op)); g.addColorStop(1, fig.color('fg', 0)); c.fillStyle = g; c.fillRect(q[3][0], q[0][1], q[2][0] - q[3][0], lip * 1.8); c.restore();
          poly(q); fig.stroke({ color: 'red', width: t.hero ? 2.4 : 1.4, alpha: (t.hero ? 1 : 0.8) * op }); c.lineJoin = 'round'; c.stroke();
        }
        [['gold', mid * (1 - up)], ['teal', up]].forEach(function (m) {
          if (m[1] < 0.01) return;
          poly([q[3], q[2], b2, b3]); c.fillStyle = fig.color('stage', m[1]); c.fill(); c.fillStyle = fig.color(m[0], 0.72 * m[1]); c.fill();
          poly(q); c.fillStyle = fig.color('stage', m[1]); c.fill(); g = c.createLinearGradient(0, q[0][1], 0, q[2][1]); g.addColorStop(0, fig.color(m[0], 0.26 * m[1])); g.addColorStop(1, fig.color(m[0], 0.46 * m[1])); c.fillStyle = g; c.fill();
          fig.stroke({ color: m[0], width: 1.5, alpha: m[1] }); c.lineJoin = 'round'; c.stroke();
        });
        if (hot) { poly(q.map(function (p, k) { var o = sm ? 3 : 5; return [p[0] + (k === 0 || k === 3 ? o : -o), p[1] + (k < 2 ? o * 0.7 : -o * 0.7)]; })); fig.stroke({ color: 'fg', width: 1.8 }); c.stroke(); }
        var str = up > 0.5 ? t.date : mid > 0.5 ? 'partial' : 'open', tx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, ty = (q[0][1] + q[2][1]) / 2, big = sm ? 12 : 13;
        if (op > 0.5) { var bw = fig.measure(str, big, 600) + 14, bh = sm ? 16 : 22; c.fillStyle = fig.color('stage', 0.92); c.beginPath(); if (c.roundRect) c.roundRect(tx - bw / 2, ty - bh / 2, bw, bh, 5); else c.rect(tx - bw / 2, ty - bh / 2, bw, bh); c.fill(); }
        fig.text(str, tx, ty + 0.5, { size: big, weight: 600, align: 'center', baseline: 'middle', color: op > 0.5 ? 'red' : 'fg' });
      }
      // the official problem: the rank column over Q
      var o1 = pt(-1, 0, Z), o2 = pt(-1 / 3, 0, Z), o3 = pt(-1 / 3, 0.5, Z * T[1][0].up.value), o4 = pt(-1, 0.5, Z * T[1][0].up.value);
      poly([[o1[0] - 1, o1[1] - 1], [o2[0], o2[1] - 1], [o3[0], o3[1]], [o4[0] - 1, o4[1]]]); fig.stroke({ color: 'violet', width: 7, alpha: 0.18 }); c.stroke(); fig.stroke({ color: 'violet', width: 2.8 }); c.stroke();
      // names of the columns and rows
      for (j = 0; j < 3; j++) { var a = pt(-1 + (2 * j + 1) / 3, 0, Z); fig.label('c' + (sm && j === 2 ? 3 : j), a[0], sm ? 13 : 22, { color: 'fg', size: sm ? 12 : 18 }); }
      for (i = 0; i < 4; i++) { var l = pt(-1, (i + 0.5) / 4, 0); fig.label(ROW[i], X0 + (sm ? 2 : lab - 6), l[1] - Z * 0.4, { anchor: sm ? 'w' : 'e', color: 'fg', size: sm ? 11 : 16 }); }
      // the selected tile, and the key
      var S = T[sel[0]][sel[1]], st = now >= S.since ? S.text : S.part != null && now >= S.part ? S.early : S.since <= 3 ? 'Open at this date' : S.text, y = h - foot + (sm ? 12 : 18);
      fig.text(fig.wrap(st, W, sm ? 12 : 13, 600)[0], w / 2, y, { size: sm ? 12 : 13, weight: 600, align: 'center', baseline: 'middle' });
      var key = [['proved', 'teal'], ['partial', 'gold'], ['open', 'red'], ['official problem', 'violet']], sw = sm ? 12 : 18, tot = 0, ky = h - (sm ? 12 : 16), gp = sm ? 12 : 26, kx;
      key.forEach(function (e) { tot += sw + 5 + fig.measure(e[0], 12, 500) + gp; }); kx = (w - tot + gp) / 2;
      key.forEach(function (e, n) {
        if (n < 2) fig.rect(kx, ky - 5, sw, 10, { fill: e[1], alpha: 0.6 });
        if (n === 2) { c.save(); c.beginPath(); c.rect(kx, ky - 5, sw, 10); c.clip(); c.beginPath(); for (var s = -10; s < sw; s += 5) { c.moveTo(kx + s, ky + 5); c.lineTo(kx + s + 10, ky - 5); } fig.stroke({ color: 'red', width: 1.2 }); c.stroke(); c.restore(); }
        fig.rect(kx + 0.5, ky - 5, sw - 1, 10, { color: e[1], width: n === 3 ? 2.4 : 1.2 });
        fig.text(e[0], kx + sw + 5, ky + 0.5, { size: 12, color: 'muted', baseline: 'middle' }); kx += sw + 5 + fig.measure(e[0], 12, 500) + gp;
      });
    };
  }
});
