/* Geodesic circles of one radius on a cap, a plane, and a saddle, above their circumferences in constant curvature.
   The saddle is z = (x^2 - y^2) / 2, with curvature -1 at its center; its circle is traced by geodesics. */
Kit.register('pc3-curvature-circles', {
  tex: { pos: 'K = 1', zero: 'K = 0', neg: 'K = -1', K: 'K', r: 'r', C: 'C(r)' },
  init: function (fig) {
    var TAU = 2 * Math.PI, RMAX = 1.5, EDGE = 1.62, DIRS = 96, STEP = 0.027, STEPS = 60, NU = 9, NV = 32, CT = Math.cos(0.42), ST = Math.sin(0.42);
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 35, y: 28, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
    });
    function pane(box) {
      var V = fig.plane({ x: [-1, 1], y: [-1, 1], pad: 0, box: box });
      V.panZoom = true;                       // set after creation: drags reach pan() without adding Zoom buttons
      V.pan = function (dx, dy) { orbit.set(orbit.x + 0.45 * dx, orbit.y + 0.35 * dy); };
      V.zoom = function () {};
      return V;
    }
    function aim() {                          // rows: right, up, toward the viewer
      var a = orbit.x * RAD, e = orbit.y * RAD, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
      cam[0] = ca; cam[1] = -sa; cam[2] = 0;
      cam[3] = sa * se; cam[4] = ca * se; cam[5] = ce;
      cam[6] = -sa * ce; cam[7] = -ca * ce; cam[8] = se;
    }
    function right(x, y, z) { return cam[0] * x + cam[1] * y + cam[2] * z; }
    function up(x, y, z) { return cam[3] * x + cam[4] * y + cam[5] * z; }
    function near(x, y, z) { return cam[6] * x + cam[7] * y + cam[8] * z; }
    /* ---- Shades: mixtures of a named color with the stage, dark to lit, rebuilt when the theme changes. ---- */
    var shades = {}, shadeKey = '';
    function rgb(name) {
      var s = fig.c[name].trim();
      if (s[0] === '#') return [1, 3, 5].map(function (i) { return parseInt(s.slice(i, i + 2), 16); });
      return s.match(/[\d.]+/g).slice(0, 3).map(Number);
    }
    function mix(a, b, t) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; }); }
    function css(c) { return 'rgb(' + c.map(Math.round).join(',') + ')'; }
    function ramp(key, name, name2, t) {
      if (shadeKey !== fig.c.stage) { shades = {}; shadeKey = fig.c.stage; }
      if (shades[key]) return shades[key];
      var st = rgb('stage'), dark = st[0] + st[1] + st[2] < 380, c = name2 ? mix(rgb(name), rgb(name2), t) : rgb(name), out = [];
      for (var i = 0; i < 32; i++) out.push(css(mix(st, c, dark ? 0.15 + 0.6 * i / 31 : 0.78 - 0.56 * i / 31)));
      return (shades[key] = out);
    }
    /* ---- Meshes: P positions, N vertex normals, Q quads (four indices), E grid-line bits per quad. ---- */
    function gridMesh(nu, nv, wu, wv, eu, ev, f) {
      var cu = wu ? nu : nu + 1, cv = wv ? nv : nv + 1, P = new Float32Array(3 * cu * cv), Q = new Uint16Array(4 * nu * nv), E = new Uint8Array(nu * nv);
      for (var i = 0; i < cu; i++) for (var j = 0; j < cv; j++) P.set(f(i / nu, j / nv), 3 * (i * cv + j));
      for (var a = 0, q = 0; a < nu; a++) for (var b = 0; b < nv; b++, q++) {
        var a1 = (a + 1) % cu, b1 = (b + 1) % cv;
        Q[4 * q] = a * cv + b; Q[4 * q + 1] = a1 * cv + b; Q[4 * q + 2] = a1 * cv + b1; Q[4 * q + 3] = a * cv + b1;
        E[q] = (a % eu ? 0 : 1) | (b % ev ? 0 : 2);
      }
      return finish({ P: P, Q: Q, E: E });
    }
    function finish(me) {
      var n = me.P.length / 3, m = me.Q.length / 4;
      me.N = new Float32Array(3 * n); me.X = new Float32Array(n); me.Y = new Float32Array(n); me.Z = new Float32Array(n);
      me.V = new Float32Array(n); me.L = new Float32Array(n); me.keys = new Float64Array(m); me.tint = null; me.open = false;
      normals(me);
      return me;
    }
    function normals(me) {
      var P = me.P, N = me.N, Q = me.Q;
      N.fill(0);
      for (var q = 0; q < Q.length; q += 4) {
        var a = 3 * Q[q], b = 3 * Q[q + 1], c = 3 * Q[q + 2], d = 3 * Q[q + 3];
        var ux = P[c] - P[a], uy = P[c + 1] - P[a + 1], uz = P[c + 2] - P[a + 2], vx = P[d] - P[b], vy = P[d + 1] - P[b + 1], vz = P[d + 2] - P[b + 2];
        var x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
        for (var k = 0; k < 4; k++) { var i = 3 * Q[q + k]; N[i] += x; N[i + 1] += y; N[i + 2] += z; }
      }
      for (var j = 0; j < N.length; j += 3) { var l = Math.sqrt(N[j] * N[j] + N[j + 1] * N[j + 1] + N[j + 2] * N[j + 2]) || 1; N[j] /= l; N[j + 1] /= l; N[j + 2] /= l; }
    }
    /* Painter's order: far quads first, each with its shade, its grid lines, and its piece of the outline. */
    function paint(me, cx, cy, s, ramps) {
      var ctx = fig.ctx, P = me.P, N = me.N, Q = me.Q, X = me.X, Y = me.Y, Z = me.Z, V = me.V, L = me.L, n = P.length / 3, m = Q.length / 4, i, q, k = 0;
      for (i = 0; i < n; i++) {
        var j = 3 * i, x = P[j], y = P[j + 1], z = P[j + 2];
        X[i] = cx + s * right(x, y, z); Y[i] = cy - s * up(x, y, z); Z[i] = near(x, y, z);
        x = N[j]; y = N[j + 1]; z = N[j + 2];
        V[i] = near(x, y, z); L[i] = -0.5 * right(x, y, z) + 0.62 * up(x, y, z) + 0.6 * V[i];
      }
      for (q = 0; q < m; q++) {
        var a = Q[4 * q], b = Q[4 * q + 1], c = Q[4 * q + 2], d = Q[4 * q + 3];
        if (!me.open && V[a] <= 0 && V[b] <= 0 && V[c] <= 0 && V[d] <= 0) continue;
        me.keys[k++] = Math.round((Z[a] + Z[b] + Z[c] + Z[d] + 64) * 4096) * 8192 + q;
      }
      var order = me.keys.subarray(0, k).sort(), mesh = fig.color('fg', 0.15), rim = fig.color('fg', 0.6), p = [0, 0, 0, 0], late = [], sent = 0;
      /* An outline piece waits until the quads around it are down, so that they do not paint over half of it. */
      function edge(limit) {
        ctx.strokeStyle = rim; ctx.lineWidth = 1.8; ctx.beginPath();
        for (; sent < late.length && late[sent] < limit; sent += 5) { ctx.moveTo(late[sent + 1], late[sent + 2]); ctx.lineTo(late[sent + 3], late[sent + 4]); }
        ctx.stroke();
      }
      ctx.setLineDash([]);
      for (i = 0; i < k; i++) {
        q = order[i] % 8192;
        p[0] = Q[4 * q]; p[1] = Q[4 * q + 1]; p[2] = Q[4 * q + 2]; p[3] = Q[4 * q + 3];
        var deep = (Z[p[0]] + Z[p[1]] + Z[p[2]] + Z[p[3]]) / 4;
        if (sent < late.length && late[sent] < deep) edge(deep);
        var lit = (L[p[0]] + L[p[1]] + L[p[2]] + L[p[3]]) / 4;
        if (me.open && V[p[0]] + V[p[1]] + V[p[2]] + V[p[3]] < 0) lit = -0.8 * lit;
        var col = ramps[me.tint ? me.tint[q] : 0][Math.max(0, Math.min(31, Math.round(7 + 24 * lit)))];
        ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(X[p[0]], Y[p[0]]); ctx.lineTo(X[p[1]], Y[p[1]]); ctx.lineTo(X[p[2]], Y[p[2]]); ctx.lineTo(X[p[3]], Y[p[3]]); ctx.closePath();
        ctx.fill(); ctx.stroke();
        if (me.E && me.E[q]) {
          ctx.strokeStyle = mesh; ctx.lineWidth = 1; ctx.beginPath();
          if (me.E[q] & 1) { ctx.moveTo(X[p[0]], Y[p[0]]); ctx.lineTo(X[p[3]], Y[p[3]]); }
          if (me.E[q] & 2) { ctx.moveTo(X[p[0]], Y[p[0]]); ctx.lineTo(X[p[1]], Y[p[1]]); }
          ctx.stroke();
        }
        if (me.open) continue;
        for (var e = 0, hits = 0, ox = 0, oy = 0; e < 4; e++) {  // the outline runs where the normal turns away from the viewer
          var u = p[e], w = p[(e + 1) % 4];
          if ((V[u] > 0) === (V[w] > 0)) continue;
          var t = V[u] / (V[u] - V[w]), hx = X[u] + t * (X[w] - X[u]), hy = Y[u] + t * (Y[w] - Y[u]);
          if (hits++ === 0) { ox = hx; oy = hy; } else if (hits === 2) late.push(deep + 0.3, ox, oy, hx, hy);
        }
      }
      edge(Infinity);
    }
    /* A curve on a surface: the hidden part faint, the visible part over a halo in the stage color. */
    function trace(xs, ys, seen, n, name, width) {
      var ctx = fig.ctx;
      ctx.setLineDash([]);
      for (var pass = 0; pass < 3; pass++) {
        ctx.beginPath();
        for (var i = 1; i < n; i++) if (Boolean(seen[i]) === (pass > 0)) { ctx.moveTo(xs[i - 1], ys[i - 1]); ctx.lineTo(xs[i], ys[i]); }
        ctx.lineWidth = pass === 1 ? width + 3 : width;
        ctx.strokeStyle = pass === 0 ? fig.color(name, 0.28) : pass === 1 ? fig.color('stage') : fig.color(name);
        ctx.stroke();
      }
    }
    var rad = fig.player({ label: 'Radius', duration: 5, autoplay: false, min: 0, max: RMAX, value: 0.8, reduced: 0.8, format: function (v) { return Kit.fmt(v, 2); } });
    var K = fig.slider({ label: 'Curvature', tex: 'K', min: -1, max: 1, step: 0.01, value: 0.5 });
    function wide() { return fig.w >= 640; }
    pane(function (w, h) { return [0, 0, w, wide() ? 0.52 * h : 0.36 * h]; });
    var B = fig.plane({ x: [0, RMAX], y: [0, 14], pad: { t: 12, r: 60, b: 30, l: 40 }, box: function (w, h) { return wide() ? [0.12 * w, 0.54 * h, 0.88 * w, h] : [0, 0.45 * h, w, h]; } });

    /* Unit-speed geodesics of the saddle from its center: TABLE[step][direction] = x, y. */
    var TABLE = new Float32Array(2 * (STEPS + 1) * DIRS);
    for (var d = 0; d < DIRS; d++) {
      var x = 0, y = 0, p = Math.cos(TAU * d / DIRS), q = Math.sin(TAU * d / DIRS), half = STEP / 2;
      for (var i = 1; i <= STEPS; i++) {      // midpoint rule for x'' = -x f, y'' = y f, with p = x' and q = y'
        var f = (p * p - q * q) / (1 + x * x + y * y), xm = x + half * p, ym = y + half * q, pm = p - half * x * f, qm = q + half * y * f;
        var g = (pm * pm - qm * qm) / (1 + xm * xm + ym * ym);
        x += STEP * pm; y += STEP * qm; p -= STEP * xm * g; q += STEP * ym * g;
        TABLE[2 * (i * DIRS + d)] = x; TABLE[2 * (i * DIRS + d) + 1] = y;
      }
    }
    /* The point at distance r in direction v (in turns) on the patch of curvature k. */
    function at(k, r, v) {
      var t = TAU * v, root = Math.sqrt(Math.abs(k));
      if (root < 0.02) return [r * Math.cos(t), r * Math.sin(t), 0];
      if (k > 0) return [Math.sin(root * r) / root * Math.cos(t), Math.sin(root * r) / root * Math.sin(t), (Math.cos(root * r) - 1) / root];
      var f = Math.min(root * r / STEP, STEPS - 1e-6), i = Math.floor(f), j = Math.round(v * DIRS) % DIRS, o = 2 * (i * DIRS + j), g = f - i;
      var x = TABLE[o] + g * (TABLE[o + 2 * DIRS] - TABLE[o]), y = TABLE[o + 1] + g * (TABLE[o + 2 * DIRS + 1] - TABLE[o + 1]);
      return [(x * CT + y * ST) / root, (y * CT - x * ST) / root, (x * x - y * y) / 2 / root];  // turned to show both slopes
    }
    function around(k, r) { var s = Math.sqrt(Math.abs(k)); return TAU * (s < 1e-4 ? r : k > 0 ? Math.sin(s * r) / s : Math.sinh(s * r) / s); }
    function patch(k) {
      var me = gridMesh(NU, NV, false, true, 3, 4, function (u, v) { return at(k, u * EDGE, v); });
      me.open = true; me.k = k;
      return me;
    }
    var three = [patch(1), patch(0), patch(-1)], NAMES = ['teal', 'blue', 'red'], KEYS = ['pos', 'zero', 'neg'], free = patch(0.5);
    var xs = new Float32Array(DIRS + 1), ys = new Float32Array(DIRS + 1), seen = new Uint8Array(DIRS + 1).fill(1);
    function show(me, cx, cy, s, ramps, r) {
      cy += s * 0.45 * -me.k * (me.k > 0 ? 1 : 0);
      paint(me, cx, cy, s, ramps);
      var ctx = fig.ctx, p;
      /* On a cap the far side is hidden where its normal turns away. */
      function visible(q) { return me.k < 4e-4 || near(q[0], q[1], q[2] + 1 / Math.sqrt(me.k)) > -0.02 || cam[8] < 0; }
      ctx.beginPath();
      for (var j = 0, pen = false; j <= 2 * NV; j++) {
        p = at(me.k, EDGE, (j % (2 * NV)) / (2 * NV));
        if (!visible(p)) { pen = false; continue; }
        ctx[pen ? 'lineTo' : 'moveTo'](cx + s * right(p[0], p[1], p[2]), cy - s * up(p[0], p[1], p[2])); pen = true;
      }
      ctx.lineWidth = 1.7; ctx.strokeStyle = fig.color('fg', 0.55); ctx.stroke();
      for (var i = 0; i <= DIRS; i++) { p = at(me.k, r, (i % DIRS) / DIRS); xs[i] = cx + s * right(p[0], p[1], p[2]); ys[i] = cy - s * up(p[0], p[1], p[2]); seen[i] = visible(p) ? 1 : 0; }
      if (r > 0.02) trace(xs, ys, seen, DIRS + 1, 'gold', 3.2);
      ctx.beginPath();
      for (i = 0; i <= 16; i++) { p = at(me.k, r * i / 16, 0.875); ctx[i ? 'lineTo' : 'moveTo'](cx + s * right(p[0], p[1], p[2]), cy - s * up(p[0], p[1], p[2])); }
      ctx.lineWidth = 2; ctx.strokeStyle = fig.color('fg'); ctx.stroke();
      p = at(me.k, 0, 0);
      fig.circle(cx + s * right(p[0], p[1], p[2]), cy - s * up(p[0], p[1], p[2]), 3.6, { fill: 'fg', ring: 'stage', ringWidth: 1.5 });
    }

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, big = wide(), r = rad.mapped, k = K.value, i;
      K.show(big);
      var cy = big ? 0.235 * h : 0.16 * h, s = big ? Math.min(0.062 * w, 0.115 * h) : Math.min(0.092 * w, 0.085 * h);
      for (i = 0; i < 3; i++) {
        var cx = big ? (0.115 + 0.205 * i) * w : (1 / 6 + i / 3) * w;
        show(three[i], cx, cy, s, [ramp(NAMES[i], NAMES[i])], r);
        fig.label(KEYS[i], cx, big ? 0.47 * h : 0.355 * h, { color: NAMES[i], size: big ? 15 : 13 });
      }
      if (big) {
        if (free.k !== k) free = patch(k);
        var tone = Math.round(Math.abs(k) * 20) / 20, end = k < 0 ? 'red' : 'teal';
        show(free, 0.82 * w, cy, 1.4 * s, [ramp('f' + end + tone, 'blue', end, tone)], r);
        var str = '= ' + Kit.fmt(k, 2);
        fig.label('K', 0.82 * w - 20, 0.47 * h, { anchor: 'e', color: 'fg', size: 15 });
        fig.text(str, 0.82 * w - 14, 0.47 * h, { color: 'fg', size: 13, weight: 600, baseline: 'middle' });
      }

      B.grid({ xStep: 0.5, yStep: 7 });
      B.axes({ xStep: 0.5, yStep: 7 });
      var b = B.box;
      fig.label('r', b.r + 14, b.b, { color: 'muted', size: 14 });
      fig.label('C', b.l + 8, b.t + 2, { anchor: 'nw', color: 'muted', size: 14 });
      function curve(c, color, width, dash) {
        var ctx = fig.ctx;
        ctx.beginPath();
        for (var j = 0; j <= 60; j++) ctx[j ? 'lineTo' : 'moveTo'](B.X(RMAX * j / 60), B.Y(around(c, RMAX * j / 60)));
        ctx.setLineDash(dash || []); ctx.lineWidth = width; ctx.strokeStyle = fig.color(color); ctx.stroke(); ctx.setLineDash([]);
      }
      if (big) curve(k, 'fg', 1.5, [5, 5]);
      for (i = 0; i < 3; i++) curve(1 - i, NAMES[i], 2.8);
      fig.line(B.X(r), b.t, B.X(r), b.b, { color: 'gold', width: 1.2, alpha: 0.6 });
      var last = 1e9;
      for (i = 0; i < 3; i++) fig.circle(B.X(r), B.Y(around(1 - i, r)), 5, { fill: 'gold', ring: 'stage', ringWidth: 2 });
      for (i = 0; i < 3; i++) {                 // values at the right edge, kept apart
        var y = Math.min(B.Y(around(1 - i, r)), last - 15);
        if (i === 0) y = Math.min(y, b.b - 8);
        last = y;
        fig.text(Kit.fmt(around(1 - i, r), 2), b.r + 10, y, { color: NAMES[i], size: 12.5, weight: 600, baseline: 'middle' });
      }
    };
  }
});
