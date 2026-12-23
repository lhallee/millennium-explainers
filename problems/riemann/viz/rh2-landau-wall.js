/* Landau's lemma as a wall. The half-plane of convergence is blue; its edge slides left until a pole on the real axis with
   the allowed sign stops it. Poles off the axis cannot stop it: as the wall comes near they flicker and go out. A pole
   dragged onto the axis becomes real (teal), and a real pole dragged off it becomes a conjugate pair (red). */
Kit.register('rh2-landau-wall', {
  tex: { alpha: '\\alpha', sc: '\\sigma_c', re: '\\Re s', im: '\\Im s', F: 'F(s)' },
  init: function (fig) {
    var fmt = Kit.fmt, ALPHA = 0.6, RA = 0.3, RB = 1.2, IM = 30, START = 1.12;
    var poles = [{ re: 0.8, im: 0 }, { re: 0.75, im: 14 }, { re: 0.9, im: 21 }], home = poles.map(function (q) { return [q.re, q.im]; });
    var want = ALPHA, wall = fig.follow(START, { tau: 0.3 }), life = fig.tween(1);
    var sign = fig.toggle({ label: 'Allowed sign', value: true, onInput: function (v) { life.to(v ? 1 : 0, 700); want = ALPHA; } });
    fig.button({ label: 'Release the wall', onClick: function () { wall.set(START); want = ALPHA; } });

    var A0 = 35, E0 = 25, az = A0, el = E0, ca, sa, ce, se, scale = 1, ox = 0, oy = 0, AX = 1.6, AY = 0.85, C = 0.09;
    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    S.pan = function (dx, dy) { az = Kit.clamp(az - dx * 0.16, A0 - 25, A0 + 25); el = Kit.clamp(el + dy * 0.16, E0 - 12, E0 + 25); fig.redraw(); };
    S.zoom = function () {};
    S.panZoom = true;
    fig.onReset = function () { az = A0; el = E0; want = ALPHA; life.set(1); wall.set(Kit.reducedMotion ? limit() : START); poles.forEach(function (q, i) { q.re = home[i][0]; q.im = home[i][1]; }); };

    function P(re, im, z) {
      var X = ((re - RA) / (RB - RA) * 2 - 1) * AX, Y = im / IM * AY, u = X * ca - Y * sa, d = X * sa + Y * ca, p = 1 / (1 + C * d);
      return [ox + scale * u * p, oy - scale * ((z || 0) * ce + d * se) * p, d, p];
    }
    function ground(x, y) {
      var v = (oy - y) / scale, d = v / (se - C * v), p = 1 / (1 + C * d), u = (x - ox) / (scale * p);
      if (!(p > 0)) { d = 0; u = 0; }
      return [((u * ca + d * sa) / AX + 1) / 2 * (RB - RA) + RA, (-u * sa + d * ca) / AY * IM];
    }
    function limit() {
      var m = ALPHA;
      if (sign.value) poles.forEach(function (q) { if (q.im === 0 && q.re > m) m = q.re; });
      return m;
    }
    var hold = fig.drag({ plane: S, x: 0, y: 0, r: 8, color: 'blue',
      constrain: function (x, y) {
        // the wall's foot runs along the front edge Im s = -30: find the nearest Re s on it
        var best = 1e18, re = want;
        for (var k = 0; k <= 180; k++) { var q = P(RA + (RB - RA) * k / 180, -IM, 0), e = Math.hypot(q[0] - x, q[1] - y); if (e < best) { best = e; re = RA + (RB - RA) * k / 180; } }
        if (fig.activeDrag !== hold) re = Math.max(want, limit()) + (x > hold.x || y < hold.y ? 0.01 : -0.01);
        want = Kit.clamp(re, ALPHA, RB - 0.02);
        q = P(Math.max(want, limit()), -IM, 0);
        return [q[0], q[1]];
      } });
    var feet = poles.map(function (q, i) {
      return fig.drag({ plane: S, x: 0, y: 0, r: 6, color: i ? 'red' : 'teal',
        constrain: function (x, y) {
          var g = ground(x, y), im = Kit.clamp(Math.abs(g[1]), 0, IM - 3);
          q.re = Kit.clamp(g[0], ALPHA + 0.02, 1.1); q.im = im < (fig.activeDrag ? 3.5 : 0.4) ? 0 : im;
          var f = P(q.re, q.im, 0);
          want = ALPHA;
          return [f[0], f[1]];
        } });
    });

    function quad(a, b, c, d) { var x = fig.ctx; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.lineTo(c[0], c[1]); x.lineTo(d[0], d[1]); x.closePath(); }
    function seg(a, b, st) { fig.line(a[0], a[1], b[0], b[1], st); }
    /* A pole as a spike: the profile of 1/|s - rho|, standing on a small ring. */
    function spike(re, im, color, alpha, H, bright) {
      var g = P(re, im, 0), x = fig.ctx, w = 0.17 * scale * g[3], h = H * scale * ce * g[3], fade = Kit.clamp(1 - 0.22 * g[2], 0.6, 1), k, z;
      if (alpha < 0.01) return;
      x.beginPath(); x.ellipse(g[0], g[1], w, w * se, 0, 0, 2 * Math.PI);
      x.fillStyle = fig.color(color, 0.16 * alpha); x.fill();
      x.beginPath();
      for (k = 0; k <= 12; k++) { z = k / 12; x[k ? 'lineTo' : 'moveTo'](g[0] - w * Math.pow(1 - z, 3.2) * 0.8, g[1] - h * z); }
      for (k = 12; k >= 0; k--) { z = k / 12; x.lineTo(g[0] + w * Math.pow(1 - z, 3.2) * 0.8, g[1] - h * z); }
      x.closePath();
      if (bright) { fig.stroke({ color: color, width: 9, alpha: 0.13 * alpha }); x.stroke(); }
      x.fillStyle = fig.color(color, (bright ? 0.55 : 0.34) * alpha * fade); x.fill();
      fig.stroke({ color: color, width: 1.6, alpha: alpha * fade * (bright ? 1 : 0.85) }); x.stroke();
      fig.circle(g[0], g[1] - h, bright ? 3.6 : 2.4, { fill: color, alpha: alpha * fade });
    }

    return function draw() {
      var narrow = fig.w < 560, R = Math.PI / 180, x = fig.ctx, i, k;
      S.view.x1 = fig.w; S.view.y0 = fig.h; S.view.y1 = 0; S.update();
      S.panZoom = !narrow;
      ca = Math.cos(az * R); sa = Math.sin(az * R); ce = Math.cos(el * R); se = Math.sin(el * R);
      AX = Kit.clamp(fig.w / fig.h * 0.85, 0.95, 1.9);
      scale = Math.min(fig.w / (2 * (AX * 0.82 + AY * 0.6) + 0.35), fig.h / 2.15); ox = fig.w * 0.5; oy = fig.h * 0.62;
      var lim = limit(), s = wall.to(Math.max(want, lim)).value, H = 0.78, WH = 0.62, grid = { color: 'muted', width: 1, alpha: 0.2 };

      // the ground
      quad(P(RA, -IM), P(RB, -IM), P(RB, IM), P(RA, IM)); x.fillStyle = fig.color('muted', 0.07); x.fill();
      for (k = 3; k <= 12; k++) seg(P(k / 10, -IM), P(k / 10, IM), grid);
      for (k = -30; k <= 30; k += 10) if (k) seg(P(RA, k), P(RB, k), grid);
      quad(P(s, -IM), P(RB, -IM), P(RB, IM), P(s, IM)); x.fillStyle = fig.color('blue', 0.18); x.fill();
      var e1 = P(RB + 0.03, 0);
      fig.arrow(P(RA, 0)[0], P(RA, 0)[1], e1[0], e1[1], { color: 'muted', width: 1.75, head: 8 });
      fig.label('re', e1[0] + 6, e1[1], { anchor: narrow ? 's' : 'w', dx: narrow ? -10 : 0, dy: narrow ? -6 : 0, color: 'muted', size: 13 });
      seg(P(ALPHA, -IM), P(ALPHA, IM), { color: 'violet', width: 7, alpha: 0.14 }); seg(P(ALPHA, -IM), P(ALPHA, IM), { color: 'violet', width: 2.2 });
      var al = P(ALPHA, -IM); fig.label('alpha', al[0], al[1] + 6, { anchor: 'n', color: 'violet', size: 15 });
      [0.4, 0.8, 1, 1.2].forEach(function (v) {
        var q = P(v, -IM); if (Math.abs(v - s) < 0.07) return;
        fig.text(fmt(v, 1), q[0] + 3, q[1] + 15, { color: 'muted', size: 11.5, align: 'center' });
      });
      [-20, 20].forEach(function (v) { var q = P(RA, v); fig.text(v < 0 ? '−20i' : '20i', q[0] - 7, q[1] + 4, { color: 'muted', size: 11.5, align: 'right' }); });

      // sort the poles into those the wall has passed and those in front of it
      var items = [];
      poles.forEach(function (q, j) {
        var real = q.im === 0, gap = s - q.re, a = 1;                    // gap > 0 while the wall is still to the right
        if (real) a = life.value;
        else a = gap > 0.05 ? 1 : gap > 0 ? (0.35 + 0.65 * gap / 0.05) * (0.55 + 0.45 * Math.sin(gap * 900)) : 0;
        var col = real ? 'teal' : 'red', f = P(q.re, q.im);
        feet[j].x = f[0]; feet[j].y = f[1]; feet[j].color = col;
        (real ? [0] : [q.im, -q.im]).forEach(function (im) {
          var c = P(q.re, im);
          if (a < 0.02 || (real && a < 0.98)) {                          // a cleared pole leaves an empty socket
            x.beginPath(); x.ellipse(c[0], c[1], 0.1 * scale * c[3], 0.1 * scale * c[3] * se, 0, 0, 2 * Math.PI);
            fig.stroke({ color: col, width: 1.25, alpha: 0.4, dash: [3, 3] }); x.stroke(); x.setLineDash([]);
          }
          items.push({ re: q.re, im: im, a: a, d: c[2], col: col, stop: real && sign.value && Math.abs(q.re - lim) < 1e-9 && Math.abs(gap) < 0.012, real: real });
        });
      });
      items.sort(function (a, b) { return b.d - a.d; });
      for (i = 0; i < items.length; i++) if (items[i].re > s + 0.012) spike(items[i].re, items[i].im, items[i].col, items[i].a, H, false);

      // the wall: a sheet with a bright foot and top
      var b0 = P(s, -IM), b1 = P(s, IM), t1 = P(s, IM, WH), t0 = P(s, -IM, WH);
      quad(b0, b1, t1, t0);
      var gr = x.createLinearGradient(0, b0[1], 0, t0[1]);
      gr.addColorStop(0, fig.color('blue', 0.42)); gr.addColorStop(1, fig.color('blue', 0.08)); x.fillStyle = gr; x.fill();
      for (k = 1; k < 5; k++) { var z = WH * k / 5; seg(P(s, -IM, z), P(s, IM, z), { color: 'blue', width: 1, alpha: 0.22 * (1 - k / 6) }); }
      for (k = -20; k <= 20; k += 10) seg(P(s, k), P(s, k, WH), { color: 'blue', width: 1, alpha: 0.18 });
      seg(b0, b1, { color: 'blue', width: 9, alpha: 0.2 }); seg(b0, b1, { color: 'blue', width: 2.6 });
      seg(t0, t1, { color: 'blue', width: 1.25, alpha: 0.6 }); seg(b0, t0, { color: 'blue', width: 1.5, alpha: 0.8 }); seg(b1, t1, { color: 'blue', width: 1.25, alpha: 0.5 });

      for (i = 0; i < items.length; i++) if (items[i].re <= s + 0.012) {
        if (items[i].stop) { var c = P(items[i].re, 0); fig.circle(c[0], c[1], 26, { fill: 'teal', alpha: 0.13 }); fig.circle(c[0], c[1], 16, { fill: 'teal', alpha: 0.18 }); }
        spike(items[i].re, items[i].im, items[i].col, items[i].a, H, items[i].stop);
      }
      hold.x = b0[0]; hold.y = b0[1];
      fig.circle(b0[0], b0[1], 15, { fill: 'blue', alpha: 0.16 });
      if (s - ALPHA > 0.035) fig.label('sc', b0[0], b0[1] + 12, { anchor: 'n', color: 'blue', size: 15 });
      var clear = lim === ALPHA && s < ALPHA + 0.004;
      fig.panel([[{ tex: 'sc' }, fmt(s, 2), 'blue'], ['stopped by', clear ? 'nothing' : s <= lim + 0.012 ? 'real pole' : '−', clear ? 'violet' : 'teal']], { plane: S, x: 10, y: 10, compact: false });
    };
  }
});
