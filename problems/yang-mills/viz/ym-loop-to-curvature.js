/* The holonomy of a shrinking square divided by its area, for A1 = 0.7 X - 0.4 x2 Z and A2 = 0.6 Y + 0.3 x1 Z in SU(2).
   With X, Y, Z = -i/2 times the Pauli matrices, a unit quaternion q is q0 + 2(q1 X + q2 Y + q3 Z), so (U - I)/a^2 has
   components 2 q_i / a^2. They settle on F12 = (0.3 + 0.4) Z + 0.42 [X, Y] = 1.12 Z. */
Kit.register('ym-loop-to-curvature', {
  tex: { a: 'a', plaq: 'U_{\\plaq}', X: 'X', Y: 'Y', Z: 'Z', F: 'F_{12}', d: '\\partial_1A_2-\\partial_2A_1', c: '[A_1,A_2]',
    v: '(U_{\\plaq}-I)/a^2', err: '\\lVert U_{\\plaq}-I-a^2F_{12}\\rVert', a3: 'a^3', a2: 'a^2' },
  init: function (fig) {
    var AMIN = 0.02, D = 0.7, C = 0.42, S = Math.sqrt(0.5), side = 0.6;
    function mul(a, b) {
      return [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
        a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
    }
    function exp(x, y, z) { var n = Math.hypot(x, y, z), k = n < 1e-12 ? 0.5 : Math.sin(n / 2) / n; return [Math.cos(n / 2), k * x, k * y, k * z]; }
    function loop(a) {
      var u1 = exp(0.7 * a, 0, 0), u2 = exp(0, 0.6 * a, 0.3 * a * a), u3 = exp(-0.7 * a, 0, 0.4 * a * a), u4 = exp(0, -0.6 * a, 0);
      return mul(mul(u1, u2), mul(u3, u4));
    }
    /* Operator norm of U - I - a^2 f Z. */
    function error(a, f) {
      var q = loop(a);
      return Math.sqrt(2 * (1 - q[0]) + q[3] * -a * a * f + a * a * a * a * f * f / 4);
    }
    var N = 60, as = [], full = [], bare = [];
    for (var i = 0; i <= N; i++) {
      var a0 = AMIN * Math.pow(1 / AMIN, i / N);
      as.push(a0); full.push(error(a0, D + C)); bare.push(error(a0, D));
    }
    var fit = Math.log(error(0.1, D + C) / error(0.02, D + C)) / Math.log(5), z1 = 2 * loop(0.1)[3] / 0.01;
    if (Math.abs(fit - 3) > 0.05 || Math.abs(z1 - 1.1174) > 1e-4) console.error('ym-loop-to-curvature: startup check failed', fit, z1);

    var comm = fig.toggle({ label: 'Include the commutator', value: true });
    var on = fig.tween(1), shown = true;
    fig.onReset = function () { side = 0.6; shown = true; on.set(1); };

    function cols(w, h) {
      return w < 620 ? { loop: [8, 26, w * 0.35, h - 26], vec: [w * 0.35, 10, w * 0.56, h - 16], plot: [w * 0.56, 0, w, h] }
        : { loop: [24, 30, w * 0.36, h - 34], vec: [w * 0.37, 14, w * 0.6, h - 20], plot: [w * 0.61, 0, w, h] };
    }
    var L = fig.plane({ x: [0, 1.06], y: [0, 1.06], equal: true, pad: 6, box: function (w, h) { return cols(w, h).loop; } });
    var P = fig.plane({ x: [0.016, 1.25], y: [1e-6, 1.5], xLog: true, yLog: true, pad: { t: 34, r: 14, b: 40, l: 46 }, box: function (w, h) { return cols(w, h).plot; } });
    var corner = fig.drag({ plane: L, x: side, y: side, r: 7, color: 'gold', constrain: function (x, y) {
      side = Kit.clamp((x + y) / 2, AMIN, 1); return [side, side];
    } });
    var bead = fig.drag({ plane: P, x: side, y: 1, r: 7, color: 'gold', constrain: function (x) {
      side = Kit.clamp(x, AMIN, 1); return [side, error(side, comm.value ? D + C : D)];
    } });

    // the field of small frames: each is turned by the transport from the origin along the straight segment
    var M = 6, field = [], AZ = 35 * Math.PI / 180, EL = 25 * Math.PI / 180;
    function proj(v) {
      return [-Math.sin(AZ) * v[0] + Math.cos(AZ) * v[1], -Math.sin(EL) * (Math.cos(AZ) * v[0] + Math.sin(AZ) * v[1]) + Math.cos(EL) * v[2]];
    }
    for (var j = 0; j < M; j++) for (i = 0; i < M; i++) {
      var x1 = i / (M - 1), x2 = j / (M - 1), q = exp(0.7 * x1, 0.6 * x2, -0.4 * x2 * x1 / 2 + 0.3 * x1 * x2 / 2), legs = [];
      for (var k = 0; k < 3; k++) {
        var p = mul(mul(q, [0, k === 0 ? 1 : 0, k === 1 ? 1 : 0, k === 2 ? 1 : 0]), [q[0], -q[1], -q[2], -q[3]]);
        legs.push(proj([p[1], p[2], p[3]]));
      }
      field.push({ x: x1, y: x2, legs: legs });
    }

    return function draw() {
      var w = fig.w, h = fig.h, small = w < 620, a = side, c = fig.ctx, i, k;
      if (comm.value !== shown) { shown = comm.value; on.to(shown ? 1 : 0, 600, 'inOutCubic'); }
      var f = on.value, target = D + C * f, q = loop(a), v = [2 * q[1] / (a * a), 2 * q[2] / (a * a), 2 * q[3] / (a * a)];
      corner.x = corner.y = a; bead.x = a; bead.y = error(a, target);

      // left: the square in its field of frames
      var e = L.sx * (small ? 0.07 : 0.075), x0 = L.X(0), y0 = L.Y(0), x1 = L.X(a), y1 = L.Y(a);
      for (k = 0; k < 3; k++) {
        fig.stroke({ color: 'gold', width: 1.2, alpha: [0.5, 0.36, 0.26][k] }); c.beginPath();
        for (i = 0; i < field.length; i++) {
          var n = field[i], X = L.X(n.x), Y = L.Y(n.y);
          c.moveTo(X, Y); c.lineTo(X + e * n.legs[k][0], Y - e * n.legs[k][1]);
        }
        c.stroke();
      }
      for (i = 0; i < field.length; i++) fig.circle(L.X(field[i].x), L.Y(field[i].y), 1.6, { fill: 'muted' });
      c.fillStyle = fig.color('gold', 0.18); c.fillRect(x0, y1, x1 - x0, y0 - y1);
      fig.stroke({ color: 'gold', width: 3 }); c.strokeRect(x0, y1, x1 - x0, y0 - y1);
      if (x1 - x0 > 46) {
        fig.arrow((x0 + x1) / 2 - 6, y0, (x0 + x1) / 2 + 7, y0, { color: 'gold', width: 3, head: 10 });
        fig.arrow(x1, (y0 + y1) / 2 + 6, x1, (y0 + y1) / 2 - 7, { color: 'gold', width: 3, head: 10 });
        fig.arrow((x0 + x1) / 2 + 6, y1, (x0 + x1) / 2 - 7, y1, { color: 'gold', width: 3, head: 10 });
        fig.arrow(x0, (y0 + y1) / 2 - 6, x0, (y0 + y1) / 2 + 7, { color: 'gold', width: 3, head: 10 });
        fig.label('plaq', (x0 + x1) / 2, (y0 + y1) / 2, { anchor: 'c', color: 'gold', size: small ? 13 : 18 });
      }
      var yb = y0 + (small ? 16 : 20);
      fig.mathText([{ tex: 'a' }, ' = ' + Kit.fmt(a, a < 0.1 ? 3 : 2)], x0, yb, { size: small ? 12 : 13, weight: 600, color: 'gold' });

      // middle: the Lie algebra as space, with the target built from its two parts
      var B = cols(w, h).vec, bw = B[2] - B[0], ox = B[0] + bw * (small ? 0.5 : 0.52), oy = B[3] - (small ? 48 : 78), u = (oy - B[1] - (small ? 34 : 52)) / (1.2 * Math.cos(EL));
      function at(x, y, z) { var r = proj([x, y, z]); return [ox + u * r[0], oy - u * r[1]]; }
      [[1, 0, 0, 'X', 'ne'], [0, 1, 0, 'Y', 'nw'], [0, 0, 1.24, 'Z', 's']].forEach(function (s) {
        var m = s[3] === 'Z' ? 1 : small ? 0.3 : 0.42, t = at(s[0] * m, s[1] * m, s[2]);
        fig.arrow(ox, oy, t[0], t[1], { color: 'muted', width: 1.2, head: 6, alpha: 0.7 });
        fig.label(s[3], t[0], t[1] + (s[3] === 'Z' ? -2 : 1), { anchor: s[4], color: 'muted', size: small ? 11.5 : 14 });
      });
      var mid = at(0, 0, D), tip = at(0, 0, target), end = at(v[0], v[1], v[2]), wide = small ? 9 : 14;
      fig.line(ox, oy, mid[0], mid[1], { color: 'blue', width: wide, alpha: 0.32 });
      fig.line(ox - wide / 2, mid[1], ox + wide / 2, mid[1], { color: 'blue', width: 2 });
      if (f > 0.01) {
        fig.line(mid[0], mid[1] - 1, tip[0], tip[1], { color: 'fg', width: wide, alpha: 0.22 * f });
        fig.line(ox - wide / 2, tip[1], ox + wide / 2, tip[1], { color: 'fg', width: 2, alpha: f });
      }
      var gap = Math.hypot(end[0] - tip[0], end[1] - tip[1]);
      if (gap > 2) fig.line(end[0], end[1], tip[0], tip[1], { color: 'red', width: 2, dash: [3, 3] });
      fig.arrow(ox, oy, end[0], end[1], { color: 'gold', width: 3.2, head: small ? 9 : 12 });
      if (!small) {
        fig.label('d', ox + wide / 2 + 7, (oy + mid[1]) / 2, { anchor: 'w', color: 'blue', size: 13 });
        if (f > 0.02) fig.label('c', ox + wide / 2 + 7, (mid[1] + at(0, 0, D + C)[1]) / 2 + 4, { anchor: 'w', color: 'fg', size: 13, alpha: f });
      }
      if (small) {
        // on a phone the name sits at the arrow's tip, above the field of frames and clear of the axis letters
        var roof = Math.min.apply(null, field.map(function (n) { return L.Y(n.y); })) - e - 4;
        fig.label('v', Math.min(end[0], ox - wide), Math.min(end[1] - 4, roof), { anchor: 'se', color: 'gold', size: 11 });
      } else fig.label('v', ox, B[3] - 22, { anchor: 's', color: 'gold', size: 15 });

      // right: the error, with the power of a that each target leaves behind
      P.grid({ xTicks: [0.02, 0.1, 1], yTicks: [1e-6, 1e-4, 1e-2, 1] });
      P.axes({ edge: true, xTicks: [[0.02, '0.02'], [0.1, '0.1'], [1, '1']], yTicks: [1e-6, 1e-4, 1e-2, 1].map(function (t) { return [t, t === 1 ? '1' : Kit.fmt.sci(t)]; }) });
      fig.label('err', P.box.l + 2, P.box.t - 8, { anchor: 'sw', color: 'red', size: small ? 11 : 14 });
      fig.label('a', (P.box.l + P.box.r) / 2, P.box.b + 24, { anchor: 'c', color: 'muted', size: 14 });
      P.path(as, bare, { color: 'red', width: Kit.lerp(2.8, 1.4, f), dash: [7, 5], alpha: Kit.lerp(1, 0.6, f) });
      P.path(as, full, { color: 'gold', width: Kit.lerp(1.4, 2.8, f), alpha: Kit.lerp(0.4, 1, f) });
      P.label('a3', 0.075, error(0.075, D + C), { anchor: 'nw', dx: 6, dy: 4, color: 'gold', size: small ? 13 : 16, alpha: Kit.lerp(0.5, 1, f) });
      P.label('a2', 0.06, error(0.06, D), { anchor: 'se', dx: -4, dy: -4, color: 'red', size: small ? 13 : 16, alpha: Kit.lerp(1, 0.8, f) });
      fig.line(P.X(a), P.Y(bead.y), P.X(a), P.box.b, { color: 'gold', width: 1, dash: [2, 4], alpha: 0.6 });
    };
  }
});
