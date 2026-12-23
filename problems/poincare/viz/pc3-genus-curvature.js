/* A closed surface with 0 to 3 handles, tinted by Gaussian curvature, beside the integrals of its positive and
   negative parts. Curvature is the angle defect of a mesh, so the net total is 2 pi chi for every shape. */
Kit.register('pc3-genus-curvature', {
  tex: { K: 'K', net: '\\int K = 2\\pi\\chi' },
  init: function (fig) {
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 28, y: 34, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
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
    var TAU = 2 * Math.PI, TINTS = 17, KMAX = 3, REACH = [1.75, 1.75, 2.45, 3.35], TALL = [1.75, 1.35, 1.6, 2.05];
    var G = fig.slider({ label: 'Handles', min: 0, max: 3, step: 1, value: 2 });
    var dent = fig.slider({ label: 'Dent', min: 0, max: 1, step: 0.01, value: 0.5 });
    function stacked() { return fig.w < 640; }
    pane(function (w, h) { return stacked() ? [0.15 * w, 0, 0.9 * w, 0.5 * h] : [50, 0, 0.62 * w, h]; });
    var B = fig.plane({ x: [0, 1], y: [-20, 12], pad: { t: 16, r: 12, b: 16, l: 46 }, box: function (w, h) { return stacked() ? [0.04 * w, 0.54 * h, 0.96 * w, h] : [0.65 * w, 0, w, h]; } });

    /* Genus 0 and 1 are surfaces of revolution; genus 2 and 3 are the zero set of a smooth minimum of tori in a row. */
    var RING = 0.98, TUBE = 0.4, SMOOTH = 0.09;
    function field(g, x, y, z) {
      var sum = 0;
      for (var i = 0; i < g; i++) {
        var dx = x - 2 * RING * (i - (g - 1) / 2), r = Math.sqrt(dx * dx + y * y) - RING;
        sum += Math.exp((TUBE - Math.sqrt(r * r + z * z)) / SMOOTH);
      }
      return -SMOOTH * Math.log(sum + 1e-300);
    }
    function settle(g, P, i) {                  // Newton steps onto the surface
      for (var k = 0; k < 2; k++) {
        var x = P[i], y = P[i + 1], z = P[i + 2], e = 1e-3, f = field(g, x, y, z);
        var gx = (field(g, x + e, y, z) - f) / e, gy = (field(g, x, y + e, z) - f) / e, gz = (field(g, x, y, z + e) - f) / e, q = f / (gx * gx + gy * gy + gz * gz + 1e-9);
        P[i] -= q * gx; P[i + 1] -= q * gy; P[i + 2] -= q * gz;
      }
    }
    /* Surface nets: one vertex per grid cell the surface crosses, one quad per crossed grid edge. */
    function* nets(g) {
      var h = g === 2 ? 0.185 : 0.215, X = RING * g + TUBE + 1.6 * h, Y = RING + TUBE + 1.6 * h, H = TUBE + 1.6 * h;
      var nx = Math.ceil(2 * X / h) + 2, ny = Math.ceil(2 * Y / h) + 2, nz = Math.ceil(2 * H / h) + 2;
      var F = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1), P = [], Q = [], i, j, k, c, step = [ny * nz, nz, 1];
      function at(a, b, d) { return (a * ny + b) * nz + d; }
      for (i = 0; i < nx; i++) { for (j = 0; j < ny; j++) for (k = 0; k < nz; k++) F[at(i, j, k)] = field(g, -X + i * h, -Y + j * h, -H + k * h); yield; }
      for (i = 0; i < nx - 1; i++) for (j = 0; j < ny - 1; j++) for (k = 0; k < nz - 1; k++) {
        var neg = 0;
        for (c = 0; c < 8; c++) if (F[at(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))] < 0) neg++;
        if (neg && neg < 8) { id[at(i, j, k)] = P.length / 3; P.push(-X + (i + 0.5) * h, -Y + (j + 0.5) * h, -H + (k + 0.5) * h); }
      }
      yield;
      for (i = 1; i < nx - 1; i++) for (j = 1; j < ny - 1; j++) for (k = 1; k < nz - 1; k++) for (var d = 0; d < 3; d++) {
        var o = at(i, j, k), inside = F[o] < 0, u = step[(d + 1) % 3], v = step[(d + 2) % 3];
        if (inside === F[o + step[d]] < 0) continue;
        if (inside) Q.push(id[o - u - v], id[o - v], id[o], id[o - u]); else Q.push(id[o - u], id[o], id[o - v], id[o - u - v]);
      }
      yield;
      P = new Float32Array(P);
      for (var pass = 0; pass < 6; pass++) {    // even out the vertices along the surface
        var S = new Float32Array(P.length), D = new Float32Array(P.length / 3);
        for (i = 0; i < Q.length; i += 4) for (c = 0; c < 4; c++) { var a = Q[i + c], b = Q[i + (c + 1) % 4]; D[a]++; for (k = 0; k < 3; k++) S[3 * a + k] += P[3 * b + k]; }
        for (i = 0; i < D.length; i++) {
          for (k = 0; pass && k < 3; k++) P[3 * i + k] = 0.4 * P[3 * i + k] + 0.6 * S[3 * i + k] / D[i];
          settle(g, P, 3 * i);
          if (i % 60 === 0) yield;
        }
      }
      return finish({ P: P, Q: new Uint16Array(Q) });
    }
    /* A round sphere from the faces of a cube, so that no vertex is a pole. */
    function sphere() {
      var n = 13, seen = {}, P = [], Q = [];
      function vert(p) {
        var key = p.join();
        if (seen[key] == null) {
          var t = p.map(function (v) { return Math.tan((2 * v / n - 1) * Math.PI / 4); }), l = 1.4 / Math.hypot(t[0], t[1], t[2]);
          seen[key] = P.length / 3; P.push(t[0] * l, t[1] * l, t[2] * l);
        }
        return seen[key];
      }
      for (var d = 0; d < 3; d++) for (var side = 0; side < 2; side++) for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) {
        var q = [[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]].map(function (c) { var p = [0, 0, 0]; p[d] = side * n; p[(d + 1) % 3] = c[0]; p[(d + 2) % 3] = c[1]; return vert(p); });
        if (!side) q.reverse();
        Q.push(q[0], q[1], q[2], q[3]);
      }
      return finish({ P: new Float32Array(P), Q: new Uint16Array(Q) });
    }
    function ring() {
      var me = gridMesh(48, 22, true, true, 1, 1, function (u, v) { var r = 1.15 + 0.52 * Math.cos(v * TAU); return [r * Math.cos(u * TAU), r * Math.sin(u * TAU), 0.52 * Math.sin(v * TAU)]; });
      me.E = null;
      return me;
    }
    var made = [null, null, null, null], asked = [];
    function need(g) {
      if (asked[g]) return;
      asked[g] = fig.job(function* () {
        var me = g === 0 ? sphere() : g === 1 ? ring() : yield* nets(g);
        me.P0 = me.P.slice(); me.N0 = me.N.slice(); me.tint = new Uint8Array(me.Q.length / 4); me.dent = -1;
        return me;
      }, { onDone: function (me) { made[g] = me; } });
    }
    function push(g, x, y, z) {
      if (g === 0) return -0.62 * Math.exp(-z * z / 0.16);
      if (g === 1) return 0.13 * Math.cos(3 * Math.atan2(z, Math.sqrt(x * x + y * y) - 1.15));
      return 0.12 * Math.sin(3.6 * x + 0.8) * Math.cos(3.1 * y - 0.4) + 0.05 * Math.cos(5 * x - 2 * y);
    }
    /* Move the vertices along their normals, then measure 2 pi minus the angles around each. The smoothing passes hand
       part of a vertex's defect to its neighbors and never change the sum. */
    function shape(me, g, t) {
      var P = me.P, A = me.P0, M = me.N0, Q = me.Q, n = P.length / 3, i, k, q;
      for (i = 0; i < 3 * n; i += 3) { var w = t * push(g, A[i], A[i + 1], A[i + 2]); for (k = 0; k < 3; k++) P[i + k] = A[i + k] + w * M[i + k]; }
      normals(me);
      var def = new Float64Array(n).fill(TAU), area = new Float64Array(n), deg = new Uint8Array(n);
      function corner(a, b, c) {
        var i0 = 3 * a, i1 = 3 * b, i2 = 3 * c, ux = P[i1] - P[i0], uy = P[i1 + 1] - P[i0 + 1], uz = P[i1 + 2] - P[i0 + 2], vx = P[i2] - P[i0], vy = P[i2 + 1] - P[i0 + 1], vz = P[i2 + 2] - P[i0 + 2];
        var x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, cr = Math.sqrt(x * x + y * y + z * z);
        def[a] -= Math.atan2(cr, ux * vx + uy * vy + uz * vz); area[a] += cr / 6;
      }
      for (q = 0; q < Q.length; q += 4) {
        var a = Q[q], b = Q[q + 1], c = Q[q + 2], d = Q[q + 3];
        corner(a, b, c); corner(b, c, a); corner(c, a, b); corner(a, c, d); corner(c, d, a); corner(d, a, c);
        deg[a]++; deg[b]++; deg[c]++; deg[d]++;
      }
      function spread(from) {
        var to = new Float64Array(n);
        for (var i = 0; i < n; i++) to[i] = 0.3 * from[i];
        for (var q = 0; q < Q.length; q += 4) {
          var s = 0, k;
          for (k = 0; k < 4; k++) s += from[Q[q + k]] / deg[Q[q + k]];
          for (k = 0; k < 4; k++) to[Q[q + k]] += 0.175 * s;
        }
        return to;
      }
      for (var pass = 0; pass < 4; pass++) { def = spread(def); area = spread(area); }
      me.plus = 0; me.minus = 0;
      for (i = 0; i < n; i++) if (def[i] > 0) me.plus += def[i]; else me.minus -= def[i];
      for (q = 0; q < Q.length; q += 4) {
        var K = 0;
        for (k = 0; k < 4; k++) K += def[Q[q + k]] / area[Q[q + k]] / 4;
        me.tint[q / 4] = Math.round((TINTS - 1) * (0.5 + 0.5 * Kit.clamp(K / KMAX, -1, 1)));
      }
      me.dent = t;
    }
    function tone(i) { return Math.pow(Math.abs(2 * i / (TINTS - 1) - 1), 0.8); }
    function toward(i) { return 2 * i < TINTS - 1 ? 'red' : 'teal'; }
    function ofPi(v) { return Kit.fmt(v / Math.PI, { digits: 2, sign: true }) + 'π'; }

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, st = stacked(), g = Math.round(G.value), i, ramps = [];
      need(g);
      var me = made[g], bw = st ? w - 50 : 0.62 * w - 60, bh = st ? 0.5 * h : h, cx = st ? 0.5 * w + 14 : 60 + bw / 2;
      for (i = 0; i < TINTS; i++) ramps.push(ramp('k' + i, 'blue', toward(i), tone(i)));
      if (me) {
        if (me.dent !== dent.value) shape(me, g, dent.value);
        paint(me, cx, bh / 2, Math.min(0.47 * bw / REACH[g], 0.47 * bh / TALL[g]), ramps);
      }
      // signed color bar
      var long = Math.min(110, bh - 40), by = Math.max(26, bh / 2 - long / 2), bx = st ? 10 : 20;
      for (i = 0; i < TINTS; i++) fig.rect(bx, by + long - (i + 1) * long / TINTS, 9, long / TINTS + 0.6, { fill: css(mix(rgb('blue'), rgb(toward(i)), tone(i))) });
      fig.label('K', bx + 5, by - 6, { anchor: 's', color: 'fg', size: 13 });
      fig.text('+' + KMAX, bx + 14, by + 5, { color: 'teal', size: 11, baseline: 'middle' });
      fig.text('0', bx + 14, by + long / 2, { color: 'blue', size: 11, baseline: 'middle' });
      fig.text('−' + KMAX, bx + 14, by + long - 5, { color: 'red', size: 11, baseline: 'middle' });
      if (!me) return;
      // the balance: positive part up, negative part down, net total across
      var b = B.box, plus = me.plus / Math.PI, minus = me.minus / Math.PI, net = plus - minus, mid = b.l + 0.36 * b.w, half = Math.min(34, 0.13 * b.w), y0 = B.Y(0);
      B.grid({ xTicks: [], yStep: 4 });
      B.axes({ x: false, edge: true, yStep: 4, yFormat: function (v) { return v ? Kit.fmt(v) + 'π' : '0'; } });
      fig.rect(mid - half, B.Y(plus), 2 * half, y0 - B.Y(plus), { fill: 'teal', alpha: 0.75 });
      fig.rect(mid - half, y0, 2 * half, B.Y(-minus) - y0, { fill: 'red', alpha: 0.75 });
      fig.line(b.l, y0, mid + half + 10, y0, { color: 'fg', width: 1.3, alpha: 0.7 });
      fig.text(ofPi(me.plus), mid, B.Y(plus) - 8, { color: 'teal', size: 12.5, weight: 600, align: 'center' });
      if (minus > 0.005) fig.text(ofPi(-me.minus), mid, B.Y(-minus) + 16, { color: 'red', size: 12.5, weight: 600, align: 'center' });
      var yn = B.Y(net), xn = mid + half + 14;
      fig.line(mid - half - 10, yn, xn, yn, { color: 'stage', width: 7 });
      fig.line(mid - half - 10, yn, xn, yn, { color: 'gold', width: 3.5 });
      fig.label('net', xn + 7, yn - 12, { anchor: 'w', color: 'gold', size: 13 });
      fig.text('= ' + (Math.abs(net) < 0.005 ? '0' : ofPi(me.plus - me.minus)), xn + 7, yn + 13, { color: 'gold', size: 12.5, weight: 700, baseline: 'middle' });
    };
  }
});
