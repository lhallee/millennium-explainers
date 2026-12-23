/* The least integers M_n that the rules allow once the first nonzero one sits at n = 2s: they climb 8 per step under a
   ceiling 3n that climbs 6, so the slack shrinks by 2 each step and the disc at n = 8s - 6 breaks through. Then the whole
   chain falls to zero. The window follows the place where the contradiction arrives. */
Kit.register('ym-integer-ladder', {
  tex: { n: 'n', M: 'M_n', ceil: '3n', flat: 'M_n=0' },
  init: function (fig) {
    function least(n, s) { return Math.max(0, 8 * (n / 2 - s + 1)); }      // n even, first nonzero value 8 at n = 2s
    function breakAt(s) { var n = 2 * s; while (least(n, s) <= 3 * n) n += 2; return n; }
    var ok = [4, 6, 8, 10].map(function (n) { return least(n, 2); }).join() === '8,16,24,32';
    for (var s0 = 2; s0 <= 5; s0++) ok = ok && breakAt(s0) === 8 * s0 - 6;
    if (!ok) console.error('ym-integer-ladder: ladder check failed');

    var HOLD = 0.72, FALL = 0.84, REST = 0.78, start = 4;   // the player climbs, holds the broken disc, then lets the chain fall
    var play = fig.player({ label: 'Climb', duration: 7, value: REST, reduced: REST,
      format: function (u) { return u < HOLD ? 'climbing' : u < FALL ? 'too high' : u < 0.985 ? 'falling' : 'flat'; } });
    var cam = fig.follow(12.6, { tau: 0.16 });
    var P = fig.plane({ x: [-0.6, 12.6], y: [-2, 40], pad: { t: 14, r: 18, b: 30, l: 40 } });
    var first = fig.drag({ plane: P, x: 4, y: 8, r: 8, color: 'fg', step: [2, 0],
      constrain: function (x) { return [Kit.clamp(2 * Math.round(x / 2), 4, 10), 8]; },
      onDrag: function (x) { if (x !== start) { start = x; play.pause(); play.set(REST); } } });
    fig.onReset = function () { start = 4; };

    return function draw() {
      var s = start / 2, nb = breakAt(s), xmax = cam.to(nb + 2.6).value, u = play.value, narrow = fig.w < 560;
      P.view.x1 = xmax; P.view.x0 = -0.05 * xmax; P.view.y1 = 3.09 * xmax; P.view.y0 = -0.14 * xmax; P.update();
      var b = P.box, step = P.X(2) - P.X(0), big = step > 40, r = Kit.clamp(step * 0.13, 4.5, 9);
      var count = (nb - start) / 2 + 1, reach = u >= HOLD ? count : count * u / HOLD, whole = Math.floor(reach + 1e-9);   // discs placed
      var last = start + 2 * (whole - 1), fall = u <= FALL ? 0 : Kit.clamp((u - FALL) / (1 - FALL), 0, 1), flat = u >= 0.985;
      var n, k, every = step > 26 ? 2 : 4;

      // the ladder: rungs at the multiples of 8, brighter once a disc has used them
      var rungEvery = P.sy * 8 > 15 ? 1 : 2;
      for (k = 0; 8 * k < P.view.y1; k++) {
        var used = whole > 0 && 8 * k <= least(last, s) && !fall;
        fig.line(b.l, P.Y(8 * k), b.r, P.Y(8 * k), { color: 'muted', width: used ? 1.8 : 1, alpha: used ? 0.5 : 0.24 });
        if (k % rungEvery === 0) fig.text(String(8 * k), b.l - 8, P.Y(8 * k), { color: 'muted', size: 11.5, align: 'right', baseline: 'middle' });
      }
      for (n = 0; n <= xmax; n += every) if (P.X(n) < b.r - 18) fig.text(String(n), P.X(n), b.b + 14, { color: 'muted', size: 11.5, align: 'center' });
      fig.label('n', b.r + 4, b.b + 10, { anchor: 'e', color: 'muted', size: 14 });
      fig.label('M', b.l + 6, b.t, { anchor: 'nw', color: 'muted', size: 14 });

      // the ceiling and the forbidden side
      P.fillBetween(P.view.y1, function (x) { return 3 * x; }, 0, xmax, { color: 'violet', alpha: 0.09 });
      P.segment(0, 0, xmax, 3 * xmax, { color: 'violet', width: 8, alpha: 0.16 });
      P.segment(0, 0, xmax, 3 * xmax, { color: 'violet', width: 2.5 });
      fig.label('ceil', P.X(0.24 * xmax) - 10, P.Y(0.72 * xmax) - 4, { anchor: 'se', color: 'violet', size: 17 });

      function height(q) {           // a disc's height now: placed, falling (the broken one first), or flat
        var m = least(q, s);
        if (!fall) return m;
        return m * (1 - Kit.ease.inQuad(Kit.clamp(1.6 * fall - 0.6 * (nb - q) / nb, 0, 1)));
      }
      var xs = [], ys = [], end = fall ? 2 * Math.floor(xmax / 2) : Math.max(start - 2, Math.min(last, nb));
      for (n = 0; n <= end; n += 2) if (n <= nb) { xs.push(n); ys.push(height(n)); }
      P.path(xs, ys, { color: flat ? 'teal' : 'fg', width: 2, alpha: flat ? 1 : 0.55 });

      // the next disc: a taut line through the two before it, and the rung it has to reach
      if (u < HOLD) {
        var nn = Math.max(start, last + 2), f = Kit.ease.outCubic(Kit.clamp(reach - whole, 0, 1)), y1 = least(nn - 2, s), y0 = nn > start ? least(nn - 4, s) : 0;
        P.segment(nn - 4, y0, nn, 2 * y1 - y0, { color: 'fg', width: 1.3, dash: [5, 4], alpha: 0.7 });
        P.point(nn, Kit.lerp(y1, least(nn, s), f), { color: 'fg', r: r });
      }
      // the slack under the ceiling: 4, 2, 0, and then none
      if (!fall) for (n = start; n <= last && n <= nb; n += 2) {
        var m = least(n, s), slack = 3 * n - m;
        fig.line(P.X(n), P.Y(m), P.X(n), P.Y(3 * n), { color: slack < 0 ? 'red' : 'violet', width: 3, alpha: slack < 0 ? 1 : 0.75, dash: slack < 0 ? [4, 5] : null });
        if (step > 60 && slack > 0) fig.text(String(slack), P.X(n) - 8, (P.Y(m) + P.Y(3 * n)) / 2 + 3, { color: 'violet', size: 12.5, weight: 700, align: 'right', baseline: 'middle' });
        if (big && slack === 0) fig.text('0', P.X(n) - r - 7, P.Y(m) - 8, { color: 'violet', size: 12.5, weight: 700, align: 'right', baseline: 'middle' });
      }
      // rise over run: 8 for the discs, 6 for the ceiling
      if (!fall && last >= start + 2 && big) {
        var bx = P.X(start + 2), ay = P.Y(8), cy = P.Y(3 * xmax - 7.8), dx = P.X(xmax - 0.6), ex = P.X(xmax - 2.6);
        fig.line(P.X(start) + r + 4, ay, bx, ay, { color: 'fg', width: 1.4, alpha: 0.6 });
        fig.line(bx, ay, bx, P.Y(16) + r + 3, { color: 'fg', width: 1.4, alpha: 0.6 });
        fig.text('+8', bx + 7, (ay + P.Y(16)) / 2 + 3, { color: 'fg', size: 12.5, weight: 700, baseline: 'middle' });
        fig.line(ex, cy, dx, cy, { color: 'violet', width: 1.4 });
        fig.line(dx, cy, dx, cy - 6 * P.sy, { color: 'violet', width: 1.4 });
        fig.text('+6', dx + 5, cy - 2 * P.sy, { color: 'violet', size: 12.5, weight: 700, baseline: 'middle' });
      }
      for (var i = 0; i < xs.length; i++) {
        var X = P.X(xs[i]), Y = P.Y(ys[i]);
        if (xs[i] === nb && !fall) {
          fig.circle(X, Y, r + 10, { fill: 'red', alpha: 0.15 });
          fig.circle(X, Y, r + 1, { fill: 'stage', ring: 'red', ringWidth: 2.8 });
          fig.text(ys[i] + ' > ' + 3 * nb, X - r - 14, Y - 5, { color: 'red', size: 13, weight: 700, align: 'right', baseline: 'middle' });
        } else fig.circle(X, Y, r, { fill: xs[i] < start || (fall && ys[i] < 0.01) ? 'teal' : 'fg', ring: 'stage', ringWidth: 2 });
      }
      if (flat) fig.label('flat', P.X(xmax * 0.55), P.Y(0) - 14, { anchor: 's', color: 'teal', size: 18 });
      first.x = start; first.y = height(start); first.r = r + 1;
      first.color = fall && first.y < 0.01 ? 'teal' : 'fg';
      first.show(whole > 0);
      if (whole > 0 && !fall && !narrow) {      // the first disc can be dragged along its rung
        var hx = P.X(start), hy = P.Y(8) + r + 13;
        fig.arrow(hx - 3, hy, hx - 17, hy, { color: 'fg', width: 1.4, head: 6 });
        fig.arrow(hx + 3, hy, hx + 17, hy, { color: 'fg', width: 1.4, head: 6 });
      }
    };
  }
});
