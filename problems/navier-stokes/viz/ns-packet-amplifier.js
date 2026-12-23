/* A wave packet carried by the strain M = diag(-1, -b, 1 + b). The exact leading-order equations m' = -M^T m and
   v' = -M v + 2 (m.Mv) m / |m|^2 with m(0) = e1, v(0) = e2 give m = e^t e1 and v = e^(bt) e2. Left: a cube with teal
   sheets of constant phase, perpendicular to m and 1/|m| apart, and arrows along v that alternate in sign from sheet to
   sheet; the length of an arrow is proportional to |v|^0.4, so that three decades fit. Blue arrows through the faces
   show the parent strain. Right: |m|, |v|, and |m||v| on a log axis. The plane's y coordinate is log10 of the value. */
Kit.register('ns-packet-amplifier', {
  tex: { m: 'm', v: 'v', am: '|m|', av: '|v|', prod: '|v|\\,|m|', vel: '|v|/k', t: 't', b: 'b', k: 'k', e1: 'x_1', e2: 'x_2', e3: 'x_3' },
  init: function (fig) {
    var fmt = Kit.fmt, TMAX = 3, LN10 = Math.LN10;
    var play = fig.player({ label: 'Time t', min: 0, max: TMAX, duration: 9, reduced: 1 / 3, format: function (v) { return fmt(v, 2); } });
    var bs = fig.slider({ label: 'Strain', tex: 'b', min: -1, max: 1, step: 0.05, value: 1, snap: [-1, 0], marks: [{ at: -1, color: 'violet', title: '2D' }, 0], format: function (v) { return v <= -0.999 ? '−1 (2D)' : fmt(v, 2); } });
    var ks = fig.slider({ label: 'Frequency', tex: 'k', values: [10, 100, 1000], value: 100 });
    var bf = fig.follow(1, { tau: 0.08 });
    var L = fig.plane({ x: [-1, 1], y: [-1, 1], equal: true, pad: 0, box: function (w, h) { return w < 640 ? [0, 0, w, Math.round(h * 0.54)] : [0, 0, Math.round(w * 0.54), h]; } });
    var P = fig.plane({ x: [0, TMAX], y: [-1.6, 3], pad: { t: 14, r: 54, b: 28, l: 46 }, box: function (w, h) { return w < 640 ? [0, Math.round(h * 0.54), w, h] : [Math.round(w * 0.54), 0, w, h]; } });
    // Camera: x1 to the right and away, x2 to the left and away, x3 up.
    var AZ = 38 * Math.PI / 180, EL = 20 * Math.PI / 180, ca = Math.cos(AZ), sa = Math.sin(AZ), ce = Math.cos(EL), se = Math.sin(EL);
    var ox = 0, oy = 0, U = 1;
    function X(a, b) { return ox + U * (a * ca - b * sa); }
    function Y(a, b, c) { return oy - U * (c * ce + (a * sa + b * ca) * se); }
    function seg(a, b, c, d, e, f, st) { fig.line(X(a, b), Y(a, b, c), X(d, e), Y(d, e, f), st); }
    function arr(a, b, c, d, e, f, st) { fig.arrow(X(a, b), Y(a, b, c), X(d, e), Y(d, e, f), st); }
    function val3(n) { if (n === 0) return 4; var k = 0; n = Math.abs(n); while (n % 3 === 0) { n /= 3; k++; } return k; }
    // Parent strain through one pair of faces: inward for a negative rate, outward for a positive one.
    function strain(axis, rate, side) {
      var g = Math.abs(rate), len = 0.2 + 0.26 * Math.min(2, g);
      if (g < 0.03) return;
      var a = 1.08, z = a + len, p = rate > 0 ? a : z, q = rate > 0 ? z : a, A = [0, 0, 0], B = [0, 0, 0];
      A[axis] = side * p; B[axis] = side * q;
      arr(A[0], A[1], A[2], B[0], B[1], B[2], { color: 'blue', width: 3, head: 11, alpha: Math.min(1, g * 4) });
    }
    return function draw() {
      var t = play.mapped, b = bf.to(bs.value).value, k = ks.value, ctx = fig.ctx, narrow = fig.w < 640, i;
      var m = Math.exp(t), v = Math.exp(b * t), box = L.box;
      U = Math.min(box.w / 4.3, box.h / 3.75); ox = (box.l + box.r) / 2; oy = (box.t + box.b) / 2 + 2;

      // Behind the cube: the strain that comes from the far side, then the three far edges.
      strain(1, -b, 1); strain(0, -1, 1);
      if (1 + b < 0.03) fig.circle(X(0, 0), Y(0, 0, 1), 0.1, { fill: 'blue' });
      var edge = { color: 'muted', width: 1.1, alpha: 0.5 }, near = { color: 'muted', width: 1.4 };
      seg(1, 1, -1, 1, 1, 1, edge); seg(-1, 1, -1, 1, 1, -1, edge); seg(1, -1, -1, 1, 1, -1, edge);
      strain(2, 1 + b, -1);

      // Sheets from the far side (x1 = 1) to the near side. Arrow sheets thin out by thirds, which keeps the signs alternating.
      var gap = 0.5 / m, n = Math.floor(0.999 / gap), px = gap * U * ca, fillA = Math.max(0.055, 0.26 * Math.pow(gap / 0.5, 0.55)), len = 0.3 * Math.pow(v, 0.4);
      var hs = 0.94;
      for (i = n; i >= -n; i--) {
        var x = i * gap, env = Math.exp(-0.7 * x * x), sgn = i % 2 === 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(X(x, -hs), Y(x, -hs, -hs)); ctx.lineTo(X(x, hs), Y(x, hs, -hs)); ctx.lineTo(X(x, hs), Y(x, hs, hs)); ctx.lineTo(X(x, -hs), Y(x, -hs, hs)); ctx.closePath();
        ctx.fillStyle = fig.color('teal', fillA * env * (sgn > 0 ? 1.25 : 0.7)); ctx.fill();
        fig.stroke({ color: 'teal', width: px > 9 ? 1.5 : 1, alpha: env * (px > 9 ? 0.85 : 0.5) }); ctx.stroke();
        var room = px * Math.pow(3, val3(i)), aa = Kit.clamp((room - 13) / 14, 0, 1) * env;
        if (aa > 0.03) {
          for (var r = -1; r <= 1; r++) {
            if (narrow && r) continue;
            var c = r * 0.56, l = Math.min(len, 1.25) * sgn;
            arr(x, -l, c, x, l, c, { color: 'teal', width: narrow ? 2 : 2.6, head: narrow ? 7 : 10, alpha: aa });
          }
        }
      }
      // The near edges and the strain in front of them.
      seg(-1, -1, -1, 1, -1, -1, near); seg(-1, -1, -1, -1, 1, -1, near); seg(-1, -1, -1, -1, -1, 1, near);
      seg(-1, -1, 1, 1, -1, 1, near); seg(-1, -1, 1, -1, 1, 1, near); seg(1, -1, 1, 1, 1, 1, edge); seg(-1, 1, 1, 1, 1, 1, edge);
      seg(1, -1, -1, 1, -1, 1, near); seg(-1, 1, -1, -1, 1, 1, near);
      strain(0, -1, -1); strain(1, -b, -1); strain(2, 1 + b, 1);
      // The wave vector along the top front edge.
      var ml = 0.45 + 0.42 * t;
      arr(-1, -1, 1.12, -1 + ml, -1, 1.12, { color: 'violet', width: 3, head: 11 });
      fig.label('m', X(-1 + ml, -1), Y(-1 + ml, -1, 1.12), { anchor: 'sw', color: 'violet', size: narrow ? 14 : 17, dx: 3, dy: -1 });
      var vy = Math.min(1.25, len);
      fig.label('v', X(-1, 1) - 8, Y(-1, 1, 0.42), { anchor: 'e', color: 'teal', size: narrow ? 14 : 17 });

      // The log plot: the whole course faint, the part up to t strong.
      P.view.y1 = narrow ? 3.1 : 2.95; P.update();
      P.grid({ xStep: 1, yStep: 1 });
      P.axes({ edge: true, xStep: 1, yStep: 1, xLabel: 't', yFormat: function (y) { return y === 0 ? '1' : fmt.pow10(Math.round(y)); } });
      P.hline(0, { color: 'muted', width: 1, alpha: 0.6 });
      var S = [[1, 'violet', 'am', 2, [2, 4]], [b, 'teal', 'av', 2.2, [9, 4]], [1 + b, 'red', 'prod', 3.4, []]], ends = [];
      S.forEach(function (q) {
        var g = q[0] / LN10;
        P.segment(0, 0, TMAX, g * TMAX, { color: q[1], width: 1.3, alpha: 0.35 });
        P.segment(0, 0, t, g * t, { color: q[1], width: q[3], dash: q[4] });
        ends.push({ y: P.Y(g * TMAX), q: q });
      });
      S.forEach(function (q) { P.point(t, q[0] / LN10 * t, { color: q[1], r: q[2] === 'prod' ? 6 : 4.5 }); });
      ends.sort(function (a, c) { return a.y - c.y; });
      var gapY = narrow ? 14 : 19;
      for (i = 1; i < 3; i++) if (ends[i].y < ends[i - 1].y + gapY) ends[i].y = ends[i - 1].y + gapY;
      ends.forEach(function (e) { fig.label(e.q[2], P.box.r + 5, e.y, { anchor: 'w', color: e.q[1], size: narrow ? 11.5 : 13.5 }); });
      fig.panel([[{ tex: 'vel' }, fmt.sig(v / k), 'teal'], [{ tex: 'prod' }, fmt.sig(v * m), 'red']], narrow ? { x: 6, y: 6 } : { plane: P, at: 'nw' });
    };
  }
});
