/* Three sites cast a shadow of length w_S(phi) on a line. Half the shadow integrated over [0, pi] is the one-bit price W = P/2,
   and three separate wires pay the perimeter P. Two crossing cuts: sqrt(2) + sqrt(2) apart, 3 together. */
Kit.register('bsd-mean-width', {
  tex: { S: 'S', phi: '\\varphi', w: 'w_S(\\varphi)', pi: '\\pi', W: 'W(S)', run: '\\tfrac12\\int_0^{\\varphi}\\!w_S', wires: '\\text{three wires}', T1: 'T_1', T2: 'T_2', T12: 'T_1\\oplus T_2', sep: 'T_1,\\ T_2' },
  init: function (fig) {
    var TAU = 2 * Math.PI, N = 360, D = 3.15;
    var play = fig.player({ label: 'Direction', min: 0, max: Math.PI, duration: 7, loop: false, reduced: 1, format: function (v) { return Math.round(v * 180 / Math.PI) + '°'; } });
    var cuts = false, mix = fig.tween(0);
    var btn = fig.button({ label: 'Two cuts', pressed: false, onClick: function () { setCuts(!cuts); } });
    function split(w) { return w * (w < 620 ? 0.5 : 0.47); }
    var P = fig.plane({ x: [-3.7, 3.7], y: [-3.7, 3.7], equal: true, pad: 0, box: function (w, h) { return [0, 0, split(w), h]; } });
    var Q = fig.plane({ x: [0, Math.PI], y: [0, 6], pad: 0, box: function (w, h) { var s = w < 620; return [split(w) + (s ? 26 : 52), 0 + (s ? 24 : 40), w - (s ? 12 : 36), Math.round(h * 0.6) - (s ? 20 : 28)]; } });
    var start = [[-1.3333, -1], [2.6667, -1], [-1.3333, 2]];
    var site = start.map(function (p) {
      return fig.drag({ plane: P, x: p[0], y: p[1], r: 8, color: 'teal', constrain: function (x, y) { var r = Math.hypot(x, y), s = r > 2.9 ? 2.9 / r : 1; return [x * s, y * s]; } });
    });
    function setCuts(on) { cuts = on; btn.press(on); mix.to(on ? 1 : 0, 700, 'inOutCubic'); site.forEach(function (d) { d.show(!on); }); }
    fig.onReset = function () { cuts = false; btn.press(false); mix.set(0); site.forEach(function (d) { d.show(true); }); };

    var xs = new Float64Array(N + 1), ws = new Float64Array(N + 1), cum = new Float64Array(N + 1), key = '', len = [0, 0, 0], per = 0, top = fig.follow(5, { tau: 0.15 }), peak = 5;
    for (var n = 0; n <= N; n++) xs[n] = Math.PI * n / N;
    function shadow(f) {
      var a = Math.cos(f), b = Math.sin(f), p = a * site[0].x + b * site[0].y, q = a * site[1].x + b * site[1].y, r = a * site[2].x + b * site[2].y;
      return [Math.min(p, q, r), Math.max(p, q, r)];
    }
    function measure() {
      var k = site.map(function (d) { return d.x.toFixed(4) + ',' + d.y.toFixed(4); }).join(';'); if (k === key) return; key = k;
      per = 0; peak = 0;
      for (var i = 0; i < 3; i++) { var a = site[i], b = site[(i + 1) % 3]; len[i] = Math.hypot(a.x - b.x, a.y - b.y); per += len[i]; }
      for (i = 0; i <= N; i++) { var s = shadow(xs[i]); ws[i] = s[1] - s[0]; peak = Math.max(peak, ws[i]); cum[i] = i ? cum[i - 1] + (ws[i] + ws[i - 1]) * Math.PI / N / 4 : 0; }
    }

    return function draw() {
      measure();
      var c = fig.ctx, w = fig.w, h = fig.h, small = w < 620, m = mix.value, v = 1 - m, i, g, f = play.mapped, u = [Math.cos(f), Math.sin(f)], t = [u[1], -u[0]];
      var at = Math.min(N, f / Math.PI * N), j = Math.min(N - 1, Math.floor(at)), W = cum[j] + (cum[j + 1] - cum[j]) * (at - j), sh = shadow(f), wv = sh[1] - sh[0];
      function X(s, d) { return P.X(s * u[0] + d * t[0]); }
      function Y(s, d) { return P.Y(s * u[1] + d * t[1]); }
      Q.view.y0 = 0; Q.view.y1 = Math.max(1, top.to(Math.max(1, peak) * 1.12).value);

      if (v > 0.01) {
        c.save(); c.globalAlpha = v;
        // light falling on the screen
        c.beginPath();
        for (i = -9; i <= 9; i++) { var s = i * 0.36; if (s > sh[0] - 0.05 && s < sh[1] + 0.05) continue; c.moveTo(X(s, -3.1), Y(s, -3.1)); c.lineTo(X(s, D), Y(s, D)); }
        fig.stroke({ color: 'muted', width: 1, alpha: 0.2 }); c.stroke();
        g = c.createLinearGradient(X(0, -2.4), Y(0, -2.4), X(0, D), Y(0, D));
        g.addColorStop(0, fig.color('teal', 0)); g.addColorStop(0.45, fig.color('teal', 0.12)); g.addColorStop(1, fig.color('teal', 0.42));
        c.beginPath(); c.moveTo(X(sh[0], -2.4), Y(sh[0], -2.4)); c.lineTo(X(sh[1], -2.4), Y(sh[1], -2.4)); c.lineTo(X(sh[1], D), Y(sh[1], D)); c.lineTo(X(sh[0], D), Y(sh[0], D)); c.closePath(); c.fillStyle = g; c.fill();
        // the triangle: hull and wires
        c.beginPath(); for (i = 0; i < 3; i++) c[i ? 'lineTo' : 'moveTo'](P.X(site[i].x), P.Y(site[i].y)); c.closePath();
        c.fillStyle = fig.color('teal', 0.2); c.fill(); c.lineJoin = 'round';
        fig.stroke({ color: 'blue', width: 9, alpha: 0.14 }); c.stroke(); fig.stroke({ color: 'blue', width: 2.6 }); c.stroke();
        // rays through the sites
        c.beginPath(); for (i = 0; i < 3; i++) { var sp = site[i].x * u[0] + site[i].y * u[1], dp = site[i].x * t[0] + site[i].y * t[1]; c.moveTo(X(sp, dp), Y(sp, dp)); c.lineTo(X(sp, D), Y(sp, D)); }
        fig.stroke({ color: 'teal', width: 1.3, alpha: 0.75, dash: [3, 4] }); c.stroke(); c.setLineDash([]);
        // screen and shadow
        fig.line(X(-3.1, D), Y(-3.1, D), X(3.1, D), Y(3.1, D), { color: 'muted', width: 1.6, alpha: 0.7 });
        c.lineCap = 'round'; c.beginPath(); c.moveTo(X(sh[0], D), Y(sh[0], D)); c.lineTo(X(sh[1], D), Y(sh[1], D));
        fig.stroke({ color: 'teal', width: small ? 13 : 20, alpha: 0.14 }); c.stroke(); fig.stroke({ color: 'teal', width: small ? 8 : 11, alpha: 0.3 }); c.stroke(); fig.stroke({ color: 'teal', width: small ? 4 : 5.5 }); c.stroke(); c.lineCap = 'butt';
        for (i = 0; i < 3; i++) {
          var px = P.X(site[i].x), py = P.Y(site[i].y), R = small ? 20 : 30;
          g = c.createRadialGradient(px, py, 3, px, py, R); g.addColorStop(0, fig.color('teal', 0.5)); g.addColorStop(1, fig.color('teal', 0));
          c.beginPath(); c.arc(px, py, R, 0, TAU); c.fillStyle = g; c.fill();
        }
        c.restore();

        // the shadow length against direction
        c.save(); c.globalAlpha = v;
        var x0 = Q.X(0), x1 = Q.X(Math.PI), y0 = Q.Y(0), yt = Q.Y(Q.view.y1), fx = Q.X(f);
        c.beginPath(); c.moveTo(x0, y0); for (i = 0; i <= j; i++) c.lineTo(Q.X(xs[i]), Q.Y(ws[i])); c.lineTo(fx, Q.Y(wv)); c.lineTo(fx, y0); c.closePath();
        g = c.createLinearGradient(0, yt, 0, y0); g.addColorStop(0, fig.color('teal', 0.62)); g.addColorStop(1, fig.color('teal', 0.12)); c.fillStyle = g; c.fill();
        c.beginPath(); for (i = 0; i <= N; i += 2) c[i ? 'lineTo' : 'moveTo'](Q.X(xs[i]), Q.Y(ws[i])); c.lineJoin = 'round';
        fig.stroke({ color: 'teal', width: 7, alpha: 0.14 }); c.stroke(); fig.stroke({ color: 'teal', width: 2.4 }); c.stroke();
        fig.line(x0, y0, x1, y0, { color: 'muted', width: 1.4 }); fig.line(x0, y0, x0, yt, { color: 'muted', width: 1.4 });
        fig.line(fx, y0, fx, Q.Y(wv), { color: 'fg', width: 2 }); fig.circle(fx, Q.Y(wv), small ? 4 : 5.5, { fill: 'teal', ring: 'stage', ringWidth: 2 });
        c.restore();
        if (v > 0.5) {
          fig.label('w', x0 + 6, yt - (small ? 10 : 16), { anchor: 'w', color: 'teal', size: small ? 12 : 16 });
          fig.text('0', x0, y0 + 11, { color: 'muted', size: 12, weight: 500, align: 'center', baseline: 'middle' });
          fig.label('pi', x1, y0 + 11, { color: 'muted', size: small ? 12 : 14 });
          if (fx > x0 + 14 && fx < x1 - 14) fig.label('phi', fx, y0 + 11, { color: 'fg', size: small ? 12 : 14 });
        }
      }

      // two crossing cuts through four sites
      if (m > 0.01) {
        c.save(); c.globalAlpha = m;
        var cx = split(w) / 2, cy = h / 2, q = Math.min(split(w), h) * 0.24, e = q * 1.55;
        g = c.createRadialGradient(cx, cy, 0, cx, cy, q * 2); g.addColorStop(0, fig.color('teal', 0.2)); g.addColorStop(1, fig.color('teal', 0)); c.fillStyle = g; c.fillRect(cx - 2 * q, cy - 2 * q, 4 * q, 4 * q);
        c.beginPath(); c.roundRect(cx - q, cy - q, 2 * q, 2 * q, 6); c.fillStyle = fig.color('teal', 0.08); c.fill(); fig.stroke({ color: 'muted', width: 1.2, alpha: 0.6 }); c.stroke();
        fig.line(cx, cy - e, cx, cy + e, { color: 'muted', width: 2, alpha: 0.9, dash: [7, 6] }); fig.line(cx - e, cy, cx + e, cy, { color: 'muted', width: 2, alpha: 0.9, dash: [7, 6] });
        c.beginPath(); c.moveTo(cx - q, cy - q); c.lineTo(cx + q, cy - q); c.moveTo(cx + q, cy - q); c.lineTo(cx + q, cy + q);
        fig.stroke({ color: 'teal', width: 13, alpha: 0.15 }); c.stroke(); fig.stroke({ color: 'teal', width: 4 }); c.stroke();
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (p, k) { fig.circle(cx + p[0] * q, cy + p[1] * q, small ? 6 : 9, { fill: k < 3 ? 'teal' : 'muted', ring: 'stage', ringWidth: 2 }); });
        c.restore();
        if (m > 0.5) {
          fig.label('T1', cx + q * 0.5, cy - q - (small ? 13 : 20), { color: 'teal', size: small ? 13 : 17 });
          fig.label('T2', cx + q + (small ? 9 : 14), cy + q * 0.5, { anchor: 'w', color: 'teal', size: small ? 13 : 17 });
        }
      }

      // bars on one scale: the one-bit price fills to half of the wires, or two prices fall short of the joint price
      var bx = split(w) + (small ? 26 : 52), bw = w - (small ? 44 : 84) - bx, bh = small ? 15 : Math.min(30, h * 0.065), ya = h * (0.71 - 0.27 * m) + (small ? 6 : 4), yb = h * (0.875 - 0.2 * m) + (small ? 6 : 4), rad = bh / 2;
      function bar(y, x, W2, col, a, line) {
        if (W2 < 0.5) return; c.beginPath(); c.roundRect(bx + x, y - bh / 2, W2, bh, Math.min(rad, W2 / 2));
        if (a > 0) { var gr = c.createLinearGradient(0, y - bh / 2, 0, y + bh / 2); gr.addColorStop(0, fig.color(col, a)); gr.addColorStop(1, fig.color(col, a * 0.62)); c.fillStyle = gr; c.fill(); }
        if (line) { fig.stroke({ color: col, width: 1.5, alpha: line }); c.stroke(); }
      }
      var ty = bh / 2 + (small ? 9 : 13), o = { color: 'teal', size: small ? 12 : 16, weight: 600, align: 'left', baseline: 'middle' };
      if (v > 0.01) {
        c.save(); c.globalAlpha = v;
        var k1 = bw / Math.max(12, per);
        bar(ya, 0, W * k1, 'teal', 1, 0); bar(ya, 0, per / 2 * k1, 'teal', 0, 0.8);
        for (i = 0, s = 0; i < 3; i++) { bar(yb, s * k1 + 1, len[i] * k1 - 2, 'blue', 0.95, 0.9); s += len[i]; }
        fig.line(bx + per / 2 * k1, small ? yb - bh / 2 - 3 : ya + bh / 2, bx + per / 2 * k1, yb + bh / 2 + 4, { color: 'fg', width: 1.3, alpha: 0.6, dash: [3, 3] });
        c.restore();
        if (v > 0.5) {
          // the fill is the integral up to phi, the outline is the whole price
          fig.mathText([{ tex: 'run' }, ' = ' + W.toFixed(2)], bx, ya - ty - (small ? 4 : 5), { color: 'teal', size: small ? 11.5 : 14, weight: 500 }); fig.label('wires', bx, yb - ty, { anchor: 'w', color: 'blue', size: small ? 11.5 : 14 });
          fig.mathText([{ tex: 'W' }, ' = ' + (per / 2).toFixed(2)], bx + per / 2 * k1 + 7, ya, o); o.color = 'blue'; fig.text(per.toFixed(2), bx + per * k1 + 6, yb, o);
        }
      }
      if (m > 0.01) {
        c.save(); c.globalAlpha = m;
        var k2 = bw / 3.1, r2 = Math.SQRT2;
        bar(ya, 0, r2 * k2 - 1, 'teal', 0.95, 0.9); bar(ya, r2 * k2 + 1, r2 * k2 - 1, 'teal', 0.7, 0.9);
        bar(yb, 0, 3 * k2, 'red', 0.95, 0.9);
        c.beginPath(); c.roundRect(bx, yb - bh / 2, 2 * r2 * k2, bh, [rad, 0, 0, rad]); c.fillStyle = fig.color('stage', 1); c.fill(); c.fillStyle = fig.color('teal', 0.4); c.fill();
        fig.line(bx + 2 * r2 * k2, ya + bh / 2, bx + 2 * r2 * k2, yb + bh / 2 + 6, { color: 'fg', width: 1.3, alpha: 0.7, dash: [3, 3] });
        c.restore();
        if (m > 0.5) {
          fig.label('sep', bx, ya - ty, { anchor: 'w', color: 'teal', size: small ? 12 : 15 }); fig.label('T12', bx, yb - ty, { anchor: 'w', color: 'red', size: small ? 12 : 15 });
          o.color = 'teal'; fig.text('2.828', bx + 2 * r2 * k2 + 6, ya, o); o.color = 'red'; fig.text('3', bx + 3 * k2 + 6, yb, o);
        }
      }
    };
  }
});
