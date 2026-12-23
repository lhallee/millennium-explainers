/* The spectrum of the return map. Left: the complex plane with the essential disk of radius exp(-S/4), the violet circle
   of radius Theta, and twelve toy eigenvalues in conjugate pairs. Right: |z|^n over forty periods on a log axis, with the
   envelope Theta^n. Steering takes the modes outside Theta out of the data. The radii and kappa are exact. */
Kit.register('ns-monodromy-spectrum', {
  tex: {
    disk: 'e^{-\\Per/4}', Th: '\\Theta', S: '\\Per', one: '1', zn: '\\abs{z}^n', env: '\\Theta^n', n: 'n', kap: '\\kappa=-\\tfrac{\\log\\Theta}{\\Per}',
    re: '\\operatorname{Re}z', im: '\\operatorname{Im}z'
  },
  init: function (fig) {
    var fmt = Kit.fmt, N = 40, RMAX = 1.25, TOP = 1, BOT = -3;
    var START = [[1.13, 24], [1.03, 68], [0.985, 118], [0.935, 150], [0.93, 92], [0.72, 48]];   // modulus, angle in degrees
    function lowest(S) { return Math.ceil(1000 * Math.exp(-S / 4) + 1e-9) / 1000 + 0.001; }
    var Th = fig.slider({ label: 'Radius', tex: 'Th', min: lowest(0.36), max: 0.999, step: 0.001, value: 0.96 });
    var S = fig.slider({ label: 'Period', tex: 'S', min: 0.2, max: 2, step: 0.01, value: 0.36, marks: [{ at: 0.36, color: 'violet', title: '0.36' }], snap: [0.36],
      onInput: function (v) { Th.setRange(lowest(v), 0.999); } });
    var steer = fig.toggle({ label: 'Steer', value: true });
    var clock = fig.player({ label: 'Periods', duration: 7, min: 0, max: N, value: 0, reduced: 1, format: function (v) { return 'n = ' + Math.round(v); } });
    fig.onReset = function () { Th.setRange(lowest(0.36), 0.999); Th.set(0.96); };
    var on = fig.follow(1, { tau: 0.16 }), rad = fig.follow(Math.exp(-0.09)), thF = fig.follow(0.96);

    var P = fig.plane({ x: [-RMAX, RMAX], y: [-RMAX, RMAX], equal: true, pad: 8,
      box: function (w, h) { return w < 640 ? [150, 0, w, Math.round(0.6 * h)] : [0, 0, Math.round(0.5 * w), h]; } });
    var Q = fig.plane({ x: [0, N], y: [BOT, TOP], pad: { t: 26, r: 44, b: 30, l: 48 },
      box: function (w, h) { return w < 640 ? [0, Math.round(0.6 * h), w, h] : [Math.round(0.5 * w), 0, w, h]; } });
    var dots = START.map(function (s) {
      var a = s[1] * Math.PI / 180;
      return fig.drag({ plane: P, x: s[0] * Math.cos(a), y: s[0] * Math.sin(a), r: 6.5, color: 'teal', constrain: function (x, y) {
        y = Math.max(0.05, y);
        var m = Math.hypot(x, y), k = m > 1.2 ? 1.2 / m : 1;
        return [x * k, y * k];
      } });
    });

    function ring(r, style) { fig.stroke(style); fig.ctx.beginPath(); fig.ctx.arc(P.X(0), P.Y(0), r * (P.X(1) - P.X(0)), 0, 2 * Math.PI); fig.ctx.stroke(); fig.ctx.setLineDash([]); }

    return function draw() {
      var narrow = fig.w < 640, k = on.to(steer.value ? 1 : 0).value, r = rad.to(Math.exp(-S.value / 4)).value, th = thF.to(Th.value).value, n = clock.mapped;
      var ctx = fig.ctx, cx = P.X(0), cy = P.Y(0), u = P.X(1) - cx, i, count = 0;

      // the plane: a red wash where modes need steering, the solid disk where the zoom wins
      ctx.beginPath(); ctx.arc(cx, cy, 1.2 * u, 0, 2 * Math.PI); ctx.arc(cx, cy, th * u, 0, 2 * Math.PI, true); ctx.fillStyle = fig.color('red', 0.06); ctx.fill();
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * u);
      g.addColorStop(0, fig.color('blue', 0.12)); g.addColorStop(0.8, fig.color('blue', 0.2)); g.addColorStop(1, fig.color('blue', 0.4));
      ctx.beginPath(); ctx.arc(cx, cy, r * u, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill();
      fig.line(P.box.l, cy, P.box.r, cy, { color: 'muted', width: 1, alpha: 0.45 });
      fig.line(cx, P.box.t, cx, P.box.b, { color: 'muted', width: 1, alpha: 0.45 });
      ring(r, { color: 'blue', width: 1.6 });
      ring(1, { color: 'muted', width: 1.3 });
      ring(th, { color: 'violet', width: 2.4, dash: [2, 4] });

      // three radii, each drawn as a spoke to its own circle
      var spoke = function (deg, rr, key, color, out) {
        var a = -deg * Math.PI / 180, ex = cx + rr * u * Math.cos(a), ey = cy - rr * u * Math.sin(a), L = (out - rr) * u;
        if (L > 0) fig.line(ex, ey, ex + L * Math.cos(a), ey - L * Math.sin(a), { color: color, width: 1.2 });
        fig.label(key, cx + (out + 0.07) * u * Math.cos(a), cy - (out + 0.07) * u * Math.sin(a), { color: color, size: narrow ? 12 : 15 });
      };
      spoke(52, th, 'Th', 'violet', 1.13);
      if (!narrow) spoke(76, 1, 'one', 'muted', 1.07);
      var a0 = 34 * Math.PI / 180;
      fig.arrow(cx, cy, cx - r * u * Math.cos(a0), cy + r * u * Math.sin(a0), { color: 'blue', width: 1.6, head: narrow ? 6 : 8 });
      if (!narrow) fig.label('disk', cx - 0.5 * r * u * Math.cos(a0), cy + 0.5 * r * u * Math.sin(a0), { color: 'blue', size: narrow ? 13 : 16, anchor: 'se', dx: -4, dy: 0 });
      if (!narrow) fig.label('re', P.box.r - 2, cy - 5, { anchor: 'se', size: 12.5, color: 'muted' });
      if (!narrow) fig.label('im', cx + 6, P.box.t, { anchor: 'nw', size: 12.5, color: 'muted' });

      // the strip
      Q.grid({ xStep: 10, yStep: 1 });
      Q.axes({ edge: true, xStep: 10, yTicks: narrow ? [[1, '10'], [-1, '0.1'], [-3, '0.001']] : [[1, '10'], [0, '1'], [-1, '0.1'], [-2, '0.01'], [-3, '0.001']] });
      fig.label('n', Q.box.r + 8, Q.box.b, { anchor: 'w', size: 13, color: 'muted' });
      fig.label('zn', Q.box.l + 4, Q.box.t - 3, { anchor: 'sw', size: 13, color: 'muted' });
      var le = Math.log10(th);
      Q.path([[0, 0], [N, N * le], [N, BOT], [0, BOT]], { fill: 'violet', fillAlpha: 0.08, close: true, color: 'violet', width: 0.01 });
      Q.segment(0, 0, N, N * le, { color: 'violet', width: 2.2, dash: [2, 4] });
      fig.label('env', Q.box.r + 4, Q.Y(N * le), { anchor: 'w', size: 13, color: 'violet' });

      for (i = 0; i < dots.length; i++) {
        var d = dots[i], m = Math.hypot(d.x, d.y), out = m >= th, col = out ? 'red' : 'teal', x = P.X(d.x), y = P.Y(d.y), y2 = P.Y(-d.y), held = fig.activeDrag === d || d.hover;
        if (out) count += 2;
        d.color = col; d.r = narrow ? 5 : 6.5;
        if (held) fig.line(x, y, x, y2, { color: col, width: 1, dash: [3, 4], alpha: 0.6 });
        // the partner; a ring marks a mode outside the violet circle, and the ring closes in when it is steered
        fig.circle(x, y2, d.r - 1, { fill: col, alpha: 0.8, ring: 'stage', ringWidth: 1.5 });
        if (out) {
          fig.stroke({ color: 'red', width: 1.8, alpha: 0.9, dash: k > 0.5 ? [3, 3] : [] });
          ctx.beginPath(); ctx.arc(x, y, d.r + 4.5, 0, 2 * Math.PI); ctx.moveTo(x + d.r + 3.5, y2); ctx.arc(x, y2, d.r + 3.5, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
        }
        var lg = Math.log10(m), al = out ? 1 - 0.72 * k : 1, end = n;
        if (n > 0) Q.segment(0, 0, n, n * lg, { color: col, width: out ? 2.6 - 1.4 * k : held ? 3.2 : 2, alpha: al, dash: out && k > 0.5 ? [5, 4] : null });
        if (n * lg > TOP) {                                    // crosses the top of the frame
          end = TOP / lg;
          var tx = Q.X(end), ty = Q.box.t;
          ctx.beginPath(); ctx.moveTo(tx - 6, ty - 1); ctx.lineTo(tx, ty - 9); ctx.lineTo(tx + 6, ty - 1); ctx.fillStyle = fig.color('red', al); ctx.fill();
        } else if (n * lg > BOT && !(out && k > 0.6)) fig.circle(Q.X(n), Q.Y(n * lg), 3.6, { fill: col, alpha: al, ring: 'stage', ringWidth: 1.5 });
      }
      if (n > 0 && n < N) Q.vline(n, { color: 'muted', width: 1, alpha: 0.6 });

      fig.panel([
        [narrow ? 'steered' : 'steered directions', String(count), count ? 'red' : 'teal'],
        [{ tex: 'disk' }, fmt(Math.exp(-S.value / 4), 3), 'blue'],
        [{ tex: 'kap' }, fmt(-Math.log(Th.value) / S.value, 3), 'violet']
      ], narrow ? { x: 8, y: 8, compact: false, size: 11 } : { plane: Q, at: 'sw' });
    };
  }
});
