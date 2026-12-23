/* Model. Two costs of a cutoff m: x/m falls and m (or m^2) rises. On logarithmic axes both are straight lines, and their sum
   has its minimum at m = (x/k)^(1/(k+1)). The dial shows log_x(cost/2), which is exactly 1/2 at the minimum for the cost m. */
Kit.register('rh2-half-balance', {
  tex: { fall: 'x/m', rise: 'm', rise2: 'm^2', x: 'x', dial: '\\log_x(\\text{cost}/2)', half: '\\tfrac12', third: '\\tfrac23' },
  init: function (fig) {
    var fmt = Kit.fmt, X = fig.slider({ label: 'Size', tex: 'x', min: 100, max: 1e12, scale: 'log', value: 1e6, marks: [1e2, 1e4, 1e6, 1e8, 1e10, 1e12] });
    var sq = fig.toggle({ label: 'Rising cost squared', value: false });
    var lx = fig.follow(Math.log(1e6), { tau: 0.15 }), kf = fig.follow(1, { tau: 0.22 }), off = fig.tween(0.27);
    off.to(0, 1500, 'inOutCubic');
    var LX = Math.log(1e6), k = 1, e0 = 0.5;
    var P = fig.plane({ x: [1, 1e6], y: [10, 1e6], xLog: true, yLog: true, pad: { t: 16, r: 12, b: 28, l: 48 }, box: function (w, h) { return [0, 0, w < 560 ? 0.7 * w : 0.72 * w, h]; } });
    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    // e and the result are exponents of x: the cutoff is x^e, the cost x^cost(e)
    function cost(e) { return Math.log(Math.exp((1 - e) * LX) + Math.exp(k * e * LX)) / LX; }
    function span(e) { return Kit.clamp(e, 0.02, 0.98); }
    var ball = fig.drag({ plane: P, x: 1000, y: 2000, r: 9, color: 'red',
      constrain: function (x) {
        var e = span(Math.log(Math.max(1, x)) / LX);
        off.set(e - e0);
        return [Math.exp(e * LX), Math.exp(cost(e) * LX)];
      },
      onEnd: function () { off.to(0, 900, 'outCubic'); } });
    fig.onReset = function () { off.set(0); };

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, i, e;
      LX = lx.to(Math.log(X.value)).value; k = kf.to(sq.value ? 2 : 1).value;
      e0 = (1 - Math.log(k) / LX) / (k + 1);
      var x = Math.exp(LX), at = span(e0 + off.value), c = cost(at), c0 = cost(e0), lo = 0.28, hi = 1.06;
      P.view.x0 = 1; P.view.x1 = x; P.view.y0 = Math.exp(lo * LX); P.view.y1 = Math.exp(hi * LX); P.update();
      P.grid(); P.axes({ edge: true });
      var B = P.box, xs = [], ys = [];
      function px(q) { return Kit.lerp(B.l, B.r, q); }
      function py(q) { return Kit.lerp(B.b, B.t, (q - lo) / (hi - lo)); }
      for (i = 0; i <= 160; i++) { xs.push(px(i / 160)); ys.push(py(cost(i / 160))); }

      ctx.save(); ctx.beginPath(); ctx.rect(B.l, B.t, B.r - B.l, B.b - B.t); ctx.clip();
      // the valley, lit under its curve
      var g = ctx.createLinearGradient(0, py(1), 0, B.b);
      g.addColorStop(0, fig.color('red', 0.02)); g.addColorStop(1, fig.color('red', 0.2));
      ctx.beginPath(); ctx.moveTo(xs[0], B.b); for (i = 0; i <= 160; i++) ctx.lineTo(xs[i], ys[i]); ctx.lineTo(xs[160], B.b); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
      fig.line(px(0), py(1), px(1), py(0), { color: 'gold', width: 2.5 });
      fig.line(px(0), py(0), px(1), py(k), { color: 'blue', width: 2.5 });
      ctx.beginPath(); for (i = 0; i <= 160; i++) ctx[i ? 'lineTo' : 'moveTo'](xs[i], ys[i]);
      fig.stroke({ color: 'red', width: 12, alpha: 0.14 }); ctx.stroke(); fig.stroke({ color: 'red', width: 3.5 }); ctx.stroke();
      // the balance point, where the two costs meet up to the constant k
      var bx = px(e0), byy = py(c0);
      fig.line(bx, byy, bx, B.b, { color: 'violet', width: 1.5, dash: [5, 4] }); fig.line(B.l, byy, bx, byy, { color: 'violet', width: 1.5, dash: [5, 4] });
      // the two parts of the cost at the ball
      var X0 = px(at);
      if (Math.abs(at - e0) > 0.01) fig.line(X0, B.b, X0, py(c), { color: 'red', width: 1.2, alpha: 0.6 });
      fig.circle(X0, py(1 - at), 4.5, { fill: 'gold', ring: 'stage', ringWidth: 1.5 }); fig.circle(X0, py(k * at), 4.5, { fill: 'blue', ring: 'stage', ringWidth: 1.5 });
      ctx.restore();
      fig.circle(bx, B.b, 5, { fill: 'violet', ring: 'stage', ringWidth: 1.5 });
      fig.circle(X0, py(c), 20, { fill: 'red', alpha: 0.15 });
      ball.x = Math.exp(at * LX); ball.y = Math.exp(c * LX);

      var fs = narrow ? 13 : 17;
      fig.label('fall', px(0.76) + 6, py(0.32) - 6, { anchor: 'sw', color: 'gold', size: fs });
      var er = k > 1.5 ? 0.24 : 0.36;
      fig.label(k > 1.5 ? 'rise2' : 'rise', px(er) - 8, py(k * er) - 4, { anchor: 'se', color: 'blue', size: fs });

      // the dial: exponents 0 to 1 along a half circle
      var l = narrow ? 0.72 * w : 0.745 * w, r = w - (narrow ? 8 : 22), cx = (l + r) / 2, R = Math.min((r - l) / 2 - (narrow ? 6 : 14), 0.3 * h), cy = 0.62 * h, v = Kit.clamp(c - Math.LN2 / LX, 0, 1);
      function arm(q, f) { var a = Math.PI * (1 - q); return [cx + f * R * Math.cos(a), cy - f * R * Math.sin(a)]; }
      ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, 2 * Math.PI); fig.stroke({ color: 'muted', width: narrow ? 7 : 12, alpha: 0.25 }); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, Math.PI * (1 + v)); fig.stroke({ color: 'red', width: narrow ? 7 : 12, alpha: 0.75 }); ctx.stroke();
      for (i = 0; i <= 12; i++) {
        var big = i === 6 || i === 8, p = arm(i / 12, narrow ? 0.86 : 0.88), q = arm(i / 12, big ? 0.7 : 0.8);
        fig.line(p[0], p[1], q[0], q[1], { color: i === 6 ? 'violet' : 'muted', width: big ? 2.5 : 1.2, alpha: big ? 1 : 0.6 });
      }
      var n = arm(v, narrow ? 0.8 : 0.92);
      fig.line(cx, cy, n[0], n[1], { color: 'fg', width: 10, alpha: 0.1 }); fig.line(cx, cy, n[0], n[1], { color: 'fg', width: 3 });
      fig.circle(cx, cy, narrow ? 5 : 8, { fill: 'fg', ring: 'stage', ringWidth: 2 });
      var a1 = arm(0.5, 1), a2 = arm(2 / 3, 1);
      fig.label('half', a1[0], a1[1] - 10, { anchor: 's', color: 'violet', size: narrow ? 13 : 18 });
      fig.label('third', a2[0] + (narrow ? 4 : 8), a2[1] - (narrow ? 5 : 8), { anchor: 'sw', color: 'fg', size: narrow ? 13 : 18 });
      fig.text(v.toFixed(3), cx, cy + (narrow ? 24 : 34), { color: 'red', size: 13, weight: 600, align: 'center' });
      fig.label('dial', cx, cy + (narrow ? 34 : 48), { anchor: 'n', color: 'muted', size: narrow ? 10.5 : 14 });
      fig.panel([[{ tex: 'rise' }, fmt.sig(Math.exp(at * LX), 3)], ['cost', fmt.sig(Math.exp(c * LX), 3), 'red']], { plane: S, at: 'ne', compact: false });
      fig.text('model', w - 10, h - 10, { color: 'muted', size: 11, align: 'right' });
    };
  }
});
