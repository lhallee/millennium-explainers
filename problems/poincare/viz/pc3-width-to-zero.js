/* The min-max area against its bounds. Left: a sphere swept by loops, the largest one filled, scaled so that the filled
   area follows the sharp bound. Right: the sharp and the weak bound on a logarithmic time axis, crossing zero. */
Kit.register('pc3-width-to-zero', {
  tex: { A: 'A(t)', t: 't', A0: 'A_0', c0: 'c_0', Ts: 'T_*', sharp: '\\text{sharp bound}', weak: '\\text{weaker bound}', neg: 'A < 0' },
  init: function (fig) {
    var PI = Math.PI, fmt = Kit.fmt, lerp = Kit.lerp;
    var A0 = fig.slider({ label: 'Start area', tex: 'A0', min: 1, max: 10, step: 0.1, value: 5 });
    var C0 = fig.slider({ label: 'Constant', tex: 'c0', min: 0.1, max: 1, step: 0.01, value: 0.25 });
    /* The position is a fraction of 1.25 times the extinction time, so that the end shows the empty stage. */
    var T = fig.player({ label: 'Time', duration: 9, autoplay: false, value: 0.4, reduced: 0.4, format: function (u) { return fmt(1.25 * u, 2) + ' T*'; } });
    var a0 = fig.follow(5), c0 = fig.follow(0.25);

    function sharp(t, a, c) { return Math.pow(t + c, 0.75) * (a * Math.pow(c, -0.75) - 8 * PI * (Math.pow(t + c, 0.25) - Math.pow(c, 0.25))); }
    function weak(t, a, c) { return (t + c) * (a / c - 2 * PI * Math.log((t + c) / c)); }
    function sharpEnd(a, c) { return Math.pow(Math.pow(c, 0.25) + a * Math.pow(c, -0.75) / (8 * PI), 4) - c; }
    function weakEnd(a, c) { return c * (Math.exp(a / (2 * PI * c)) - 1); }
    /* The largest value of the sharp bound: with y = (t + c)^(1/4) it is y^3 (k - 8 pi y), at its best at y = 3k/(32 pi). */
    function sharpMax(a, c) {
      var k = a * Math.pow(c, -0.75) + 8 * PI * Math.pow(c, 0.25), y = Math.max(3 * k / (32 * PI), Math.pow(c, 0.25));
      return y * y * y * (k - 8 * PI * y);
    }

    var Q = fig.plane({ x: [0.01, 20], y: [-2, 6], xLog: true, pad: { t: 14, r: 16, b: 28, l: 40 },
      box: function (w, h) { return w < 640 ? [0, 0.43 * h, w, h] : [0.42 * w, 0, w, h]; } });
    fig.probe({ plane: Q, crosshair: 'x', rows: function (x) {
      var a = A0.value, c = C0.value;
      return [[{ tex: 't' }, fmt.sig(x)], ['sharp', fmt(sharp(x, a, c), 2), 'violet'], ['weaker', fmt(weak(x, a, c), 2), 'violet']];
    } });

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 640;
      var a = a0.to(A0.value).value, c = c0.to(C0.value).value, end = sharpEnd(a, c), endW = weakEnd(a, c), top = sharpMax(a, c);
      var t = 1.25 * T.value * end, area = sharp(t, a, c), gone = t >= end;
      var hex = fig.c.stage.trim(), dark = hex[0] === '#' && parseInt(hex.slice(1, 3), 16) < 128;

      /* ---- the bounds ---- */
      Q.view.x0 = Math.min(0.01, end / 20); Q.view.x1 = Math.max(3 * end, Math.min(1.7 * endW, 40 * end));
      Q.view.y0 = -0.36 * top; Q.view.y1 = 1.32 * top; Q.update();
      var b = Q.box, y0 = Q.Y(0);
      Q.grid();
      fig.rect(b.l, y0, b.w, b.b - y0, { fill: 'red', alpha: 0.09 });
      Q.axes({ edge: true, xLabel: narrow ? null : 't', format: function (v) { return Math.abs(v) >= 1e4 || (v && Math.abs(v) < 0.001) ? fmt.sci(v) : String(fmt(v, v && Math.abs(v) < 1 ? (Math.abs(v) < 0.1 ? 2 : 1) : 0)); } });
      Q.hline(0, { color: 'fg', width: 1.6, alpha: 0.8 });
      Q.clip(function () {
        Q.fillBetween(function (x) { return Math.max(0, sharp(x, a, c)); }, 0, Q.v.x0, Math.min(Math.max(t, Q.v.x0), end), { color: 'violet', alpha: 0.17 });
      });
      Q.plot(function (x) { return weak(x, a, c); }, { color: 'violet', width: 1.8, dash: [6, 5], alpha: 0.85, to: endW });
      Q.plot(function (x) { return sharp(x, a, c); }, { color: 'violet', width: 3.2, to: end });
      Q.plot(function (x) { return sharp(x, a, c); }, { color: 'red', width: 2.2, dash: [3, 4], from: end });
      if (endW < Q.v.x1) fig.circle(Q.X(endW), y0, 4.5, { fill: 'stage', ring: 'violet', ringWidth: 2 });
      var xe = Q.X(end), e = narrow ? 5 : 7;
      fig.line(xe - e, y0 - e, xe + e, y0 + e, { color: 'red', width: 3 }); fig.line(xe - e, y0 + e, xe + e, y0 - e, { color: 'red', width: 3 });
      fig.label('Ts', xe, y0 + e + 3, { anchor: 'ne', dx: -2, color: 'red', size: narrow ? 13 : 17 });
      if (!narrow) fig.label('neg', b.l + 10, (y0 + b.b) / 2, { anchor: 'w', color: 'red', size: 14 });

      var tx = Math.max(t, Q.v.x0), px = Q.X(tx), py = Kit.clamp(Q.Y(area), b.t, b.b);
      fig.line(px, py, px, y0, { color: gone ? 'red' : 'gold', width: 1.6, alpha: 0.8 });
      fig.circle(px, py, 6.5, { fill: gone ? 'red' : 'gold', ring: 'stage', ringWidth: 2 });

      /* ---- the swept sphere ---- */
      var cx = narrow ? 0.3 * w : 0.205 * w, cy = narrow ? 0.215 * h : 0.47 * h, base = narrow ? 0.185 * h : Math.min(0.165 * w, 0.36 * h);
      var R = base * Math.sqrt(Math.max(0, area) / top), R0 = base * Math.sqrt(a / top), tilt = 0.36, k;
      fig.stroke({ color: 'muted', width: 1.2, alpha: 0.8, dash: [4, 5] }); ctx.beginPath(); ctx.arc(cx, cy, R0, 0, 2 * PI); ctx.stroke(); ctx.setLineDash([]);
      if (!gone && R > 0.6) {
        var g = ctx.createRadialGradient(cx - 0.4 * R, cy - 0.45 * R, 0.05 * R, cx, cy, 1.05 * R);
        g.addColorStop(0, fig.color('blue', dark ? 0.6 : 0.08)); g.addColorStop(0.55, fig.color('blue', dark ? 0.34 : 0.22)); g.addColorStop(1, fig.color('blue', dark ? 0.1 : 0.5));
        fig.circle(cx, cy, R, { fill: 'stage' }); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * PI); ctx.fillStyle = g; ctx.fill();
        var loop = function (z, width, alpha) {                                // the parallel at height z, far half faint
          var r = R * Math.sqrt(1 - z * z), y = cy - R * z * Math.cos(tilt), ry = r * Math.sin(tilt);
          fig.stroke({ color: 'gold', width: width, alpha: 0.25 * alpha }); ctx.beginPath(); ctx.ellipse(cx, y, r, ry, 0, PI, 2 * PI); ctx.stroke();
          fig.stroke({ color: 'gold', width: width, alpha: alpha }); ctx.beginPath(); ctx.ellipse(cx, y, r, ry, 0, 0, PI); ctx.stroke();
        };
        for (k = -5; k < 0; k++) loop(Math.sin(k * PI / 12.4), 1.3, 0.75 + 0.05 * k);
        ctx.beginPath(); ctx.ellipse(cx, cy, R, R * Math.sin(tilt), 0, 0, 2 * PI);   // the most expensive film
        var f = ctx.createLinearGradient(cx - R, cy, cx + R, cy);
        f.addColorStop(0, fig.color('gold', 0.62)); f.addColorStop(1, fig.color('gold', 0.3));
        ctx.fillStyle = f; ctx.fill();
        for (k = 1; k <= 5; k++) loop(Math.sin(k * PI / 12.4), 1.3, 0.75 - 0.05 * k);
        fig.stroke({ color: 'gold', width: narrow ? 2.6 : 3.4 }); ctx.beginPath(); ctx.ellipse(cx, cy, R, R * Math.sin(tilt), 0, 0, 2 * PI); ctx.stroke();
        fig.stroke({ color: 'fg', width: 1.7, alpha: 0.6 }); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * PI); ctx.stroke();
      }
      if (gone) fig.text('extinct', cx, cy, { color: 'red', size: 13, weight: 600, align: 'center', baseline: 'middle' });

      /* ---- the numbers ---- */
      var rx = narrow ? 0.57 * w : cx, ry = narrow ? 0.1 * h : h - 48, al = narrow ? 'left' : 'center', s = narrow ? 12.5 : 14;
      fig.mathText([{ tex: 'A', color: 'violet' }, gone ? ' is over' : ' ≤ ' + fmt(area, 2)], rx, ry, { size: s, align: al, color: gone ? 'red' : 'fg' });
      fig.mathText([{ tex: 't', color: 'muted' }, ' = ' + fmt.sig(t) + '    ', { tex: 'Ts', color: 'red' }, ' = ' + fmt(end, end < 10 ? 3 : 2)], rx, ry + 24, { size: s, align: al, color: 'fg' });
      if (narrow) ['sharp', 'weak'].forEach(function (key, i) {
        var y = ry + 54 + 19 * i;
        fig.line(rx, y, rx + 22, y, { color: 'violet', width: i ? 1.8 : 3.2, dash: i ? [5, 4] : null });
        fig.label(key, rx + 29, y, { anchor: 'w', color: 'violet', size: 12 });
      });
      else fig.legend([{ color: 'violet', width: 3.2, tex: 'sharp' }, { color: 'violet', width: 1.8, dash: [5, 4], tex: 'weak' }], { plane: Q, dir: 'col', at: 'auto', prefer: ['ne', 'nw'], size: 13 });
    };
  }
});
