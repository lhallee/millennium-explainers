/* 0 -> E(Q)/2 -> Sel_2 -> Sha[2] -> 0 for y^2 = x^3 - n^2 x. Each cell of Sel_2 is a mark (d1, d2) from chapter 05. The groups
   were computed offline from the local images at R, Q_2, and the odd primes dividing n; sizes 4, 8, 16, 16. */
Kit.register('bsd-selmer-descent', {
  tex: { pts: 'E(\\QQ)/2', sel: '\\Sel_2', sha: '\\Sha[2]', R: '\\RR', Q2: '\\QQ_2', Q5: '\\QQ_5', Q17: '\\QQ_{17}', Q: '\\QQ' },
  init: function (fig) {
    // gens span the marks of rational points; reps are the classes of Sha[2], the zero class first
    var DATA = {
      1: { gens: [[-1, -1], [1, 2]], reps: [[1, 1]], loc: ['R', 'Q2'] },
      5: { gens: [[-1, -5], [5, 2], [-1, -1]], reps: [[1, 1]], loc: ['R', 'Q2', 'Q5'] },
      17: { gens: [[-1, -17], [17, 2]], reps: [[1, 1], [1, 2], [1, 17], [1, 34]], loc: ['R', 'Q2', 'Q17'] },
      34: { gens: [[-1, -34], [34, 2], [-2, -1], [-1, -2]], reps: [[1, 1]], loc: ['R', 'Q2', 'Q17'] }
    };
    function sqf(m) { for (var k = 2; k * k <= Math.abs(m); k++) while (m % (k * k) === 0) m /= k * k; return m; }
    function mul(a, b) { return [sqf(a[0] * b[0]), sqf(a[1] * b[1])]; }
    function minus(v) { return (v < 0 ? '−' : '') + Math.abs(v); }
    Object.keys(DATA).forEach(function (n) {
      var D = DATA[n], P = [[1, 1]];
      D.gens.forEach(function (g) { P = P.concat(P.map(function (a) { return mul(a, g); })); });
      D.size = P.length; D.cells = [];
      D.reps.forEach(function (r) { P.forEach(function (a) { var d = mul(a, r); D.cells.push('(' + minus(d[0]) + ', ' + minus(d[1]) + ')'); }); });
    });
    var sel = 0, forgot = false, fold = fig.tween(0), enter = fig.tween(1);
    var N = fig.select({ label: 'Curve number n', options: ['1', '5', '17', '34'], value: '34', onInput: function () { sel = 0; enter.set(0); enter.to(1, 800, 'outCubic'); } });
    var fb = fig.button({ label: 'Forget points', pressed: false, onClick: function () { forgot = !forgot; fb.press(forgot); fold.to(forgot ? 1 : 0, 900, 'inOutCubic'); } });
    fig.button({ label: 'Next class', onClick: function () { var D = DATA[N.value]; sel = (sel + (forgot ? D.size : 1)) % D.cells.length; } });
    fig.onReset = function () { sel = 0; forgot = false; fb.press(false); fold.set(0); enter.set(1); };
    var page = fig.plane({ x: [0, 1], y: [1, 0], pad: 0 }), G = [];
    function at(x, y) {
      for (var i = 0; i < G.length; i++) { var g = G[i]; if (Math.abs(x * fig.w - g.x) < g.w / 2 + 2 && Math.abs(y * fig.h - g.y) < g.h / 2 + 2) return g.i; }
      return -1;
    }
    var pr = fig.probe({ plane: page, crosshair: false, marker: false, pick: function (x, y) { var i = at(x, y); if (i >= 0) sel = i; } });

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, small = w < 620, D = DATA[N.value], n = D.cells.length, B = D.reps.length, m = D.size, i, b, k;
      var f = fold.value, en = enter.value, TAU = 2 * Math.PI;
      if (sel >= n) sel = 0;
      var x0 = small ? 62 : 132, x1 = w - (small ? 8 : 28), strip = small ? 34 : 54, top = small ? 6 : 16;
      var gp = small ? 16 : 30, pad = small ? 4 : 8, ch = (h - top - strip - 2 * gp - (small ? 4 : 10) - 6 * pad) / 5;
      var S = [{ y: top, h: 2 * ch + 2 * pad }, { y: 0, h: 2 * ch + 2 * pad }, { y: 0, h: ch + 2 * pad }];
      S[1].y = S[0].y + S[0].h + gp; S[2].y = S[1].y + S[1].h + gp;
      var cw = (x1 - x0 - 2 * pad) / 8, L = x0 + pad + (8 - n / 2) * cw / 2, bw = m / 2 * cw;      // two rows, one block of m classes per element of Sha[2]
      function bx(b) { return L + (b + 0.5) * bw; }
      function slab(s, color, a) {
        var g = c.createLinearGradient(0, s.y, 0, s.y + s.h);
        g.addColorStop(0, fig.color(color, 0.15 * a)); g.addColorStop(1, fig.color(color, 0.04 * a));
        c.beginPath(); c.roundRect(x0, s.y, x1 - x0, s.h, 12); c.fillStyle = g; c.fill(); fig.stroke({ color: color, width: 1.2, alpha: 0.55 * a }); c.stroke();
      }
      slab(S[0], 'gold', 1 - 0.75 * f); slab(S[1], 'teal', 1 - 0.4 * f); slab(S[2], 'teal', 1);
      var names = ['pts', 'sel', 'sha'], cnt = [m, n, B], cols = ['gold', 'teal', 'teal'], nx = small ? 30 : 66;
      for (i = 0; i < 3; i++) {
        var my = S[i].y + S[i].h / 2, al = i === 0 ? 1 - 0.7 * f : 1;
        fig.label(names[i], nx, my - (small ? 8 : 13), { color: cols[i], size: small ? 12 : 17, alpha: al });
        fig.text(String(cnt[i]), nx, my + (small ? 10 : 14), { color: cols[i], size: small ? 13 : 16, weight: 600, align: 'center', baseline: 'middle', alpha: al });
      }
      // the two maps, as light between the slabs
      function beam(xa, wa, ya, wb, yb, color, a) {
        var g = c.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, fig.color(color, 0.34 * a)); g.addColorStop(1, fig.color(color, 0.1 * a));
        c.beginPath(); c.moveTo(xa - wa / 2, ya); c.lineTo(xa + wa / 2, ya); c.lineTo(xa + wb / 2, yb); c.lineTo(xa - wb / 2, yb); c.closePath(); c.fillStyle = g; c.fill();
      }
      var sw = Math.min(cw * 1.1, bw) - 6, hd = small ? 6 : 9;
      beam(bx(0), bw - 6, S[0].y + S[0].h, bw - 6, S[1].y, 'gold', 1 - f);
      fig.arrow(bx(0), S[0].y + S[0].h + 2, bx(0), S[1].y - 2, { color: 'gold', width: 1.8, head: hd, alpha: 1 - 0.8 * f });
      for (b = 0; b < B; b++) {
        beam(bx(b), Kit.lerp(bw - 6, sw, f), S[1].y + S[1].h, sw, S[2].y, b ? 'red' : 'gold', 1);
        fig.arrow(bx(b), S[1].y + S[1].h + 2, bx(b), S[2].y - 2, { color: b ? 'red' : 'gold', width: 1.8, head: hd });
      }

      var hov = pr.active ? at(pr.x, pr.y) : -1;
      G.length = 0;
      function cell(x, y, W, H, color, a, hot, fillA) {
        c.beginPath(); c.roundRect(x - W / 2, y - H / 2, W, H, small ? 4 : 7);
        c.fillStyle = fig.color('stage', 0.75 * a); c.fill(); c.fillStyle = fig.color(color, (fillA || 0.18) * a); c.fill();
        if (hot) { fig.stroke({ color: color, width: 8, alpha: 0.2 * a }); c.stroke(); }
        fig.stroke({ color: color, width: hot ? 2.6 : 1.1, alpha: (hot ? 1 : 0.65) * a }); c.stroke();
      }
      function ring(x, y, r, a, lw) { c.beginPath(); c.arc(x, y, r, 0, TAU); fig.stroke({ color: 'red', width: lw, alpha: a }); c.stroke(); }
      var gw = cw - (small ? 3 : 8), gh = ch - (small ? 3 : 8), lr = small ? 2.3 : 3.6, nl = D.loc.length, fs = cw < 90 ? 11.5 : 12.5;
      for (i = 0; i < n; i++) {
        b = Math.floor(i / m); k = i % m;
        var hx = L + b * bw + (Math.floor(k / 2) + 0.5) * cw, dy = (k % 2 ? 0.5 : -0.5) * ch, pt = b === 0;
        var a = Kit.clamp(en * 1.6 - 0.6 * i / n, 0, 1), hot = i === sel || i === hov;
        if (pt && (1 - f) * a > 0.02) {                                            // the same class above, among the points
          var ty = S[0].y + S[0].h / 2 + dy, a0 = (1 - f) * a;
          cell(hx, ty, gw, gh, 'gold', a0, hot, 0.3);
          if (small) fig.circle(hx, ty, 3.2, { fill: 'gold', alpha: a0 });
          else fig.text(D.cells[i], hx, ty, { color: 'fg', size: fs, weight: 600, align: 'center', baseline: 'middle', alpha: a0 });
          if (f < 0.5) G.push({ x: hx, y: ty, w: gw, h: gh, i: i });
        }
        if (f > 0.98 && k < m - 1) continue;
        var x = Kit.lerp(hx, bx(b), f), y = S[1].y + S[1].h / 2 + dy * (1 - f);
        cell(x, y, gw, gh, 'teal', a, f > 0.98 ? Math.floor(sel / m) === b : hot);
        G.push({ x: x, y: y, w: gw, h: gh, i: f > 0.98 ? b * m : i });
        var ly = small ? y : y + gh * 0.22 * (1 - f), sp = Math.min(gw / (nl + 1.6), small ? 8 : 15), lx = x - sp * nl / 2;
        if (!small && f < 0.5) fig.text(D.cells[i], x, y - gh * 0.2, { color: 'fg', size: fs, weight: 600, align: 'center', baseline: 'middle', alpha: (1 - 2 * f) * a });
        for (k = 0; k < nl; k++) fig.circle(lx + k * sp, ly, lr, { fill: 'teal', alpha: a });
        if (pt) fig.circle(lx + nl * sp, ly, lr + 0.6, { fill: 'gold', alpha: a }); else ring(lx + nl * sp, ly, lr, a, 1.6);
      }
      for (b = 0; b < B; b++) {
        var sy = S[2].y + S[2].h / 2;
        cell(bx(b), sy, Math.max(sw, 24), gh, b ? 'red' : 'gold', 1, Math.floor(sel / m) === b, 0.24);
        if (b) ring(bx(b), sy, small ? 4 : 6, 1, 2); else fig.text('0', bx(b), sy, { color: 'gold', size: 13, weight: 600, align: 'center', baseline: 'middle' });
        G.push({ x: bx(b), y: sy, w: sw, h: gh, i: b * m });
      }
      // the tests of the chosen class: local lamps, a divider, then the global one
      var q = hov >= 0 && hov < n ? hov : sel, glob = q < m, y0 = h - strip / 2 - (small ? 1 : 3), step = small ? 46 : 92, lamps = D.loc.concat(['Q']);
      var X = small ? 6 : (x0 + x1 - 120 - step * lamps.length) / 2, r = small ? 5 : 8;
      fig.text(D.cells[q], X, y0, { color: 'fg', size: small ? 12.5 : 15, weight: 600, baseline: 'middle' }); X += small ? 88 : 130;
      for (k = 0; k <= nl; k++) {
        var g2 = k === nl, lc = !g2 ? 'teal' : glob ? 'gold' : 'red';
        if (g2) fig.line(X - r * 2.4, y0 - r - 3, X - r * 2.4, y0 + r + 3, { color: 'muted', width: 1, alpha: 0.6 });
        fig.circle(X, y0, r * 2, { fill: lc, alpha: 0.16 });
        fig.circle(X, y0, r, { fill: g2 && !glob ? 'stage' : lc, ring: lc, ringWidth: 2 });
        fig.label(lamps[k], X + r + (small ? 5 : 10), y0, { anchor: 'w', color: lc, size: small ? 12 : 16 }); X += step;
      }
    };
  }
});
