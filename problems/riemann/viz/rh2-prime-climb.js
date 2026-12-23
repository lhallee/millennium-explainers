/* psi(x) climbing along the diagonal, over its error psi(x) - x inside the envelope of +-sqrt(x). The window [0, X] is
   log-zoomed by a slider or by pulling the right edge; both panels share it. Dense windows are drawn per pixel column,
   from the lowest and highest error in blocks of 64 integers. */
Kit.register('rh2-prime-climb', {
  tex: { psi: '\\psi(x)', diag: 'x', err: '\\psi(x) - x', root: '\\pm\\sqrt{x}', rootx: '\\sqrt{x}' },
  init: function (fig) {
    var M = Kit.math, fmt = Kit.fmt, LIM = 1e6, XMIN = 20, FINE = 4000, B = 64;
    var fine = null, blockLo = null, blockHi = null, frac = 0.72;
    var X = fig.slider({ label: 'Largest x', min: XMIN, max: LIM, scale: 'log', value: 100, marks: [100, 1e3, 1e4, 1e5], snap: [100, 1e3, 1e4, 1e5, LIM],
      format: function (v) { return fmt(Math.round(v)); } });
    var cam = fig.follow(Math.log10(X.value), { tau: 0.13 });
    var small = M.psiSteps(100);

    var U = fig.plane({ x: [0, 100], y: [0, 100], box: function (w, h) { var t = w < 560 ? 47 : 0; return [0, t, w, t + 0.6 * (h - t)]; }, pad: { t: 14, r: 30, b: 8, l: 66 } });
    var D = fig.plane({ x: [0, 100], y: [-13, 13], box: function (w, h) { var t = w < 560 ? 47 : 0; return [0, t + 0.6 * (h - t), w, h]; }, pad: { t: 8, r: 30, b: 28, l: 66 } });
    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });               // screen pixels, for the edge grip

    var sieve = fig.job(M.sieveTask(LIM), { onDone: function () {
      fine = M.psiSteps(FINE);
      [[100, 94.0453, 1e-3], [1e4, 10013.397, 1e-2], [1e6, 999586.598, 1e-2]].forEach(function (c) {
        if (Math.abs(M.psi(c[0]) - c[1]) > c[2]) console.error('rh2-prime-climb: psi(' + c[0] + ') = ' + M.psi(c[0]) + ', expected ' + c[1]);
      });
      fig.job(function* () {
        var n = Math.floor(LIM / B), lo = new Float64Array(n), hi = new Float64Array(n);
        for (var k = 0; k < n; k++) {
          var a = Infinity, z = -Infinity;
          for (var i = k * B; i < (k + 1) * B; i++) {
            var up = M.psi(i) - i, dn = i ? M.psi(i - 1) - i : 0;
            if (dn < a) a = dn;
            if (up > z) z = up;
          }
          lo[k] = a; hi[k] = z;
          if (k % 32 === 31) yield k / n;
        }
        blockLo = lo; blockHi = hi;
      });
    } });

    function known() { return sieve.done ? LIM : 100; }
    /* Lowest and highest value of psi - id over [xa, xb]. */
    function errRange(xa, xb, out) {
      if (xb > known()) return;
      var a = M.psi(xa) - xa, lo = a, hi = a, e = M.psi(xb) - xb, i = Math.floor(xa) + 1, end = Math.floor(xb), v;
      if (e < lo) lo = e;
      if (e > hi) hi = e;
      while (i <= end) {
        if (blockLo && i % B === 0 && i + B - 1 <= end) {
          var k = i / B;
          if (blockLo[k] < lo) lo = blockLo[k];
          if (blockHi[k] > hi) hi = blockHi[k];
          i += B;
        } else {
          v = M.psi(i) - i; if (v > hi) hi = v;
          v = M.psi(i - 1) - i; if (v < lo) lo = v;
          i++;
        }
      }
      out[0] = lo; out[1] = hi;
    }
    function snapX(x) { return Kit.clamp(Math.round(x), 2, Math.min(known(), Math.floor(U.v.x1))); }

    var probe = fig.drag({ plane: U, x: 72, y: 70, r: 6.5, color: 'gold',
      constrain: function (x) {
        var r = snapX(x);
        if (fig.activeDrag !== probe && r === probe.x && x !== probe.x) r = snapX(probe.x + (x > probe.x ? 1 : -1));
        return [r, M.psi(r)];
      },
      onDrag: function (x) { frac = x / U.v.x1; } });
    var from = 0;
    var grip = fig.drag({ plane: S, x: 0, y: 0, r: 7, color: 'fg',
      onStart: function () { from = Math.log10(X.value); },
      constrain: function (x) {
        var held = fig.activeDrag === grip, u0 = held ? from : Math.log10(X.value);
        var u = Kit.clamp(u0 + (U.box.r - x) / U.box.w * 4.7, Math.log10(XMIN), 6);
        X.set(Math.pow(10, u));
        return [Kit.clamp(x, U.box.l, U.box.r), D.box.t - 8];
      } });
    fig.onReset = function () { frac = 0.72; };

    function drawErr(x1) {
      if (x1 > FINE || (!fine && x1 > 100)) {
        D.columns(errRange, { color: 'red', width: 1.6 });
        return;
      }
      var st = fine || small, ctx = fig.ctx, y = 0;
      function trace() {
        ctx.beginPath(); ctx.moveTo(D.X(0), D.Y(0)); y = 0;
        for (var i = 0; i < st.xs.length && st.xs[i] <= x1; i++) {
          var px = D.X(st.xs[i]);
          ctx.lineTo(px, D.Y(y - st.xs[i])); y = st.ys[i]; ctx.lineTo(px, D.Y(y - st.xs[i]));
        }
        ctx.lineTo(D.X(x1), D.Y(y - x1));
      }
      D.clip(function () {
        fig.stroke({ color: 'red', width: 6, alpha: 0.13 }); trace(); ctx.stroke();
        fig.stroke({ color: 'red', width: 1.8 }); ctx.stroke();
      });
    }

    return function draw() {
      var x1 = Math.pow(10, cam.to(Math.log10(X.value)).value), r = Math.sqrt(x1), small2 = fig.w < 560;
      S.view.x1 = fig.w; S.view.y0 = fig.h; S.view.y1 = 0; S.update();
      U.view.x1 = D.view.x1 = x1; U.view.y1 = x1 * 1.04; D.view.y0 = -1.3 * r; D.view.y1 = 1.3 * r;
      U.update(); D.update();
      var step = M.niceStep(x1, U.box.w, small2 ? 74 : 100), ub = U.box, db = D.box;
      U.grid({ xStep: step }); D.grid({ xStep: step });
      U.axes({ edge: true, x: false, yStep: U.yStep(56) });
      D.axes({ edge: true, xStep: step, yStep: D.yStep(44) });

      // the envelope and the error
      var root = function (x) { return Math.sqrt(Math.max(0, x)); }, neg = function (x) { return -root(x); };
      D.fillBetween(root, neg, 0, x1, { color: 'violet', alpha: 0.13 });
      D.plot(root, { color: 'violet', width: 2 }); D.plot(neg, { color: 'violet', width: 2 });
      D.hline(0, { color: 'blue', width: 1.25, alpha: 0.6 });
      drawErr(x1);

      // the climb
      U.segment(0, 0, x1, x1, { color: 'blue', width: 7, alpha: 0.12 });
      if (x1 <= FINE && (fine || x1 <= 100)) {
        var st = fine || small;
        U.stairs(st.xs, st.ys, { color: 'gold', width: 8, alpha: 0.13, to: x1 });
        U.segment(0, 0, x1, x1, { color: 'blue', width: 1.8 });
        U.stairs(st.xs, st.ys, { color: 'gold', width: 2.5, to: x1 });
      } else {
        U.columns(function (a, b, o) { if (b <= known()) { o[0] = M.psi(a); o[1] = M.psi(b); } }, { color: 'gold', width: 3.4 });
        U.segment(0, 0, x1, x1, { color: 'blue', width: 1.4 });
      }

      // the probe, and the prime power behind it
      probe.x = snapX(frac * x1); probe.y = M.psi(probe.x);
      var x = probe.x, n = x;
      while (n > 2 && !M.vonMangoldt(n)) n--;
      var lam = M.vonMangoldt(n), p = Math.round(Math.exp(lam)), k = Math.round(Math.log(n) / lam);
      var e = M.psi(x) - x;
      fig.line(U.X(x), U.Y(probe.y), U.X(x), db.b, { color: 'fg', width: 1, alpha: 0.28, dash: [3, 4] });
      U.segment(n, 0, n, M.psi(n), { color: 'gold', width: 7, alpha: 0.2 });
      U.segment(n, 0, n, M.psi(n), { color: 'gold', width: 1.6 });
      D.segment(x, 0, x, e, { color: 'red', width: 3 });
      D.point(x, e, { color: 'red', r: 4.5 });
      var name = k > 1 ? fmt(p) + fmt.sup(k) : fmt(n), hw = fig.measure(name, 12.5, 700) / 2 + 5;
      var nx = Kit.clamp(U.X(n) - hw - 4, ub.l + hw + 2, ub.r - hw), ny = ub.b - 14;
      fig.rect(nx - hw, ny - 9, 2 * hw, 18, { fill: 'stage', alpha: 0.85 });
      fig.text(name, nx, ny, { color: 'gold', size: 12.5, weight: 700, align: 'center', baseline: 'middle' });
      fig.occRect(nx - hw, ny - 9, 2 * hw, 18);

      // the edge grip
      fig.line(ub.r, ub.t, ub.r, db.b, { color: 'fg', width: 1.5, alpha: 0.3 });
      if (fig.activeDrag !== grip) grip.x = ub.r;
      grip.y = db.t - 8;
      fig.circle(grip.x, grip.y, 13, { fill: 'fg', alpha: 0.1 });
      fig.line(grip.x + 11, grip.y - 4, grip.x + 15, grip.y, { color: 'fg', width: 1.5, alpha: 0.55 });
      fig.line(grip.x + 15, grip.y, grip.x + 11, grip.y + 4, { color: 'fg', width: 1.5, alpha: 0.55 });
      fig.line(grip.x - 11, grip.y - 4, grip.x - 15, grip.y, { color: 'fg', width: 1.5, alpha: 0.55 });
      fig.line(grip.x - 15, grip.y, grip.x - 11, grip.y + 4, { color: 'fg', width: 1.5, alpha: 0.55 });

      if (!sieve.done && x1 > 100) fig.text('counting primes: ' + Math.round(100 * sieve.progress) + '%', ub.l + 12, ub.b - 12, { color: 'muted' });
      var phone = fig.w < 560;                                       // there the readout above the plot is the key
      if (!phone) fig.legend([{ color: 'gold', tex: 'psi' }, { color: 'blue', tex: 'diag' }], { plane: U, dir: 'row', at: 'nw' });
      if (!phone) fig.legend([{ color: 'red', tex: 'err' }, { color: 'violet', tex: 'root' }], { plane: D, dir: 'row', at: 'sw', margin: 4 });
      fig.panel([['x', fmt(x), phone ? 'blue' : 'fg'], [{ tex: 'psi' }, fmt(probe.y, 2), 'gold'], [{ tex: 'err' }, fmt.signed(e, 2), 'red'], [{ tex: 'rootx' }, fmt(Math.sqrt(x), 2), 'violet']],
        { plane: U, x: phone ? 8 : ub.l + 10, y: phone ? 4 : ub.t + 36, compact: phone });
    };
  }
});
