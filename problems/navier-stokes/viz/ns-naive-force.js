/* A swirl that is told to collapse, and the force it then needs. With xi = r / sqrt(tau) and tau = e^-s,
   u_theta = tau^(-1/2-h) xi exp(-xi^2) and the residual is tau^(-3/2-h) xi exp(-xi^2) (9 + h - 5 xi^2).
   Left: top view at a fixed physical scale (|r| < 2), speed as a blue glow, gold tracers on circles, and the residual as
   red arrows on two circles, xi = 0.7 (with the swirl) and xi = 1.9 (against it), with log lengths. The tracers' angular
   speed on screen is compressed: it follows the exact profile exp(-xi^2) but grows only linearly in s. Once the core is
   smaller than 12 px a round inset magnifies it. Right: the peaks of |u| and |residual|; y is log10 of the value. */
Kit.register('ns-naive-force', {
  tex: { s: 's', h: 'h', u: '\\max|u_\\theta|', f: '\\max|\\Resid_\\theta|', xi: '\\xi^2=\\tfrac{9+h}{5}' },
  init: function (fig) {
    var fmt = Kit.fmt, TAU = 2 * Math.PI, SMAX = 8, RW = 2, LE = Math.LOG10E, XI = [0.7, 1.9], NT = 40, i;
    var play = fig.player({ label: 'Time s', min: 0, max: SMAX, duration: 14, reduced: 0.25, format: function (v) { return fmt(v, 2); } });
    var hs = fig.slider({ label: 'Exponent', tex: 'h', min: 0, max: 0.2, step: 0.005, value: 0.01, format: function (v) { return fmt(v, 3); } });
    var force = fig.toggle({ label: 'Force', value: true });
    var hf = fig.follow(0.01, { tau: 0.1 }), ff = fig.follow(1, { tau: 0.1 });
    function stageH(h) { return Math.round(h * 0.58); }
    var P = fig.plane({ x: [0, SMAX], y: [-1, 6.6], pad: { t: 14, r: 18, b: 30, l: 46 }, box: function (w, h) { return w < 640 ? [0, stageH(h), w, h] : [Math.round(w * 0.53), 0, w, h]; } });

    // Tracers on fixed circles: radii denser toward the rim than log-uniform, scattered angles.
    var rad = [], ang = [], iang = [];
    function hash(k) { var v = Math.sin(k * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }
    for (i = 0; i < NT; i++) { rad.push(0.06 * Math.pow(31, Math.pow((i + 0.5) / NT, 0.62))); ang.push(TAU * hash(i)); iang.push(TAU * hash(i + 71)); }

    // Peak over xi of |xi exp(-xi^2) (9 + h - 5 xi^2)|, on a grid that is fine enough for a log plot.
    function peak(h) { var m = 0; for (var k = 1; k < 120; k++) { var x = k * 0.02, x2 = x * x; m = Math.max(m, Math.abs(x * Math.exp(-x2) * (9 + h - 5 * x2))); } return m; }

    function glow(cx, cy, unit, clipR, a) {           // unit: px per unit of xi
      var ctx = fig.ctx, R = Math.min(3, clipR / unit), g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * unit);
      for (var k = 0; k <= 20; k++) { var x = R * k / 20; g.addColorStop(k / 20, fig.color('blue', a * Math.min(1, x * Math.exp(-x * x) / 0.42889))); }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * unit, 0, TAU); ctx.fill();
    }
    function tracer(cx, cy, r, a, len, alpha, w) {     // a comet: a head and an arc behind it that fades in four pieces
      var ctx = fig.ctx, n = 4;
      ctx.lineCap = 'round';
      for (var k = 0; k < n; k++) {
        fig.stroke({ color: 'gold', width: w * (1 - 0.18 * k), alpha: alpha * (1 - k / n) * 0.85 });
        ctx.beginPath(); ctx.arc(cx, cy, r, -a + len * k / n, -a + len * (k + 1) / n); ctx.stroke();
      }
      ctx.lineCap = 'butt';
      fig.circle(cx + r * Math.cos(a), cy - r * Math.sin(a), w * 1.15, { fill: fig.color('gold', alpha) });
    }
    function arrows(cx, cy, unit, s, h, alpha, big) {
      if (alpha < 0.02) return;
      for (var c = 0; c < 2; c++) {
        var x = XI[c], x2 = x * x, val = x * Math.exp(-x2) * (9 + h - 5 * x2), lg = Math.log10(Math.abs(val)) + (1.5 + h) * s * LE;
        var len = big * (11 + 4.6 * Math.max(0, lg)), sg = val > 0 ? 1 : -1, r = x * unit;
        for (var k = 0; k < 8; k++) {
          var a = TAU * (k + 0.5 * c) / 8, px = cx + r * Math.cos(a), py = cy - r * Math.sin(a), tx = -Math.sin(a) * sg, ty = -Math.cos(a) * sg;
          fig.arrow(px - tx * len / 2, py - ty * len / 2, px + tx * len / 2, py + ty * len / 2, { color: 'red', width: 2.2, head: Math.min(9, 4 + len * 0.17), alpha: alpha });
        }
      }
    }
    function turn(cx, cy, unit, h, alpha) {
      var ctx = fig.ctx;
      fig.stroke({ color: 'violet', width: 1.5, dash: [2, 4], alpha: alpha }); ctx.beginPath(); ctx.arc(cx, cy, unit * Math.sqrt((9 + h) / 5), 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    }

    return function draw() {
      var s = play.mapped, h = hf.to(hs.value).value, on = ff.to(force.value ? 1 : 0).value, w = fig.w, H = fig.h, narrow = w < 640, ctx = fig.ctx, k;
      fig.animate(true);
      var aw = narrow ? w : w * 0.53, ah = narrow ? stageH(H) : H, R = Math.min(aw / 2, ah / 2) - 10, cx = narrow ? R + 14 : aw / 2, cy = ah / 2;
      var K = R / RW, core = K * Math.exp(-s / 2), ins = Kit.clamp((17 - core) / 5, 0, 1), dt = Math.min(0.05, fig.dt || 0), tau = Math.exp(-s);

      // The stage: a disk with rings of equal radius steps.
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
      ctx.fillStyle = fig.color('blue', 0.05); ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      for (k = 1; k < 4; k++) { fig.stroke({ color: 'grid', width: 1 }); ctx.beginPath(); ctx.arc(cx, cy, R * k / 4, 0, TAU); ctx.stroke(); }
      glow(cx, cy, core, R * 1.5, 0.42 + 0.5 * s / SMAX);
      var n = narrow ? 20 : NT, rate = 1.5 * (1 + 0.35 * s);
      for (k = 0; k < n; k++) {
        var i2 = narrow ? 2 * k : k, r = rad[i2], e = Math.exp(-r * r / tau);
        ang[i2] = (ang[i2] + dt * rate * e) % TAU;
        tracer(cx, cy, r * K, ang[i2], 0.06 + 0.95 * e * Math.min(1, rate / 2.4), 0.5 + 0.5 * e, narrow ? 1.5 : 1.9);
      }
      turn(cx, cy, core, h, 0.95 * (1 - ins));
      arrows(cx, cy, core, s, h, on * (1 - ins), 1);
      ctx.restore();
      fig.circle(cx, cy, R, { fill: false, ring: 'muted', ringWidth: 1.2 });

      // The magnified core, joined to the real one by two tangents.
      if (ins > 0.01) {
        var q = narrow ? Math.min(54, R * 0.7) : Math.max(74, R * 0.46), ix = narrow ? Math.min(w - q - 6, cx + R + q * 0.8) : cx + R - q * 0.86, iy = cy + R - q - 1, u = q / 2.75, c0 = Math.max(4, core * 2.75);
        var dx = ix - cx, dy = iy - cy, D = Math.hypot(dx, dy), base = Math.atan2(dy, dx), off = Math.acos((c0 - q) / D);
        for (k = -1; k <= 1; k += 2) { var b = base + k * off; fig.line(cx + c0 * Math.cos(b), cy + c0 * Math.sin(b), ix + q * Math.cos(b), iy + q * Math.sin(b), { color: 'violet', width: 1.2, dash: [2, 4], alpha: 0.8 * ins }); }
        fig.stroke({ color: 'violet', width: 1.3, alpha: ins }); ctx.beginPath(); ctx.arc(cx, cy, c0, 0, TAU); ctx.stroke();
        ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, q, 0, TAU); ctx.clip();
        ctx.fillStyle = fig.color('stage', 0.97 * ins); ctx.fillRect(ix - q, iy - q, 2 * q, 2 * q);
        glow(ix, iy, u, q * 1.2, (0.42 + 0.5 * s / SMAX) * ins);
        for (k = 0; k < 14; k++) {
          var xi = 0.25 + 2.2 * k / 13, e2 = Math.exp(-xi * xi);
          iang[k] = (iang[k] + dt * rate * e2) % TAU;
          tracer(ix, iy, xi * u, iang[k], 0.06 + 0.95 * e2, ins * (0.45 + 0.55 * e2), 1.6);
        }
        turn(ix, iy, u, h, ins);
        arrows(ix, iy, u, s, h, on * ins, narrow ? 0.55 : 0.74);
        ctx.restore();
        fig.stroke({ color: 'violet', width: 1.8, alpha: ins }); ctx.beginPath(); ctx.arc(ix, iy, q, 0, TAU); ctx.stroke();
      }
      var show = ins < 0.5, rr = core * Math.sqrt((9 + h) / 5);
      if (show) {                                        // beside the disk, with a thin leader to the dotted circle
        var lx = narrow ? cx + R + 16 : cx - R + 2, ly = narrow ? cy + R * 0.45 : cy - R + 6, sx = narrow ? lx - 4 : lx + 48, sy = narrow ? ly : ly + 16, la = Math.atan2(sy - cy, sx - cx);
        fig.line(sx, sy, cx + rr * Math.cos(la), cy + rr * Math.sin(la), { color: 'violet', width: 1, alpha: 0.6 });
        fig.label('xi', lx, ly, { anchor: 'w', color: 'violet', size: narrow ? 12 : 14 });
      } else if (!narrow) fig.label('xi', ix - q * 0.7 - 6, iy + q * 0.72, { anchor: 'e', color: 'violet', size: 13 });

      // The two peaks on a log axis.
      var u0 = Math.log10(0.42888), f0 = Math.log10(peak(h)), gu = (0.5 + h) * LE, gf = (1.5 + h) * LE;
      P.grid({ xStep: 2, yStep: 1 });
      P.axes({ edge: true, xStep: 2, yStep: narrow ? 2 : 1, xLabel: 's', yFormat: function (y) { return y === 0 ? '1' : fmt.pow10(Math.round(y)); } });
      if (s > 0.01) P.fillBetween(function (x) { return f0 + gf * x; }, function (x) { return u0 + gu * x; }, 0, s, { color: 'red', alpha: 0.13 });
      P.segment(0, u0, SMAX, u0 + gu * SMAX, { color: 'blue', width: 1.4, alpha: 0.4 });
      P.segment(0, f0, SMAX, f0 + gf * SMAX, { color: 'red', width: 1.4, alpha: 0.4 });
      P.segment(0, u0, s, u0 + gu * s, { color: 'blue', width: 2.6 });
      P.segment(0, f0, s, f0 + gf * s, { color: 'red', width: 3, dash: [9, 4] });
      P.segment(s, u0 + gu * s, s, f0 + gf * s, { color: 'red', width: 1.2, alpha: 0.6 });
      P.point(s, u0 + gu * s, { color: 'blue', r: 5.5 });
      P.point(s, f0 + gf * s, { color: 'red', r: 5.5 });
      fig.panel([[{ tex: 'f' }, fmt.sig(Math.pow(10, f0 + gf * s)), 'red'], [{ tex: 'u' }, fmt.sig(Math.pow(10, u0 + gu * s)), 'blue']], narrow ? { x: w - 132, y: 6 } : { plane: P, at: 'nw' });
    };
  }
});
