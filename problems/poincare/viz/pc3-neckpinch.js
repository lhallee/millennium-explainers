/* Ricci flow of a rotationally symmetric dumbbell three-sphere, solved in the page. A thin waist pinches and a thick
   one fills out and shrinks to a round point; which one happens is read off the computation. */
Kit.register('pc3-neckpinch', {
  tex: { a: 'a', R: 'R', psi2: '\\psi_{\\mathrm{neck}}^2', psi: '\\psi_{\\mathrm{neck}}', t: 't', two: '2(T - t)', four: '4(T - t)' },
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
    var N = 50, HALF = 30, M = 2 * HALF - 1, WAISTS = [0.2, 0.3, 0.45, 0.7, 1];
    var waist = fig.slider({ label: 'Waist', tex: 'a', values: WAISTS, value: 0.2, format: function (v) { return Kit.fmt(v, 2); } });
    var time = fig.player({ duration: 8, autoplay: false, value: 0.684, reduced: 0.684, label: 'Time', format: function (u) { return Kit.fmt(100 * (1 - (1 - u) * (1 - u)), 0) + '% of T'; } });
    var zoom = fig.toggle({ label: 'Zoom to the neck', value: false }), blend = fig.follow(0, { tau: 0.18 });
    function narrow() { return fig.w < 640; }
    pane(function (w, h) { return narrow() ? [0, 0, w, 0.56 * h] : [48, 0, 0.64 * w, h]; });
    var P = fig.plane({ x: [0, 1], y: [0, 1], pad: { t: 22, r: 18, b: 28, l: 44 }, box: function (w, h) { return narrow() ? [0, 0.57 * h, w, h] : [0.65 * w, 0.12 * h, w, 0.92 * h]; } });

    /* Half of the sphere, from a pole to the waist: g = e^(2p) dtheta^2 + e^(2q) sin(theta)^2 g_(S^2), in the
       DeTurck gauge, with theta re-spaced along arc length whenever the gauge has stretched. */
    function* flow(a) {
      var h = Math.PI / 2 / N, p = new Float64Array(N + 2), q = new Float64Array(N + 2), P1 = new Float64Array(N + 2), Q1 = new Float64Array(N + 2), c = new Float64Array(N + 2), sn = new Float64Array(N + 2);
      var S = new Float64Array(N + 3), W = new Float64Array(N + 3), i, k, t = 0, tmp;
      for (i = 1; i <= N; i++) {
        var th = (i - 0.5) * h, sb = Math.cos(th), cb = Math.sin(th), m0 = a + (1 - a) * sb * sb;
        c[i] = Math.cos(th) / Math.sin(th); sn[i] = Math.sin(th);
        q[i] = Math.log(m0); p[i] = Math.log(Math.hypot(cb, -sb * m0 + 2 * (1 - a) * cb * cb * sb));
      }
      function ends() { p[0] = p[1]; q[0] = q[1]; p[N + 1] = p[N]; q[N + 1] = q[N]; }
      function cubic(g0, g1, g2, g3, u) { return g1 + 0.5 * u * (g2 - g0 + u * (2 * g0 - 5 * g1 + 4 * g2 - g3 + u * (3 * (g1 - g2) + g3 - g0))); }
      function faces(F, x) {                  // F at cell faces 0..N
        var j = Math.min(N - 1, Math.floor(x));
        return cubic(j ? F[j - 1] : 2 * F[0] - F[1], F[j], F[j + 1], j < N - 1 ? F[j + 2] : 2 * F[N] - F[N - 1], x - j);
      }
      function mirror(F, j) { return F[j < 1 ? 1 - j : j > N ? 2 * N + 1 - j : j]; }
      function cells(F, x) {                  // F at cell centers 1..N, even at both ends
        x += 0.5; var j = Kit.clamp(Math.floor(x), 0, N);
        return cubic(mirror(F, j - 1), mirror(F, j), mirror(F, j + 1), mirror(F, j + 2), x - j);
      }
      function regauge(neck, wide) {
        var L = 0, foc = Kit.clamp(Math.log(wide / neck), 0, 1.6), i;
        for (i = 1; i <= N; i++) L += h * Math.exp(p[i]);
        function w(s) { return 1 + foc * Math.exp(-Math.pow((L - s) / (3 * neck + 0.1 * L), 2)); }
        S[0] = W[0] = 0;
        for (i = 1; i <= N; i++) { var d = h * Math.exp(p[i]); W[i] = W[i - 1] + d * w(S[i - 1] + d / 2); S[i] = S[i - 1] + d; }
        for (i = 1; i <= N; i++) {
          var goal = (i - 0.5) / N * W[N], lo = 0, hi = N, x = 0;
          for (var k = 0; k < 40; k++) { x = (lo + hi) / 2; if (faces(W, x) < goal) lo = x; else hi = x; }
          P1[i] = -Math.log(w(faces(S, x)) * Math.PI / 2 / W[N]); Q1[i] = cells(q, x) + Math.log(Math.sin(x * h) / sn[i]);
        }
        tmp = p; p = P1; P1 = tmp; tmp = q; q = Q1; Q1 = tmp; ends();
      }
      var out = { t: [], neck: [], wide: [], X: [], R: [], C: [] }, last = [9, 9, -1];
      var sc = new Float64Array(N + 2), ps = new Float64Array(N + 2), dp = new Float64Array(N + 2), sr = new Float64Array(N + 2);
      function record(neck, wide) {           // rings bunch toward the waist as it narrows
        var L = 0, i, j, k = Math.max(0.3, Math.log(wide / neck)), X = new Float32Array(HALF), R = new Float32Array(HALF), C = new Float32Array(HALF);
        for (i = 1; i <= N; i++) { var d = h * Math.exp(p[i]); sc[i] = L + d / 2; L += d; ps[i] = Math.exp(q[i]) * sn[i]; dp[i] = Math.exp(q[i] - p[i]) * ((q[i + 1] - q[i - 1]) / (2 * h) * sn[i] + c[i] * sn[i]); }
        for (i = 1; i <= N; i++) {
          var d2 = ((i < N ? dp[i + 1] : -dp[N]) - (i > 1 ? dp[i - 1] : dp[1])) / (2 * h) * Math.exp(-p[i]);
          sr[i] = -4 * d2 / ps[i] + 2 * (1 - dp[i] * dp[i]) / (ps[i] * ps[i]);
        }
        sr[1] = sr[2] = sr[3];                // the pole, where both curvatures are quotients of small numbers
        for (i = 0, j = N; i < HALF; i++) {
          var s = L - L * Math.sinh(k * i / (HALF - 1)) / Math.sinh(k);
          while (j > 1 && sc[j - 1] > s) j--;
          var x = s >= sc[N] ? N : s <= sc[1] ? 1 : j - 1 + (s - sc[j - 1]) / (sc[j] - sc[j - 1]);
          R[i] = i === HALF - 1 ? 0 : s <= sc[1] ? ps[1] * s / sc[1] : s >= sc[N] ? ps[N] : cubic(j > 2 ? ps[j - 2] : -ps[1], ps[j - 1], ps[j], j < N ? ps[j + 1] : ps[N], x - j + 1);
          var x0 = Math.floor(Math.min(x, N - 1)); C[i] = Math.log(Math.max(0.5, sr[x0] + (x - x0) * (sr[x0 + 1] - sr[x0])));
          if (i) { var ds = L * (Math.sinh(k * i / (HALF - 1)) - Math.sinh(k * (i - 1) / (HALF - 1))) / Math.sinh(k), dr = R[i] - R[i - 1]; X[i] = X[i - 1] + Math.sqrt(Math.max(0, ds * ds - dr * dr)); }
        }
        out.t.push(t); out.neck.push(neck); out.wide.push(wide); out.X.push(X); out.R.push(R); out.C.push(C);
        last = [Math.log(neck), Math.log(wide), t];
      }
      ends();
      for (var st = 0; st < 60000; st++) {
        var wide = 0, low = 1e9, pl = 1e9, ph = -1e9;
        for (i = 1; i <= N; i++) { wide = Math.max(wide, Math.exp(q[i]) * sn[i]); low = Math.min(low, p[i], q[i]); pl = Math.min(pl, p[i]); ph = Math.max(ph, p[i]); }
        var neck = Math.exp(q[N]) * sn[N];
        if (ph - pl > 1.6 || st === 0) { regauge(neck, wide); for (i = 1, low = 1e9; i <= N; i++) low = Math.min(low, p[i], q[i]); }
        var stop = neck < 0.012 || wide < 0.03;
        if (stop || Math.abs(Math.log(neck) - last[0]) > 0.025 || Math.abs(Math.log(wide) - last[1]) > 0.02 || t - last[2] > 0.004) record(neck, wide);
        if (stop) break;
        var dt = Math.min(0.3 * h * h * Math.exp(2 * low), 0.02 * neck * neck);
        for (i = 1; i <= N; i++) {
          var A = Math.exp(-2 * p[i]), B = Math.exp(-2 * q[i]), ct = c[i], p1 = (p[i + 1] - p[i - 1]) / (2 * h), q1 = (q[i + 1] - q[i - 1]) / (2 * h), p2 = (p[i + 1] - 2 * p[i] + p[i - 1]) / (h * h), q2 = (q[i + 1] - 2 * q[i] + q[i - 1]) / (h * h);
          var w = p[i] - q[i], g = Math.abs(w) < 1e-6 ? A : (B - A) / (2 * w);
          var y = p[i] + dt * (A * (p2 - p1 * p1 + 2 * q1 * q1 + 4 * q1 * ct) + B * (2 * ct * p1 - 4 * ct * q1 - 2)), z = q[i] + dt * (A * (q2 - 1) - B + 2 * ct * q1 * B);
          w = y - z; var d = w - w / (1 + 6 * ct * ct * g * dt);     // the stiff term at the pole, taken implicitly
          P1[i] = y - 2 * d / 3; Q1[i] = z + d / 3;
        }
        tmp = p; p = P1; P1 = tmp; tmp = q; q = Q1; Q1 = tmp; ends(); t += dt;
        if (st % 12 === 11) yield Math.min(0.99, 1 - neck);
      }
      k = out.t.length - 1;
      out.pinch = out.neck[k] < 0.6 * out.wide[k];
      out.T = t + (out.pinch ? out.neck[k] * out.neck[k] / 2 : out.wide[k] * out.wide[k] / 4);
      out.sq = out.neck.map(function (v) { return v * v; }).concat([0]); out.ts = out.t.concat([out.T]);
      out.top = Math.max.apply(null, out.sq);
      return out;
    }
    var jobs = {}, X = new Float64Array(M), R = new Float64Array(M), C = new Float64Array(M), gx = new Float64Array(M), gr = new Float64Array(M), LO = Math.log(6), HI = Math.log(1000);
    function heat(lr) { return Kit.clamp((lr - LO) / (HI - LO), 0, 1); }

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, nar = narrow(), a = waist.value, i;
      if (!jobs[a]) jobs[a] = fig.job(function () { return flow(a); }, { budget: 4 });
      var job = jobs[a], D = job.done ? job.result : null, zm = blend.to(zoom.value ? 1 : 0).value;
      var l = nar ? 40 : 56, bw = (nar ? w : 0.64 * w) - l - 8, bh = nar ? 0.56 * h : h, cx = l + bw / 2, cy = bh / 2;
      // color bar for the scalar curvature, logarithmic
      var long = Math.min(130, bh - 44), bx = nar ? 10 : 18, by = bh / 2 - long / 2 + 6;
      for (i = 0; i < 18; i++) fig.rect(bx, by + long - (i + 1) * long / 18, 9, long / 18 + 0.6, { fill: css(mix(rgb('blue'), rgb('red'), i / 17)) });
      fig.label('R', bx + 5, by - 6, { anchor: 's', color: 'fg', size: 13 });
      [6, 100, 1000].forEach(function (v) { fig.text(Kit.fmt(v, 0), bx + 13, by + long * (1 - heat(Math.log(v))), { color: v === 6 ? 'blue' : v === 100 ? 'muted' : 'red', size: 11, baseline: 'middle' }); });
      if (!D) { fig.text('flowing: ' + Math.round(100 * job.progress) + '%', cx, cy, { color: 'muted', size: 12, align: 'center' }); fig.more(); return; }
      var u = time.value, t = D.T * (1 - (1 - u) * (1 - u)), e = D.t.length - 1, n = Kit.clamp(Kit.upperBound(D.t, t) - 1, 0, e - 1), f = Kit.clamp((t - D.t[n]) / (D.t[n + 1] - D.t[n]), 0, 1);
      var tail = t > D.t[e] && !D.pinch ? Math.sqrt((D.T - t) / (D.T - D.t[e])) : 1, sq = t > D.t[e] ? D.sq[e] * (D.T - t) / (D.T - D.t[e]) : Math.pow(D.neck[n] + f * (D.neck[n + 1] - D.neck[n]), 2);
      var reach = Math.abs(cam[0]) * D.X[0][HALF - 1] + 0.35 * Math.abs(cam[1]), S0 = Math.min(0.47 * bw / Math.max(reach, 0.75), 0.42 * bh / (D.wide[0] + 0.12));
      var goal = 0.2 * Math.min(bw, 1.2 * bh), neck = (D.neck[n] + f * (D.neck[n + 1] - D.neck[n])) * tail, S = Math.exp((1 - zm) * Math.log(S0) + zm * Math.log(goal / Math.max(neck, 1e-3)));
      for (i = 0; i < HALF; i++) {
        var x = S * tail * (D.X[n][i] + f * (D.X[n + 1][i] - D.X[n][i])), r = S * tail * (D.R[n][i] + f * (D.R[n + 1][i] - D.R[n][i])), v = D.C[n][i] + f * (D.C[n + 1][i] - D.C[n][i]) - 2 * Math.log(Math.max(tail, 1e-3));
        X[HALF - 1 + i] = x; X[HALF - 1 - i] = -x; R[HALF - 1 + i] = R[HALF - 1 - i] = r; C[HALF - 1 + i] = C[HALF - 1 - i] = v;
        gx[HALF - 1 + i] = S0 * D.X[0][i]; gx[HALF - 1 - i] = -S0 * D.X[0][i]; gr[HALF - 1 + i] = gr[HALF - 1 - i] = S0 * D.R[0][i];
      }
      var ctx = fig.ctx;
      ctx.save(); ctx.beginPath(); ctx.rect(l - 6, 0, bw + 12, bh); ctx.clip();
      if (zm < 0.5) ghost(cx, cy, gx, gr, M);
      if (S * neck > 0.25 || D.pinch) solid(cx, cy, X, R, M, function (i) { return ramp('blue', 'red', heat((C[i] + C[i + 1]) / 2)); }, 4);
      if (zm > 0.5) { var far = bw; ghost(cx, cy, [-far, far], [goal, goal], 2, 'teal'); }
      if (S * neck > 0.6) loop(cx, cy, 0, S * neck * 1.01, 'gold', 2.6);
      ctx.restore();
      if (u > 0.985) fig.text(D.pinch ? 'pinched' : 'gone', cx, bh - 12, { color: 'red', size: 12.5, weight: 600, align: 'center' });
      // neck radius squared against time, with the line it must approach
      P.view.x1 = 1.4 * D.T; P.view.y1 = 1.2 * D.top; P.update();
      P.grid(); P.axes({ edge: true, xLabel: 't', yLabel: nar ? null : 'psi2' });
      var rate = D.pinch ? 2 : 4, from = Math.max(0, D.T - D.top / rate);
      P.segment(from, rate * (D.T - from), D.T, 0, { color: 'teal', width: 1.8, dash: [7, 4] });
      P.path(D.ts, D.sq, { color: 'blue', width: 2.6 });
      P.vline(t, { color: 'muted', width: 1.2, dash: [4, 4] });
      var mx = P.X(D.T), my = P.Y(0);
      fig.line(mx - 5, my - 5, mx + 5, my + 5, { color: 'red', width: 2.2 }); fig.line(mx - 5, my + 5, mx + 5, my - 5, { color: 'red', width: 2.2 });
      fig.text('T = ' + Kit.fmt(D.T, 3), mx + 8, my - (nar ? 9 : 28), { color: 'red', size: 11.5, weight: 600 });
      P.point(t, sq, { color: 'gold', r: 5.5 });
      fig.legend([{ color: 'blue', tex: 'psi2', width: 2.6 }, { color: 'teal', tex: D.pinch ? 'two' : 'four', dash: [7, 4] }], nar ? { plane: P, dir: 'row', x: P.box.l, y: P.box.t - 27, size: 12.5 } : { plane: P, dir: 'col', prefer: ['ne', 'sw', 'nw'], size: 12.5 });
    };
  }
});
