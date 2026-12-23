/* The space curve (t, Re zeta(sigma + it), Im zeta(sigma + it)) for t in [0, 60], wound around its t axis. At sigma = 1/2
   it passes through the axis at each zero. (s - 1) zeta(s) is tabulated in sigma and t by a job and read off linearly in
   sigma, so the pole at s = 1 does no harm. */
Kit.register('rh2-zeta-helix', {
  tex: { t: 't', re: '\\Re', im: '\\Im', zeta: '\\zeta(\\sigma+it)' },
  init: function (fig) {
    var M = Kit.math, fmt = Kit.fmt, TM = 60, N = 1200, S0 = 0.2, DS = 0.05, ROWS = 21, RCAP = 5.5, HALF = 6;
    var rows = [], i;
    var sig = fig.slider({ label: 'Real part', min: 0.2, max: 1.2, step: 0.01, value: 0.5, marks: [{ at: 0.5, color: 'violet', title: 'critical line' }], snap: [0.5],
      format: function (v) { return 'σ = ' + v.toFixed(2); } });
    var sf = fig.follow(0.5, { tau: 0.13 }), tNow = Kit.zeros[1] + 1.6;
    fig.job(function* () {
      var order = [6], w = [0, 0], r, k;
      for (r = 0; r < ROWS; r++) if (r !== 6) order.push(r);
      for (var q = 0; q < ROWS; q++) {
        r = order[q];
        var s = S0 + DS * r, a = new Float64Array(2 * N + 2);
        for (k = 0; k <= N; k++) {
          var t = TM * k / N;
          if (Math.abs(s - 1) < 1e-9 && k === 0) { a[0] = 1; a[1] = 0; continue; }
          M.zetaInto(s, t, w);
          a[2 * k] = (s - 1) * w[0] - t * w[1]; a[2 * k + 1] = (s - 1) * w[1] + t * w[0];
          if (k % 40 === 39) yield (q + k / N) / ROWS;
        }
        rows[r] = a;
      }
    });

    /* Camera: azimuth and elevation in degrees, moved within 25 degrees of rest by dragging the empty stage. */
    var A0 = 35, E0 = 25, az = A0, el = E0, ca, sa, ce, se, scale = 1, ox = 0, oy = 0, KR = 0.42;
    var stage = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    stage.pan = function (dx, dy) { az = Kit.clamp(az - dx * 0.16, A0 - 25, A0 + 25); el = Kit.clamp(el + dy * 0.16, E0 - 22, E0 + 25); fig.redraw(); };
    stage.zoom = function () {};
    stage.panZoom = true;
    fig.onReset = function () { az = A0; el = E0; tNow = Kit.zeros[1] + 1.6; };
    var inset = fig.plane({ x: [-3, 4.5], y: [-3, 3], equal: true, pad: 8,
      box: function (w) { var s = Math.round(Kit.clamp(0.19 * w, 96, 190)); return [w - s - 8, 8, w - 8, 8 + s]; } });

    var pr = { x: 0, y: 0, d: 0 };
    function project(t, re, im) {
      var X = (t / TM * 2 - 1) * HALF, Y = -re * KR, Z = im * KR;
      var u = X * ca - Y * sa, d = X * sa + Y * ca, p = 1 / (1 + 0.05 * d);
      pr.x = ox + scale * u * p; pr.y = oy - scale * (Z * ce + d * se) * p; pr.d = d;
      return pr;
    }
    var bead = fig.drag({ plane: stage, x: 0, y: 0, r: 7, color: 'fg',
      constrain: function (x, y) {
        var best = 1e18, bt = tNow, ux, uy, q;
        q = project(0, 0, 0); ux = q.x; uy = q.y; q = project(TM, 0, 0);
        var dx = q.x - ux, dy = q.y - uy, L = dx * dx + dy * dy;
        for (var k = 0; k <= 600; k++) {
          q = project(k / 10, 0, 0);
          var e = Math.abs((q.x - x) * dx + (q.y - y) * dy) / L;
          if (e < best) { best = e; bt = k / 10; }
        }
        if (!fig.activeDrag && Math.abs(bt - tNow) < 0.05) bt = tNow + (x > bead.x || y < bead.y ? 0.1 : -0.1);
        if (sig.value === 0.5) for (k = 0; Kit.zeros[k] < TM; k++) if (Math.abs(Kit.zeros[k] - bt) < 0.25 && fig.activeDrag) bt = Kit.zeros[k];
        tNow = Kit.clamp(bt, 0, TM); q = project(tNow, 0, 0);
        return [q.x, q.y];
      } });

    var Re = new Float64Array(N + 1), Im = new Float64Array(N + 1), px = new Float64Array(N + 1), py = new Float64Array(N + 1), pd = new Float64Array(N + 1), front = new Uint8Array(N + 1);
    var filled = null, w = [0, 0];
    function fill(s) {
      var u = Kit.clamp((s - S0) / DS, 0, ROWS - 1), r = Math.min(ROWS - 2, Math.floor(u + 1e-9)), f = u - r;
      if (Math.abs(f) < 1e-6) f = 0;
      var a = rows[r], b = f ? rows[r + 1] : a;
      if (!a || !b) { if (!rows[6] || filled !== null) return; a = b = rows[6]; f = 0; s = 0.5; } else if (filled === s) return;
      for (var k = 0; k <= N; k++) {
        var x = a[2 * k] + f * (b[2 * k] - a[2 * k]), y = a[2 * k + 1] + f * (b[2 * k + 1] - a[2 * k + 1]);
        var t = TM * k / N, c = s - 1, n = c * c + t * t || 1e-6, zr = (x * c + y * t) / n, zi = (y * c - x * t) / n, m = Math.hypot(zr, zi);
        if (m > RCAP) { zr *= RCAP / m; zi *= RCAP / m; }
        Re[k] = zr; Im[k] = zi;
      }
      filled = s;
    }

    /* The half of the curve in front of the axis or behind it, far depths first, thinner and fainter with depth. */
    var BANDS = 7;
    function ribbon(side, dMin, dMax) {
      var ctx = fig.ctx, b, k;
      ctx.lineCap = 'butt';
      for (b = 0; b < BANDS; b++) {
        var hi = dMax - (dMax - dMin) * b / BANDS, lo = dMax - (dMax - dMin) * (b + 1) / BANDS, near = (b + 0.5) / BANDS, on = false;
        ctx.beginPath();
        for (k = 3; k < N; k += 5) if (front[k] === side && pd[k] <= hi && pd[k] > lo) {
          var q = project(TM * k / N, 0, 0); ctx.moveTo(q.x, q.y); ctx.lineTo(px[k], py[k]);
        }
        fig.stroke({ color: 'teal', width: 1, alpha: 0.07 + 0.13 * near }); ctx.stroke();
        ctx.beginPath();
        for (k = 0; k < N; k++) {
          if (front[k] === side && pd[k] <= hi && pd[k] > lo) { if (!on) { ctx.moveTo(px[k], py[k]); on = true; } ctx.lineTo(px[k + 1], py[k + 1]); } else on = false;
        }
        fig.stroke({ color: 'teal', width: 5 + 4 * near, alpha: 0.05 + 0.09 * near }); ctx.stroke();
        fig.stroke({ color: 'teal', width: 1.2 + 1.7 * near, alpha: side ? 0.55 + 0.45 * near : 0.3 + 0.4 * near }); ctx.stroke();
      }
      ctx.lineCap = 'round';
    }

    return function draw() {
      var narrow = fig.w < 560, R = Math.PI / 180, s = sf.to(sig.value).value, k, q, ctx = fig.ctx;
      stage.view.x1 = fig.w; stage.view.y0 = fig.h; stage.view.y1 = 0; stage.update();
      stage.panZoom = !narrow;                                          // on a phone a swipe scrolls the page
      ca = Math.cos(az * R); sa = Math.sin(az * R); ce = Math.cos(el * R); se = Math.sin(el * R);
      HALF = narrow ? 4 : Kit.clamp(6 * fig.w / fig.h / 2.1, 4, 8.5);
      scale = Math.min(fig.w / (2 * HALF * 0.82 + 1.2), fig.h / 5.6); ox = fig.w * 0.47; oy = fig.h * 0.55;
      fill(s);
      if (filled === null) { fig.text('tracing the curve', fig.w / 2, fig.h / 2, { color: 'muted', align: 'center' }); }

      var dMin = 1e9, dMax = -1e9;
      for (k = 0; k <= N; k++) {
        q = project(TM * k / N, Re[k], Im[k]);
        px[k] = q.x; py[k] = q.y; pd[k] = q.d; front[k] = Re[k] * ca >= 0 ? 1 : 0;
        if (q.d < dMin) dMin = q.d;
        if (q.d > dMax) dMax = q.d;
      }
      dMax += 1e-6; dMin -= 1e-6;

      // floor shadow of the axis: short cross ticks with their numbers
      if (filled !== null) ribbon(0, dMin, dMax);
      q = project(-1.5, 0, 0); var ax = q.x, ay = q.y;
      q = project(TM + 2.5, 0, 0);
      fig.line(ax, ay, q.x, q.y, { color: 'stage', width: 5, alpha: 0.7 });
      fig.arrow(ax, ay, q.x, q.y, { color: 'muted', width: 1.75, head: 8 });
      fig.label('t', q.x + 8, q.y, { anchor: 'w', color: 'muted', size: 15 });
      for (k = 0; k <= TM; k += narrow ? 20 : 10) {
        q = project(k, 0, -0.22); var tx = q.x, ty = q.y; q = project(k, 0, 0.22);
        fig.line(tx, ty, q.x, q.y, { color: 'muted', width: 1.25 });
      }

      // the slice at the current t: the plane of values, and the arrow to the curve
      M.zetaInto(s, Math.max(tNow, Math.abs(s - 1) < 0.02 ? 0.05 : 0), w);
      var zr = w[0], zi = w[1], m = Math.hypot(zr, zi), c = m > RCAP ? RCAP / m : 1;
      ctx.beginPath();
      for (k = 0; k <= 48; k++) { q = project(tNow, 2.6 * Math.cos(k * Math.PI / 24), 2.6 * Math.sin(k * Math.PI / 24)); ctx[k ? 'lineTo' : 'moveTo'](q.x, q.y); }
      ctx.closePath(); ctx.fillStyle = fig.color('fg', 0.07); ctx.fill();
      fig.stroke({ color: 'fg', width: 1.25, alpha: 0.35 }); ctx.stroke();

      if (filled !== null) ribbon(1, dMin, dMax);
      var lit = Math.exp(-Math.pow((s - 0.5) / 0.03, 2));
      if (lit > 0.01) for (k = 0; Kit.zeros[k] < TM; k++) {
        q = project(Kit.zeros[k], 0, 0);
        var r = (narrow ? 3.6 : 5) / (1 + 0.05 * q.d);
        fig.circle(q.x, q.y, 2.4 * r, { fill: 'teal', alpha: 0.2 * lit });
        fig.circle(q.x, q.y, r, { fill: 'teal', alpha: lit });
        if (lit > 0.5) fig.circle(q.x - 0.25 * r, q.y - 0.3 * r, 0.34 * r, { fill: parseInt(fig.color('stage').slice(1, 3), 16) > 128 ? 'stage' : 'fg', alpha: 0.8 * lit });
      }
      q = project(tNow, 0, 0); bead.x = q.x; bead.y = q.y;
      q = project(tNow, zr * c, zi * c);
      if (m > 0.05) fig.line(bead.x, bead.y, q.x, q.y, { color: 'fg', width: 2.2 });
      fig.circle(q.x, q.y, 9, { fill: 'fg', alpha: 0.16 }); fig.circle(q.x, q.y, 4, { fill: 'fg', ring: 'teal', ringWidth: 2 });

      // the same slice, face on
      inset.frame({ fill: 'stage', alpha: 0.9, color: 'muted' });
      inset.segment(-9, 0, 9, 0, { color: 'muted', width: 1, alpha: 0.6 }); inset.segment(0, -9, 0, 9, { color: 'muted', width: 1, alpha: 0.6 });
      var k1 = Math.floor(tNow / TM * N), k0 = Math.max(0, k1 - 110), ib = inset.box;
      if (filled !== null) inset.clip(function () {
        for (var j = 0; j < 5; j++) {
          var a = Math.round(k0 + (k1 - k0) * j / 5), z = Math.round(k0 + (k1 - k0) * (j + 1) / 5);
          ctx.beginPath(); ctx.moveTo(inset.X(Re[a]), inset.Y(Im[a]));
          for (var p = a + 1; p <= z; p++) ctx.lineTo(inset.X(Re[p]), inset.Y(Im[p]));
          fig.stroke({ color: 'teal', width: 1.2 + 0.3 * j, alpha: 0.2 + 0.19 * j }); ctx.stroke();
        }
      });
      var ux = inset.X(0), uy = inset.Y(0);
      fig.line(ux - 5, uy - 5, ux + 5, uy + 5, { color: 'teal', width: 2 }); fig.line(ux - 5, uy + 5, ux + 5, uy - 5, { color: 'teal', width: 2 });
      inset.point(zr, zi, { color: 'fg', r: 4.5 });
      fig.label('re', ib.r + 4, uy - 2, { anchor: 'se', color: 'muted', size: 10.5 });
      fig.label('im', ux + 4, ib.t - 5, { anchor: 'nw', color: 'muted', size: 10.5 });
      fig.panel([['t', fmt(tNow, 2)], [{ tex: 'zeta' }, m < 5e-3 ? '0' : fmt.complex(zr, zi, 2), 'teal']], { plane: stage, x: 10, y: 10, compact: false });
    };
  }
});
