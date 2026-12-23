/* Energy against entropy in the SU(2) one-plaquette model. Top: the density sin^2(t) e^(beta cos t) beta / (pi I_1(beta)),
   split at theta_c and scaled to its own peak. Bottom: a field of plaquettes with a fixed seed, large ones in red and
   thinned for display (at most 28% of the cells shown), and, in decades, the number of plaquettes 6 a^-4 beside 1/p. */
Kit.register('ym-small-large-field', {
  tex: { tc: '\\theta_c', count: '6a^{-4}', rare: '1/p' },
  init: function (fig) {
    var PI = Math.PI, LN10 = Math.LN10, TWO_B0 = 22 / (24 * PI * PI), CAP = 0.28, FIXED = Math.log10(6 * Math.pow(16, 4));
    /* Integral of sin^2 t e^(beta (cos t - shift)) over [a, PI], by Simpson's rule. */
    function integral(beta, a, shift) {
      var n = 400, h = (PI - a) / n, s = 0;
      for (var i = 0; i <= n; i++) { var t = a + i * h, q = Math.sin(t); s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * q * q * Math.exp(beta * (Math.cos(t) - shift)); }
      return s * h / 3;
    }
    /* e^(-beta) I_1(beta) from its series, for the normalization pi I_1(beta) / beta. */
    function i1e(beta) { var t = beta / 2 * Math.exp(-beta), s = 0; for (var k = 0; k < 120; k++) { s += t; t *= beta * beta / 4 / ((k + 1) * (k + 2)); } return s; }
    function norm(beta) { return PI * i1e(beta) / beta; }
    function logTail(beta, tc) { var c = Math.cos(tc); return (beta * (c - 1) + Math.log(integral(beta, tc, c) / norm(beta))) / LN10; }
    [0.5, 1, 4, 20, 40].forEach(function (b) {
      var m = integral(b, 0, 1) / norm(b);
      if (Math.abs(m - 1) > 1e-6) console.error('ym-small-large-field: density integrates to ' + m + ' at beta ' + b);
    });
    if (Math.abs(4 / TWO_B0 - 43.1) > 0.05) console.error('ym-small-large-field: count rate ' + 4 / TWO_B0);
    if (Math.abs(Math.pow(10, logTail(4, PI / 2)) - 0.0302) > 1e-4) console.error('ym-small-large-field: tail at beta 4');
    if (-(logTail(40, 5 * PI / 6) - logTail(20, 5 * PI / 6)) * LN10 / 20 > 2) console.error('ym-small-large-field: tail rate above 2');

    var beta = fig.slider({ label: 'Inverse coupling', min: 0.5, max: 40, step: 0.1, scale: 'sqrt', value: 4, format: function (v) { return 'β = ' + v.toFixed(1); } });
    var tied = fig.toggle({ label: 'Tie the spacing to β', value: true });
    var P = fig.plane({ x: [0, PI], y: [0, 1.12], pad: { t: 6, r: 18, b: 24, l: 18 }, box: [0, 0, 1, 0.42] });
    var tc = fig.drag({ plane: P, x: PI / 2, y: 0, r: 8, color: 'red', constrain: function (x) { return [Kit.clamp(x, PI / 6, 5 * PI / 6), 0]; } });
    var top = fig.follow(80, { tau: 0.08 }), mix = fig.follow(1, { tau: 0.15 });

    function hash(i, j) { var h = Math.imul(i + 911, 374761393) ^ Math.imul(j + 577, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
    /* 10^l as text, for exponents far beyond a double. */
    function big(l) {
      if (l < 4) return Kit.fmt.sig(Math.pow(10, l));
      var e = Math.floor(l), m = Math.pow(10, l - e);
      if (m >= 9.95) { m = 1; e++; }
      return m.toFixed(1) + '×10' + Kit.fmt.sup(e);
    }
    /* The ridge between two angles as an open path, left on the context. */
    function trace(ctx, b, scale, from, to) {
      var n = Math.max(2, Math.ceil((P.X(to) - P.X(from)) / 3));
      ctx.beginPath();
      for (var i = 0; i <= n; i++) {
        var t = from + (to - from) * i / n, q = Math.sin(t), y = P.Y(q * q * Math.exp(b * (Math.cos(t) - 1)) * scale);
        if (i) ctx.lineTo(P.X(t), y); else ctx.moveTo(P.X(t), y);
      }
    }
    function close(ctx, from, to) { ctx.lineTo(P.X(to), P.Y(0)); ctx.lineTo(P.X(from), P.Y(0)); ctx.closePath(); }

    return function draw() {
      var b = beta.value, ctx = fig.ctx, phone = fig.w < 640, bx = P.box, i, j;
      var k = mix.to(tied.value ? 1 : 0).value;
      var lp = logTail(b, tc.x), lc = Kit.lerp(FIXED, Math.log10(6) + 4 * b / TWO_B0 / LN10, k), le = lc + lp;
      // scaled to its own peak, which sits where b cos^2 t + 2 cos t = b
      var cm = (Math.sqrt(1 + b * b) - 1) / b, scale = 1 / ((1 - cm * cm) * Math.exp(b * (cm - 1))), X = P.X(tc.x);
      fig.rect(X, bx.t, bx.r - X, bx.h, { fill: 'red', alpha: 0.05 });
      trace(ctx, b, scale, 0, tc.x); close(ctx, 0, tc.x); ctx.fillStyle = fig.color('blue', 0.18); ctx.fill();
      ctx.save();
      trace(ctx, b, scale, tc.x, PI); close(ctx, tc.x, PI); ctx.fillStyle = fig.color('red', 0.14); ctx.fill(); ctx.clip();
      ctx.beginPath();
      for (var hx = X - bx.h; hx < bx.r; hx += 8) { ctx.moveTo(hx, bx.b); ctx.lineTo(hx + bx.h, bx.t); }
      ctx.setLineDash([]); ctx.lineWidth = 1; ctx.strokeStyle = fig.color('red', 0.6); ctx.stroke();
      ctx.restore();
      ctx.lineWidth = 2.5;
      trace(ctx, b, scale, 0, tc.x); ctx.strokeStyle = fig.color('blue'); ctx.stroke();
      trace(ctx, b, scale, tc.x, PI); ctx.strokeStyle = fig.color('red'); ctx.setLineDash([7, 4]); ctx.stroke(); ctx.setLineDash([]);
      fig.line(X, bx.t, X, bx.b, { color: 'red', width: 1.25, dash: [4, 4] });
      fig.line(bx.l, bx.b, bx.r, bx.b, { color: 'muted', width: 1.2 });
      [[0, '0', 'left'], [PI / 2, 'π/2', 'center'], [PI, 'π', 'right']].forEach(function (c) {
        fig.line(P.X(c[0]), bx.b, P.X(c[0]), bx.b + 4, { color: 'muted', width: 1 });
        if (Math.abs(P.X(c[0]) - X) > 30) fig.text(c[1], P.X(c[0]), bx.b + 17, { color: 'muted', size: 11.5, align: c[2] });
      });
      fig.label('tc', X, bx.b + 9, { anchor: 'n', size: 14, color: 'red' });
      fig.text('large', X + 10, bx.t + 10, { color: 'red', size: 12, weight: 600, baseline: 'middle' });
      if (P.X(Math.acos(cm)) + 30 < X - 50 || X - bx.l > 0.7 * bx.w) fig.text('small', X - 10, bx.t + 10, { color: 'blue', size: 12, weight: 600, align: 'right', baseline: 'middle' });

      // the field of plaquettes, which zooms out as the spacing shrinks
      var y0 = P.outer.b + (phone ? 12 : 16), y1 = fig.h - 8, x0 = 18, x1 = Math.round(fig.w * (phone ? 0.53 : 0.64));
      var cs = Kit.lerp(phone ? 13 : 24, Math.max(phone ? 8 : 12, (phone ? 20 : 40) * Math.pow(0.86, b)), k);
      var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, nx = Math.ceil((x1 - x0) / 2 / cs), ny = Math.ceil((y1 - y0) / 2 / cs);
      var share = le > 6 ? CAP : Math.min(CAP, Math.pow(10, le) / 400), calm = [[], [], []], hot = [];
      for (j = -ny; j < ny; j++) for (i = -nx; i < nx; i++) { if (hash(i, j) < share) hot.push(i, j); else calm[Math.floor(3 * hash(i + 401, j))].push(i, j); }
      var g = Math.max(1, cs * 0.08);
      function cells(list) {
        ctx.beginPath();
        for (var m = 0; m < list.length; m += 2) ctx.rect(cx + list[m] * cs + g / 2, cy + list[m + 1] * cs + g / 2, cs - g, cs - g);
      }
      ctx.save();
      ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      calm.forEach(function (c, n) { cells(c); ctx.fillStyle = fig.color('blue', 0.12 + 0.075 * n); ctx.fill(); });
      cells(hot); ctx.fillStyle = fig.color('red', 0.16); ctx.fill();
      ctx.beginPath();
      for (i = 0; i < hot.length; i += 2) {
        var sx = cx + hot[i] * cs, sy = cy + (hot[i + 1] + 1) * cs, tall = cs * (0.62 + 0.3 * hash(hot[i], hot[i + 1] + 99));
        ctx.moveTo(sx + 0.14 * cs, sy - 0.16 * cs); ctx.lineTo(sx + 0.5 * cs, sy - tall); ctx.lineTo(sx + 0.86 * cs, sy - 0.16 * cs); ctx.closePath();
      }
      ctx.fillStyle = fig.color('red', 0.18); ctx.fill();
      ctx.lineJoin = 'round'; ctx.lineWidth = cs > 14 ? 1.8 : 1.2; ctx.strokeStyle = fig.color('red'); ctx.stroke(); ctx.lineJoin = 'miter';
      ctx.restore();
      fig.rect(x0, y0, x1 - x0, y1 - y0, { color: 'muted', width: 1, alpha: 0.7 });

      // the two columns, in decades
      var base = y1 - 22, head = y0 + 18, xl = x1 + (phone ? 10 : 30), xr = fig.w - (phone ? 8 : 18), cw = Math.min(phone ? 38 : 74, (xr - xl) * 0.32);
      var full = top.to(Math.max(lc, -lp) * 1.04).value, dec = full > 200 ? 100 : full > 20 ? 10 : 1;
      [[lc, 'gold', 'count'], [-lp, 'blue', 'rare']].forEach(function (c, n) {
        var mid = xl + (xr - xl) * (n ? 0.76 : 0.25), h = Kit.clamp(c[0] / full, 0, 1) * (base - head);
        h = Math.max(2, h);
        fig.rect(mid - cw / 2, base - h, cw, h, { fill: c[1], alpha: 0.18 });
        ctx.beginPath();
        for (var d = dec; d < c[0]; d += dec) { var yy = base - d / full * (base - head); ctx.moveTo(mid - cw / 2, yy); ctx.lineTo(mid + cw / 2, yy); }
        ctx.lineWidth = 1; ctx.strokeStyle = fig.color(c[1], 0.4); ctx.stroke();
        fig.rect(mid - cw / 2, base - h, cw, h, { color: c[1], width: 2 });
        fig.text(big(c[0]), mid, base - h - 8, { color: c[1], size: phone ? 11 : 12, mono: true, align: 'center' });
        fig.label(c[2], mid, base + 5, { anchor: 'n', size: phone ? 12 : 14, color: c[1] });
      });
      fig.line(xl, base, xr, base, { color: 'muted', width: 1.2 });
    };
  }
});
