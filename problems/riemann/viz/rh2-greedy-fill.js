/* Model on the 2-sphere. A translate v captures the directions p with |<p, v>| > cos 40 degrees, two opposite caps. The
   greedy step takes the candidate that captures the most sample points not yet captured. Shares are measured on 3,000
   evenly spread points. The dashed bound is 4/b^2 at b = 10. */
Kit.register('rh2-greedy-fill', {
  tex: { bound: '4/b^2' },
  init: function (fig) {
    var N = 3000, C = Math.cos(40 * Math.PI / 180), pts = sphere(N), cand = sphere(700), own = new Int16Array(N), V = [], share = [1], fresh = -1, GOAL = 0.04;
    var az = 35, el = 25, S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), cx = 0, cy = 0, R = 1, ca, sa, ce, se, sweep = fig.tween(1), ready = false, busy = false, i;
    for (i = 0; i < N; i++) own[i] = -1;
    function sphere(n) {
      for (var a = new Float32Array(3 * n), g = Math.PI * (3 - Math.sqrt(5)), k = 0; k < n; k++) { var z = 1 - (2 * k + 1) / n, r = Math.sqrt(1 - z * z); a[3 * k] = r * Math.cos(g * k); a[3 * k + 1] = r * Math.sin(g * k); a[3 * k + 2] = z; }
      return a;
    }
    function gain(x, y, z) { for (var k = 0, s = 0; k < N; k++) if (own[k] < 0) { var d = pts[3 * k] * x + pts[3 * k + 1] * y + pts[3 * k + 2] * z; if (d > C || d < -C) s++; } return s; }
    function place(x, y, z, quiet) {
      if (V.length >= 18 || share[share.length - 1] === 0) return;
      for (var k = 0, left = 0, id = V.length; k < N; k++) if (own[k] < 0) { var d = pts[3 * k] * x + pts[3 * k + 1] * y + pts[3 * k + 2] * z; if (d > C || d < -C) own[k] = id; else left++; }
      V.push([x, y, z]); share.push(left / N); fresh = quiet ? -1 : id;
      if (!quiet) { sweep.set(0); sweep.to(1, 900, 'inOutCubic'); }
    }
    function* best(quiet) {
      for (var k = 0, b = -1, bi = 0; k < 350; k++) { var g = gain(cand[3 * k], cand[3 * k + 1], cand[3 * k + 2]); if (g > b) { b = g; bi = k; } if (k % 12 === 11) yield k / 350; }
      place(cand[3 * bi], cand[3 * bi + 1], cand[3 * bi + 2], quiet);
    }
    function wipe() { V = []; share = [1]; fresh = -1; for (var k = 0; k < N; k++) own[k] = -1; fig.redraw(); }
    function opening() { ready = false; fig.job(function* () { for (var j = 0; j < 3; j++) yield* best(true); ready = true; }); }
    opening();
    fig.button({ label: 'Pick best', onClick: function () { if (busy || !ready) return; busy = true; fig.job(function* () { yield* best(false); busy = false; }); } });
    fig.button({ label: 'Clear', onClick: function () { if (!busy && ready) wipe(); } });
    fig.onReset = function () { az = 35; el = 25; if (!busy && ready) { wipe(); opening(); } };
    S.pan = function (dx, dy) { az -= dx * 0.35; el = Kit.clamp(el + dy * 0.35, -80, 80); fig.redraw(); };
    S.zoom = function () {};
    S.panZoom = true;
    fig.probe({ plane: S, crosshair: false, marker: false, pick: function (x, y) {
      if (busy || !ready) return;
      var u = (x - cx) / R, v = (cy - y) / R, q = u * u + v * v;
      if (q > 1) return;
      var d = -Math.sqrt(1 - q), f = v * se + d * ce;                   // back from the view to the sphere
      place(u * ca + f * sa, -u * sa + f * ca, v * ce - d * se, false);
    } });
    var P = fig.plane({ x: [0, 10], y: [0, 1], pad: { t: 24, r: 14, b: 28, l: 44 }, box: function (w, h) { return [0.6 * w, (w < 560 ? 0.2 : 0.1) * h, w, 0.94 * h]; } });
    // the edge of the cap of angle ang about sign * v, its front or back part
    function rim(v, sign, ang, front, style) {
      var x0 = sign * v[0], y0 = sign * v[1], z0 = sign * v[2], ax = Math.abs(z0) < 0.9 ? -y0 : 0, ay = Math.abs(z0) < 0.9 ? x0 : -z0, az0 = Math.abs(z0) < 0.9 ? 0 : y0;
      var L = Math.hypot(ax, ay, az0), ctx = fig.ctx, on = false, sn = Math.sin(ang), cs = Math.cos(ang);
      ax /= L; ay /= L; az0 /= L;
      var bx = y0 * az0 - z0 * ay, by = z0 * ax - x0 * az0, bz = x0 * ay - y0 * ax;
      ctx.beginPath();
      for (var k = 0; k <= 48; k++) {
        var c = Math.cos(k * Math.PI / 24) * sn, s = Math.sin(k * Math.PI / 24) * sn, x = x0 * cs + ax * c + bx * s, y = y0 * cs + ay * c + by * s, z = z0 * cs + az0 * c + bz * s, f = x * sa + y * ca;
        if ((f * ce - z * se < 0) === front) { ctx[on ? 'lineTo' : 'moveTo'](cx + R * (x * ca - y * sa), cy - R * (z * ce + f * se)); on = true; } else on = false;
      }
      fig.stroke(style); ctx.stroke();
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, D = Math.PI / 180, k, j, B = 4;
      S.view.x1 = w; S.view.y0 = h; S.view.y1 = 0; S.update(); S.panZoom = !narrow;
      ca = Math.cos(az * D); sa = Math.sin(az * D); ce = Math.cos(el * D); se = Math.sin(el * D);
      cx = 0.3 * w; cy = 0.5 * h; R = Math.min(0.27 * w, 0.44 * h);
      var t = sweep.value, cut = Kit.lerp(1, C, t), flash = fresh >= 0 ? 1 - t * t * t : 0;

      // the body of the sphere
      var g = ctx.createRadialGradient(cx - 0.35 * R, cy - 0.4 * R, 0.1 * R, cx, cy, R);
      g.addColorStop(0, fig.color('muted', 0.16)); g.addColorStop(0.75, fig.color('muted', 0.3)); g.addColorStop(1, fig.color('muted', 0.5));
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill();

      // sample points in front, in batches by state and depth
      var size = R * 0.031;
      for (var st = 0; st < 3; st++) for (j = 0; j < B; j++) {
        if (st === 2 && flash < 0.01) continue;
        ctx.beginPath();
        for (k = 0; k < N; k++) {
          var x = pts[3 * k], y = pts[3 * k + 1], z = pts[3 * k + 2], f = x * sa + y * ca, n = z * se - f * ce;
          if (n <= 0.02 || Math.min(B - 1, Math.floor(n * B)) !== j) continue;
          var o = own[k], lit = o >= 0;
          if (lit && o === fresh) { var d = x * V[o][0] + y * V[o][1] + z * V[o][2]; if (Math.abs(d) < cut) lit = false; }
          if ((st === 0) === lit || (st === 2 && o !== fresh)) continue;
          var s = st ? size * (0.55 + 0.6 * n) : size * (0.25 + 0.25 * n), X = cx + R * (x * ca - y * sa), Y = cy - R * (z * ce + f * se);
          ctx.moveTo(X + s, Y); ctx.arc(X, Y, s, 0, 6.2832);
        }
        ctx.fillStyle = st === 0 ? fig.color('muted', 0.4 + 0.12 * j) : st === 1 ? fig.color('teal', 0.42 + 0.19 * j) : fig.color('fg', flash * (0.5 + 0.15 * j)); ctx.fill();
      }
      for (j = 0; j < V.length; j++) {
        var hot = j === V.length - 1, A = Math.acos(j === fresh ? cut : C);
        for (k = -1; k < 2; k += 2) {
          rim(V[j], k, A, true, { color: 'teal', width: hot ? 2.2 : 1.2, alpha: hot ? 1 : 0.5 });
          var vf = k * (V[j][0] * sa + V[j][1] * ca), vz = k * V[j][2];
          if (vf * ce - vz * se < 0) fig.circle(cx + R * k * (V[j][0] * ca - V[j][1] * sa), cy - R * (vz * ce + vf * se), hot ? 5 : 3.5, { fill: 'teal', ring: 'stage', ringWidth: 1.5 });
        }
      }
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); fig.stroke({ color: 'muted', width: 1.25, alpha: 0.7 }); ctx.stroke();

      // the share not yet captured
      var last = share.length - 1, now = fresh >= 0 && last ? Kit.lerp(share[last - 1], share[last], t) : share[last], b = P.box, xm = Math.max(10, last + 1);
      P.view.x1 = xm; P.update();
      P.grid({ xStep: 2, yStep: 0.25 }); P.axes({ edge: true, xStep: 2, yTicks: [[0, '0'], [0.25, '25%'], [0.5, '50%'], [0.75, '75%'], [1, '100%']] });
      P.segment(0, GOAL, xm, GOAL, { color: 'blue', width: 1.5, dash: [5, 4] });
      fig.label('bound', b.r, P.Y(GOAL) - 3, { anchor: 'se', color: 'blue', size: narrow ? 11.5 : 13 });
      var xs = [], ys = [];
      for (k = 0; k < last; k++) { xs.push(k); ys.push(share[k]); }
      xs.push(last ? last - 1 + (fresh >= 0 ? t : 1) : 0); ys.push(now);
      var ex = P.X(xs[xs.length - 1]), ey = P.Y(now);
      ctx.beginPath(); ctx.moveTo(P.X(0), b.b); for (k = 0; k < xs.length; k++) ctx.lineTo(P.X(xs[k]), P.Y(ys[k])); ctx.lineTo(ex, b.b); ctx.closePath(); ctx.fillStyle = fig.color('red', 0.13); ctx.fill();
      P.path(xs, ys, { color: 'red', width: 2.5 });
      for (k = 0; k < last; k++) fig.circle(P.X(k), P.Y(share[k]), 3, { fill: 'red', ring: 'stage', ringWidth: 1.5 });
      fig.circle(ex, ey, 11, { fill: 'red', alpha: 0.18 }); fig.circle(ex, ey, 5, { fill: 'red', ring: 'stage', ringWidth: 2 });
      fig.panel([['translates', String(last), 'teal'], ['unlit', (100 * now).toFixed(1) + '%', 'red']], { plane: narrow ? S : P, at: 'ne', compact: false });
      fig.text('model', 10, 18, { color: 'muted', size: 11 });
    };
  }
});
