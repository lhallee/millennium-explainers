/* Three vectors with coordinates divisible by c, the solid they span (teal), the rectangular box with the same edge lengths
   (blue), and one cell of the lattice c Z^3 (gold). The gauge puts log det G between 6 log c and the sum of log |v_i|^2. */
Kit.register('rh2-hadamard-box', {
  tex: { v1: 'v_1', v2: 'v_2', v3: 'v_3', det: '\\det G', floor: 'c^{6}', ceil: '\\prod\\lvert v_i\\rvert^2', ld: '\\log\\det G', c: 'c' },
  init: function (fig) {
    var fmt = Kit.fmt, RAD = Math.PI / 180, LO = -2, HI = 4, START = [[3, 1, 0], [1, 3, 1], [1, 0, 2]];
    var v = START.map(function (a) { return a.slice(); }), lastTap = 0, KEYS = ['v1', 'v2', 'v3'];
    var fol = v.map(function (a) { return a.map(function (x) { return fig.follow(x, { tau: 0.08 }); }); });
    var cs = fig.slider({ label: 'Common divisor', tex: 'c', min: 1, max: 3, step: 1, value: 1, onInput: snapAll });
    var cF = fig.follow(1, { tau: 0.1 }), frame = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], flash = fig.tween(0), wasFlat = false;

    function det(a) { return a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]); }
    function len2(a) { return a[0] * a[0] + a[1] * a[1] + a[2] * a[2]; }
    function snapAll(c) {
      v = v.map(function (a) { return a.map(function (x) { var k = Math.round(x / c) * c; return k > HI ? k - c : k < LO ? k + c : k; }); });
      if (!det(v)) v = [[c, 0, 0], [0, c, 0], [0, 0, c]];
    }

    var ca, sa, ce, se, S = 40, CX = 0, CY = 0;
    function pt(x, y, z) { x -= 1.5; y -= 1.5; z -= 1.2; return [CX + S * (ca * x - sa * y), CY - S * (sa * se * x + ca * se * y + ce * z)]; }
    function depth(x, y, z) { return -sa * ce * x - ca * ce * y + se * z; }

    var flat = { X: function (x) { return x; }, Y: function (y) { return -y; }, toWorld: function (x, y) { return [x, -y]; }, v: { x0: 0, x1: 100, y0: 0, y1: 100 }, box: { w: 1, h: 1 } };
    var tips = [0, 1, 2].map(function (i) {
      var h = fig.drag({ plane: flat, x: 0, y: 0, r: 7, color: 'teal', constrain: function (x, y) { move(i, x, y, h); return [h.x, h.y]; } });
      return h;
    });
    /* The lattice point under the pointer; among points that nearly coincide on the screen, the one closest to where
       the tip is. An arrow key takes the best point in its direction. */
    function move(i, x, y, h) {
      var c = cs.value, cur = v[i], best = null, bs = Infinity, a, b, d, held = fig.activeDrag === h, dx = x - h.x, dy = y - h.y;
      var lo = Math.ceil(LO / c) * c;
      for (a = lo; a <= HI; a += c) for (b = lo; b <= HI; b += c) for (d = lo; d <= HI; d += c) {
        if (!a && !b && !d) continue;
        var q = pt(a, b, d), far = (a - cur[0]) * (a - cur[0]) + (b - cur[1]) * (b - cur[1]) + (d - cur[2]) * (d - cur[2]), s;
        if (held) s = (q[0] - x) * (q[0] - x) + (-q[1] - y) * (-q[1] - y) + 0.05 * S * S * far;
        else {
          if (!far) continue;
          var ux = q[0] - h.x, uy = -q[1] - h.y, along = ux * dx + uy * dy;
          if (along <= 2) continue;
          s = far * S * S + 3 * Math.abs(ux * dy - uy * dx) * S;
        }
        if (s < bs) { bs = s; best = [a, b, d]; }
      }
      if (best) v[i] = best;
    }
    var orbit = fig.drag({ plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 100, y0: 0, y1: 100 }, box: { w: 1, h: 1 } },
      x: 35, y: 25, constrain: function (x, y) { return [Kit.clamp(x, 10, 60), Kit.clamp(y, 6, 50)]; } });
    var V = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    V.panZoom = true; V.zoom = function () {};
    V.pan = function (dx, dy) { orbit.set(orbit.x + 0.3 * dx, orbit.y + 0.25 * dy); };
    fig.probe({ plane: V, crosshair: false, marker: false, pick: function () { var t = performance.now(); if (t - lastTap < 350) orbit.set(35, 25); lastTap = t; } });
    fig.onReset = function () { v = START.map(function (a) { return a.slice(); }); };

    function quad(o, a, b) {
      var c = fig.ctx, p = pt(o[0], o[1], o[2]), q = pt(o[0] + a[0], o[1] + a[1], o[2] + a[2]), r = pt(o[0] + a[0] + b[0], o[1] + a[1] + b[1], o[2] + a[2] + b[2]), s = pt(o[0] + b[0], o[1] + b[1], o[2] + b[2]);
      c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.lineTo(r[0], r[1]); c.lineTo(s[0], s[1]); c.closePath();
    }
    /* The six faces of the solid spanned by e at the origin, far ones first. */
    function solid(e, paint) {
      var list = [], i;
      for (i = 0; i < 3; i++) {
        var a = e[(i + 1) % 3], b = e[(i + 2) % 3], n = e[i];
        var mid = depth((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), dn = depth(n[0], n[1], n[2]);
        list.push([mid, [0, 0, 0], a, b, dn < 0, i]); list.push([mid + dn, n, a, b, dn >= 0, i]);
      }
      list.sort(function (p, q) { return p[0] - q[0]; });
      list.sort(function (p, q) { return p[4] - q[4]; });
      list.forEach(function (f) { quad(f[1], f[2], f[3]); paint(f[4], f[5]); });
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 640, i, j, k;
      var az = orbit.x * RAD, el = orbit.y * RAD;
      ca = Math.cos(az); sa = Math.sin(az); ce = Math.cos(el); se = Math.sin(el);
      S = Math.min(h / 7.1, w / (narrow ? 9.2 : 10)); CX = w * (narrow ? 0.4 : 0.44); CY = h * 0.53;
      var c = cs.value, e = v.map(function (a, m) { return a.map(function (x, n) { return fol[m][n].to(x).value; }); });
      var D = Math.abs(det(v)), dependent = D === 0, main = dependent ? 'red' : 'teal', cell = cF.to(c).value;
      if (dependent && !wasFlat) { flash.set(1); flash.to(0, 800, 'outQuad'); }
      wasFlat = dependent;

      // the integer lattice: a floor grid, then points fading with distance, those of c Z^3 larger
      ctx.beginPath();
      for (i = LO; i <= HI; i++) {
        var p = pt(i, LO, 0), q = pt(i, HI, 0); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]);
        p = pt(LO, i, 0); q = pt(HI, i, 0); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]);
      }
      fig.stroke({ color: 'muted', width: 1, alpha: 0.2 }); ctx.stroke();
      for (var bin = 0; bin < 4; bin++) {
        ctx.fillStyle = fig.color('muted', 0.16 + 0.13 * bin); ctx.beginPath();
        for (i = LO; i <= HI; i++) for (j = LO; j <= HI; j++) for (k = LO; k <= HI; k++) {
          if (Math.min(3, Math.max(0, Math.floor((depth(i, j, k) + 6) / 2.7))) !== bin) continue;
          var on = i % c === 0 && j % c === 0 && k % c === 0, r = on ? 1.5 + 0.2 * bin : 0.7;
          p = pt(i, j, k); ctx.rect(p[0] - r, p[1] - r, 2 * r, 2 * r);
        }
        ctx.fill();
      }

      // the box: v_1, then the perpendicular directions of Gram and Schmidt, each with the full length of its vector
      var L = e.map(function (a) { return Math.sqrt(len2(a)); }), e1 = e[0], t = (e[1][0] * e1[0] + e[1][1] * e1[1] + e[1][2] * e1[2]) / (L[0] * L[0] || 1);
      var u2 = [e[1][0] - t * e1[0], e[1][1] - t * e1[1], e[1][2] - t * e1[2]], l2 = Math.sqrt(len2(u2));
      if (L[0] > 0.2 && l2 > 0.05) {
        var f1 = e1.map(function (x) { return x / L[0]; }), f2 = u2.map(function (x) { return x / l2; });
        var f3 = [f1[1] * f2[2] - f1[2] * f2[1], f1[2] * f2[0] - f1[0] * f2[2], f1[0] * f2[1] - f1[1] * f2[0]];
        if (f3[0] * e[2][0] + f3[1] * e[2][1] + f3[2] * e[2][2] < -0.02) f3 = f3.map(function (x) { return -x; });
        frame = [f1, f2, f3];
      }
      var box = frame.map(function (f, m) { return f.map(function (x) { return x * L[m]; }); });
      solid(box, function (front) {
        ctx.fillStyle = fig.color('blue', 0.045); ctx.fill();
        fig.stroke({ color: 'blue', width: front ? 1.9 : 1.1, alpha: front ? 0.85 : 0.35, dash: front ? [] : [4, 4] }); ctx.stroke();
      });
      ctx.setLineDash([]);

      // one gold cell inside, then the solid
      solid([[cell, 0, 0], [0, cell, 0], [0, 0, cell]], function (front, n) {
        ctx.fillStyle = fig.color('gold', front ? 0.42 + 0.14 * n : 0.2); ctx.fill();
        fig.stroke({ color: 'gold', width: front ? 1.8 : 1 }); ctx.stroke();
      });
      if (flash.value > 0.01) {
        solid(e, function () { fig.stroke({ color: 'red', width: 16, alpha: 0.16 * flash.value }); ctx.stroke(); });
      }
      solid(e, function (front, n) {
        ctx.fillStyle = fig.color(main, front ? 0.13 + 0.05 * n : 0.1); ctx.fill();
        fig.stroke({ color: main, width: front ? 2.2 : 1.25, alpha: front ? 1 : 0.5 }); ctx.stroke();
      });
      var o = pt(0, 0, 0);
      for (i = 0; i < 3; i++) {
        q = pt(e[i][0], e[i][1], e[i][2]);
        fig.line(o[0], o[1], q[0], q[1], { color: main, width: 8, alpha: 0.15 });
        fig.line(o[0], o[1], q[0], q[1], { color: main, width: 3.2 });
        fig.circle(q[0], q[1], 14, { fill: main, alpha: 0.16 });
        tips[i].x = q[0]; tips[i].y = -q[1]; tips[i].color = main;
        var ox = q[0] - o[0], oy = q[1] - o[1], ol = Math.hypot(ox, oy) || 1;
        fig.label(KEYS[i], q[0] + 21 * ox / ol, q[1] + 21 * oy / ol, { anchor: 'c', color: main, size: narrow ? 13 : 16 });
      }
      fig.circle(o[0], o[1], 3.5, { fill: 'fg', ring: 'stage', ringWidth: 1.5 });

      // the gauge, in logarithms
      var ce2 = len2(v[0]) * len2(v[1]) * len2(v[2]), top = 12.4, gw = narrow ? 16 : 26, gx = w - (narrow ? 70 : 128), g0 = h - 22, g1 = narrow ? 66 : 104;
      var Y = function (x) { return g0 - (g0 - g1) * Kit.clamp(x / top, 0, 1); };
      var W = e[0], dv = Math.abs(det([W, e[1], e[2]])), yd = Y(2 * Math.log(Math.max(1, dv))), yf = Y(6 * Math.log(cell)), yc = Y(Math.log(Math.max(1, len2(e[0]) * len2(e[1]) * len2(e[2]))));
      fig.rect(gx, g1, gw, g0 - g1, { fill: 'muted', alpha: 0.1 });
      fig.rect(gx, yc, gw, Math.max(0, yf - yc), { fill: 'blue', alpha: 0.14 });
      if (!dependent) { fig.rect(gx, yd, gw, g0 - yd, { fill: 'teal', alpha: 0.5 }); fig.line(gx - 3, yd, gx + gw + 3, yd, { color: 'teal', width: 3 }); }
      else fig.rect(gx, g1, gw, g0 - g1, { color: 'red', fill: 'red', alpha: 0.12 + 0.3 * flash.value });
      fig.line(gx - 7, yf, gx + gw + 7, yf, { color: 'gold', width: 3 });
      fig.line(gx - 7, yc, gx + gw + 7, yc, { color: 'blue', width: 3 });
      var ls = narrow ? 11 : 13.5, lab = [[yc, 'ceil', 'blue'], [yd, 'det', 'teal'], [yf, 'floor', 'gold']];
      if (dependent) lab.splice(1, 1);
      var gapL = narrow ? 17 : 21;                                    // keep the names apart when the levels meet
      for (i = lab.length - 2; i >= 0; i--) lab[i][3] = Math.min(lab[i][0], (lab[i + 1][3] == null ? lab[i + 1][0] : lab[i + 1][3]) - gapL);
      lab.forEach(function (a) { fig.label(a[1], gx + gw + 9, a[3] == null ? a[0] : a[3], { anchor: 'w', color: a[2], size: ls }); });
      fig.panel([[{ tex: 'ceil' }, fmt(ce2), 'blue'], [{ tex: 'det' }, fmt(D * D), main], [{ tex: 'floor' }, fmt(Math.pow(c, 6)), 'gold']], { at: 'ne', margin: narrow ? 4 : 10, compact: narrow });
    };
  }
});
