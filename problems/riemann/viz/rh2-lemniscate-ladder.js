/* Exponents of 3, 7, and 11 in A_n, where sl(z) is the sum of A_n z^n / n!, at n = 1, 5, ..., 201, with dashed lines of
   slope p / (p^2 - 1). The tables come from the exact integer recurrence sl'' = -2 sl^3. For 5 and 13 every exponent is 0. */
Kit.register('rh2-lemniscate-ladder', {
  tex: { n: 'n', v: 'v_p(A_n)', slope: '\\tfrac{np}{p^2-1}', sl: '\\operatorname{sl}(z)', zero: 'p=5,\\,13' },
  init: function (fig) {
    var fmt = Kit.fmt, N0 = 101, focus = 0, LAST = 50;
    var L = [
      { p: 3, color: 'gold', v: [0, 1, 3, 4, 6, 7, 10, 10, 12, 13, 15, 16, 19, 19, 21, 22, 24, 25, 29, 28, 30, 31, 33, 34, 37, 37, 39, 40, 42, 43, 46, 46, 48, 49, 51, 52, 56, 55, 57, 58, 60, 61, 64, 64, 66, 67, 69, 70, 73, 73, 75] },
      { p: 7, color: 'teal', v: [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6, 7, 7, 8, 8, 9, 10, 10, 11, 11, 12, 12, 13, 14, 14, 15, 15, 16, 18, 17, 18, 18, 19, 19, 20, 21, 21, 22, 22, 23, 24, 24, 25, 25, 26, 26, 27, 28, 28, 29] },
      { p: 11, color: 'blue', v: [0, 0, 0, 2, 1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 7, 7, 7, 8, 8, 9, 9, 9, 9, 10, 10, 11, 11, 11, 13, 12, 12, 13, 13, 14, 14, 14, 15, 15, 15, 16, 16, 16, 17, 17, 18, 18] }
    ];
    var MARK = [4, 12, 25, 50], WANT = [[6, 19, 37, 75], [2, 7, 14, 29], [1, 4, 9, 18]];
    L.forEach(function (l, a) { MARK.forEach(function (k, b) { if (l.v.length !== 51 || l.v[k] !== WANT[a][b]) console.error('rh2-lemniscate-ladder: v_' + l.p + ' at n = ' + (4 * k + 1) + ' is ' + l.v[k]); }); });

    var pos = fig.tween(0), target = (N0 - 1) / 4;
    pos.to(LAST, 3600, 'linear'); target = LAST;
    var narrow = false;
    var P = fig.plane({ x: [0, 205], y: [-4, 80], box: function (w, h) { return w < 640 ? [0, 92, w, h] : [w * 0.31, 0, w, h]; }, pad: { t: 12, r: 46, b: 28, l: 40 } });
    var hand = fig.drag({ plane: P, x: 201, y: 0, r: 8, color: 'gold', step: 4, constrain: function (x) {
      var k = fig.activeDrag === hand ? Math.round((x - 1) / 4) : target + (x > hand.x ? 1 : x < hand.x ? -1 : 0);
      target = Kit.clamp(k, 0, LAST); pos.set(target);
      return [4 * target + 1, hand.y];
    } });
    fig.onReset = function () { focus = 0; target = LAST; pos.set(0); pos.to(LAST, 2400, 'linear'); };
    var ends = [];
    fig.probe({ plane: P, crosshair: false, marker: false, pick: function (x, y) {
      var px = P.X(x), py = P.Y(y), best = 22, hit = -1;
      ends.forEach(function (e, i) { var d = Math.hypot(e[0] - px, e[1] - py); if (d < best) { best = d; hit = i; } });
      if (hit >= 0) focus = hit;
    } });

    function lem(t) { var s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [c / d, s * c / d]; }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, u = pos.value, k0 = Math.floor(u + 1e-6), i, j, k, q;
      narrow = w < 640;
      if (!pos.active) k0 = Math.round(u);
      var n = 4 * k0 + 1;
      P.grid({ yStep: 20 }); P.axes({ edge: true, xTicks: [1, 49, 101, 151, 201], yStep: 20 });

      // the curve whose sine this is, with one turn of the dot for every 40 steps of n
      var x0 = narrow ? w * 0.27 : w * 0.155, y0 = narrow ? 50 : h * 0.6, a = narrow ? w * 0.22 : Math.min(w * 0.125, h * 0.4), at = Math.PI / 2 + 2 * Math.PI * (4 * u) / 40;
      ctx.beginPath();
      for (i = 0; i <= 120; i++) { q = lem(i * Math.PI / 60); ctx.lineTo(x0 + a * q[0], y0 - a * q[1]); }
      fig.stroke({ color: 'violet', width: 10, alpha: 0.1 }); ctx.stroke();
      fig.stroke({ color: 'violet', width: 2.2, alpha: 0.75 }); ctx.stroke();
      for (i = 0; i < 26; i++) {
        var s = lem(at - 0.045 * i), e = lem(at - 0.045 * (i + 1));
        fig.line(x0 + a * s[0], y0 - a * s[1], x0 + a * e[0], y0 - a * e[1], { color: 'gold', width: 4.5 * (1 - i / 26) + 0.5, alpha: 0.85 * (1 - i / 26) });
      }
      q = lem(at); var dx = x0 + a * q[0], dy = y0 - a * q[1], g = ctx.createRadialGradient(dx, dy, 0, dx, dy, 22);
      g.addColorStop(0, fig.color('gold', 0.6)); g.addColorStop(1, fig.color('gold', 0));
      ctx.fillStyle = g; ctx.fillRect(dx - 22, dy - 22, 44, 44);
      fig.circle(dx, dy, 5, { fill: 'gold', ring: 'stage', ringWidth: 1.5 });
      if (!narrow) fig.label('sl', x0, y0 + a * 0.35 + 22, { anchor: 'n', color: 'violet', size: 15 });

      // primes that split: no exponent at all
      var z = P.Y(0), xn = P.X(4 * u + 1);
      fig.line(P.X(1), z - 1.5, xn, z - 1.5, { color: 'red', width: 2, alpha: 0.6 });
      fig.line(P.X(1), z + 2.5, xn, z + 2.5, { color: 'red', width: 2, alpha: 0.6 });

      // the ladders, the chosen one last
      ends = [];
      var order = [0, 1, 2].filter(function (i) { return i !== focus; }).concat(focus);
      order.forEach(function (i) {
        var l = L[i], on = i === focus, rate = l.p / (l.p * l.p - 1), r = on ? 5.5 : 3.2, al = on ? 1 : 0.5, side;
        fig.line(P.X(0), P.Y(0), P.X(203), P.Y(203 * rate), { color: l.color, width: on ? 1.8 : 1.2, alpha: on ? 0.9 : 0.5, dash: [6, 5] });
        var X = function (k) { return P.X(4 * k + 1); };
        if (on) {
          ctx.beginPath(); for (k = 0; k <= k0; k++) ctx.lineTo(X(k), P.Y(l.v[k]));
          fig.stroke({ color: l.color, width: 17, alpha: 0.13 }); ctx.stroke();
        }
        ctx.beginPath();
        for (side = -1; side <= 1; side += 2) for (k = 0; k <= k0; k++) { if (k) ctx.lineTo(X(k), P.Y(l.v[k]) + side * r); else ctx.moveTo(X(k), P.Y(l.v[k]) + side * r); }
        fig.stroke({ color: l.color, width: on ? 1.5 : 1, alpha: al * 0.85 }); ctx.stroke();
        ctx.beginPath();
        for (k = 0; k <= k0; k++) { ctx.moveTo(X(k), P.Y(l.v[k]) - r); ctx.lineTo(X(k), P.Y(l.v[k]) + r); }
        fig.stroke({ color: l.color, width: on ? 2.4 : 1.6, alpha: al }); ctx.stroke();
        MARK.forEach(function (k) {
          if (k > k0) return;
          fig.circle(X(k), P.Y(l.v[k]), on ? 4.2 : 2.8, { fill: l.color, ring: 'stage', ringWidth: 1.5 });
          if (on && k < k0) fig.text(String(l.v[k]), X(k) - 3, P.Y(l.v[k]) - 14, { align: 'right', baseline: 'middle', color: l.color, size: 12, weight: 600 });
        });
        var last = k0;
        fig.circle(X(last), P.Y(l.v[last]), on ? 12 : 7, { fill: l.color, alpha: 0.25 });
        ends[i] = [P.box.r + 22, P.Y(203 * rate) - (narrow && i === 1 ? 11 : 0)];
      });
      for (i = 0; i < 3; i++) {
        var on = i === focus;
        fig.circle(ends[i][0], ends[i][1], 13, { fill: L[i].color, alpha: on ? 0.95 : 0.16 });
        if (!on) { fig.stroke({ color: L[i].color, width: 1.4 }); ctx.stroke(); }
        fig.text(String(L[i].p), ends[i][0], ends[i][1], { align: 'center', baseline: 'middle', color: on ? 'stage' : L[i].color, size: 12.5, weight: 700 });
      }
      fig.text('5, 13', P.box.r + 22, z + 0.5, { align: 'center', baseline: 'middle', color: 'red', size: 11.5, weight: 600 });

      var f = L[focus]; hand.color = f.color;
      hand.x = 4 * u + 1; hand.y = Kit.lerp(f.v[k0], f.v[Math.min(LAST, k0 + 1)], pos.active ? u - k0 : 0);
      fig.line(P.X(hand.x), P.Y(hand.y), P.X(hand.x), P.box.b, { color: f.color, width: 1.2, alpha: 0.6, dash: [3, 4] });
      var rows = [[{ tex: 'n' }, fmt(n)], [{ tex: 'v' }, fmt(f.v[k0]), f.color], [{ tex: 'slope' }, fmt(n * f.p / (f.p * f.p - 1), 2), f.color]];
      if (narrow) fig.panel(rows, { x: w * 0.56, y: 4, compact: true });
      else fig.panel(rows, { plane: P, at: 'nw' });
    };
  }
});
