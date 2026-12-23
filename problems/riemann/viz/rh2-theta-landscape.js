/* A plane lattice with a Gaussian hill at each point, of height |lambda|^n exp(-pi |lambda|^2) divided by the largest of
   them. The gold ring has radius sqrt(n / 2 pi), where that weight peaks. The hills are drawn with a fixed width. */
Kit.register('rh2-theta-landscape', {
  tex: { n: 'n', rn: '\\sqrt{n/2\\pi}', l1: '\\lambda_1', l2: '\\lambda_2', w: '\\lvert\\lambda\\rvert^{n}e^{-\\pi\\lvert\\lambda\\rvert^2}' },
  init: function (fig) {
    var fmt = Kit.fmt, RAD = Math.PI / 180, R = 2.7, N = 46, G = N + 1, D = 2 * R / N, SIG = 0.17, SH = 14, HT = 1.25;
    var START = [[1.07, 0], [0.54, 0.93]], b = START.map(function (v) { return v.slice(); }), lastTap = 0;
    var ns = fig.slider({ label: 'Derivative', tex: 'n', min: 0, max: 24, step: 1, value: 12 });
    var nF = fig.follow(12, { tau: 0.16 });
    var H = new Float64Array(G * G), shade = new Int8Array(N * N), pts = [], stamp = '';
    var sx = new Float64Array(G * G), sy = new Float64Array(G * G);

    var ca, sa, ce, se, S = 60, CX = 0, CY = 0;
    function pt(x, y, z) { return [CX + S * (ca * x - sa * y), CY - S * (sa * se * x + ca * se * y + ce * z)]; }
    function ground(px, py) { var u = (px - CX) / S, v = (CY - py) / (S * se); return [ca * u + sa * v, -sa * u + ca * v]; }

    /* The heights on the grid, and one of SH shades for each cell from its height and its slope toward the light. */
    function heights(n) {
      var x, y, i, j, k, top = -Infinity, list = [];
      pts = [];
      for (i = -9; i <= 9; i++) for (j = -9; j <= 9; j++) {
        x = i * b[0][0] + j * b[1][0]; y = i * b[0][1] + j * b[1][1];
        if (Math.abs(x) > R + 0.02 || Math.abs(y) > R + 0.02) continue;
        var r2 = x * x + y * y, l = r2 < 1e-9 ? (n < 1 ? Math.log(1 - n + 1e-9) : -99) : 0.5 * n * Math.log(r2) - Math.PI * r2;
        list.push([x, y, l]); top = Math.max(top, l);
      }
      H.fill(0);
      list.forEach(function (p) {
        var h = Math.exp(p[2] - top); pts.push([p[0], p[1], h]);
        if (h < 0.004) return;
        var c0 = Math.max(0, Math.ceil((p[0] + R - 0.62) / D)), c1 = Math.min(N, Math.floor((p[0] + R + 0.62) / D));
        var r0 = Math.max(0, Math.ceil((p[1] + R - 0.62) / D)), r1 = Math.min(N, Math.floor((p[1] + R + 0.62) / D));
        for (j = r0; j <= r1; j++) for (i = c0; i <= c1; i++) {
          var dx = -R + i * D - p[0], dy = -R + j * D - p[1];
          H[j * G + i] += h * Math.exp(-(dx * dx + dy * dy) / (2 * SIG * SIG));
        }
      });
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        k = j * G + i;
        var m = (H[k] + H[k + 1] + H[k + G] + H[k + G + 1]) / 4;
        if (m < 0.012) { shade[j * N + i] = -1; continue; }
        var gx = (H[k + 1] - H[k]) / D, gy = (H[k + G] - H[k]) / D, light = (1 + (0.75 * gx + 0.25 * gy) / Math.sqrt(1 + gx * gx + gy * gy)) / 2;
        shade[j * N + i] = Kit.clamp(Math.floor(SH * (0.08 + 0.5 * Math.min(1, m) + 0.42 * light * Math.min(1, 4 * m))), 0, SH - 1);
      }
    }

    var flat = { X: function (x) { return x; }, Y: function (y) { return -y; }, toWorld: function (x, y) { return [x, -y]; }, v: { x0: 0, x1: 100, y0: 0, y1: 100 }, box: { w: 1, h: 1 } };
    var tips = [0, 1].map(function (i) {
      var h = fig.drag({ plane: flat, x: 0, y: 0, r: 7, color: 'teal', constrain: function (x, y) {
        var held = fig.activeDrag === h, g = held ? ground(x, -y) : [b[i][0] + 0.03 * (x - h.x), b[i][1] + 0.03 * (y - h.y)];
        var L = Math.hypot(g[0], g[1]) || 1, l = Kit.clamp(L, 0.6, 1.9), o = b[1 - i];
        g = [g[0] * l / L, g[1] * l / L];
        var area = Math.abs(g[0] * o[1] - g[1] * o[0]);
        if (area >= 0.55 && area <= 2.4) b[i] = g;
        return [h.x, h.y];
      } });
      return h;
    });
    var orbit = fig.drag({ plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 100, y0: 0, y1: 100 }, box: { w: 1, h: 1 } },
      x: 35, y: 25, constrain: function (x, y) { return [Kit.clamp(x, 8, 62), Kit.clamp(y, 14, 60)]; } });
    var V = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    V.panZoom = true; V.zoom = function () {};
    V.pan = function (dx, dy) { orbit.set(orbit.x + 0.3 * dx, orbit.y + 0.25 * dy); };
    fig.probe({ plane: V, crosshair: false, marker: false, pick: function () { var t = performance.now(); if (t - lastTap < 350) orbit.set(35, 25); lastTap = t; } });
    fig.onReset = function () { b = START.map(function (v) { return v.slice(); }); };

    function ring(r, width, alpha) {
      var c = fig.ctx, k, p;
      c.beginPath();
      for (k = 0; k <= 96; k++) { p = pt(r * Math.cos(k * Math.PI / 48), r * Math.sin(k * Math.PI / 48), 0); if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }
      fig.stroke({ color: 'gold', width: width, alpha: alpha }); c.stroke();
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, i, j, k, p, q;
      var n = nF.to(ns.value).value, r = Math.sqrt(Math.max(0, n) / (2 * Math.PI));
      if (Math.abs(n - ns.value) < 0.01) n = ns.value;
      ca = Math.cos(orbit.x * RAD); sa = Math.sin(orbit.x * RAD); ce = Math.cos(orbit.y * RAD); se = Math.sin(orbit.y * RAD);
      S = Math.min(w / 7.7, h / (7.5 * se + 1.9)); CX = w / 2; CY = h * 0.5 + S * (narrow ? 0.45 : 0.4);
      var id = n.toFixed(3) + b.join();
      if (id !== stamp) { stamp = id; heights(n); }

      // the base plane
      var c = [pt(-R, -R, 0), pt(R, -R, 0), pt(R, R, 0), pt(-R, R, 0)];
      ctx.beginPath(); c.forEach(function (a, m) { if (m) ctx.lineTo(a[0], a[1]); else ctx.moveTo(a[0], a[1]); }); ctx.closePath();
      ctx.fillStyle = fig.color('teal', 0.045); ctx.fill();
      fig.stroke({ color: 'muted', width: 1, alpha: 0.45 }); ctx.stroke();
      ctx.beginPath();
      for (i = -2; i <= 2; i++) {
        p = pt(i, -R, 0); q = pt(i, R, 0); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]);
        p = pt(-R, i, 0); q = pt(R, i, 0); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]);
      }
      fig.stroke({ color: 'muted', width: 1, alpha: 0.18 }); ctx.stroke();

      var show = Kit.clamp(4 * r, 0, 1);
      ring(r, 20, 0.08 * show); ring(r, 10, 0.18 * show); ring(r, 3.4, show);
      ctx.fillStyle = fig.color('teal', 0.9); ctx.beginPath();
      pts.forEach(function (a) { p = pt(a[0], a[1], 0); ctx.moveTo(p[0] + 2.4, p[1]); ctx.arc(p[0], p[1], 2.4, 0, 7); });
      ctx.fill();

      // the hills, far rows first; neighbours of one shade share a path
      for (k = 0; k < G * G; k++) {
        var x = -R + (k % G) * D, y = -R + Math.floor(k / G) * D;
        sx[k] = CX + S * (ca * x - sa * y); sy[k] = CY - S * (sa * se * x + ca * se * y + ce * HT * H[k]);
      }
      var fills = [], lines = [];
      for (i = 0; i < SH; i++) { fills.push(fig.color('teal', 0.12 + 0.8 * i / (SH - 1))); }
      ctx.lineWidth = 0.7; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      for (j = N - 1; j >= 0; j--) {
        i = N - 1;
        while (i >= 0) {
          var s = shade[j * N + i];
          if (s < 0) { i--; continue; }
          ctx.beginPath();
          for (; i >= 0 && shade[j * N + i] === s; i--) {
            k = j * G + i;
            ctx.moveTo(sx[k], sy[k]); ctx.lineTo(sx[k + 1], sy[k + 1]); ctx.lineTo(sx[k + G + 1], sy[k + G + 1]); ctx.lineTo(sx[k + G], sy[k + G]); ctx.closePath();
          }
          ctx.fillStyle = fills[s]; ctx.fill();
          ctx.strokeStyle = fills[s]; ctx.stroke();
        }
      }
      ring(r, 2.6, 0.6 * show);

      // the basis
      var o = pt(0, 0, 0);
      for (i = 0; i < 2; i++) {
        q = pt(b[i][0], b[i][1], 0);
        fig.line(o[0], o[1], q[0], q[1], { color: 'stage', width: 6, alpha: 0.6 });
        fig.line(o[0], o[1], q[0], q[1], { color: 'teal', width: 3 });
        fig.circle(q[0], q[1], 15, { fill: 'teal', alpha: 0.2 });
        tips[i].x = q[0]; tips[i].y = -q[1];
        var ux = q[0] - o[0], uy = q[1] - o[1], ul = Math.hypot(ux, uy) || 1;
        fig.label(i ? 'l2' : 'l1', q[0] + 20 * ux / ul, q[1] + 20 * uy / ul + 4, { anchor: 'c', color: 'fg', size: narrow ? 13 : 16 });
      }
      fig.circle(o[0], o[1], 3.5, { fill: 'fg', ring: 'stage', ringWidth: 1.5 });
      if (r > 0.3) {
        // the radius, drawn toward the viewer and to the left
        var an = -Math.PI * 0.62; q = pt(r * Math.cos(an), r * Math.sin(an), 0);
        fig.line(o[0], o[1], q[0], q[1], { color: 'gold', width: 1.8, dash: [5, 4] });
        fig.circle(q[0], q[1], 4, { fill: 'gold', ring: 'stage', ringWidth: 1.5 });
        fig.label('rn', q[0] - 4, q[1] + 16, { anchor: 'n', color: 'gold', size: narrow ? 12.5 : 15 });
      }
      fig.panel([[{ tex: 'n' }, fmt(ns.value)], [{ tex: 'rn' }, fmt(Math.sqrt(ns.value / (2 * Math.PI)), 3), 'gold']], { at: 'nw', margin: narrow ? 4 : 12, compact: narrow });
      fig.legend([{ color: 'teal', width: 6, tex: 'w' }], { plane: V, at: 'ne' });
    };
  }
});
