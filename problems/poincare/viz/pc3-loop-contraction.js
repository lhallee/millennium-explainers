/* A gold loop on a sphere and one on a torus, tightened together: the first always reaches a point, the second only
   when its class is (0, 0). Lengths are measured on the drawn polylines. */
Kit.register('pc3-loop-contraction', {
  tex: { S2: 'S^2', T2: 'T^2' },
  init: function (fig) {
    var N = 181, TAU = 2 * Math.PI;
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 35, y: 25, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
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
    /* A lit sphere with a sparse mesh: hidden mesh lines at a quarter of the front strength, outline last. */
    function ball(cx, cy, R, name, mesh) {
      if (R < 0.5) return;
      var ctx = fig.ctx, r = ramp(name, name), g = ctx.createRadialGradient(cx - 0.38 * R, cy - 0.42 * R, 0.05 * R, cx - 0.1 * R, cy - 0.1 * R, 1.12 * R);
      g.addColorStop(0, r[31]); g.addColorStop(0.45, r[23]); g.addColorStop(1, r[4]);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fill();
      for (var pass = 0; mesh && pass < 2; pass++) {
        ctx.beginPath();
        for (var k = 0; k < 11; k++) {
          var pen = false;
          for (var i = 0; i <= 48; i++) {
            var t = i * Math.PI / 24, x, y, z;
            if (k < 6) { var a = k * Math.PI / 6, c = Math.cos(t); x = c * Math.cos(a); y = c * Math.sin(a); z = Math.sin(t); }
            else { var h = (k - 8) * Math.PI / 6; x = Math.cos(h) * Math.cos(t); y = Math.cos(h) * Math.sin(t); z = Math.sin(h); }
            if ((near(x, y, z) >= 0) !== (pass === 1)) { pen = false; continue; }
            var px = cx + R * right(x, y, z), py = cy - R * up(x, y, z);
            if (pen) ctx.lineTo(px, py); else ctx.moveTo(px, py);
            pen = true;
          }
        }
        ctx.lineWidth = 1; ctx.strokeStyle = fig.color('fg', pass ? 0.16 : 0.04); ctx.stroke();
      }
      ctx.lineWidth = 1.7; ctx.strokeStyle = fig.color('fg', 0.55);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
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
    var T = fig.player({ label: 'Tighten', duration: 5, autoplay: false, value: 0.3, reduced: 0.7, format: function (v) { return Kit.fmt(v, 2); } });
    var kind = fig.select({ label: 'Torus loop', options: [['small', 'small circle'], ['tube', 'around the tube'], ['hole', 'around the hole'], ['both', 'once each way']], value: 'hole' });
    function stacked() { return fig.w < 640; }
    pane(function (w, h) { return stacked() ? [0.15 * w, 0, 0.85 * w, 0.42 * h] : [0, 0, 0.42 * w, h - 40]; });
    pane(function (w, h) { return stacked() ? [0.15 * w, 0.52 * h, 0.85 * w, 0.91 * h] : [0.42 * w, 0, w, h - 40]; });

    function onTorus(a, b) { var r = 2 + 0.8 * Math.cos(b); return [r * Math.cos(a), r * Math.sin(a), 0.8 * Math.sin(b)]; }
    var torus = gridMesh(48, 20, true, true, 4, 5, function (u, v) { return onTorus(u * TAU, v * TAU); });

    /* Each class in the universal cover: the wavy start and the straight end, as functions of s in [0, 1]. */
    var loops = {
      small: [function (s) { var c = TAU * s, r = 0.62 + 0.1 * Math.sin(3 * c); return [-1.75 + 0.75 * r * Math.cos(c), 0.75 + 1.25 * r * Math.sin(c)]; }, function () { return [-1.75, 0.75]; }],
      tube: [function (s) { var c = TAU * s; return [-1.6 + 0.3 * Math.sin(2 * c + 0.4) + 0.1 * Math.sin(3 * c), c]; }, function (s) { return [-1.6, TAU * s]; }],
      hole: [function (s) { var c = TAU * s; return [c, 1.35 + 0.6 * Math.sin(5 * c)]; }, function (s) { return [TAU * s, Math.PI]; }],
      both: [function (s) { var c = TAU * s; return [c - 1.6 + 0.24 * Math.sin(4 * c), c + 0.5 * Math.sin(3 * c)]; }, function (s) { return [TAU * s - 1.6, TAU * s]; }]
    };
    var xs = new Float32Array(N), ys = new Float32Array(N), seen = new Uint8Array(N);

    /* Is this point of the torus in front of the rest of it? March toward the viewer. */
    function clear(x, y, z, a, b) {
      if (near(Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)) < 0) return 0;
      for (var t = 0.25; t < 5.8; t += 0.13) {
        var qx = x + t * cam[6], qy = y + t * cam[7], qz = z + t * cam[8], r = Math.sqrt(qx * qx + qy * qy) - 2;
        if (r * r + qz * qz < 0.615) return 0;
      }
      return 1;
    }
    function torusLoop(t, cx, cy, s, ghost) {
      var pair = loops[kind.value], len = 0, last = null;
      for (var i = 0; i < N; i++) {
        var u = i / (N - 1), A = pair[0](u), B = pair[1](u), a = A[0] + t * (B[0] - A[0]), b = A[1] + t * (B[1] - A[1]), p = onTorus(a, b);
        if (last) len += Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]);
        last = p;
        xs[i] = cx + s * right(p[0], p[1], p[2]); ys[i] = cy - s * up(p[0], p[1], p[2]);
        seen[i] = clear(p[0], p[1], p[2], a, b);
      }
      stroke(len, ghost);
      return len;
    }
    function sphereLoop(t, cx, cy, R, ghost) {
      var th = 1.2 * (1 - t), r = Math.sin(th), z = Math.cos(th), len = 0, px = r, py = 0;
      for (var i = 0; i < N; i++) {
        var c = i / (N - 1) * TAU, x = r * Math.cos(c), y = r * Math.sin(c);
        len += Math.hypot(x - px, y - py); px = x; py = y;
        xs[i] = cx + R * right(x, y, z); ys[i] = cy - R * up(x, y, z);
        seen[i] = near(x, y, z) >= 0 ? 1 : 0;
      }
      stroke(len, ghost);
      return len;
    }
    /* ghost: the thin starting place of the loop. */
    function stroke(len, ghost) {
      var ctx = fig.ctx;
      if (ghost) {
        ctx.beginPath();
        for (var i = 1; i < N; i++) if (seen[i]) { ctx.moveTo(xs[i - 1], ys[i - 1]); ctx.lineTo(xs[i], ys[i]); }
        ctx.lineWidth = 1.3; ctx.strokeStyle = fig.color('muted', 0.8); ctx.stroke();
      } else if (len > 0.08) trace(xs, ys, seen, N, 'gold', 3.4);
      else fig.circle(xs[0], ys[0], 6, { fill: 'gold', alpha: seen[0] ? 1 : 0.3, ring: 'stage', ringWidth: 2 });
    }
    function readout(key, len, cx, y) {
      var str = 'length ' + Kit.fmt(len, 2), w = fig.measure(str, 13, 600);
      fig.label(key, cx - w / 2 - 12, y, { anchor: 'e', color: 'blue', size: 15 });
      fig.text(str, cx - w / 2, y, { color: 'violet', size: 13, weight: 600, baseline: 'middle' });
    }

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, st = stacked(), t = T.value;
      var x1 = st ? w / 2 : 0.23 * w, y1 = st ? 0.215 * h : (h - 40) / 2 + 4, R = st ? Math.min(0.19 * h, 0.3 * w) : Math.min(0.18 * w, 0.4 * (h - 40));
      var x2 = st ? w / 2 : 0.7 * w, y2 = st ? 0.71 * h : y1, s = st ? Math.min(0.135 * w, 0.105 * h) : Math.min(0.085 * w, 0.17 * (h - 40));
      ball(x1, y1, R, 'blue', true);
      if (t > 0.01) sphereLoop(0, x1, y1, R, true);
      readout('S2', sphereLoop(t, x1, y1, R, false), x1 + 12, st ? 0.46 * h : h - 20);
      paint(torus, x2, y2, s, [ramp('blue', 'blue')]);
      if (t > 0.01) torusLoop(0, x2, y2, s, true);
      readout('T2', torusLoop(t, x2, y2, s, false), x2 + 12, st ? 0.96 * h : h - 20);
    };
  }
});
