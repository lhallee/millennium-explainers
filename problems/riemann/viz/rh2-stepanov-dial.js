/* Model of Stepanov's trade. Left: |T_5(x)|^mu, the product of the (x - r_i) over five nodes chosen so that every arch has
   height 1, flatter at its contacts as mu grows. Right: q/mu + g mu, whose minimum 2 sqrt(g q) sits at mu = sqrt(q/g). */
Kit.register('rh2-stepanov-dial', {
  tex: { fall: 'q/\\mu', rise: 'g\\mu', sum: '\\dfrac{q}{\\mu} + g\\mu', mu: '\\mu', best: '\\sqrt{q/g}', q: 'q', g: 'g', contact: '\\ord = \\mu' },
  init: function (fig) {
    var fmt = Kit.fmt, MU0 = 5;
    if (Math.abs(121 / 11 + 11 - 22) > 1e-12 || Math.sqrt(121) !== 11) console.error('rh2-stepanov-dial: the minimum for q = 121, g = 1 is not 22 at 11');
    var q = fig.slider({ label: 'Field size', tex: 'q', min: 25, max: 1000, step: 1, value: 121, marks: [121] });
    var g = fig.slider({ label: 'Genus', tex: 'g', min: 1, max: 4, step: 1, value: 1 });
    var roots = [], i;
    for (i = 0; i < 5; i++) roots.push(-Math.cos((2 * i + 1) * Math.PI / 10));
    var wide = function (w) { return w >= 620; };
    var F = fig.plane({ x: [-1.04, 1.04], y: [-0.13, 1.1], pad: { t: 16, r: 14, b: 20, l: 16 },
      box: function (w, h) { return wide(w) ? [0, 0, 0.45 * w, h] : [0, 0, w, 0.33 * h]; } });
    var R = fig.plane({ x: [0, 60], y: [0, 60], pad: { t: 16, r: 18, b: 30, l: 46 },
      box: function (w, h) { return wide(w) ? [0.45 * w, 0, w, h] : [0, 0.33 * h + 34, w, h]; } });
    var qs = fig.follow(121), gs = fig.follow(1), order = fig.follow(MU0, { tau: 0.09 });
    function cost(m) { return qs.value / m + gs.value * m; }
    var ball = fig.drag({ plane: R, x: MU0, y: 29, r: 8, color: 'red',
      constrain: function (x) { x = Kit.clamp(x, 1, 60); var b = Math.sqrt(q.value / g.value); if (Math.abs(R.X(x) - R.X(b)) < 5 && fig.activeDrag) x = b; return [x, cost(x)]; } });
    var xs = new Float64Array(701), ys = new Float64Array(701), base = new Float64Array(701);
    for (i = 0; i <= 700; i++) { xs[i] = -1 + i / 350; base[i] = Math.abs(Math.cos(5 * Math.acos(Kit.clamp(xs[i], -1, 1)))); }

    return function draw() {
      qs.to(q.value); gs.to(g.value);
      var Q = qs.value, A = gs.value, mu = order.to(ball.x).value, best = Math.sqrt(Q / A), low = 2 * Math.sqrt(Q * A), narrow = !wide(fig.w), k;

      // contacts
      var pw = Math.max(2, mu), fb = F.box, y0 = F.Y(0);
      for (k = 0; k <= 700; k++) ys[k] = Math.pow(base[k], pw);
      F.segment(-1.04, 0, 1.04, 0, { color: 'muted', width: 1.25, alpha: 0.8 });
      var ctx = fig.ctx;
      ctx.beginPath(); ctx.moveTo(F.X(-1), y0);
      for (k = 0; k <= 700; k++) ctx.lineTo(F.X(xs[k]), F.Y(ys[k]));
      ctx.lineTo(F.X(1), y0); ctx.closePath();
      ctx.fillStyle = fig.color('blue', 0.13); ctx.fill();
      F.path(xs, ys, { color: 'blue', width: 7, alpha: 0.12 });
      F.path(xs, ys, { color: 'blue', width: 2.5 });
      // the stretch around each node where the graph is within 1% of the axis: |5 d theta| < asin(0.01^(1/mu))
      var half = Math.asin(Math.pow(0.01, 1 / pw)) / 5;
      for (k = 0; k < 5; k++) {
        var th = Math.acos(roots[k]), a = Math.cos(th + half), b = Math.cos(th - half);
        fig.line(F.X(a), y0, F.X(b), y0, { color: 'gold', width: 10, alpha: 0.18 });
        fig.line(F.X(a), y0, F.X(b), y0, { color: 'gold', width: 3.5 });
        fig.circle(F.X(roots[k]), y0, 5.5, { fill: 'gold', ring: 'stage', ringWidth: 2 });
      }
      fig.text('model', fb.l + 2, fb.t - 3, { color: 'muted', size: 11, baseline: 'middle' });

      // the two costs, stacked at the current order
      R.view.y1 = low * 2.5; R.update();
      ball.y = cost(ball.x);
      if (ball.y > R.v.y1) { ball.x = Math.max(ball.x, 1); R.view.y1 = ball.y * 1.08; R.update(); }
      var rb = R.box;
      R.grid({ xTicks: [10, 20, 30, 40, 50, 60] }); R.axes({ edge: true, xTicks: [1, 10, 20, 30, 40, 50, 60] });
      fig.label('mu', rb.r + 4, rb.b - 8, { anchor: 'w', color: 'fg', size: 14 });
      R.segment(best, 0, best, R.v.y1, { color: 'violet', width: 1.5, dash: [5, 4] });
      R.segment(0, low, best, low, { color: 'violet', width: 1.25, alpha: 0.5, dash: [5, 4] });
      var bx = R.X(ball.x), yr = R.Y(A * ball.x), yt = R.Y(ball.y), bw = 7;
      fig.rect(bx - bw, yr, 2 * bw, rb.b - yr, { fill: 'blue', alpha: 0.3 });
      fig.rect(bx - bw, yt, 2 * bw, yr - yt, { fill: 'gold', alpha: 0.3 });
      fig.line(bx - bw, yr, bx + bw, yr, { color: 'blue', width: 2 });
      R.plot(function (m) { return Q / m; }, { color: 'gold', width: 1.75, from: 1, alpha: 0.75 });
      R.plot(function (m) { return A * m; }, { color: 'blue', width: 1.75, from: 1, alpha: 0.75 });
      R.plot(cost, { color: 'red', width: 8, alpha: 0.13, from: 1 });
      R.plot(cost, { color: 'red', width: 2.6, from: 1 });
      fig.circle(R.X(best), R.Y(low), 11, { fill: 'violet', alpha: 0.18 });
      R.point(best, low, { color: 'violet', r: 5 });
      fig.circle(bx, yt, 15, { fill: 'red', alpha: 0.15 });
      fig.label('best', R.X(best), rb.t - 2, { anchor: best > 45 ? 'ne' : 'nw', dx: best > 45 ? -6 : 6, color: 'violet', size: 13 });
      fig.occRect(R.X(best) - 4, rb.t - 4, 60, 26);
      fig.panel([[{ tex: 'mu' }, fmt(ball.x, 1)], [{ tex: 'fall' }, fmt(Q / ball.x, 1), 'gold'], [{ tex: 'rise' }, fmt(A * ball.x, 1), 'blue'], ['sum', fmt(ball.y, 1), 'red'],
        narrow ? null : ['least', fmt(low, 1), 'violet']], narrow ? { plane: R, x: 8, y: rb.t - 48, compact: true } : { plane: R, at: 'auto', prefer: ['e', 'se', 'ne'], margin: 8 });
    };
  }
});
