/* The increment must stay below P^-4 when every pair of corners is separated by the chosen digits, and above c/P when a class of
   order M exists. The bounds cross at P = c^(-1/3). */
Kit.register('bsd-sha-two-bounds', {
  tex: { P: 'P', c: 'c', up: 'P^{-4}', lo: 'c/P', d: '\\delta_e', x: 'P=c^{-1/3}', zero: '0', xi: '\\xi', x7: '7\\xi' },
  init: function (fig) {
    var TAU = 2 * Math.PI;
    var Ps = fig.slider({ label: 'Log prime', tex: 'P', min: 1.2, max: 20, step: 0.01, scale: 'log', value: 3, format: function (v) { return v.toFixed(2); }, onInput: function () { if (!auto) run = false; } });
    var Cs = fig.slider({ label: 'Constant', tex: 'c', min: 0.001, max: 1, step: 0.001, scale: 'log', value: 0.01, format: function (v) { return v.toPrecision(2); } });
    var sel = [true, true, false], run = false, auto = false, grow = fig.tween(3), fo = [fig.follow(1, { tau: 0.13 }), fig.follow(1, { tau: 0.13 }), fig.follow(0, { tau: 0.13 })];
    var digit = ['Digit 1', 'Digit 2', 'Digit 4'].map(function (nm, k) { return fig.button({ label: nm, pressed: sel[k], onClick: function () { flip(k); } }); });
    function flip(k) { sel[k] = !sel[k]; digit[k].press(sel[k]); fig.redraw(); }
    fig.button({ label: 'Grow P', onClick: function () { var x = Math.pow(Cs.value, -1 / 3), a = Ps.value > x * 1.05 ? 1.5 : Ps.value; run = false; Ps.set(a); grow.set(Math.log(a)); grow.to(Math.log(Math.min(20, Math.max(2.6, x * 1.9))), 3200, 'inOutCubic'); run = true; } });
    fig.onReset = function () { run = false; grow.set(Math.log(3)); sel = [true, true, false]; digit.forEach(function (b, k) { b.press(sel[k]); }); };
    function split(w) { return w * (w < 620 ? 0.42 : 0.44); }
    var Q = fig.plane({ x: [1, 20], y: [3e-6, 2], xLog: true, yLog: true, pad: 0, box: function (w, h) { var s = w < 620; return [split(w) + (s ? 40 : 66), 0 + (s ? 22 : 38), w - (s ? 12 : 40), h - (s ? 26 : 44)]; } });
    var T = fig.plane({ x: [0, 1], y: [1, 0], pad: 0 }), chips = [];
    fig.probe({ plane: T, crosshair: false, marker: false, pick: function (x, y) {
      var px = x * fig.w, py = y * fig.h;
      for (var k = 0; k < chips.length; k++) if (Math.abs(px - chips[k][0]) < chips[k][2] / 2 + 6 && Math.abs(py - chips[k][1]) < chips[k][3] / 2 + 6) { flip(k); return; }
    } });

    return function draw() {
      if (run) { auto = true; Ps.set(Math.exp(grow.value)); auto = false; if (!grow.active) run = false; }
      var c = fig.ctx, w = fig.w, h = fig.h, small = w < 620, P = Ps.value, C = Cs.value, up = Math.pow(P, -4), lo = C / P, cr = Math.pow(C, -1 / 3), ok = up >= lo, hot = ok ? 'teal' : 'red', i, j, k, g;
      var o = fo.map(function (f, n) { return f.to(sel[n] ? 1 : 0).value; });

      // the cube: corner n sits at its binary digits
      var sw = split(w), cx = sw * 0.5, cy = h * (small ? 0.4 : 0.385), U = Math.min(sw * 0.27, h * (small ? 0.235 : 0.195)), yaw = 0.5 + 0.22 * Math.log(P), cs = Math.cos(yaw), sn = Math.sin(yaw), ce = Math.cos(0.38), se = Math.sin(0.38), V = [];
      for (i = 0; i < 8; i++) {
        var a = (i & 1 ? 1 : -1), b = (i & 2 ? 1 : -1), d = (i & 4 ? 1 : -1), rx = a * cs - b * sn, rz = a * sn + b * cs, ry = d * ce + rz * se, z = -rz * ce + d * se, s = 1 / (1 - z * 0.11);
        V.push([cx + U * rx * s, cy - U * ry * s, z]);
      }
      g = c.createRadialGradient(cx, cy, 0, cx, cy, U * 2.1); g.addColorStop(0, fig.color(hot, 0.2)); g.addColorStop(1, fig.color(hot, 0)); c.fillStyle = g; c.fillRect(cx - 2.1 * U, cy - 2.1 * U, 4.2 * U, 4.2 * U);
      [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]].map(function (f) { return [f, V[f[0]][2] + V[f[1]][2] + V[f[2]][2] + V[f[3]][2]]; }).sort(function (p, q) { return p[1] - q[1]; }).forEach(function (F) {
        var f = F[0]; c.beginPath(); f.forEach(function (n, m) { c[m ? 'lineTo' : 'moveTo'](V[n][0], V[n][1]); }); c.closePath();
        g = c.createLinearGradient(V[f[0]][0], V[f[0]][1], V[f[2]][0], V[f[2]][1]); g.addColorStop(0, fig.color('teal', 0.13)); g.addColorStop(1, fig.color('teal', 0.02)); c.fillStyle = g; c.fill();
        fig.stroke({ color: 'muted', width: 1, alpha: F[1] > 0 ? 0.55 : 0.25 }); c.stroke();
      });
      // pairs that no chosen digit separates
      var pairs = 0;
      for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) {
        var df = i ^ j, al = 1; for (k = 0; k < 3; k++) if (df >> k & 1) al *= 1 - o[k];
        if (!((df & 1 && sel[0]) || (df & 2 && sel[1]) || (df & 4 && sel[2]))) pairs++;
        if (al < 0.02) continue;
        fig.line(V[i][0], V[i][1], V[j][0], V[j][1], { color: 'red', width: small ? 6 : 10, alpha: 0.13 * al }); fig.line(V[i][0], V[i][1], V[j][0], V[j][1], { color: 'red', width: small ? 1.8 : 2.6, alpha: 0.9 * al });
      }
      V.map(function (p, n) { return n; }).sort(function (p, q) { return V[p][2] - V[q][2]; }).forEach(function (n) {
        var r = (small ? 4.5 : 7.5) * (1 + 0.14 * V[n][2]), x = V[n][0], y = V[n][1];
        g = c.createRadialGradient(x, y, 1, x, y, r * 3); g.addColorStop(0, fig.color('teal', 0.45)); g.addColorStop(1, fig.color('teal', 0)); c.beginPath(); c.arc(x, y, r * 3, 0, TAU); c.fillStyle = g; c.fill();
        fig.circle(x, y, r, { fill: 'teal', ring: 'stage', ringWidth: 1.6 });
      });
      function tag(n, key) { var dx = V[n][0] - cx, dy = V[n][1] - cy, l = Math.hypot(dx, dy) || 1, e = small ? 13 : 21; fig.label(key, V[n][0] + dx / l * e, V[n][1] + dy / l * e, { color: 'teal', size: small ? 12.5 : 17 }); }
      tag(0, 'zero'); tag(1, 'xi'); tag(7, 'x7');

      // digit columns as bar codes over the eight corners
      var cw = Math.min(sw * 0.62, 260), ch = small ? 9 : 15, cyy = h - (small ? 47 : 84), ce0 = cw / 8;
      chips = [];
      for (k = 0; k < 3; k++) {
        var y0 = cyy + k * (ch + (small ? 5 : 8)); chips.push([cx, y0 + ch / 2, cw, ch]);
        for (i = 0; i < 8; i++) {
          c.beginPath(); c.roundRect(cx - cw / 2 + i * ce0 + 1, y0, ce0 - 2, ch, 3);
          if (i >> k & 1) { c.fillStyle = fig.color('teal', 0.2 + 0.75 * o[k]); c.fill(); }
          fig.stroke({ color: o[k] > 0.5 ? 'teal' : 'muted', width: 1.1, alpha: 0.4 + 0.5 * o[k] }); c.stroke();
        }
        fig.text(String(1 << k), cx - cw / 2 - (small ? 8 : 13), y0 + ch / 2, { color: sel[k] ? 'teal' : 'muted', size: small ? 11 : 13, weight: 600, align: 'center', baseline: 'middle' });
      }
      fig.text(String(pairs), cx + cw / 2 + (small ? 10 : 20), cyy + ch * 1.5 + (small ? 5 : 8), { color: pairs ? 'red' : 'teal', size: small ? 13 : 18, weight: 600, align: 'center', baseline: 'middle' });

      // two bounds: a corridor that closes at the crossing
      var X = Q.X.bind(Q), Y = Q.Y.bind(Q), x0 = X(1), x1 = X(20), yb = Y(3e-6), yt = Y(2), xc = X(Math.min(cr, 20)), yc = Y(C / cr);
      c.save(); c.beginPath(); c.rect(x0, yt, x1 - x0, yb - yt); c.clip();
      c.beginPath(); c.moveTo(x0, Y(1)); c.lineTo(X(cr), yc); c.lineTo(x0, Y(C)); c.closePath();
      g = c.createLinearGradient(x0, 0, X(cr), 0); g.addColorStop(0, fig.color('teal', 0.36)); g.addColorStop(1, fig.color('teal', 0.12)); c.fillStyle = g; c.fill();
      c.beginPath(); c.moveTo(X(cr), yc); c.lineTo(X(40), Y(C / 40)); c.lineTo(X(40), Y(Math.pow(40, -4))); c.closePath();
      g = c.createLinearGradient(X(cr), 0, x1 + 1, 0); g.addColorStop(0, fig.color('red', 0.08)); g.addColorStop(1, fig.color('red', 0.34)); c.fillStyle = g; c.fill();
      [['blue', Y(1), Y(Math.pow(40, -4))], ['gold', Y(C), Y(C / 40)]].forEach(function (q) {
        fig.line(x0, q[1], X(40), q[2], { color: q[0], width: 9, alpha: 0.14 }); fig.line(x0, q[1], X(40), q[2], { color: q[0], width: 2.8 });
      });
      c.restore();
      fig.line(x0, yb, x1, yb, { color: 'muted', width: 1.4 }); fig.line(x0, yb, x0, yt, { color: 'muted', width: 1.4 });
      var tk = { color: 'muted', size: small ? 11 : 12.5, weight: 500, align: 'center', baseline: 'middle' };
      [1, 2, 5, 10, 20].forEach(function (n) { fig.line(X(n), yb, X(n), yb + 4, { color: 'muted', width: 1.2 }); fig.text(String(n), X(n), yb + (small ? 12 : 14), tk); });
      tk.align = 'right'; [[1, '1'], [0.01, '0.01'], [0.0001, '0.0001']].forEach(function (n) { fig.line(x0 - 4, Y(n[0]), x0, Y(n[0]), { color: 'muted', width: 1.2 }); fig.text(n[1], x0 - 6, Y(n[0]), tk); });
      fig.label('d', x0 + 6, yt - (small ? 9 : 15), { anchor: 'w', color: 'fg', size: small ? 12.5 : 16 });
      if (!small) fig.label('P', (x0 + x1) / 2, yb + 32, { color: 'fg', size: 15 });
      if (cr < 19.9) {
        glow(xc, yc, small ? 16 : 28, 'fg', 0.35); fig.circle(xc, yc, small ? 4 : 6, { fill: 'fg', ring: 'stage', ringWidth: 2 });
        fig.line(xc, yc + 8, xc, yb, { color: 'fg', width: 1.2, alpha: 0.5, dash: [3, 4] });
        var right = xc + (small ? 60 : 90) < x1;
        fig.text(cr.toFixed(2), xc + (right ? 9 : -9), yc - (small ? 11 : 15), { color: 'fg', size: small ? 12 : 15, weight: 600, align: right ? 'left' : 'right', baseline: 'middle' });
      }
      // what the two bounds leave at this P
      var px = X(P), yu = Y(up), yl = Y(lo), top = Math.min(yu, yl), bot = Math.min(yb, Math.max(yu, yl)), aw = small ? 24 : 40;
      fig.line(px, yb, px, yt, { color: 'muted', width: 1.2, alpha: 0.6 });
      c.lineCap = 'round'; [[small ? 18 : 28, 0.14], [small ? 11 : 16, 0.25], [small ? 5 : 7, 1]].forEach(function (q) { c.beginPath(); c.moveTo(px, top); c.lineTo(px, bot); fig.stroke({ color: hot, width: q[0], alpha: q[1] }); c.stroke(); }); c.lineCap = 'butt';
      if (yu < yb) { fig.arrow(px, yu - aw, px, yu - 5, { color: 'blue', width: 2.4, head: small ? 7 : 10 }); }
      if (yl < yb) { var ye = Math.min(yb - 1, yl + aw); if (ye - yl > 12) fig.arrow(px, ye, px, yl + 5, { color: 'gold', width: 2.4, head: small ? 7 : 10 }); }
      if (yu < yb) fig.circle(px, yu, small ? 4.5 : 6, { fill: 'blue', ring: 'stage', ringWidth: 2 });
      fig.circle(px, yl, small ? 4.5 : 6, { fill: 'gold', ring: 'stage', ringWidth: 2 });
      fig.label('up', X(1.35), Y(Math.pow(1.35, -4)) - (small ? 10 : 18), { anchor: 'w', color: 'blue', size: small ? 13 : 18, alpha: px < X(2.3) ? 0.35 : 1 });
      var gx = small ? 11 : 13; fig.label('lo', X(gx), Math.max(yt + 12, Y(C / gx) - (small ? 12 : 20)), { color: 'gold', size: small ? 13 : 18 });
    };
    function glow(x, y, r, col, a) {
      var c = fig.ctx, g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, fig.color(col, a)); g.addColorStop(1, fig.color(col, 0));
      c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = g; c.fill();
    }
  }
});
