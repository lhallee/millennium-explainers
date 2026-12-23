/* A long tube with a rounded end, and the test of a probe point against the model neck: rescaled so that R = 1 at the
   probe, the radius must stay within epsilon of sqrt(2) over length 2 / epsilon. Radius profile sqrt(2) tanh(s / sqrt(2)). */
Kit.register('pc3-neck-and-cap', {
  tex: { eps: '\\varepsilon', len: '2/\\varepsilon', R1: 'R = 1', neck: '\\varepsilon\\text{-neck}', cap: '\\varepsilon\\text{-cap}', rt: '\\sqrt2 \\pm \\varepsilon' },
  init: function (fig) {
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, TAU = 2 * Math.PI, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 20, y: 20, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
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
    /* ---- Shades: mixtures of named colors with the stage, dark to lit, rebuilt when the theme changes. ---- */
    var shades = {}, shadeKey = '', LV = 40;
    function rgb(name) {
      var s = fig.c[name].trim();
      if (s[0] === '#') return [1, 3, 5].map(function (i) { return parseInt(s.slice(i, i + 2), 16); });
      return s.match(/[\d.]+/g).slice(0, 3).map(Number);
    }
    function mix(a, b, t) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; }); }
    function css(c) { return 'rgb(' + c.map(Math.round).join(',') + ')'; }
    function ramp(name, name2, t, fade) {     // t moves the hue toward name2, fade moves every shade toward the stage
      if (shadeKey !== fig.c.stage) { shades = {}; shadeKey = fig.c.stage; }
      t = Math.round(24 * (t || 0)); fade = Math.round(24 * (fade || 0));
      var key = name + name2 + t + '/' + fade;
      if (shades[key]) return shades[key];
      var st = rgb('stage'), dark = st[0] + st[1] + st[2] < 380, c = t ? mix(rgb(name), rgb(name2), t / 24) : rgb(name), out = [];
      for (var i = 0; i < LV; i++) {
        var u = i / (LV - 1), v = mix(st, c, dark ? 0.16 + 0.66 * u : 0.84 - 0.56 * u);
        if (u > 0.8) v = mix(v, dark ? rgb('fg') : st, 0.9 * (u - 0.8));
        out.push(css(mix(v, st, fade / 24)));
      }
      return (shades[key] = out);
    }
    /* ---- A surface of revolution about the x axis through (cx, cy), in pixels: rings of radius R[i] at X[i], with
       tint(i) the ramp of band i and soft(i), if given, how far its lines have faded. Planes across the axis separate the bands, so far to near needs no sort. ---- */
    var SEG = 32, MAXN = 76, CO = new Float64Array(SEG + 1), SI = new Float64Array(SEG + 1), NV = MAXN * (SEG + 1);
    var SX = new Float32Array(NV), SY = new Float32Array(NV), SV = new Float32Array(NV), SL = new Float32Array(NV);
    for (var sj = 0; sj <= SEG; sj++) { CO[sj] = Math.cos(sj / SEG * TAU); SI[sj] = Math.sin(sj / SEG * TAU); }
    function solid(cx, cy, X, R, n, tint, ringStep, soft) {
      var ctx = fig.ctx, W = SEG + 1, i, j, k = 0;
      for (i = 0; i < n; i++) {
        var a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = X[b] - X[a], dr = R[b] - R[a], l = Math.sqrt(dx * dx + dr * dr) || 1, nx = -dr / l, nr = dx / l;
        if (R[i] < 1e-3) { nx = i ? 1 : -1; nr = 0; }
        var x0 = cx + cam[0] * X[i], y0 = cy - cam[3] * X[i], v0 = cam[6] * nx, l0 = -0.5 * cam[0] * nx + 0.62 * cam[3] * nx;
        for (j = 0; j < W; j++, k++) {
          var c = CO[j], s = SI[j], v = v0 + nr * (cam[7] * c + cam[8] * s);
          SX[k] = x0 + cam[1] * R[i] * c; SY[k] = y0 - R[i] * (cam[4] * c + cam[5] * s);
          SV[k] = v; SL[k] = l0 - 0.5 * nr * cam[1] * c + 0.62 * nr * (cam[4] * c + cam[5] * s) + 0.6 * v;
        }
      }
      var up = cam[6] > 0, mesh = fig.color('fg', 0.17), rim = fig.color('fg', 0.62), old = [], now = [], was = 1;
      ctx.setLineDash([]); ctx.lineJoin = 'round';
      function outline(e, alpha) {            // a piece waits for the next band, which would paint over half of it
        if (!e.length) return;
        ctx.globalAlpha = alpha; ctx.strokeStyle = rim; ctx.lineWidth = 1.7; ctx.beginPath();
        for (var q = 0; q < e.length; q += 4) { ctx.moveTo(e[q], e[q + 1]); ctx.lineTo(e[q + 2], e[q + 3]); }
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      for (var m = 0; m < n - 1; m++) {
        i = up ? m : n - 2 - m;
        var sh = tint(i), g = [], ink = soft ? 1 - soft(i) : 1;
        ctx.lineWidth = 0.8;
        for (j = 0; j < SEG; j++) {
          var p = i * W + j, q0 = p + 1, r0 = p + W + 1, s0 = p + W, vp = SV[p], vq = SV[q0], vr = SV[r0], vs = SV[s0];
          if (vp <= 0 && vq <= 0 && vr <= 0 && vs <= 0) continue;
          var col = sh[Math.max(0, Math.min(LV - 1, Math.round(LV * (0.2 + 0.19 * (SL[p] + SL[q0] + SL[r0] + SL[s0])))))];
          ctx.fillStyle = col; ctx.strokeStyle = col;
          ctx.beginPath(); ctx.moveTo(SX[p], SY[p]); ctx.lineTo(SX[q0], SY[q0]); ctx.lineTo(SX[r0], SY[r0]); ctx.lineTo(SX[s0], SY[s0]); ctx.closePath();
          ctx.fill(); ctx.stroke();
          if (j % 4 === 0) g.push(p, s0);
          if (ringStep && i % ringStep === 0 && i) g.push(p, q0);
          if (vp > 0 && vq > 0 && vr > 0 && vs > 0) continue;
          for (var e = 0, hits = 0, ox = 0, oy = 0; e < 4; e++) {   // the outline runs where the normal turns away
            var u = e === 0 ? p : e === 1 ? q0 : e === 2 ? r0 : s0, w = e === 0 ? q0 : e === 1 ? r0 : e === 2 ? s0 : p;
            if ((SV[u] > 0) === (SV[w] > 0)) continue;
            var t = SV[u] / (SV[u] - SV[w]), hx = SX[u] + t * (SX[w] - SX[u]), hy = SY[u] + t * (SY[w] - SY[u]);
            if (hits++ === 0) { ox = hx; oy = hy; } else if (hits === 2) now.push(ox, oy, hx, hy);
          }
        }
        if (g.length) {
          ctx.globalAlpha = ink; ctx.strokeStyle = mesh; ctx.lineWidth = 1; ctx.beginPath();
          for (j = 0; j < g.length; j += 2) { ctx.moveTo(SX[g[j]], SY[g[j]]); ctx.lineTo(SX[g[j + 1]], SY[g[j + 1]]); }
          ctx.stroke(); ctx.globalAlpha = 1;
        }
        outline(old, was); old = now; now = []; was = ink;
      }
      outline(old, was);
    }
    /* A circle around the axis at x: its far half faint, its near half at full strength. */
    function loop(cx, cy, x, r, color, width) {
      var ctx = fig.ctx, x0 = cx + cam[0] * x, y0 = cy - cam[3] * x;
      for (var half = 0; half < 2; half++) {
        ctx.beginPath(); ctx.setLineDash([]);
        for (var j = 0, on = false; j <= 64; j++) {
          var c = Math.cos(j / 64 * TAU), s = Math.sin(j / 64 * TAU), front = cam[7] * c + cam[8] * s >= -0.02;
          if (front !== (half === 1)) { on = false; continue; }
          var px = x0 + cam[1] * r * c, py = y0 - r * (cam[4] * c + cam[5] * s);
          if (on) ctx.lineTo(px, py); else ctx.moveTo(px, py);
          on = true;
        }
        ctx.strokeStyle = fig.color(color, half ? 1 : 0.3); ctx.lineWidth = half ? width : 1.2; ctx.stroke();
      }
    }
    /* The outline of a surface of revolution as two dashed curves beside its projected axis. */
    function ghost(cx, cy, X, R, n, color) {
      var ctx = fig.ctx, l = Math.sqrt(cam[0] * cam[0] + cam[3] * cam[3]) || 1, ux = cam[0] / l, uy = -cam[3] / l;
      ctx.beginPath(); ctx.setLineDash([4, 4]);
      for (var side = -1; side < 2; side += 2) for (var i = 0; i < n; i++) {
        var x = cx + ux * l * X[i] - side * uy * R[i], y = cy + uy * l * X[i] + side * ux * R[i];
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.strokeStyle = fig.color(color || 'muted', 0.9); ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]);
    }
    var Q2 = Math.SQRT2, LONG = 46, N = 60, X = new Float64Array(N), R = new Float64Array(N), SS = new Float64Array(N);
    var eps = fig.slider({ label: 'Accuracy', tex: 'eps', min: 0.05, max: 0.5, step: 0.01, value: 0.2 });
    var type = fig.select({ label: 'Cap', options: [['ball', 'Ball B³'], ['cross', 'Punctured RP³']], value: 'ball' });
    function narrow() { return fig.w < 640; }
    function split(h) { return Math.round((narrow() ? 0.42 : 0.4) * h); }
    pane(function (w, h) { return [0, 0, w, h]; });
    var A = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    var G = { S: 10, cx: 0, cy: 0 }, held = 21;
    var probe = fig.drag({ plane: A, x: 0.5, y: 0.8, r: 7.5, color: 'gold', constrain: function (x) {
      var px = A.X(x), lo = 0, hi = LONG - 2;
      for (var i = 0; i < 30; i++) { var m = (lo + hi) / 2; if (front(m)[0] < px) lo = m; else hi = m; }
      held = lo;
      return place();
    } });
    function psi(s) { return Q2 * Math.tanh(s / Q2); }
    function scal(s) { var q = 1 / Math.pow(Math.cosh(s / Q2), 2); return 1 + 5 * q; }   // 4 K0 + 2 K1 with K0 = sech^2, K1 = (1 + sech^2) / 2
    var ZT = [0], ZH = 0.05;
    for (var zi = 1; zi <= 160; zi++) ZT.push(ZT[zi - 1] + ZH * Math.sqrt(1 - Math.pow(1 / Math.cosh((zi - 0.5) * ZH / Q2), 4)));
    function axial(s) { var v = s / ZH; if (v >= 160) return ZT[160] + s - 8; var i = Math.floor(v); return ZT[i] + (v - i) * (ZT[i + 1] - ZT[i]); }
    function front(s) {                       // the point of the cross-circle at s that faces the viewer
      var m = Math.sqrt(cam[7] * cam[7] + cam[8] * cam[8]) || 1, c = cam[7] / m, d = cam[8] / m, x = G.S * axial(s), r = G.S * psi(s);
      return [G.cx + cam[0] * x + cam[1] * r * c, G.cy - cam[3] * x - r * (cam[4] * c + cam[5] * d)];
    }
    function place() { var p = front(held); return A.toWorld(p[0], p[1]); }
    function isNeck(c, e) { var k = Math.sqrt(scal(c)), a = c - 1 / (e * k); return a > 0 && Math.abs(k * psi(a) - Q2) <= e && Math.abs(k * psi(c + 1 / (e * k)) - Q2) <= e; }
    function firstNeck(e) { var lo = 0, hi = LONG; for (var i = 0; i < 40; i++) { var m = (lo + hi) / 2; if (isNeck(m, e)) hi = m; else lo = m; } return hi; }
    function bracket(cx, cy, S, a, b, r, color, key, size) {   // beside the tube, above its outline
      var l = Math.sqrt(cam[0] * cam[0] + cam[3] * cam[3]) || 1, ux = cam[0] / l, uy = -cam[3] / l, sg = ux < 0 ? -1 : 1, nx = sg * uy, ny = -sg * ux, d = S * r + 13;
      function at(x, e) { return [cx + S * x * cam[0] + nx * e, cy - S * x * cam[3] + ny * e]; }
      var p = at(a, d), q = at(b, d), p1 = at(a, d - 7), q1 = at(b, d - 7), m = at((a + b) / 2, d + 5);
      fig.line(p[0], p[1], q[0], q[1], { color: color, width: 2 }); fig.line(p[0], p[1], p1[0], p1[1], { color: color, width: 2 }); fig.line(q[0], q[1], q1[0], q1[1], { color: color, width: 2 });
      fig.label(key, m[0], m[1], { anchor: 's', color: color, size: size || 14 });
    }

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, nar = narrow(), H = split(h), e = eps.value, c = held, neck = isNeck(c, e), c0 = firstNeck(e), i, ctx = fig.ctx;
      var S = (w - (nar ? 20 : 56)) / (LONG * Math.abs(cam[0]) + 2), mid = S * axial(LONG) / 2, tilt = cam[3] * mid;
      var cx = w / 2 - cam[0] * mid, cy = H / 2 + 12 + tilt;
      G.S = S; G.cx = cx; G.cy = cy;
      var k = Math.sqrt(scal(c)), half = 1 / (e * k), a = neck ? c - half : c0 - 1 / e, b = neck ? c + half : c0 + 1 / e, stops = [];
      // rings: bunched at the tip, and exactly on both ends of the lit region
      for (i = 0; i < N - 2; i++) stops.push(LONG * Math.sinh(2.6 * i / (N - 3)) / Math.sinh(2.6));
      stops.push(Kit.clamp(a, 0.001, LONG - 0.01), Kit.clamp(b, 0.001, LONG - 0.01)); stops.sort(function (p, q) { return p - q; });
      for (i = 0; i < N; i++) { SS[i] = stops[i]; X[i] = S * axial(stops[i]); R[i] = i ? S * psi(stops[i]) : 0; }
      function far(i) { return Kit.clamp(((SS[i] + SS[i + 1]) / 2 - LONG + 8) / 8, 0, 1); }
      solid(cx, cy, X, R, N, function (i) { var s = (SS[i] + SS[i + 1]) / 2; return ramp('blue', 'teal', s > a && s < b ? 1 : 0, far(i)); }, 4, far);
      if (neck) bracket(cx, cy, S, axial(a), axial(Math.min(b, LONG)), Q2, 'teal', 'neck');
      else bracket(cx, cy, S, 0, axial(Math.min(b, LONG)), Q2, 'gold', 'cap');
      if (type.value === 'cross' && cam[6] < 0.05) {   // the cross-cap sign: opposite points of the end sphere are one point
        var tr = Math.max(6, 0.55 * S), sx = cx, sy = cy;
        fig.circle(sx, sy, tr, { fill: fig.color('stage', 0.92), ring: 'fg', ringWidth: 1.8 });
        fig.line(sx - 0.7 * tr, sy - 0.7 * tr, sx + 0.7 * tr, sy + 0.7 * tr, { color: 'fg', width: 1.8 }); fig.line(sx - 0.7 * tr, sy + 0.7 * tr, sx + 0.7 * tr, sy - 0.7 * tr, { color: 'fg', width: 1.8 });
      }
      loop(cx, cy, S * axial(c), 1.02 * S * psi(c), 'gold', 2.4);
      var at = place(); probe.x = at[0]; probe.y = at[1];

      // the same tube rescaled so that R = 1 at the probe, over the model cylinder
      var H2 = h - H, S2 = Math.min((w - (nar ? 16 : 60)) / (2.3 / e * Math.abs(cam[0]) + 1), 0.3 * H2 / (Q2 + e)), my = H + 0.53 * H2, mx = w / 2, reach = Math.max(1.15 / e, 0.5 * w / S2 / Math.max(0.3, Math.abs(cam[0])));
      fig.line(nar ? 12 : 28, H, w - (nar ? 12 : 28), H, { color: 'grid', width: 1 });
      var lo = Math.max(0, c - reach / k), hi = c + reach / k, zc = axial(c), n = N;
      for (i = 0; i < n; i++) { var u = i / (n - 1), s = lo === 0 ? hi * Math.sinh(2 * u) / Math.sinh(2) : lo + (hi - lo) * u; SS[i] = s; X[i] = S2 * k * (axial(s) - zc); R[i] = s ? S2 * k * psi(s) : 0; }
      ctx.save(); ctx.beginPath(); ctx.rect(0, H + 1, w, H2); ctx.clip();
      solid(mx, my, X, R, n, function (i) {
        var s = (SS[i] + SS[i + 1]) / 2, z = Math.abs(s - c) * k, ok = Math.abs(k * psi(s) - Q2) <= e, ins = z <= 1 / e;
        return ins ? ramp('red', 'teal', ok ? 1 : 0) : ramp('blue', 'blue', 0, 0.35 + 0.5 * Kit.clamp((z - 1 / e) / (reach - 1 / e + 0.01), 0, 1));
      }, 4);
      var l = Math.sqrt(cam[0] * cam[0] + cam[3] * cam[3]) || 1, ux = cam[0] / l, uy = -cam[3] / l, zx = S2 / e * cam[0], zy = -S2 / e * cam[3];
      for (var side = -1; side < 2; side += 2) {   // the band of radii allowed by epsilon
        var r0 = side * S2 * (Q2 - e), r1 = side * S2 * (Q2 + e);
        ctx.beginPath(); ctx.moveTo(mx - zx - uy * r0, my - zy + ux * r0); ctx.lineTo(mx + zx - uy * r0, my + zy + ux * r0); ctx.lineTo(mx + zx - uy * r1, my + zy + ux * r1); ctx.lineTo(mx - zx - uy * r1, my - zy + ux * r1); ctx.closePath();
        ctx.fillStyle = fig.color('muted', 0.3); ctx.fill();
      }
      ghost(mx, my, [-S2 / e, S2 / e], [S2 * Q2, S2 * Q2], 2);
      loop(mx, my, 0, 1.01 * S2 * k * psi(c), 'gold', 2.6);
      ctx.restore();
      bracket(mx, my, S2, -1 / e, 1 / e, Q2 + e, neck ? 'teal' : 'red', 'len');
      fig.label('R1', nar ? 12 : 28, H + 8, { anchor: 'nw', color: 'gold', size: 14 });
      fig.mathText([{ tex: 'rt' }], nar ? w - 62 : w - 100, nar ? h - 14 : H + 18, { size: 13, color: 'muted' });
    };
  }
});
