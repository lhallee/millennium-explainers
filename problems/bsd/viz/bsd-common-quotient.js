/* Two integral forms u and u + pv agree modulo p. Their joint values fill only the lines y = x (mod p), so one residue is shared
   and log p is saved. Unrelated forms (u, v) reach every site and share nothing. */
Kit.register('bsd-common-quotient', {
  tex: { uv: '(u,v)', im: '(u,\\,u+pv)', im2: '(u,\\,v)', r1: 'u \\bmod p', r2: 'u+pv \\bmod p', r3: 'v \\bmod p', log: '\\log p', p: 'p' },
  init: function (fig) {
    var TAU = 2 * Math.PI, SIDE = { 2: 12, 3: 12, 5: 15, 7: 21, 11: 22 };
    var ps = fig.slider({ label: 'Prime', tex: 'p', values: [2, 3, 5, 7, 11], min: 0, max: 4, step: 1, value: 5, onInput: function () { fit(); } });
    var free = fig.toggle({ label: 'Unrelated forms', value: false, onInput: function () { fit(); } });
    var mor = fig.follow(0, { tau: 0.16 }), side = fig.follow(15, { tau: 0.14 }), a1 = fig.follow(2, { tau: 0.13 }), a2 = fig.follow(2, { tau: 0.13 });
    function mod(a, n) { return ((a % n) + n) % n; }
    function geo(w, h) {
      var small = w < 620, t = small ? 26 : 46, b = small ? 26 : 40, sq = Math.min(h - t - b, w * (small ? 0.36 : 0.37)), ls = sq * (small ? 0.68 : 0.74), cy = t + (h - t - b) / 2;
      var gap = small ? 14 : Math.min(90, w * 0.05), rw = small ? 0.25 * w : 0.21 * w, tot = ls + sq + rw + 2 * gap, x = Math.max(small ? 8 : 20, (w - tot) / 2);
      return { small: small, L: [x, cy - ls / 2, x + ls, cy + ls / 2], M: [x + ls + gap, cy - sq / 2, x + ls + gap + sq, cy + sq / 2], R: [x + ls + sq + 2 * gap, cy, rw], sq: sq };
    }
    var A = fig.plane({ x: [-4.5, 4.5], y: [-4.5, 4.5], pad: 0, box: function (w, h) { return geo(w, h).L; } });
    var B = fig.plane({ x: [-7.5, 7.5], y: [-7.5, 7.5], pad: 0, box: function (w, h) { return geo(w, h).M; } });
    function half() { return SIDE[ps.value] / 2; }
    function hold(x, y) {
      var u = Kit.clamp(Math.round(x), -4, 4), v = Kit.clamp(Math.round(y), -4, 4), p = ps.value, H = Math.floor(half() - 0.01);
      if (!free.value) { while (Math.abs(u + p * v) > H && v) v -= Math.sign(v); }
      return [u, v];
    }
    var pt = fig.drag({ plane: A, x: 2, y: 1, r: 8, color: 'gold', step: 1, constrain: hold });
    function fit() { var q = hold(pt.x, pt.y); pt.set(q[0], q[1]); }
    function turn(f, r, p) { var d = mod(r - f.target0, p); if (d > p / 2) d -= p; f.target0 += d; return f.to(f.target0).value; }
    a1.target0 = 2; a2.target0 = 2;
    var lastP = 5;

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, G = geo(w, h), small = G.small, p = ps.value, un = free.value, m = mor.to(un ? 1 : 0).value, S = side.to(SIDE[p]).value / 2, u = Math.round(pt.x), v = Math.round(pt.y), i, j, g, x, y;
      B.view.x0 = B.view.y0 = -S; B.view.x1 = B.view.y1 = S;
      function pane(b, col) { c.beginPath(); c.roundRect(b[0], b[1], b[2] - b[0], b[3] - b[1], small ? 8 : 14); c.fillStyle = fig.color(col, 0.05); c.fill(); fig.stroke({ color: 'muted', width: 1.1, alpha: 0.4 }); c.stroke(); }

      // the source lattice
      pane(G.L, 'gold');
      fig.line(A.X(-4.5), A.Y(0), A.X(4.5), A.Y(0), { color: 'muted', width: 1, alpha: 0.45 }); fig.line(A.X(0), A.Y(-4.5), A.X(0), A.Y(4.5), { color: 'muted', width: 1, alpha: 0.45 });
      c.beginPath(); for (i = -4; i <= 4; i++) for (j = -4; j <= 4; j++) { x = A.X(i); y = A.Y(j); c.moveTo(x + 2.6, y); c.arc(x, y, small ? 1.6 : 2.6, 0, TAU); }
      c.fillStyle = fig.color('gold', 0.7); c.fill();
      fig.arrow(A.X(0), A.Y(0), A.X(u), A.Y(v), { color: 'gold', width: 2.2, alpha: 0.9, head: 7 });
      glow(A.X(u), A.Y(v), small ? 15 : 26, 'gold', 0.5);

      // the image lattice: impossible sites, congruence lines, reached sites
      pane(G.M, 'teal');
      c.save(); c.beginPath(); c.roundRect(G.M[0], G.M[1], G.M[2] - G.M[0], G.M[3] - G.M[1], small ? 8 : 14); c.clip();
      var H = Math.floor(S), cell = (G.M[2] - G.M[0]) / (2 * S), rr = Kit.clamp(cell * 0.24, 1.5, 5.5);
      if (m < 0.99) {
        c.beginPath(); for (i = -Math.ceil(2 * S / p); i <= 2 * S / p; i++) { c.moveTo(B.X(-S), B.Y(-S + i * p)); c.lineTo(B.X(S), B.Y(S + i * p)); }
        fig.stroke({ color: 'teal', width: Math.max(5, cell * 0.7), alpha: 0.13 * (1 - m) }); c.stroke(); fig.stroke({ color: 'teal', width: 1.3, alpha: 0.6 * (1 - m) }); c.stroke();
        var q = rr * 0.55; c.beginPath();
        for (i = -H; i <= H; i++) for (j = -H; j <= H; j++) if (mod(i - j, p)) { x = B.X(i); y = B.Y(j); c.moveTo(x - q, y - q); c.lineTo(x + q, y + q); c.moveTo(x + q, y - q); c.lineTo(x - q, y + q); }
        fig.stroke({ color: 'red', width: small ? 0.9 : 1.2, alpha: 0.6 * (1 - m) }); c.stroke();
      }
      c.beginPath();
      for (i = -H; i <= H; i++) for (j = -H; j <= H; j++) { // rows of v slide from u + pv to v
        y = (1 - m) * (i + p * j) + m * j; if (Math.abs(y) > S) continue; x = B.X(i); y = B.Y(y); c.moveTo(x + rr, y); c.arc(x, y, rr, 0, TAU);
      }
      c.fillStyle = fig.color('gold', 0.95); c.fill();
      var by = (1 - m) * (u + p * v) + m * v, hx = B.X(u), hy = B.Y(by);
      fig.line(hx, B.Y(-S), hx, hy, { color: 'gold', width: 1.2, alpha: 0.6, dash: [3, 4] }); fig.line(B.X(-S), hy, hx, hy, { color: 'gold', width: 1.2, alpha: 0.6, dash: [3, 4] });
      glow(hx, hy, small ? 18 : 32, 'gold', 0.65); fig.circle(hx, hy, rr + (small ? 2.5 : 4), { fill: 'gold', ring: 'fg', ringWidth: 2 });
      c.restore();
      var ax0 = G.L[2] + 3, ax1 = G.M[0] - 3; if (ax1 - ax0 > 6) fig.arrow(ax0, G.R[1], ax1, G.R[1], { color: 'muted', width: 1.6, head: small ? 5 : 8 });
      fig.label('uv', (G.L[0] + G.L[2]) / 2, G.L[1] - (small ? 11 : 17), { color: 'gold', size: small ? 12.5 : 17 });
      fig.label(m < 0.5 ? 'im' : 'im2', (G.M[0] + G.M[2]) / 2, G.M[1] - (small ? 11 : 17), { color: 'gold', size: small ? 12.5 : 17 });
      fig.text('(' + u + ', ' + v + ')', (G.L[0] + G.L[2]) / 2, G.L[3] + (small ? 11 : 17), { color: 'fg', size: small ? 12 : 15, weight: 600, align: 'center', baseline: 'middle' });
      fig.text('(' + u + ', ' + (un ? v : u + p * v) + ')', (G.M[0] + G.M[2]) / 2, G.M[3] + (small ? 11 : 17), { color: 'fg', size: small ? 12 : 15, weight: 600, align: 'center', baseline: 'middle' });

      // two residue rings on one axle
      if (p !== lastP) { lastP = p; a1.target0 = mod(u, p); a2.target0 = mod(un ? v : u, p); a1.set && a1.set(a1.target0); a2.set && a2.set(a2.target0); }
      var r1 = turn(a1, mod(u, p), p), r2 = turn(a2, mod(un ? v : u + p * v, p), p);
      var cx = G.R[0] + G.R[2] / 2, rx = Math.min(G.R[2] * 0.43, h * 0.24), ry = rx * 0.36, dy = Math.min(G.sq * 0.27, 110), off = m * (small ? 5 : 12), y1 = G.R[1] - dy - off, y2 = G.R[1] + dy + off;
      function ring(cy, rot, res, front) {
        for (var n = 0; n < p; n++) {
          var an = (n - rot) * TAU / p, z = Math.cos(an); if ((z >= 0) !== front) continue;
          var X = cx + rx * Math.sin(an), Y = cy + ry * z, s = (small ? 5 : 9) * (0.78 + 0.22 * z) * (p > 7 ? 0.8 : 1), hot = n === res;
          if (hot) glow(X, Y, s * 3.6, 'teal', 0.7);
          fig.circle(X, Y, hot ? s * 1.6 : s, { fill: hot ? 'teal' : 'muted', alpha: hot ? 1 : 0.45 + 0.3 * z, ring: 'stage', ringWidth: 1.5 });
          if (!small || hot) fig.text(String(n), X, hot ? Y + 0.5 : Y + s + 11, { color: hot ? 'stage' : 'muted', size: hot && !small ? 13 : 11, weight: 600, align: 'center', baseline: 'middle' });
        }
      }
      function disc(cy, front) {
        c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : TAU); fig.stroke({ color: 'teal', width: small ? 6 : 10, alpha: 0.13 }); c.stroke(); fig.stroke({ color: 'teal', width: 2, alpha: front ? 0.9 : 0.4 }); c.stroke();
      }
      function axle(ya, yb) {
        var wd = small ? 7 : 12; g = c.createLinearGradient(cx - wd / 2, 0, cx + wd / 2, 0); g.addColorStop(0, fig.color('teal', 0.5)); g.addColorStop(0.35, fig.color('teal', 1)); g.addColorStop(1, fig.color('teal', 0.4));
        c.beginPath(); c.roundRect(cx - wd / 2, ya, wd, Math.max(1, yb - ya), wd / 2); c.fillStyle = fig.color('stage', 1); c.fill(); c.fillStyle = g; c.fill();
      }
      var gapm = m * dy * 0.62;
      [[y1, r1, mod(u, p)], [y2, r2, mod(un ? v : u + p * v, p)]].forEach(function (q) { c.beginPath(); c.ellipse(cx, q[0], rx, ry, 0, 0, TAU); c.fillStyle = fig.color('teal', 0.09); c.fill(); disc(q[0], false); ring(q[0], q[1], q[2], false); });
      if (m < 0.02) axle(y1, y2); else { axle(y1, G.R[1] - gapm); axle(G.R[1] + gapm, y2); }
      disc(y1, true); ring(y1, r1, mod(u, p), true); disc(y2, true); ring(y2, r2, mod(un ? v : u + p * v, p), true);
      fig.label('r1', cx, y1 - ry - (small ? 13 : 24), { color: 'teal', size: small ? 11.5 : 15 });
      fig.label(m < 0.5 ? 'r2' : 'r3', cx, y2 + ry + (small ? 25 : 40), { color: 'teal', size: small ? 11.5 : 15 });
      var nx = cx + (small ? 10 : 16), val = (1 - m) * Math.log(p);
      fig.label('log', nx, G.R[1] - (small ? 5 : 8), { anchor: 'w', color: un ? 'muted' : 'teal', size: small ? 11.5 : 15 });
      fig.text(val < 0.001 ? '0' : val.toFixed(3), nx, G.R[1] + (small ? 9 : 13), { color: un ? 'red' : 'teal', size: small ? 12.5 : 18, weight: 600, align: 'left', baseline: 'middle' });
    };
    function glow(x, y, r, col, a) {
      var c = fig.ctx, g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, fig.color(col, a)); g.addColorStop(1, fig.color(col, 0));
      c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = g; c.fill();
    }
  }
});
