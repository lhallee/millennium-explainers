/* A ball far out on the cigar wraps around the tube, so in cigar x R the ratio Vol B(r) / r^3 falls below every floor
   kappa. The ball is centered 2r + 2 from the tip, where the space is flat up to an exponentially small error. */
Kit.register('pc3-cigar-ratio', {
  tex: { ratio: '\\Vol B(r)/r^3', r: 'r', kappa: '\\kappa', flat: '\\RR^3', cig: '\\mathrm{cigar} \\times \\RR', pi: '\\pi', turn: '2\\pi' },
  init: function (fig) {
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, TAU = 2 * Math.PI, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 18, y: 20, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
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
    var rad = fig.slider({ label: 'Radius', tex: 'r', min: 0.5, max: 40, scale: 'log', value: 10, marks: [{ at: Math.PI, color: 'gold', title: 'the ball meets itself' }] });
    var kap = fig.slider({ label: 'Floor', tex: 'kappa', min: 0.5, max: 4.15, step: 0.05, value: 2.5 });
    var ease = fig.follow(Math.log(10));
    function narrow() { return fig.w < 640; }
    function split(h) { return Math.round((narrow() ? 0.36 : 0.4) * h); }
    pane(function (w, h) { return [0, 0, w, split(h)]; });
    var P = fig.plane({ x: [0.5, 40], y: [0, 5], xLog: true, pad: { t: 20, r: 20, b: 28, l: 34 }, box: function (w, h) { return [narrow() ? 0 : 0.43 * w, split(h), w, h]; } });
    var FLAT = 4 * Math.PI / 3, N = 46, X = new Float64Array(N), R = new Float64Array(N), T = new Float64Array(N);
    function ratio(r) { return r <= Math.PI ? FLAT : 2 * Math.PI * Math.PI / r - 2 * Math.pow(Math.PI, 4) / (3 * r * r * r); }
    function crossing(k) { var lo = Math.PI, hi = 200; for (var i = 0; i < 40; i++) { var m = (lo + hi) / 2; if (ratio(m) > k) lo = m; else hi = m; } return lo; }
    // distance along the axis of the embedded cigar at arc length s: past the tip it runs at unit speed
    var ZT = [0], ZH = 0.05;
    for (var zi = 1; zi <= 120; zi++) { var sm = (zi - 0.5) * ZH, sech = 1 / Math.cosh(sm); ZT.push(ZT[zi - 1] + ZH * Math.sqrt(1 - Math.pow(sech, 4))); }
    function axial(s) { var v = s / ZH; if (v >= 120) return ZT[120] + s - 6; var i = Math.floor(v); return ZT[i] + (v - i) * (ZT[i + 1] - ZT[i]); }

    /* A bare circle: the kit's circle is a filled dot. */
    function rim(x, y, r, color, width, dash) {
      var ctx = fig.ctx; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.setLineDash(dash || []);
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); ctx.setLineDash([]);
    }
    /* The part of the ball on the near side of the tube: |phi| up to the smaller of pi and sqrt(r^2 - x^2). */
    function patch(cx, cy, S, c, r) {
      var ctx = fig.ctx, phi0 = Math.atan2(cam[8], cam[7]), nx = 36, np = 10, sh = ramp('gold', 'gold', 0), edge = [[], []], i, j;
      function at(x, phi) { var a = Math.cos(phi0 + phi), b = Math.sin(phi0 + phi); return [cx + cam[0] * x + cam[1] * S * a, cy - cam[3] * x - S * (cam[4] * a + cam[5] * b)]; }
      ctx.setLineDash([]); ctx.lineWidth = 0.8;
      var old = null;
      for (i = 0; i <= nx; i++) {
        var u = -Math.cos(i / nx * Math.PI), m = Math.min(Math.PI / 2, r * Math.sqrt(Math.max(0, 1 - u * u))), x = S * (c + r * u), row = [];
        for (j = 0; j <= np; j++) row.push(at(x, m * (2 * j / np - 1)));
        if (m < Math.PI / 2 - 1e-6) { edge[0].push(row[0]); edge[1].push(row[np]); } else { edge[0].push(null); edge[1].push(null); }
        if (old) for (j = 0; j < np; j++) {
          var q = phi0 + (m + old.m) / 2 * (2 * (j + 0.5) / np - 1), a = Math.cos(q), b = Math.sin(q), v = cam[7] * a + cam[8] * b, lit = -0.5 * cam[1] * a + 0.62 * (cam[4] * a + cam[5] * b) + 0.6 * v;
          var col = sh[Math.max(0, Math.min(LV - 1, Math.round(LV * (0.2 + 0.76 * lit))))];
          ctx.fillStyle = col; ctx.strokeStyle = col; ctx.beginPath();
          ctx.moveTo(old[j][0], old[j][1]); ctx.lineTo(old[j + 1][0], old[j + 1][1]); ctx.lineTo(row[j + 1][0], row[j + 1][1]); ctx.lineTo(row[j][0], row[j][1]); ctx.closePath();
          ctx.fill(); ctx.stroke();
        }
        old = row; old.m = m;
      }
      ctx.strokeStyle = fig.color('gold'); ctx.lineWidth = 2.2; ctx.beginPath();
      edge.forEach(function (side) { for (var i = 0, on = false; i < side.length; i++) { if (!side[i]) { on = false; continue; } if (on) ctx.lineTo(side[i][0], side[i][1]); else ctx.moveTo(side[i][0], side[i][1]); on = true; } });
      ctx.stroke();
    }

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, nar = narrow(), H = split(h), r = Math.exp(ease.to(Math.log(rad.value)).value), k = kap.value, c = 2 * r + 2, i, ctx = fig.ctx;
      var len = c + r + Math.max(1.5, 0.12 * r), S = Math.min((w - (nar ? 24 : 60)) / (len * Math.abs(cam[0]) + 2.2), 0.3 * H), cx = w / 2 - cam[0] * S * len / 2, cy = H / 2 + cam[3] * S * len / 2;
      for (i = 0; i < N; i++) { var s = len * Math.sinh(3.6 * i / (N - 1)) / Math.sinh(3.6); T[i] = s; X[i] = S * axial(s); R[i] = i ? S * Math.tanh(s) : 0; }
      function far(i) { return Kit.clamp(((T[i] + T[i + 1]) / 2 - c - r) / (len - c - r), 0, 1); }
      solid(cx, cy, X, R, N, function (i) { var q = 1 / Math.cosh((T[i] + T[i + 1]) / 2); return ramp('blue', 'teal', q * q, far(i)); }, 4, far);
      patch(cx, cy, S, axial(c), r);
      var phi = Math.atan2(cam[8], cam[7]), px = cx + cam[0] * S * axial(c) + cam[1] * S * Math.cos(phi), py = cy - cam[3] * S * axial(c) - S * (cam[4] * Math.cos(phi) + cam[5] * Math.sin(phi));
      fig.circle(px, py, 4, { fill: 'gold', ring: 'stage', ringWidth: 1.6 });

      if (!nar) {                             // the tube cut open along the far side: a flat strip one turn wide
        var l = 24, rr = 0.41 * w, top = H + 22, bot = h - 16, U = Math.min((rr - l - 34) / (2 * r + 1), (bot - top) / Math.max(2 * r, TAU + 0.6)), mx = (l + rr - 34) / 2, my = (top + bot) / 2, hs = Math.PI * U;
        fig.rect(l, my - hs, rr - 34 - l, 2 * hs, { fill: ramp('blue', 'blue', 0)[12] });
        fig.circle(mx, my, r * U, { fill: fig.color('gold', 0.13) });
        ctx.save(); ctx.beginPath(); ctx.rect(l, my - hs, rr - 34 - l, 2 * hs); ctx.clip();
        fig.circle(mx, my, r * U, { fill: fig.color('gold', 0.62) }); ctx.restore();
        rim(mx, my, r * U, fig.color('gold'), 1.4, r > Math.PI ? [4, 4] : null);
        fig.line(l, my - hs, rr - 34, my - hs, { color: 'blue', width: 2 }); fig.line(l, my + hs, rr - 34, my + hs, { color: 'blue', width: 2 });
        fig.circle(mx, my, 3.5, { fill: 'gold', ring: 'stage', ringWidth: 1.4 });
        fig.line(mx, my, mx + r * U, my, { color: 'fg', width: 1.4 });
        fig.label('r', mx + r * U / 2, my - 3, { anchor: 's', color: 'fg', size: 14 });
        var bx = rr - 24;
        fig.line(bx, my - hs, bx, my + hs, { color: 'blue', width: 1.4 }); fig.line(bx - 4, my - hs, bx + 4, my - hs, { color: 'blue', width: 1.4 }); fig.line(bx - 4, my + hs, bx + 4, my + hs, { color: 'blue', width: 1.4 });
        fig.label('turn', bx + 7, my, { anchor: 'w', color: 'blue', size: 13 });
      }
      var x0 = crossing(k), val = ratio(r), low = val < k;
      P.grid({ yStep: 1, xTicks: [0.5, 1, 2, 5, 10, 20, 40] });
      P.axes({ edge: true, yStep: 1, xTicks: [[0.5, '0.5'], [1, '1'], [2, '2'], { at: Math.PI, tex: 'pi' }, [5, '5'], [10, '10'], [20, '20'], [40, '40']] });
      fig.label('ratio', P.box.l, P.box.t - 1, { anchor: 'sw', color: 'muted', size: 13, id: 'yaxis' });
      fig.label('r', P.box.r + 7, P.box.b, { anchor: 'w', color: 'muted', size: 13, id: 'xaxis' });
      P.fillBetween(function () { return k; }, ratio, Math.min(x0, 40), 40, { color: 'red', alpha: 0.14 });
      P.hline(FLAT, { color: 'muted', width: 1.6, dash: [6, 4] });
      P.hline(k, { color: 'violet', width: 2.2 });
      P.plot(ratio, { color: 'blue', width: 2.8, to: Math.min(x0, 40) });
      if (x0 < 40) { P.plot(ratio, { color: 'red', width: 2.8, from: x0 }); P.point(x0, k, { color: 'red', r: 4 }); }
      P.label('kappa', 0.5, k, { anchor: 'nw', color: 'violet', size: 15, dx: 6, dy: 2 });
      P.vline(r, { color: 'muted', width: 1.2, dash: [4, 4] });
      P.point(r, val, { color: 'gold', r: 6 });
      var right = r > 14, ty = P.Y(val) - 12;
      if (Math.abs(ty - 4 - P.Y(k)) < 11) ty = P.Y(k) - 8;   // clear of the floor line
      var str = Kit.fmt(val, 3), wide = fig.measure(str, 12.5, 600), tx = right ? Math.min(P.X(r) + 6, P.box.r - wide - 4) : P.X(r) + 10;
      if (tx < P.X(r)) fig.rect(tx - 2, ty - 11, wide + 4, 14, { fill: 'stage', alpha: 0.85 });
      fig.text(str, tx, ty, { color: low ? 'red' : 'gold', size: 12.5, weight: 600, align: 'left' });
      // the key sits above the plot, since the floor can cross any part of it
      var end = P.box.r;
      [['cig', 'blue', 2.8, null], ['flat', 'muted', 1.6, [6, 4]]].forEach(function (q) {
        fig.label(q[0], end, P.box.t - 10, { anchor: 'e', color: q[1], size: 12.5, id: 'key' + q[0] });
        end -= fig.labelSize(q[0], 12.5).w + 6;
        fig.line(end - 22, P.box.t - 10, end, P.box.t - 10, { color: q[1], width: q[2], dash: q[3] });
        end -= 36;
      });
    };
  }
});
