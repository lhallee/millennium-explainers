/* The forced vortex and its budget. Left: the core (gold), the annulus (teal stripes), and the heat exterior (blue) in
   units of the core radius tau^(1/2), so the camera zooms with the core. The half height is HALF e^(hs) in these units,
   and the grey outline is the core of s = 0, whose size in these units is e^(s/2). Streamlines are a toy: r^2 z is
   constant along each, so they come in near the middle plane and leave along the axis. The knob on the outer ring orbits
   the camera. Right: log10 of speed, volume, energy, dissipation, and Reynolds number, each a power of tau = e^-s with
   exponents -1/2-h, 3/2-h, 1/2-3h, -1/2-3h, and -h. Energy tends to zero only for h < 1/6. */
Kit.register('ns-collapsing-core', {
  tex: { s: 's', h: 'h', bar: '\\sqrt{\\tau}', ratio: '\\lz/\\lr' },
  init: function (fig) {
    var fmt = Kit.fmt, TAU = 2 * Math.PI, SMAX = 10, HALF = 1.9, LE = Math.LOG10E, RK = 2.95, D2R = Math.PI / 180, i, j;
    var play = fig.player({ label: 'Time s', min: 0, max: SMAX, duration: 14, reduced: 0.3, format: function (v) { return fmt(v, 2); } });
    var mode = fig.select({ label: 'Exponent', options: [['paper', 'paper, h = 0.01'], ['big', 'exaggerated']], value: 'paper' });
    var hs = fig.slider({ label: 'Exponent', tex: 'h', min: 0, max: 0.25, step: 0.005, value: 0.1, marks: [{ at: 1 / 6, color: 'violet', title: '1/6' }], format: function (v) { return fmt(v, 3); } });
    var names = ['core', 'annulus', 'exterior'], only = -1, btn = names.map(function (nm, k) {
      return fig.button({ label: nm.charAt(0).toUpperCase() + nm.slice(1), pressed: false, onClick: function () { only = only === k ? -1 : k; btn.forEach(function (b, m) { b.press(m === only); }); } });
    });
    var vis = names.map(function () { return fig.follow(1, { tau: 0.12 }); }), hf = fig.follow(0.01, { tau: 0.14 });
    function split(w) { return Math.round(w * 0.63); }
    function stageH(h) { return Math.round(h * 0.6); }
    var L = fig.plane({ x: [-1, 1], y: [-1, 1], equal: true, pad: 0, box: function (w, h) { return w < 640 ? [0, 0, w, stageH(h)] : [0, 0, split(w), h]; } });
    var P = fig.plane({ x: [0, SMAX], y: [-7, 6], pad: { t: 14, r: 84, b: 30, l: 42 }, box: function (w, h) { return w < 640 ? [0, stageH(h), w, h] : [split(w), 0, w, h]; } });

    // Camera: azimuth a turns the scene, elevation el looks down. The knob sits on the ring of radius RK.
    var AZ0 = 35 * D2R, EL0 = 20 * D2R, az = AZ0, el = EL0, k = 80, unit = 240;
    function knobAt() { return [RK * k / unit * Math.sin(az), -RK * k / unit * Math.cos(az) * Math.sin(el)]; }
    var knob = fig.drag({ plane: L, x: 0.5, y: -0.2, r: 7, color: 'violet', constrain: function (x, y) {
      if (fig.activeDrag !== knob) return [x, y];
      var q = RK * k / unit;
      az = Math.asin(Kit.clamp(x / q, -0.966, 0.966));
      el = Math.asin(Kit.clamp(-y / (q * Math.cos(az)), 0.087, 0.94));
      return knobAt();
    } });
    fig.onReset = function () { az = AZ0; el = EL0; only = -1; btn.forEach(function (b) { b.press(false); }); };

    var cx = 0, cy = 0, ce = 1, se = 0;
    function sx(r, th) { return cx + k * r * Math.cos(th - az); }
    function sy(r, th, z) { return cy - k * (z * ce - r * Math.sin(th - az) * se); }

    // One streamline: height as a fraction of the half height, radius, and angle, for 48 samples.
    var NS = 48, sz = [], sr = [], st = [];
    for (i = 0; i <= NS; i++) { var p = i / NS; sz.push(0.07 * Math.pow(18, p)); sr.push(1.3 * Math.pow(18, -0.5 * p)); st.push(TAU * (0.3 * p + 0.75 * p * p)); }

    function ellipse(r, z, a0, a1) { fig.ctx.ellipse(cx, cy - k * z * ce, k * r, k * r * se, 0, a0, a1); }
    function wall(r, hz, color, a, edge) {              // a translucent tube, brighter at its rim
      var ctx = fig.ctx, g = ctx.createLinearGradient(cx - k * r, 0, cx + k * r, 0), c = [1, 0.5, 0.26, 0.42, 1], q = [0, 0.16, 0.42, 0.8, 1];
      for (var m = 0; m < 5; m++) g.addColorStop(q[m], fig.color(color, a * c[m]));
      ctx.fillStyle = g; ctx.beginPath(); ellipse(r, hz, Math.PI, TAU); ellipse(r, -hz, 0, Math.PI); ctx.closePath(); ctx.fill();
      ctx.fillStyle = fig.color(color, a * 0.45); ctx.beginPath(); ellipse(r, hz, 0, TAU); ctx.fill();
      fig.stroke({ color: color, width: 1.3, alpha: edge }); ctx.beginPath(); ellipse(r, hz, 0, TAU); ctx.stroke();
      ctx.beginPath(); ellipse(r, -hz, 0, Math.PI); ctx.moveTo(cx - k * r, cy - k * hz * ce); ctx.lineTo(cx - k * r, cy + k * hz * ce); ctx.moveTo(cx + k * r, cy - k * hz * ce); ctx.lineTo(cx + k * r, cy + k * hz * ce); ctx.stroke();
    }
    function stripes(r, hz, front, a) {                 // helical stripes on a tube, the front or the back half
      var ctx = fig.ctx, n = k * r < 90 ? 22 : 44, m;
      fig.stroke({ color: 'teal', width: front ? 1.7 : 1, alpha: a }); ctx.beginPath();
      for (i = 0; i < n; i++) {
        var pen = false, t0 = TAU * i / n + 0.12 * fig.t;
        for (m = 0; m <= 10; m++) {
          var f = m / 5 - 1, th = t0 + 0.75 * f;
          if ((Math.sin(th - az) >= 0) === front) { ctx[pen ? 'lineTo' : 'moveTo'](sx(r, th), sy(r, th, f * hz)); pen = true; } else pen = false;
        }
      }
      ctx.stroke();
    }
    function turning(hz, front, a) {                    // circles of the exterior: the fluid only turns
      var ctx = fig.ctx;
      for (var m = -1; m <= 1; m++) {
        fig.stroke({ color: 'blue', width: front ? 1.8 : 1.1, alpha: a, dash: [16, 11] }); ctx.lineDashOffset = 14 * fig.t;
        ctx.beginPath(); ellipse(2.5, m * hz * 0.55, front ? 0 : Math.PI, front ? Math.PI : TAU); ctx.stroke();
      }
      ctx.setLineDash([]); ctx.lineDashOffset = 0;
    }

    return function draw() {
      var s = play.mapped, big = mode.value === 'big', h = hf.to(big ? hs.value : 0.01).value, narrow = fig.w < 640, ctx = fig.ctx, box = L.box, m;
      hs.show(big);
      fig.animate(true);
      var v = vis.map(function (f, q) { return f.to(only < 0 || only === q ? 1 : 0.1).value; });
      cx = (box.l + box.r) / 2; cy = (box.t + box.b) / 2; ce = Math.cos(el); se = Math.sin(el); unit = L.X(1) - L.X(0);
      var hz = HALF * Math.exp(h * s), room = box.h / 2 - (narrow ? 6 : 14);
      k = Math.min((box.w / 2 - 14) / RK, room / Math.max(2.75, hz * 1.26 * ce + 0.45 * se));
      if (fig.activeDrag !== knob) { var at = knobAt(); if (Math.abs(knob.x - at[0]) + Math.abs(knob.y - at[1]) > 1e-5) knob.set(at[0], at[1]); }

      ctx.save(); ctx.beginPath(); ctx.rect(box.l, box.t, box.w, box.h); ctx.clip();
      // The core of s = 0, left behind as the camera zooms in.
      var g0 = Math.exp(s / 2), z0 = HALF * g0;
      fig.stroke({ color: 'muted', width: 1.4, alpha: 0.75 }); ctx.beginPath();
      ellipse(g0, z0, 0, TAU); ctx.moveTo(cx + k * g0, cy + k * z0 * ce); ellipse(g0, -z0, 0, TAU);
      ctx.moveTo(cx - k * g0, cy - k * z0 * ce); ctx.lineTo(cx - k * g0, cy + k * z0 * ce); ctx.moveTo(cx + k * g0, cy - k * z0 * ce); ctx.lineTo(cx + k * g0, cy + k * z0 * ce); ctx.stroke();
      ctx.setLineDash([5, 5]); ctx.beginPath(); ellipse(g0, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      // The ring that carries the knob.
      fig.stroke({ color: 'violet', width: 1.2, alpha: 0.5, dash: [2, 4] }); ctx.beginPath(); ellipse(RK, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);

      // Back to front.
      var ha = 0.82 * hz;
      turning(ha, false, 0.4 * v[2]);
      wall(2.5, ha, 'blue', 0.15 * v[2], 0.4 * v[2]);
      stripes(1.55, ha, false, 0.3 * v[1]);
      wall(1, hz, 'gold', 0.24 * v[0], 0.75 * v[0]);
      ctx.lineCap = 'round';
      for (j = 0; j < 12; j++) {
        var up = j < 6 ? 1 : -1, a0 = TAU * (j % 6) / 6 + (up < 0 ? TAU / 12 : 0);
        for (i = 0; i < NS; i += 4) {
          var mid = i + 2, dep = Math.sin(a0 + st[mid] - az), al = (0.35 + 0.6 * i / NS) * (0.66 + 0.34 * dep) * v[0];
          fig.stroke({ color: 'gold', width: 1.4 + 1.3 * i / NS, alpha: al }); ctx.beginPath();
          for (m = i; m <= i + 4; m++) ctx[m > i ? 'lineTo' : 'moveTo'](sx(sr[m], a0 + st[m]), sy(sr[m], a0 + st[m], up * sz[m] * hz));
          ctx.stroke();
        }
        var u = (0.16 * fig.t + j * 0.618034) % 1, f = u * NS, q = Math.min(NS - 1, Math.floor(f)), w = f - q;
        var r = Kit.lerp(sr[q], sr[q + 1], w), th = a0 + Kit.lerp(st[q], st[q + 1], w), z = up * hz * Kit.lerp(sz[q], sz[q + 1], w);
        fig.circle(sx(r, th), sy(r, th, z), 2.1 + 1.3 * u, { fill: fig.color('gold', v[0] * Math.min(1, 8 * u, 8 * (1 - u))) });
      }
      ctx.lineCap = 'butt';
      stripes(1.55, ha, true, 0.42 * v[1]);
      fig.stroke({ color: 'teal', width: 1.4, alpha: 0.7 * v[1] }); ctx.beginPath(); ellipse(1.55, ha, 0, TAU); ctx.moveTo(cx + 1.55 * k, cy + k * ha * ce); ellipse(1.55, -ha, 0, Math.PI); ctx.stroke();
      turning(ha, true, 0.75 * v[2]);
      ctx.restore();

      // Scale bar: the core radius, in physical units.
      var bx = box.l + 16, by = box.b - (narrow ? 14 : 20);
      fig.line(bx, by, bx + k, by, { color: 'violet', width: 2.4 });
      fig.line(bx, by - 5, bx, by + 5, { color: 'violet', width: 2 }); fig.line(bx + k, by - 5, bx + k, by + 5, { color: 'violet', width: 2 });
      fig.mathText([{ tex: 'bar', color: 'violet' }, ' = ' + fmt.sig(Math.exp(-s / 2))], bx, by - 17, { size: narrow ? 11 : 12.5 });
      fig.mathText([{ tex: 'ratio', color: 'gold' }, ' = ' + fmt(hz, 2)], box.l + 16, box.t + 20, { size: narrow ? 11 : 12.5 });

      // The ledger.
      var bad = h > 1 / 6, E = [
        ['speed', 0.5 + h, 'gold', 3, []], ['volume', h - 1.5, 'muted', 2.2, []], ['energy', 3 * h - 0.5, bad ? 'red' : 'blue', 2.6, []],
        ['dissipation', 0.5 + 3 * h, bad ? 'red' : 'teal', 2.4, [9, 4]], ['Reynolds', h, 'violet', 2, [2, 4]]];
      if (narrow) E = E.slice(0, 3);
      P.view.y1 = narrow ? 4 : 6; P.update();
      P.grid({ xStep: 5, yStep: 2 });
      P.axes({ edge: true, xStep: 5, yTicks: [-6, -4, -2, 0, 2, 4, 6].map(function (y) { return [y, y ? fmt.pow10(y) : '1']; }), xLabel: 's' });
      P.hline(0, { color: 'muted', width: 1.2, alpha: 0.7 });
      E.forEach(function (e) {
        var g = e[1] * LE;
        P.segment(0, 0, SMAX, g * SMAX, { color: e[2], width: 1.3, alpha: 0.35 });
        P.segment(0, 0, s, g * s, { color: e[2], width: e[3], dash: e[4] });
        e.y = P.Y(g * SMAX);
      });
      E.forEach(function (e) { P.point(s, e[1] * LE * s, { color: e[2], r: 4.8 }); });
      E.sort(function (a, b) { return a.y - b.y; });
      var gap = 15;
      for (i = 1; i < E.length; i++) E[i].y = Math.max(E[i].y, E[i - 1].y + gap);
      E.forEach(function (e) { fig.text(e[0], P.box.r + 7, e.y, { color: e[2], size: 12, weight: 600, baseline: 'middle' }); });
    };
  }
});
