/* Ricci flow on a bumpy sphere of revolution, tinted by its Gaussian curvature K, beside the profile of K along a
   meridian. The metric stays conformal to the round one, g = u g_round, and u solves u_t = (log u)'' - 2. */
Kit.register('pc3-surface-smoothing', {
  tex: { K: 'K', s: 's/\\ell', avg: '\\overline{K}' },
  init: function (fig) {
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, TAU = 2 * Math.PI, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 24, y: 20, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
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
    var NC = 96, NF = 80, M = 49, KM = 4, CC = 1.15;
    var SHAPES = {                            // radius of the starting curve at angle a from one end of the axis
      two: function (a) { return 1 + 0.42 * Math.cos(2 * a); },
      three: function (a) { return 1 + 0.2 * Math.cos(4 * a) + 0.1 * Math.cos(2 * a); },
      odd: function (a) { return 1 + 0.24 * Math.cos(a) + 0.24 * Math.cos(2 * a) + 0.12 * Math.cos(3 * a); }
    };
    var time = fig.player({ duration: 8, autoplay: false, value: 0.03, reduced: 0.5, label: 'Time', format: function (u) { return 't = ' + Kit.fmt(when(u), 3); } });
    var pick = fig.select({ label: 'Start', options: [['two', 'Dumbbell'], ['three', 'Three bumps'], ['odd', 'Lopsided']], value: 'two' });
    var keep = fig.toggle({ label: 'Keep area fixed', value: true });
    var blend = fig.follow(1);
    function when(u) { return 0.5 * (1 - Math.exp(-2 * CC * u)); }   // area 4 pi at the start, so the flow ends at t = 1/2
    function narrow() { return fig.w < 640; }
    pane(function (w, h) { return narrow() ? [0, 0, w, 0.5 * h] : [40, 0, 0.56 * w, h]; });
    var P = fig.plane({ x: [0, 1], y: [-KM, KM], pad: { t: 18, r: 16, b: 28, l: 38 }, box: function (w, h) { return narrow() ? [0, 0.51 * h, w, h] : [0.58 * w, 0, w, h]; } });
    var grip = fig.drag({ plane: P, x: 0.5, y: 0, r: 7, color: 'gold', constrain: function (x, y) { return [Kit.clamp(x, 0.01, 0.99), y]; } });

    function* flow(rho) {
      var h = Math.PI / NC, u = new Float64Array(NC), wt = new Float64Array(NC), fl = new Float64Array(NC + 1), i, j, k;
      for (i = 0; i <= NC; i++) fl[i] = Math.sin(i * h) / h;
      for (i = 0; i < NC; i++) wt[i] = Math.cos(i * h) - Math.cos((i + 1) * h);
      // conformal coordinate of the starting curve: log tan(theta/2) = integral of ds / r, and half the area on each side
      var NA = 2400, da = Math.PI / NA, G = new Float64Array(NA + 1), AR = new Float64Array(NA + 1), rr = new Float64Array(NA + 1), prev = 0;
      for (i = 0; i <= NA; i++) {
        var a = Kit.clamp(i * da, 1e-5, Math.PI - 1e-5), r = rho(a), rp = (rho(a + 1e-4) - rho(a - 1e-4)) / 2e-4, sp = Math.hypot(r, rp), reg = (sp / r - 1) / Math.sin(a);
        rr[i] = r * Math.sin(a);
        if (i) { G[i] = G[i - 1] + 0.5 * da * (reg + prev); AR[i] = AR[i - 1] + da * sp * 0.5 * (rr[i] + rr[i - 1]); }
        prev = reg;
        if (i % 300 === 0) yield 0.01;
      }
      for (i = 0; AR[i] < AR[NA] / 2; i++);
      var shift = Math.log(Math.tan(i * da / 2)) + G[i], norm = 2 / AR[NA];
      for (i = 0, j = 1; i < NC; i++) {
        var th = (i + 0.5) * h, want = Math.log(Math.tan(th / 2)) + shift;
        while (j < NA - 1 && Math.log(Math.tan(j * da / 2)) + G[j] < want) j++;
        var lo = Math.log(Math.tan((j - 1 || 0.01) * da / 2)) + G[j - 1], hi = Math.log(Math.tan(j * da / 2)) + G[j], ang = function (v) { return Math.atan(Math.exp(v)); }, f = Kit.clamp((ang(want) - ang(lo)) / (ang(hi) - ang(lo)), 0, 1);   // linear in an angle, smooth at both poles
        u[i] = Math.pow((rr[j - 1] + f * (rr[j] - rr[j - 1])) / Math.sin(th), 2) * norm;
      }
      for (i = 0, k = 0; i < NC; i++) k += u[i] * wt[i];
      for (i = 0; i < NC; i++) u[i] *= 2 / k;
      var X = new Float32Array((NF + 1) * M), R = new Float32Array((NF + 1) * M), K = new Float32Array((NF + 1) * M);
      var lw = new Float64Array(NC), KK = new Float64Array(NC), C = new Float64Array(NC), D = new Float64Array(NC), S = new Float64Array(NC + 2), Q = new Float64Array(NC + 2), Z = new Float64Array(NC + 2), KE = new Float64Array(NC + 2);
      function record(n) {
        var t = when(n / NF), size = 1 / Math.sqrt(1 - 2 * t), i;
        for (i = 0; i < NC; i++) lw[i] = Math.log(u[i]);
        for (i = 0; i < NC; i++) { var d = (i < NC - 1 ? fl[i + 1] * (lw[i + 1] - lw[i]) : 0) - (i ? fl[i] * (lw[i] - lw[i - 1]) : 0); KK[i] = (2 - d / wt[i]) / (2 * u[i]); }
        S[0] = Q[0] = Z[0] = 0; KE[0] = KK[0]; KE[NC + 1] = KK[NC - 1];
        for (i = 1; i <= NC + 1; i++) {
          var q0 = Math.sqrt(u[Math.max(0, i - 2)]), q1 = Math.sqrt(u[Math.min(NC - 1, i - 1)]), ds = 0.5 * (q0 + q1) * (i === 1 || i === NC + 1 ? h / 2 : h);
          Q[i] = i === NC + 1 ? 0 : q1 * Math.sin((i - 0.5) * h); S[i] = S[i - 1] + ds;
          Z[i] = Z[i - 1] + Math.sqrt(Math.max(0, ds * ds - (Q[i] - Q[i - 1]) * (Q[i] - Q[i - 1])));
          if (i <= NC) KE[i] = KK[i - 1];
        }
        for (i = 0, j = 1; i < M; i++) {
          var want = i / (M - 1) * S[NC + 1];
          while (j < NC + 1 && S[j] < want) j++;
          var f = (want - S[j - 1]) / (S[j] - S[j - 1]), o = n * M + i;
          X[o] = size * (Z[j - 1] + f * (Z[j] - Z[j - 1]) - Z[NC + 1] / 2);
          R[o] = i % (M - 1) ? size * (Q[j - 1] + f * (Q[j] - Q[j - 1])) : 0;
          K[o] = (KE[j - 1] + f * (KE[j] - KE[j - 1])) / (size * size);
        }
      }
      record(0);
      for (var n = 1; n <= NF; n++) {
        var dt = (when(n / NF) - when((n - 1) / NF)) / 14;
        for (var st = 0; st < 14; st++) {     // one linearly implicit step: a tridiagonal solve
          for (i = 0; i < NC; i++) lw[i] = Math.log(u[i]);
          for (i = 0; i < NC; i++) {
            var lo2 = i ? fl[i] : 0, up = i < NC - 1 ? fl[i + 1] : 0, A = i ? -dt * lo2 / u[i - 1] : 0, B = wt[i] + dt * (lo2 + up) / u[i], E = i < NC - 1 ? -dt * up / u[i + 1] : 0;
            var rhs = dt * ((up ? up * (lw[i + 1] - lw[i]) : 0) - (lo2 ? lo2 * (lw[i] - lw[i - 1]) : 0) - 2 * wt[i]), m = B - (i ? A * C[i - 1] : 0);
            C[i] = E / m; D[i] = (rhs - (i ? A * D[i - 1] : 0)) / m;
          }
          for (i = NC - 1; i >= 0; i--) { if (i < NC - 1) D[i] -= C[i] * D[i + 1]; u[i] += D[i]; }
          if (st % 5 === 4) yield n / NF;
        }
        record(n);
      }
      // scaled so that the area is 4 pi in every frame; the ranges of K hold every frame, at fixed area and shrinking
      function range(at) {
        var lo = 0, hi = 0;
        for (var i = 0; i < K.length; i++) { var v = K[i] * at(Math.floor(i / M)); lo = Math.min(lo, v); hi = Math.max(hi, v); }
        return [lo - 0.06 * (hi - lo), hi + 0.06 * (hi - lo)];
      }
      return { X: X, R: R, K: K, held: range(function () { return 1; }), free: range(function (n) { return 1 / (1 - 2 * when(n / NF)); }) };
    }
    var jobs = {}, X = new Float64Array(M), R = new Float64Array(M), K = new Float64Array(M), px = new Float64Array(M), pr = new Float64Array(M), sx = [];
    for (var i0 = 0; i0 < M; i0++) sx.push(i0 / (M - 1));
    function tone(k) { return Math.pow(Math.min(1, Math.abs(k) / KM), 0.7); }
    function hue(k) { return k < 0 ? 'red' : 'teal'; }

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, nar = narrow(), key = pick.value, i;
      if (!jobs[key]) jobs[key] = fig.job(function () { return flow(SHAPES[key]); }, { budget: 4 });
      var job = jobs[key], res = job.done ? job.result : null, t = when(time.value), fix = blend.to(keep.value ? 1 : 0).value;
      var bw = nar ? w - 60 : 0.56 * w - 50, bh = nar ? 0.5 * h : h, cx = nar ? w / 2 + 16 : 50 + bw / 2, cy = bh / 2;
      // signed color bar
      var long = Math.min(120, bh - 44), bx = nar ? 10 : 20, by = bh / 2 - long / 2 + 6;
      for (i = 0; i < 17; i++) { var kv = KM * (i / 8 - 1); fig.rect(bx, by + long - (i + 1) * long / 17, 9, long / 17 + 0.6, { fill: css(mix(rgb('blue'), rgb(hue(kv)), tone(kv))) }); }
      fig.label('K', bx + 5, by - 6, { anchor: 's', color: 'fg', size: 13 });
      fig.text('+' + KM, bx + 14, by + 5, { color: 'teal', size: 11, baseline: 'middle' });
      fig.text('0', bx + 14, by + long / 2, { color: 'blue', size: 11, baseline: 'middle' });
      fig.text('−' + KM, bx + 14, by + long - 5, { color: 'red', size: 11, baseline: 'middle' });
      if (res) { P.view.y0 = res.free[0] + fix * (res.held[0] - res.free[0]); P.view.y1 = res.free[1] + fix * (res.held[1] - res.free[1]); P.update(); }
      var yStep = P.view.y1 - P.view.y0 > 13 ? 5 : nar ? 4 : 2;
      P.grid({ xStep: 0.25, yStep: yStep });
      P.axes({ edge: true, xStep: 0.25, yStep: yStep });
      fig.label('s', P.X(0.875), P.box.b + 5, { anchor: 'n', color: 'muted', size: 13, id: 'xaxis' });
      fig.label('K', P.box.l, P.box.t - 2, { anchor: 'sw', color: 'muted', size: 13, id: 'yaxis' });
      if (!res) {
        fig.text('flowing: ' + Math.round(100 * job.progress) + '%', cx, cy, { color: 'muted', size: 12, align: 'center' });
        grip.y = 1; fig.more();
        return;
      }
      var fr = Math.min(NF - 1e-6, time.value * NF), n = Math.floor(fr), f = fr - n, a = n * M, b = a + M, size = Math.sqrt(1 - 2 * t), scale = fix + (1 - fix) * size, kk = 1 / (scale * scale);
      var far = 0; for (i = 0; i < M; i++) far = Math.max(far, res.R[i]);
      var S = Math.min(0.43 * bw / Math.max(-res.X[0] * Math.abs(cam[0]) + far * Math.abs(cam[1]), 1.1), 0.44 * bh / Math.max(far + 0.25, 1.05));
      for (i = 0; i < M; i++) {
        X[i] = S * scale * (res.X[a + i] + f * (res.X[b + i] - res.X[a + i])); R[i] = S * scale * (res.R[a + i] + f * (res.R[b + i] - res.R[a + i]));
        K[i] = kk * (res.K[a + i] + f * (res.K[b + i] - res.K[a + i])); px[i] = S * res.X[i]; pr[i] = S * res.R[i];
      }
      solid(cx, cy, X, R, M, function (i) { var k = (K[i] + K[i + 1]) / 2; return ramp('blue', hue(k), tone(k)); }, 6);
      ghost(cx, cy, px, pr, M);
      var g = grip.x * (M - 1), gi = Math.min(M - 2, Math.floor(g)), gf = g - gi, Kg = K[gi] + gf * (K[gi + 1] - K[gi]);
      loop(cx, cy, X[gi] + gf * (X[gi + 1] - X[gi]), 1.01 * (R[gi] + gf * (R[gi + 1] - R[gi])), 'gold', 3);
      // the profile of K along a meridian
      function at(x) { var v = Kit.clamp(x, 0, 1) * (M - 1), i = Math.min(M - 2, Math.floor(v)); return K[i] + (v - i) * (K[i + 1] - K[i]); }
      P.fillBetween(function (x) { return Math.max(0, at(x)); }, 0, 0, 1, { color: 'teal', alpha: 0.13 });
      P.fillBetween(function (x) { return Math.min(0, at(x)); }, 0, 0, 1, { color: 'red', alpha: 0.2 });
      P.hline(0, { color: 'muted', width: 1.2 });
      P.path(sx, res.K.subarray(0, M), { color: 'muted', width: 1.3, dash: [4, 4] });
      P.hline(kk, { color: 'teal', width: 1.8, dash: [7, 4] });
      P.path(sx, K, { color: 'blue', width: 2.6 });
      grip.y = Kg;
      // the readouts sit above the plot, since the curve can reach every corner of it
      var end = P.box.r;
      [['avg', kk, 'teal'], ['K', Kg, 'gold']].forEach(function (q) {
        var str = ' = ' + Kit.fmt(q[1], { digits: 2, sign: true }), wide = fig.labelSize(q[0], 12.5).w + fig.measure(str, 12.5, 600);
        fig.mathText([{ tex: q[0] }, str], end - wide, P.box.t - 10, { size: 12.5, weight: 600, color: q[2] });
        end -= wide + 16;
      });
    };
  }
});
