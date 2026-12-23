/* The group law on y^2 = x^3 - 16x + 16: the line through P and Q meets the curve again at R, and the mirror image
   of R is P+Q. Snapped points are integers, so slopes and sums are computed as exact fractions. */
Kit.register('bsd-chord-tangent-lab', {
  tex: { P: 'P', Q: 'Q', PQ: 'P=Q', R: 'R', S: 'P+Q', D: '2P', T: '3P', F: '4P', O: 'O', lam: '\\lambda', x: 'x', y: 'y' },
  init: function (fig) {
    var clamp = Kit.clamp, ease = Kit.ease.inOutCubic;
    var RAT = [[0, 4], [0, -4], [4, 4], [4, -4], [-4, 4], [-4, -4], [8, 20], [8, -20], [1, 1], [1, -1]];
    function f(x) { return x * x * x - 16 * x + 16; }
    /* The three real roots, by the cosine formula: the oval lies over [E1, E2], the open branch over [E3, inf). */
    var m = 2 * Math.sqrt(16 / 3), ph = Math.acos(clamp(-24 / 16 * Math.sqrt(3 / 16), -1, 1)) / 3;
    var E3 = m * Math.cos(ph), E1 = m * Math.cos(ph + 2 * Math.PI / 3), E2 = m * Math.cos(ph - 2 * Math.PI / 3);
    /* Both pieces by a parameter that is smooth through y = 0. */
    function oval(t, o) { var x = (E1 + E2) / 2 - (E2 - E1) / 2 * Math.cos(t); o[0] = x; o[1] = (t > Math.PI ? -1 : 1) * Math.sqrt(Math.max(0, f(x))); }
    function branch(t, o) { var x = E3 + t * t; o[0] = x; o[1] = (t < 0 ? -1 : 1) * Math.sqrt(Math.max(0, f(x))); }
    var NO = 160, NB = 240, TB = 2.9, ox = [], oy = [], bx = [], by = [], tmp = [0, 0], i;
    for (i = 0; i <= NO; i++) { oval(2 * Math.PI * i / NO, tmp); ox.push(tmp[0]); oy.push(tmp[1]); }
    for (i = 0; i <= NB; i++) { branch(-TB + 2 * TB * i / NB, tmp); bx.push(tmp[0]); by.push(tmp[1]); }

    var A = fig.plane({ x: [-6, 10], y: [-24, 24], pad: { t: 24, r: 24, b: 24, l: 24 } });
    var run = fig.tween(1), step = 0, any;
    function dist(x, y, wx, wy) { return Math.hypot((x - wx) * A.sx, (y - wy) * A.sy); }
    function onto(x, y) {                      // the nearest curve point on screen, or a rational point close to it
      var d, best = Infinity, fn = oval, t0 = 0, h = 0, k, s;
      for (k = 0; k <= NO; k++) { d = dist(ox[k], oy[k], x, y); if (d < best) { best = d; fn = oval; h = 2 * Math.PI / NO; t0 = k * h; } }
      for (k = 0; k <= NB; k++) { d = dist(bx[k], by[k], x, y); if (d < best) { best = d; fn = branch; h = 2 * TB / NB; t0 = -TB + k * h; } }
      for (k = 0; k < 14; k++) {
        h /= 2;
        for (s = -1; s <= 1; s += 2) { fn(t0 + s * h, tmp); d = dist(tmp[0], tmp[1], x, y); if (d < best) { best = d; t0 += s * h; break; } }
      }
      fn(t0, tmp);
      if (tmp[1] > 24 || tmp[1] < -24) branch((tmp[1] > 0 ? 1 : -1) * 2.42, tmp);
      if (!any || !any.value) for (k = 0; k < RAT.length; k++) if (dist(RAT[k][0], RAT[k][1], tmp[0], tmp[1]) < 20) return RAT[k].slice();
      return [tmp[0], tmp[1]];
    }
    function moved() { step = 0; run.set(1); }
    var P = fig.drag({ plane: A, x: 0, y: 4, color: 'gold', r: 8, constrain: onto, onDrag: moved });
    var Q = fig.drag({ plane: A, x: 4, y: 4, color: 'gold', r: 8, constrain: onto, onDrag: moved });
    var CHAIN = [null, [0, 4], [4, 4], [-4, -4]];
    fig.button({ label: 'Next multiple', onClick: function () {
      var k = step % 3 + 1;
      P.x = 0; P.y = 4; Q.x = CHAIN[k][0]; Q.y = CHAIN[k][1];
      step = k; run.set(0); run.to(1, 1500, 'linear');
    } });
    any = fig.toggle({ label: 'Any real points', value: false, onInput: function (v) {
      if (!v) [P, Q].forEach(function (h) {
        var b = null, d = Infinity;
        RAT.forEach(function (r) { var e = dist(r[0], r[1], h.x, h.y); if (e < d) { d = e; b = r; } });
        h.x = b[0]; h.y = b[1];
      });
      moved();
    } });
    fig.onReset = function () { step = 0; run.set(1); };

    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
    function frac(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return Kit.fmt(n, { digits: 0 }) + (d === 1 ? '' : '/' + Kit.fmt(d, { digits: 0 })); }
    function rational(h) { return Number.isInteger(h.x) && Number.isInteger(h.y); }
    var g = {};
    function law() {
      var px = P.x, py = P.y, qx = Q.x, qy = Q.y, n, d;
      g.same = Math.abs(px - qx) < 1e-9 && Math.abs(py - qy) < 1e-9;
      g.exact = rational(P) && rational(Q);
      if (g.same) { n = 3 * px * px - 16; d = 2 * py; } else { n = qy - py; d = qx - px; }
      g.inf = Math.abs(d) < 1e-7;
      if (g.inf) return;
      var l = n / d;
      g.l = l; g.x = l * l - px - qx; g.y = l * (px - g.x) - py;
      if (g.exact) {
        var D = d * d, xn = n * n - (px + qx) * D;
        g.ls = frac(n, d); g.xs = frac(xn, D); g.ys = frac(n * (px * D - xn) - py * D * d, D * d);
      } else { g.ls = Kit.fmt(l, 2); g.xs = Kit.fmt(g.x, 2); g.ys = Kit.fmt(g.y, 2); }
    }
    function name(key, x, y, a, id) {          // outside the curve: right of the branch, above or below the oval
      var right = x > 3, up = y >= 0, X = A.X(x), Y = A.Y(y);
      if (right && Math.abs(y) * A.sy < 24) fig.label(key, X - 10, Y + (up ? -15 : 15), { anchor: 'e', color: 'gold', size: 16, alpha: a, id: id });   // near the tip two labels would meet inside
      else if (right) fig.label(key, X + 13, Y + (up ? 14 : -14), { anchor: 'w', color: 'gold', size: 16, alpha: a, id: id });
      else fig.label(key, X + (Math.abs(x) < 0.5 ? 15 : 0), Y + (up ? -13 : 13), { anchor: up ? 's' : 'n', color: 'gold', size: 16, alpha: a, id: id });
    }

    return function draw() {
      law();
      var u = run.value, chord = ease(clamp(u / 0.5, 0, 1)), lit = clamp((u - 0.45) / 0.12, 0, 1), flip = ease(clamp((u - 0.55) / 0.4, 0, 1)), b = A.box;
      A.grid({ xStep: 2, yStep: 8 });
      A.axes({ xLabel: 'x', yLabel: 'y', xStep: fig.w < 560 ? 4 : 2, yStep: 8 });
      A.path(ox, oy, { color: 'fg', width: 9, alpha: 0.1, close: true });
      A.path(bx, by, { color: 'fg', width: 9, alpha: 0.1 });
      A.path(ox, oy, { color: 'fg', width: 3, close: true });
      A.path(bx, by, { color: 'fg', width: 3 });
      if (g.inf) {
        A.segment(P.x, P.y, P.x, P.y + (24 - P.y) * chord, { color: 'muted', width: 2.2 });
        A.segment(P.x, P.y, P.x, P.y + (-24 - P.y) * chord, { color: 'muted', width: 2.2 });
        var X = A.X(P.x);
        fig.arrow(X, b.t + 26, X, b.t + 2, { color: 'muted', width: 2.2, head: 10 });
        fig.label('O', X + 12, b.t + 10, { anchor: 'w', color: 'gold', size: 17, alpha: lit });
      } else {
        /* The line grows from P in the direction of Q, and backward past P at the same time. */
        var y0 = P.y + g.l * (-6 - P.x), y1 = P.y + g.l * (10 - P.x);
        A.segment(P.x, P.y, P.x + (10 - P.x) * chord, P.y + (y1 - P.y) * chord, { color: 'muted', width: 1.4, alpha: 0.55 });
        A.segment(P.x, P.y, P.x + (-6 - P.x) * chord, P.y + (y0 - P.y) * chord, { color: 'muted', width: 1.4, alpha: 0.55 });
        var lo = Math.min(P.x, Q.x, g.x), hi = Math.max(P.x, Q.x, g.x);
        lo = P.x + (lo - P.x) * chord; hi = P.x + (hi - P.x) * chord;
        A.segment(lo, P.y + g.l * (lo - P.x), hi, P.y + g.l * (hi - P.x), { color: 'muted', width: 3 });
        var seen = g.x > -6 && g.x < 10 && Math.abs(g.y) < 24;
        if (lit > 0) {
          A.segment(g.x, -g.y, g.x, -g.y + 2 * g.y * flip, { color: 'muted', width: 2, dash: [2, 6] });
          if (seen) {
            var RX = A.X(g.x), RY = A.Y(-g.y), clash = dist(g.x, -g.y, P.x, P.y) < 16 || dist(g.x, -g.y, Q.x, Q.y) < 16;
            fig.circle(RX, RY, clash ? 13 : 6.5, { fill: clash ? false : 'stage', ring: 'gold', ringWidth: 2.2, alpha: lit });
            if (!clash) name('R', g.x, -g.y, 0.8 * lit);
          }
          if (seen && flip > 0) {
            var SX = A.X(g.x), SY = A.Y(-g.y + 2 * g.y * flip);
            fig.circle(SX, SY, 18, { fill: 'gold', alpha: 0.16 * flip });
            fig.circle(SX, SY, 9, { fill: 'gold', ring: 'stage', ringWidth: 2, alpha: flip });
            if (flip > 0.9 && dist(g.x, g.y, P.x, P.y) > 16 && dist(g.x, g.y, Q.x, Q.y) > 16) name(step ? ['', 'D', 'T', 'F'][step] : 'S', g.x, g.y, 1);
          }
        }
      }
      var close = !g.same && dist(P.x, P.y, Q.x, Q.y) < 26;
      if (g.same) name(step ? 'P' : 'PQ', P.x, P.y, 1);
      else { name('P', P.x, P.y, 1); if (!close) name(step === 2 ? 'D' : step === 3 ? 'T' : 'Q', Q.x, Q.y, 1); }
      var sum = step ? ['', 'D', 'T', 'F'][step] : 'S';
      fig.occRect(A.X(E1), A.Y(8), A.X(E2) - A.X(E1), A.Y(-8) - A.Y(8));
      var pt = g.inf ? 'O' : '(' + g.xs + ', ' + g.ys + ')', sm = fig.w < 560;
      // on a phone the top left corner holds a tick label, so the readout goes under the oval, right of the axis
      fig.panel([[{ tex: 'lam' }, g.inf ? '∞' : g.ls, 'muted'], [{ tex: sum }, pt, 'gold']], sm ? { plane: A, x: A.X(0) + 5, y: b.b - 42, id: 'law' + pt.length } : { plane: A, at: 'nw', margin: 0, id: 'law' });
    };
  }
});
