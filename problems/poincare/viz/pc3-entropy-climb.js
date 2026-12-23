/* The entropy W of a two-bump density on a flat line under the backward heat flow, over its rate of change, which is
   an integral of a square. Both depend on the bump separation a only through b = a / sqrt(2 tau). */
Kit.register('pc3-entropy-climb', {
  tex: { u: 'u', x: 'x', t: 't', W: '\\cW', dW: '\\dfrac{\\dd\\cW}{\\dd t}', log2: '\\log 2', a: 'a', r3: '\\RR^3', s3: 'S^3', cyl: 'S^2 \\times \\RR' },
  init: function (fig) {
    var TMIN = 0.02, LB = -5, STEP = 0.025, NB = 320, table = null;
    var CLOCK = { to: function (u) { return 1 - Math.pow(TMIN, u); }, from: function (t) { return Math.log(1 - t) / Math.log(TMIN); } };
    var time = fig.player({ min: 0, max: 1 - TMIN, scale: CLOCK, duration: 9, autoplay: false, value: CLOCK.from(0.75), reduced: CLOCK.from(0.75), label: 'Time', format: function (t) { return 'τ = ' + Kit.fmt(1 - t, 2); } });
    var sep = fig.slider({ label: 'Separation', tex: 'a', min: 0, max: 2, step: 0.05, value: 1 });
    var refs = fig.toggle({ label: 'Reference levels', value: false });
    function narrow() { return fig.w < 640; }
    function side() { return refs.value ? (narrow() ? 96 : 150) : 0; }
    var U = fig.plane({ x: [-4, 4], y: [0, 1], pad: { t: 16, r: 18, b: 24, l: 44 }, box: function (w, h) { return [0, 0, w, 0.37 * h]; } });
    var E = fig.plane({ x: [0, 1], y: [-0.08, 0.92], pad: { t: 18, r: 18, b: 8, l: 44 }, box: function (w, h) { return [0, 0.37 * h, w - side(), 0.7 * h]; } });
    var D = fig.plane({ x: [0, 1], y: [0, 1], pad: { t: 14, r: 18, b: 26, l: 44 }, box: function (w, h) { return [0, 0.7 * h, w - side(), h]; } });
    var L = fig.plane({ x: [0, 1], y: [-0.4, 0.1], pad: { t: 18, r: 8, b: 26, l: 36 }, box: function (w, h) { return [w - Math.max(side(), 90), 0.37 * h, w, h]; } });
    fig.job(function* () {
      var W = new Float64Array(NB + 1), Q = new Float64Array(NB + 1);
      for (var i = 0; i <= NB; i++) {         // expectations over y = b + z with z standard normal
        var b = Math.exp(LB + i * STEP), sw = 0, sq = 0;
        for (var z = -8; z <= 8.001; z += 0.1) {
          var y = b + z, th = Math.tanh(b * y), v = Math.abs(b * y), lc = v + Math.log1p(Math.exp(-2 * v)) - Math.LN2, g = 0.1 * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), d = y - b * th;
          sw += g * (0.5 * d * d + 0.5 * (y * y + b * b) - lc - 1); sq += g * Math.pow(1 - th * th, 2);
        }
        W[i] = sw; Q[i] = sq;
        if (i % 20 === 19) yield i / NB;
      }
      return { W: W, Q: Q };
    }, { onDone: function (r) { table = r; } });
    function look(T, tau, a) {
      var v = Kit.clamp((Math.log(a / Math.sqrt(2 * tau)) - LB) / STEP, 0, NB - 1e-9), i = Math.floor(v);
      return T[i] + (v - i) * (T[i + 1] - T[i]);
    }
    function entropy(t) { return sep.value ? look(table.W, 1 - t, sep.value) : 0; }
    function rate(t) { var a = sep.value, tau = 1 - t; return a ? Math.pow(a * a / (2 * tau), 2) / (2 * tau) * look(table.Q, tau, a) : 0; }
    function density(x, tau, a) { return (Math.exp(-(x - a) * (x - a) / (4 * tau)) + Math.exp(-(x + a) * (x + a) / (4 * tau))) / (2 * Math.sqrt(4 * Math.PI * tau)); }

    return function draw() {
      var t = time.mapped, tau = 1 - t, a = sep.value, end = 1 - TMIN, nar = narrow(), i;
      // the axis follows the peak part of the way, so that the wide first hill is not lost at the bottom
      var peak = Math.max(density(a, tau, a), density(0, tau, a)), first = Math.max(density(0, 1, a), density(a, 1, a));
      U.view.y1 = 1.18 * Math.max(peak, 1.5 * first); U.update();
      U.grid({ xStep: 1 }); U.axes({ edge: true, xStep: nar ? 2 : 1, xLabel: 'x', yLabel: 'u' });
      U.fillBetween(function (x) { return density(x, tau, a); }, 0, -4, 4, { color: 'blue', alpha: 0.24 });
      U.plot(function (x) { return density(x, 1, a); }, { color: 'muted', width: 1.4, dash: [4, 4] });
      U.plot(function (x) { return density(x, tau, a); }, { color: 'blue', width: 2.8 });
      if (a) for (i = -1; i < 2; i += 2) U.vline(i * a, { color: 'gold', width: 1.2, dash: [3, 4], alpha: 0.8 });

      var tk = [0, 0.25, 0.5, 0.75, 1];
      E.grid({ xTicks: tk, yStep: 0.2 }); E.axes({ edge: true, x: false, yStep: 0.2 });
      E.label('W', 0, 0.92, { anchor: 'sw', color: 'muted', size: 13, dy: -1, id: 'yaxis' });
      E.hline(Math.LN2, { color: 'muted', width: 1.4, dash: [6, 4] });
      E.label('log2', 0.12, Math.LN2, { anchor: 'nw', color: 'muted', size: 13, dy: 2 });
      var top = 1;
      if (table) for (i = 0; i <= 60; i++) top = Math.max(top, 1.12 * rate(CLOCK.to(i / 60)));
      D.view.y1 = top; D.update();
      D.grid({ xTicks: tk, yStep: null }); D.axes({ edge: true, xTicks: tk, yLabel: 'dW', xLabel: 't' });
      if (table) {
        var W = entropy(t), q = rate(t);
        E.plot(entropy, { color: 'violet', width: 1.6, alpha: 0.35, from: 0, to: end });
        E.plot(entropy, { color: 'violet', width: 2.8, from: 0, to: t });
        D.fillBetween(rate, 0, 0, end, { color: 'violet', alpha: 0.12 });
        D.fillBetween(rate, 0, 0, t, { color: 'violet', alpha: 0.3 });
        D.plot(rate, { color: 'violet', width: 2, from: 0, to: end });
        E.vline(t, { color: 'muted', width: 1.2, dash: [4, 4] }); D.vline(t, { color: 'muted', width: 1.2, dash: [4, 4] });
        E.point(t, W, { color: 'violet', r: 6 }); D.point(t, q, { color: 'violet', r: 5 });
        var left = t > 0.5, sg = left ? -1 : 1, al = left ? 'right' : 'left';
        fig.text(Kit.fmt(W, 3), E.X(t) + 11 * sg, E.Y(W) + (W > 0.5 ? 14 : -9), { color: 'violet', size: 12.5, weight: 700, align: al });
        fig.text(Kit.fmt(q, 2), D.X(t) + 11 * sg, Math.max(D.box.t + 10, D.Y(q) - 8), { color: 'violet', size: 12, weight: 600, align: al });
      }
      if (!refs.value) return;
      L.frame({ fill: 'muted', alpha: 0.06 });
      L.grid({ xTicks: [], yStep: 0.1 }); L.axes({ x: false, edge: true, yStep: 0.1, yLabel: 'W' });
      [['r3', 0, 'blue'], ['s3', -0.2345, 'teal'], ['cyl', -0.3069, 'teal', [6, 4]]].forEach(function (e, k) {
        L.hline(e[1], { color: e[2], width: 2.4, dash: e[3] });
        L.label(e[0], 1, e[1], { anchor: k === 2 ? 'ne' : 'se', color: e[2], size: 13, dx: -4, dy: k === 2 ? 2 : -2 });
      });
    };
  }
});
