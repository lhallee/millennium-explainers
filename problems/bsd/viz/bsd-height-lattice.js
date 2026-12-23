/* The points of E(Q) modulo torsion as a lattice with the height pairing as its dot product, and the number of them in
   a growing disc. Gram matrices: canonical heights to 8 digits, <P,P> = 2h(P), curves of conductor 37, 389, 5077. */
Kit.register('bsd-height-lattice', {
  tex: { B: 'B', count: '\\#\\{\\langle P,P\\rangle\\le B\\}', s1: '\\tfrac12', s2: '1', s3: '\\tfrac32', v1: 'P_1', v2: 'P_2', v3: 'P_3', root: '\\sqrt B', r: 'r', one: '1' },
  init: function (fig) {
    var GRAM = [null, [[0.051111408]], [[0.32700077, -0.2684781], [-0.2684781, 0.68666708]],
      [[0.66820517, 0.033338008, -0.2365919], [0.033338008, 0.76704336, -0.27643429], [-0.2365919, -0.27643429, 0.99090633]]];
    var BMAX = 16, EDGE = 21, fmt = Kit.fmt;
    /* Cholesky: v_i . v_j = G_ij. Then every point with squared length up to EDGE, sorted by length. */
    function build(r) {
      var G = GRAM[r], V = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], i, j, k, det = 1;
      for (i = 0; i < r; i++) for (j = 0; j <= i; j++) {
        var s = G[i][j]; for (k = 0; k < j; k++) s -= V[i][k] * V[j][k];
        if (i === j) { V[i][i] = Math.sqrt(s); det *= s; } else V[i][j] = s / V[j][j];
      }
      var R = Math.sqrt(EDGE), out = [], n3 = r > 2 ? Math.floor(R / V[2][2]) : 0;
      for (var c = -n3; c <= n3; c++) {
        var y0 = c * V[2][1], n2 = r > 1 ? Math.ceil((R + Math.abs(y0)) / V[1][1]) : 0;
        for (var b = -n2; b <= n2; b++) {
          var x0 = c * V[2][0] + b * V[1][0], y = y0 + b * V[1][1], z = c * V[2][2], rest = EDGE - y * y - z * z;
          if (rest < 0) continue;
          var w = Math.sqrt(rest), a0 = Math.ceil((-w - x0) / V[0][0]), a1 = Math.floor((w - x0) / V[0][0]);
          for (var a = a0; a <= a1; a++) { var x = x0 + a * V[0][0]; out.push([x, y, z, x * x + y * y + z * z]); }
        }
      }
      out.sort(function (p, q) { return p[3] - q[3]; });
      var xs = [], ys = [];                   // jumps of the count after the zero point
      for (i = 1; i < out.length; i++) { xs.push(out[i][3]); ys.push(i + 1); }
      var c0 = [0, 2, Math.PI, 4 * Math.PI / 3][r] / Math.sqrt(det);
      return { V: V, pts: out, norms: out.map(function (p) { return p[3]; }), xs: xs, ys: ys, c: c0 };
    }
    var data = [null, null, build(2), null];
    fig.job(function* () { data[1] = build(1); yield; data[3] = build(3); }, {});
    var rank = fig.select({ label: 'Rank', options: [['1', '1'], ['2', '2'], ['3', '3']], value: '2', onInput: function () { grow.set(0); grow.to(1, 800); } });
    var grow = fig.tween(1);
    var B = fig.player({ label: 'Squared radius B', min: 0.1, max: BMAX, scale: 'log', duration: 7, autoplay: false, value: Math.log(60) / Math.log(160),
      format: function (v) { return fmt(v, v < 1 ? 2 : 1); } });
    var az = 0.6, el = 0.42, held = false;
    function split(w) { return w < 560 ? 0.5 * w : 0.54 * w; }
    var L = fig.plane({ x: [-4.35, 4.35], y: [-4.35, 4.35], equal: true, pad: { t: 10, r: 8, b: 10, l: 10 }, box: function (w, h) { return [0, 0, split(w), h]; } });
    L.panZoom = true;                          // set after creation: a drag turns the rank 3 lattice, without zoom buttons
    L.pan = function (dx, dy) { if (rank.value !== '3') return; held = true; az += 0.008 * dx; el = Kit.clamp(el + 0.008 * dy, -1.4, 1.4); };
    L.zoom = function () {};
    var C = fig.plane({ x: [0.1, 20], y: [1, 1500], xLog: true, yLog: true, pad: { t: 30, r: 24, b: 34, l: 46 }, box: function (w, h) { return [split(w), 0, w, h]; } });
    fig.probe({ plane: C, crosshair: 'x', color: 'gold', snap: function (x) { var d = data[+rank.value]; x = Math.min(x, BMAX); return d ? [x, Kit.upperBound(d.norms, x)] : null; },
      rows: function (x, y) { return [[{ tex: 'B' }, fmt(x, 2)], ['points', fmt(y), 'gold']]; } });
    fig.onReset = function () { az = 0.6; el = 0.42; held = false; grow.set(1); };

    return function draw() {
      var r = +rank.value, d = data[r], b = B.mapped, ctx = fig.ctx;
      fig.animate(r === 3 && !held);
      if (r === 3 && !held && !Kit.reducedMotion) az += 0.16 * fig.dt;
      C.grid(); C.axes({ edge: true, xLabel: 'B' });
      fig.label('count', C.box.l + 6, C.box.t - 14, { anchor: 'w', color: 'gold', size: 13 });
      if (!d) return;
      var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el), s = L.sx, X0 = L.X(0), Y0 = L.Y(0), g = grow.value, R = Math.sqrt(b);
      function px(p, o) {                      // screen x, y, and depth; ranks 1 and 2 lie flat
        if (r < 3) { o[0] = X0 + s * p[0]; o[1] = Y0 - s * p[1]; o[2] = 0; return; }
        var u = ca * p[0] - sa * p[1], v = sa * p[0] + ca * p[1];
        o[0] = X0 + s * u; o[1] = Y0 - s * (ce * p[2] - se * v); o[2] = -(ce * v + se * p[2]);
      }
      var o = [0, 0, 0], q = [0, 0, 0], V = d.V, i, n = Kit.upperBound(d.norms, b);
      fig.circle(X0, Y0, s * R, { fill: 'muted', alpha: 0.1 });
      fig.circle(X0, Y0, s * R, { fill: false, ring: 'muted', ringWidth: 1.6 });
      if (r === 3) {                           // the equator turns the disc into a ball
        ctx.save(); ctx.strokeStyle = fig.color('muted', 0.5); ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.ellipse(X0, Y0, s * R, s * R * Math.abs(se), 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      }
      if (r === 1) fig.line(L.box.l, Y0, L.box.r, Y0, { color: 'muted', width: 1, alpha: 0.6 });
      if (r === 2) {
        var ux = X0 + s * V[0][0], uy = Y0 - s * V[0][1], wx = X0 + s * V[1][0], wy = Y0 - s * V[1][1];
        ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(ux, uy); ctx.lineTo(ux + wx - X0, uy + wy - Y0); ctx.lineTo(wx, wy); ctx.closePath();
        ctx.fillStyle = fig.color('gold', 0.28); ctx.fill(); ctx.strokeStyle = fig.color('gold', 0.7); ctx.lineWidth = 1.2; ctx.setLineDash([]); ctx.stroke();
      }
      if (r === 3) {                           // the fundamental cell, twelve edges
        for (i = 0; i < 8; i++) for (var k = 0; k < 3; k++) if (!(i >> k & 1)) {
          var A = [0, 0, 0], D = [0, 0, 0];
          for (var m = 0; m < 3; m++) for (var t = 0; t < 3; t++) { if (i >> m & 1) A[t] += V[m][t]; if ((i | 1 << k) >> m & 1) D[t] += V[m][t]; }
          px(A, o); px(D, q); fig.line(o[0], o[1], q[0], q[1], { color: 'gold', width: 1.3, alpha: 0.7 });
        }
      }
      /* Far points first in rank 3; the points outside the disc are muted and small. */
      var small = fig.w < 560, base = (r === 1 ? 3.6 : r === 2 ? 4 : 3) * (small ? 0.68 : 1) * (0.4 + 0.6 * g), T = 2 * Math.PI, N = d.pts.length, rad;
      ctx.fillStyle = fig.color('muted', r === 3 ? 0.22 : 0.5); ctx.beginPath();
      for (i = n; i < N; i++) {
        px(d.pts[i], o);
        if (o[0] < 4 || o[0] > L.box.r || o[1] < 4 || o[1] > fig.h - 4) continue;
        rad = 0.55 * base;
        if (r === 3) ctx.rect(o[0] - rad, o[1] - rad, 2 * rad, 2 * rad); else { ctx.moveTo(o[0] + rad, o[1]); ctx.arc(o[0], o[1], rad, 0, T); }
      }
      ctx.fill();
      if (r < 3) {
        ctx.fillStyle = fig.color('gold', 0.16); ctx.beginPath();
        for (i = 0; i < n; i++) { px(d.pts[i], o); ctx.moveTo(o[0] + 2.2 * base, o[1]); ctx.arc(o[0], o[1], 2.2 * base, 0, T); }
        ctx.fill();
        ctx.fillStyle = fig.c.gold; ctx.beginPath();
        for (i = 0; i < n; i++) { px(d.pts[i], o); ctx.moveTo(o[0] + base, o[1]); ctx.arc(o[0], o[1], base, 0, T); }
        ctx.fill();
      } else {
        for (var band = 0; band < 6; band++) { // six depth bands, each one path
          var zlo = -1 + band / 3; ctx.beginPath(); rad = base * (0.55 + 0.13 * band);
          for (i = 0; i < n; i++) { px(d.pts[i], o); var zz = Kit.clamp(o[2] / R, -0.999, 0.999); if (zz >= zlo && zz < zlo + 1 / 3) { ctx.moveTo(o[0] + rad, o[1]); ctx.arc(o[0], o[1], rad, 0, T); } }
          ctx.fillStyle = fig.color('gold', 0.3 + 0.14 * band); ctx.fill();
        }
      }
      for (i = 0; i < r; i++) {
        px(V[i], o); fig.arrow(X0, Y0, o[0], o[1], { color: 'fg', width: 2, head: r === 1 ? 5 : 8 });
        var len = Math.hypot(o[0] - X0, o[1] - Y0) || 1;
        if (r === 1) fig.label('v1', o[0], o[1] - 12, { anchor: 's', size: 14, color: 'fg' });
        else {                                 // on a small backing, so the label stays legible over the points
          var vx = o[0] + 14 * (o[0] - X0) / len, vy = o[1] + 14 * (o[1] - Y0) / len;
          fig.circle(vx, vy, small ? 8 : 10, { fill: 'stage', alpha: 0.82 });
          fig.label('v' + (i + 1), vx, vy, { anchor: 'c', size: small ? 12 : 14, color: 'fg' });
        }
      }
      var rx = X0 + s * R * Math.SQRT1_2, ry = Y0 + s * R * Math.SQRT1_2;
      if (s * R > 40 && !small) fig.label('root', rx + 5, ry + 3, { anchor: 'nw', color: 'muted', size: 14 });

      var gl = function (x) { return d.c * Math.pow(x, r / 2); };
      C.plot(gl, { color: 'violet', width: 2, dash: [7, 5] });
      C.stairs(d.xs, d.ys, { y0: 1, from: 0.1, to: BMAX, color: 'gold', width: 1.4, alpha: 0.35 });
      C.stairs(d.xs, d.ys, { y0: 1, from: 0.1, to: b, color: 'gold', width: 7, alpha: 0.15 });
      C.stairs(d.xs, d.ys, { y0: 1, from: 0.1, to: b, color: 'gold', width: 2.6 });
      C.point(b, n, { color: 'gold', r: 6 });
      fig.text(fmt(n), C.X(b) - 10, C.Y(n) - 12, { color: 'gold', size: 13, weight: 600, align: 'right' });
      /* Slope triangle one decade wide, below the guide: run 1, rise r/2. */
      var xa = 1.6, xb = 16, ya = gl(xa) / 2.2, yb = gl(xb) / 2.2;
      C.segment(xa, ya, xb, ya, { color: 'violet', width: 1.3 }); C.segment(xb, ya, xb, yb, { color: 'violet', width: 1.3 }); C.segment(xa, ya, xb, yb, { color: 'violet', width: 1.3 });
      fig.label('one', (C.X(xa) + C.X(xb)) / 2, C.Y(ya) + 3, { anchor: 'n', color: 'violet', size: 13 });
      fig.label('s' + r, C.X(xb) + 4, (C.Y(ya) + C.Y(yb)) / 2, { anchor: 'w', color: 'violet', size: small ? 13 : 15 });
    };
  }
});
