/* Above: the terms Lambda(n) (x/n - 1)_+ and their sum S(x), which bend back into the jumps of psi(x). Below: the error
   G(x) = S(x) - x log x + (1 + gamma_E) x around log(2 pi), in the funnel of half-width 0.0462 sqrt(x), x to 2,000,000. */
Kit.register('rh2-ramp-error', {
  tex: { S: 'S(x)', psi: '\\psi(x)', ramp: '\\Lambda(n)\\left(\\tfrac{x}{n}-1\\right)_+', jump: '\\Lambda(n)', G: 'G(x)', level: '\\log 2\\pi',
    half: '0.0462\\sqrt{x}', x: 'x' },
  init: function (fig) {
    var M = Kit.math, fmt = Kit.fmt, LIM = 2e6, STEP = 64, TOP = 40, NS = 5000, EG = 0.5772156649015329, C = 0.0462, L2P = Math.log(2 * Math.PI);
    var X0 = 1e5, cx = X0, marks = null, us = null, gs = null, U0 = Math.log(10), U1 = Math.log(LIM), part = 0;
    var terms = [], n;
    M.sieve(100);
    for (n = 2; n <= TOP; n++) if (M.vonMangoldt(n)) terms.push([n, M.vonMangoldt(n)]);

    var bend = fig.tween(1);
    var ramps = fig.toggle({ label: 'Ramps', value: true, onInput: function (v) { bend.to(v ? 1 : 0, 800); } });
    fig.onReset = function () { bend.to(1, 500); cx = X0; };

    var T = fig.plane({ x: [1, TOP], y: [0, 92], box: function (w, h) { return [0, 0, w, (w < 560 ? 0.42 : 0.5) * h]; }, pad: { t: 12, r: 18, b: 24, l: 50 } });
    var P = fig.plane({ x: [10, LIM], y: [-20, 24], xLog: true, box: function (w, h) { return [0, w < 560 ? 0.42 * h + 34 : 0.5 * h, w, h]; }, pad: { t: 12, r: 18, b: 28, l: 50 } });

    /* A(x) = sum of Lambda(n)/n, from marks at multiples of STEP. */
    function A(x) {
      var k = Math.floor(x / STEP), a = marks[k];
      for (var i = k * STEP + 1; i <= x; i++) a += M.vonMangoldt(i) / i;
      return a;
    }
    function G(x) { return x * A(x) - M.psi(x) - x * Math.log(x) + (1 + EG) * x; }
    // the count starts after the first frame, so the figure appears before its tables are allocated
    var sieve = null, frames = 0;
    function count() { sieve = fig.job(M.sieveTask(LIM), { onDone: function () {
      fig.job(function* () {
        var m = new Float64Array(LIM / STEP + 1), a = 0, i;
        for (i = 1; i <= LIM; i++) {
          a += M.vonMangoldt(i) / i;
          if (i % STEP === 0) { m[i / STEP] = a; if (i % 8192 === 0) { part = 0.7 * i / LIM; yield part; } }
        }
        marks = m;
        var u = new Float64Array(NS + 1), g = new Float64Array(NS + 1);
        for (i = 0; i <= NS; i++) {
          u[i] = Math.min(LIM, Math.exp(U0 + (U1 - U0) * i / NS)); g[i] = G(u[i]);
          if (i % 100 === 99) { part = 0.7 + 0.3 * i / NS; yield part; }
        }
        us = u; gs = g;
        [[1e4, 1.749], [1e5, 3.671], [1e6, 11.040], [2e6, -12.268]].forEach(function (c) {
          if (Math.abs(G(c[0]) - c[1]) > 6e-4) console.error('rh2-ramp-error: G(' + c[0] + ') = ' + G(c[0]) + ', expected ' + c[1]);
        });
      });
    } }); }

    var dot = fig.drag({ plane: P, x: X0, y: 3.67, r: 7, color: 'red',
      constrain: function (x) { x = Math.round(Kit.clamp(x, 10, LIM)); return [x, marks ? G(x) : L2P]; },
      onDrag: function (x) { cx = x; } });
    var zoom = fig.follow(Math.log(C * Math.sqrt(X0)), { tau: 0.14 });

    /* One term and the whole sum at x, m = 0 for jumps and 1 for ramps. */
    function term(t, x, m) { return x < t[0] ? 0 : t[1] * ((1 - m) + m * (x / t[0] - 1)); }
    function sum(x, m) { var s = 0; for (var i = 0; i < terms.length && terms[i][0] <= x; i++) s += term(terms[i], x, m); return s; }
    fig.probe({ plane: T, snap: function (x) { x = Math.round(x * 10) / 10; return [x, sum(x, bend.value)]; }, color: 'gold',
      rows: function (x, y) { return bend.active ? [] : [['x', fmt(x, 1)], [{ tex: ramps.value ? 'S' : 'psi' }, fmt(y, 2), 'gold']]; } });

    function sumPath(m) {
      var ctx = fig.ctx, s = 0;
      ctx.beginPath(); ctx.moveTo(T.X(1), T.Y(0));
      for (var i = 0; i <= terms.length; i++) {
        var x = i < terms.length ? terms[i][0] : TOP;
        s = 0;
        for (var j = 0; j < i; j++) s += term(terms[j], x, m);
        ctx.lineTo(T.X(x), T.Y(s));
        if (i < terms.length) ctx.lineTo(T.X(x), T.Y(s + term(terms[i], x, m)));
      }
    }

    // the funnel's edges, even in log x
    var NF = 120, fx = new Float64Array(NF + 1), hi = new Float64Array(NF + 1), lo = new Float64Array(NF + 1);
    for (n = 0; n <= NF; n++) { fx[n] = Math.exp(U0 + (U1 - U0) * n / NF); hi[n] = L2P + C * Math.sqrt(fx[n]); lo[n] = 2 * L2P - hi[n]; }

    return function draw() {
      if (!sieve) { if (frames++) count(); else fig.redraw(); }
      var m = bend.value, ctx = fig.ctx, i, narrow = fig.w < 560;
      T.view.y1 = Kit.lerp(42, 92, m); T.update();
      T.grid({ yStep: 20 }); T.axes({ edge: true, xTicks: [1, 10, 20, 30, 40], yStep: 20 });

      // the fan: translucent wedges, thin edges, and a bright foot at each prime power
      T.clip(function () {
        for (i = 0; i < terms.length; i++) {
          var t = terms[i], a = T.X(t[0]), yb = T.Y(0);
          ctx.beginPath(); ctx.moveTo(a, yb); ctx.lineTo(a, T.Y(term(t, t[0], m))); ctx.lineTo(T.X(TOP), T.Y(term(t, TOP, m)));
          fig.stroke({ color: 'gold', width: 1.25, alpha: 0.42 }); ctx.stroke();
          ctx.lineTo(T.X(TOP), yb); ctx.closePath();
          ctx.fillStyle = fig.color('gold', 0.022); ctx.fill();
        }
        sumPath(m);
        fig.stroke({ color: 'gold', width: 9, alpha: 0.14 }); ctx.stroke();
        fig.stroke({ color: 'gold', width: 2.6 }); ctx.stroke();
      });
      for (i = 0; i < terms.length; i++) fig.circle(T.X(terms[i][0]), T.Y(0), 2.6, { fill: 'gold', ring: 'stage', ringWidth: 1 });
      fig.occSeg(T.X(1), T.Y(0), T.X(TOP), T.Y(sum(TOP, m)));
      fig.legend([{ color: 'gold', width: 2.6, tex: m > 0.5 ? 'S' : 'psi' }, { color: 'gold', width: 1.25, alpha: 0.5, tex: m > 0.5 ? 'ramp' : 'jump' }], { plane: T, at: 'nw' });

      // the lower chart joins on the second frame, which halves the longest setup task
      if (!sieve) { dot.show(false); return; }

      // the funnel and the error, scaled to the current x
      var H = Math.max(0.3, 1.7 * Math.exp(zoom.to(Math.log(C * Math.sqrt(cx))).value));
      P.view.y0 = L2P - H; P.view.y1 = L2P + H; P.update();
      P.grid(); P.axes({ edge: true, yStep: P.yStep(44) });
      var up = function (x) { return L2P + C * Math.sqrt(x); }, dn = function (x) { return L2P - C * Math.sqrt(x); };
      P.clip(function () {
        ctx.beginPath();
        for (i = 0; i <= NF; i++) ctx.lineTo(P.X(fx[i]), P.Y(hi[i]));
        for (i = NF; i >= 0; i--) ctx.lineTo(P.X(fx[i]), P.Y(lo[i]));
        ctx.closePath(); ctx.fillStyle = fig.color('violet', 0.13); ctx.fill();
      });
      P.path(fx, hi, { color: 'violet', width: 2 }); P.path(fx, lo, { color: 'violet', width: 2 });
      P.hline(L2P, { color: 'muted', width: 1.25, alpha: 0.8 });
      if (us) {
        var k = Kit.upperBound(us, cx);
        P.path(us.subarray(Math.max(0, k - 1)), gs.subarray(Math.max(0, k - 1)), { color: 'red', width: 1.25, alpha: 0.35 });
        if (k > 1) {
          P.path(us.subarray(0, k), gs.subarray(0, k), { color: 'red', width: 7, alpha: 0.13 });
          P.path(us.subarray(0, k), gs.subarray(0, k), { color: 'red', width: 2.2 });
        }
        dot.x = cx; dot.y = G(cx);
        P.segment(cx, dn(cx), cx, up(cx), { color: 'violet', width: 1.5, dash: [3, 4] });
        P.point(cx, up(cx), { color: 'violet', r: 3 }); P.point(cx, dn(cx), { color: 'violet', r: 3 });
        fig.circle(P.X(cx), P.Y(dot.y), 13, { fill: 'red', alpha: 0.14 });
      } else fig.text('counting primes: ' + Math.round(100 * (sieve.done ? 0.5 + 0.5 * part : 0.5 * sieve.progress)) + '%', P.box.l + 12, P.box.b - 12, { color: 'muted' });
      dot.show(Boolean(us));
      var right = P.X(cx) > P.box.l + (narrow ? 0.62 : 0.5) * P.box.w;
      if (!narrow) fig.label('level', right ? P.box.l + 6 : P.box.r - 6, P.Y(L2P), { anchor: right ? 'nw' : 'se', dy: right ? 8 : -3, color: 'muted', size: 12.5 });
      if (us) fig.panel([['x', fmt(cx)], [{ tex: 'G' }, fmt(dot.y, 3), 'red'], [{ tex: 'half' }, fmt(C * Math.sqrt(cx), 3), 'violet'],
        narrow ? [{ tex: 'level' }, fmt(L2P, 3), 'muted'] : null],
        narrow ? { plane: P, x: 8, y: P.box.t - 44, compact: true } : { plane: P, at: right ? 'nw' : 'ne', compact: false });
    };
  }
});
