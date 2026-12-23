/* Model. The chain X_0, X_1, ..., X_m as lattice slabs, each wider than the one below by the same step. A beam climbs the
   tower, unfolds each slab as it arrives, and drops one gold token per floor on the stack beside it. */
Kit.register('rh2-lift-tower', {
  tex: { X0: 'X_0', Xm: 'X_m', m: 'm', s: 's_{\\mathrm{fin}}' },
  init: function (fig) {
    var MM = 16, S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), az = 35, el = 17, cx = 0, by = 0, H = 1, gap = 1, unit = 1, ca, sa, ce, se;
    S.pan = function (dx, dy) { az = Kit.clamp(az - dx * 0.16, 10, 60); el = Kit.clamp(el + dy * 0.12, 6, 40); fig.redraw(); };
    S.zoom = function () {};
    S.panZoom = true;
    fig.onReset = function () { az = 35; el = 17; };
    var M = fig.slider({ label: 'Lifts', tex: 'm', min: 1, max: MM, step: 1, value: 8 });
    var beam = fig.player({ label: 'Beam', duration: 6, autoplay: true, value: 0, reduced: 1, format: function (u) { return Math.floor(u * M.value + 1e-6) + ' of ' + M.value; } });
    var mf = fig.follow(8, { tau: 0.13 }), q = { x: 0, y: 0 };
    // the tower of m floors is H m/(m + 4) tall
    var top = fig.drag({ plane: S, x: 0, y: 0, r: 7, color: 'teal', constrain: function (x, y) {
      var m;
      if (!fig.activeDrag) m = M.value + (y < top.y || x > top.x ? 1 : -1);
      else { var t = Kit.clamp((top.off - y) / H, 0.02, 0.9); m = Math.round(4 * t / (1 - t)); }
      m = Kit.clamp(m, 1, MM);
      if (m !== M.value) { M.set(m); if (!beam.playing) beam.set(1); }
      return [top.x, top.y];
    } });
    top.off = 0;
    function half(j) { return 0.55 + 0.17 * j; }
    function pr(X, Y, z) { q.x = cx + unit * (X * ca - Y * sa); q.y = by - unit * (X * sa + Y * ca) * se - z * ce; return q; }
    function quad(pts, color, alpha, edge) {
      var ctx = fig.ctx;
      ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); ctx.lineTo(pts[2], pts[3]); ctx.lineTo(pts[4], pts[5]); ctx.lineTo(pts[6], pts[7]); ctx.closePath();
      if (alpha) { ctx.fillStyle = fig.color(color, alpha); ctx.fill(); }
      if (edge) { fig.stroke({ color: color, width: edge > 0.8 ? 2 : 1.2, alpha: edge }); ctx.stroke(); }
    }
    var c = new Float64Array(16), SG = [-1, -1, 1, -1, 1, 1, -1, 1];
    function slab(j, e, z, hot) {
      var a = Kit.lerp(half(Math.max(0, j - 1)), half(j), e), th = Math.min(7, 0.24 * gap), k, ctx = fig.ctx;
      for (k = 0; k < 4; k++) { pr(SG[2 * k] * a, SG[2 * k + 1] * a, z); c[2 * k] = q.x; c[2 * k + 1] = q.y; c[8 + 2 * k] = q.x; c[9 + 2 * k] = q.y + th; }
      // the two visible sides, whose outward normals face the viewer
      var f1 = [c[0], c[1], c[2], c[3], c[10], c[11], c[8], c[9]], f2 = [c[6], c[7], c[0], c[1], c[8], c[9], c[14], c[15]];
      quad(f1, 'stage', 0.7 * e); quad(f2, 'stage', 0.7 * e);
      quad(f1, 'teal', (0.5 + 0.35 * hot) * e, 0.5 * e); quad(f2, 'teal', (0.3 + 0.35 * hot) * e, 0.5 * e);
      quad(c, 'stage', 0.42 * e); quad(c, 'teal', (0.13 + 0.3 * hot) * e, (0.55 + 0.45 * hot) * e);
      ctx.beginPath();
      for (k = 1; k < j + 3; k++) {
        var s = a * (2 * k / (j + 3) - 1);
        pr(s, -a, z); ctx.moveTo(q.x, q.y); pr(s, a, z); ctx.lineTo(q.x, q.y); pr(-a, s, z); ctx.moveTo(q.x, q.y); pr(a, s, z); ctx.lineTo(q.x, q.y);
      }
      fig.stroke({ color: 'teal', width: 1, alpha: (0.16 + 0.4 * hot) * e }); ctx.stroke();
    }
    function token(x, y, r, t) {
      var ctx = fig.ctx, k = 0.32 * r;
      ctx.beginPath(); ctx.ellipse(x, y, r, k, 0, 0, Math.PI); ctx.lineTo(x - r, y - t); ctx.ellipse(x, y - t, r, k, 0, Math.PI, 0, true); ctx.closePath();
      ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color('gold', 0.55); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x, y - t, r, k, 0, 0, 2 * Math.PI); ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color('gold', 0.9); ctx.fill();
      fig.stroke({ color: 'stage', width: 1, alpha: 0.6 }); ctx.stroke();
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, D = Math.PI / 180, j, k;
      S.view.x1 = w; S.view.y0 = h; S.view.y1 = 0; S.update(); S.panZoom = !narrow;
      ca = Math.cos(az * D); sa = Math.sin(az * D); ce = Math.cos(el * D); se = Math.sin(el * D);
      var m = mf.to(M.value).value, b = beam.value * m, hm = half(m), full = beam.value >= 1;
      cx = 0.41 * w; unit = Math.min(0.27 * w, 0.62 * h) / (hm + 0.35);
      H = 0.98 * h; by = 0.9 * h - unit * half(0) * se * 0.6; gap = H / (m + 4);

      // ghost of the floors still to come
      for (j = Math.floor(b) + 1; j <= Math.ceil(m - 1e-6); j++) {
        var g = [];
        for (k = 0; k < 4; k++) { pr(SG[2 * k] * half(j), SG[2 * k + 1] * half(j), gap * j); g.push(q.x, q.y); }
        quad(g, 'teal', 0, 0.2 * Kit.clamp(m - j + 1, 0, 1));
      }
      pr(0, 0, 0); var x0 = q.x;
      ctx.beginPath(); ctx.ellipse(x0, by + 8, unit * half(0) * 1.7, unit * half(0) * 1.7 * se, 0, 0, 2 * Math.PI); ctx.fillStyle = fig.color('muted', 0.14); ctx.fill();
      // slabs from the base up; the light runs between a slab and the next, so each covers the part of it below
      for (j = 0; j <= Math.ceil(b - 1e-6); j++) {
        var e = j === 0 ? 1 : Kit.ease.outCubic(Kit.clamp((b - j + 1) * 1.6 - 0.6, 0, 1)), z = gap * (j - 1 + (j ? e : 1));
        if (j && e <= 0) continue;
        slab(j, e, z, full ? (j > m - 0.5 ? 1 : 0.12) : Math.max(0.12, 1 - Math.abs(b - j) * 1.2));
        pr(0, 0, z); var ya = q.y; pr(0, 0, Math.min(gap * b, gap * (j + 1))); var yb = q.y;
        if (yb < ya) {
          fig.line(x0, ya, x0, yb, { color: 'fg', width: 12, alpha: 0.1 }); fig.line(x0, ya, x0, yb, { color: 'fg', width: 6, alpha: 0.2 }); fig.line(x0, ya, x0, yb, { color: 'fg', width: 2.4 });
        }
        fig.circle(x0, ya, 3, { fill: 'fg' });
      }
      pr(0, 0, gap * b); fig.circle(q.x, q.y, 13, { fill: 'fg', alpha: 0.16 }); fig.circle(q.x, q.y, 5, { fill: 'fg' });

      // tokens: each leaves its floor when the beam arrives and lands on the stack
      var tx = Math.min(0.83 * w, w - 62), r = narrow ? 17 : 30, t = Math.min(0.62 * h / Math.max(m, 6), narrow ? 13 : 24), floor = 0.9 * h, n = 0;
      ctx.beginPath(); ctx.ellipse(tx, floor + 3, r * 1.45, r * 0.46, 0, 0, 2 * Math.PI); ctx.fillStyle = fig.color('muted', 0.2); ctx.fill();
      for (j = 1; j <= Math.round(m); j++) {
        if (b < j - 0.02 && !full) break;
        var f = full ? 1 : Kit.clamp((b - j) / 0.9, 0, 1), v = Kit.ease.inOutQuad(f), sx, sy, ty = floor - (j - 1) * t;
        pr(half(j), -half(j), gap * j); sx = q.x; sy = q.y;
        token(Kit.lerp(sx, tx, v), Kit.lerp(sy, ty, v) - 0.16 * h * Math.sin(Math.PI * v), r * (0.6 + 0.4 * v), t * 0.82);
        if (f >= 1) n = j;
      }
      if (n) {
        var bx = tx - r - 9, yt = floor - n * t;
        fig.line(bx, floor, bx, yt, { color: 'gold', width: 1.5 }); fig.line(bx, floor, bx + 5, floor, { color: 'gold', width: 1.5 }); fig.line(bx, yt, bx + 5, yt, { color: 'gold', width: 1.5 });
        fig.mathText([String(n) + ' × ', { tex: 's' }], tx, floor + r * 0.46 + (narrow ? 13 : 17), { size: narrow ? 12 : 13, weight: 600, color: 'gold', align: 'center' });
      }
      var fs = narrow ? 13 : 16;
      pr(-half(0), half(0), 0); fig.label('X0', q.x - 8, q.y, { anchor: 'e', color: 'teal', size: fs });
      pr(-hm, hm, gap * m); fig.label('Xm', q.x - 8, q.y, { anchor: 'e', color: 'teal', size: fs, alpha: full ? 1 : 0.5 });
      pr(hm, hm, gap * m); top.x = q.x; top.y = q.y; top.off = q.y + gap * m;
      fig.text('model', 10, 18, { color: 'muted', size: 11 });
    };
  }
});
