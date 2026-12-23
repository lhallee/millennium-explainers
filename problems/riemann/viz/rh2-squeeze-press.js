/* The squeeze as a press (model scale, error = 1): a gold floor at h_main - error, a blue beam at h_main + error, and m red
   blocks of height R/2 hanging from the beam. The blue sheet under them is the ceiling h_main + error - m R / 2, and it
   closes on the teal covolume. It cannot pass the floor, so R is at most 4 / m. */
Kit.register('rh2-squeeze-press', {
  tex: { top: 'h_{\\mathrm{main}}+\\text{error}', bot: 'h_{\\mathrm{main}}-\\text{error}', main: 'h_{\\mathrm{main}}', vol: '\\dfrac{\\covol+2\\idx}{D_T}',
    up: '+\\text{error}', down: '-\\text{error}', drop: '\\tfrac12\\,m\\,\\Rem', R: '\\Rem', Rmax: '\\Rem_{\\max}', m: 'm', mR: 'm\\,\\Rem' },
  init: function (fig) {
    var fmt = Kit.fmt, RAD = Math.PI / 180, GAP = 2, A = 1.95, SLAB = 1.6, BLOCK = 1.2, TH = 0.26, M0 = 8, R0 = 0.31;
    var R = R0, holding = false, lastTap = 0;
    var jam = fig.tween(0), open = fig.tween(Kit.reducedMotion ? 1 : 0);
    var ms = fig.slider({ label: 'Lifts', tex: 'm', min: 1, max: 64, step: 1, value: M0, onInput: function (v) { limit(v); } });
    var mF = fig.follow(M0, { tau: 0.09 }), rF = fig.follow(R0, { tau: 0.1 });
    open.to(1, 900, 'outCubic');

    function strike() { jam.set(1); jam.to(0, 800, 'outQuad'); }
    function limit(m) { if (m * R / 2 > GAP + 1e-9) { R = 2 * GAP / m; strike(); } }

    /* The bead rides the front rod: its height is the ceiling. Screen coordinates, y up. */
    var flat = { X: function (x) { return x; }, Y: function (y) { return -y; }, toWorld: function (x, y) { return [x, -y]; }, v: { x0: 0, x1: 100, y0: 0, y1: 100 }, box: { w: 1, h: 1 } };
    var yLow = 1, yHigh = 0;
    var bead = fig.drag({ plane: flat, x: 0, y: 0, r: 8, color: 'blue',
      constrain: function (x, y) {
        var m = ms.value, s;
        if (fig.activeDrag === bead) s = GAP * (-y - yHigh) / (yLow - yHigh);
        else s = m * R / 2 - (y - bead.y) * 0.03;
        if (s > GAP + 0.02) { if (!holding) strike(); holding = true; } else holding = false;
        R = 2 * Kit.clamp(s, 0, GAP) / m;
        return [bead.x, bead.y];
      }, onEnd: function () { if (holding) strike(); holding = false; } });

    /* Camera: a drag on the empty stage turns it by at most 25 degrees, and a double tap sets it back. */
    var orbit = fig.drag({ plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 100, y0: 0, y1: 100 }, box: { w: 1, h: 1 } },
      x: 35, y: 25, constrain: function (x, y) { return [Kit.clamp(x, 12, 60), Kit.clamp(y, 10, 48)]; } });
    var V = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    V.panZoom = true; V.zoom = function () {};
    V.pan = function (dx, dy) { orbit.set(orbit.x + 0.3 * dx, orbit.y + 0.25 * dy); };
    fig.probe({ plane: V, crosshair: false, marker: false, pick: function () { var t = performance.now(); if (t - lastTap < 350) orbit.set(35, 25); lastTap = t; } });
    fig.onReset = function () { R = R0; holding = false; jam.set(0); open.set(Kit.reducedMotion ? 1 : 0); open.to(1, 900, 'outCubic'); };

    var ca, sa, ce, se, S, CX, CY, DIST = 17;
    function pt(x, y, z) {
      var n = -sa * ce * x - ca * ce * y + se * (z - 1), k = S * DIST / (DIST - n);
      return [CX + k * (ca * x - sa * y), CY - k * (sa * se * x + ca * se * y + ce * (z - 1))];
    }
    function poly(p) { var c = fig.ctx; c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (var i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.closePath(); }
    function sheet(a, z) { return [pt(-a, -a, z), pt(a, -a, z), pt(a, a, z), pt(-a, a, z)]; }
    function fill(p, name, alpha, solid) {
      poly(p);
      if (solid) { fig.ctx.fillStyle = fig.color('stage', solid); fig.ctx.fill(); }
      fig.ctx.fillStyle = fig.color(name, alpha); fig.ctx.fill();
    }
    function edge(p, name, width, alpha) { poly(p); fig.stroke({ color: name, width: width, alpha: alpha }); fig.ctx.lineJoin = 'round'; fig.ctx.stroke(); }
    /* The three visible faces of a square block, lit from the upper right. */
    function block(a, z0, z1, name, k, solid, line) {
      var b = sheet(a, z0), t = sheet(a, z1), right = [b[0], b[1], t[1], t[0]], left = [b[0], b[3], t[3], t[0]];
      fill(left, name, 0.36 * k, solid); fill(right, name, 0.62 * k, solid); fill(t, name, 0.86 * k, solid);
      if (line) { edge(left, name, line, 0.9); edge(right, name, line, 0.9); edge(t, name, line, 1); }
    }
    function rod(x, y, z0, z1, w) {
      var a = pt(x, y, z0), b = pt(x, y, z1);
      fig.line(a[0], a[1], b[0], b[1], { color: 'stage', width: w + 3 });
      fig.line(a[0], a[1], b[0], b[1], { color: 'muted', width: w, alpha: 0.75 });
      fig.line(a[0] - w * 0.2, a[1], b[0] - w * 0.2, b[1], { color: 'stage', width: 1, alpha: 0.5 });
    }
    function glow(x, y, r, name, alpha) {
      if (alpha < 0.005) return;
      var c = fig.ctx, g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, fig.color(name, alpha)); g.addColorStop(0.5, fig.color(name, alpha * 0.36)); g.addColorStop(1, fig.color(name, 0.001));
      c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 640, wide = w >= 860, i, p, q;
      var a = orbit.x * RAD, e = orbit.y * RAD;
      ca = Math.cos(a); sa = Math.sin(a); ce = Math.cos(e); se = Math.sin(e);
      S = Math.min(h / 5.75, w / (narrow ? 8.3 : 8.6));
      var J = holding ? 1 : jam.value, shake = Kit.reducedMotion ? 0 : jam.value * jam.value * 4 * Math.sin(jam.value * 38);
      CX = w * (narrow ? 0.475 : wide ? 0.43 : 0.45) + shake; CY = h * 0.5;

      var m = ms.value, mv = mF.to(m).value, rv = rF.to(R).value;
      var s = Kit.clamp(mv * rv / 2, 0, GAP) * open.value, zc = GAP - s, tight = s / GAP, full = m * R / 2 > GAP - 1e-6;

      // light behind the slab, stronger as the gap closes
      q = pt(0, 0, zc / 2);
      glow(q[0], q[1], S * 3.3, 'teal', 0.13 + 0.2 * tight);
      glow(q[0], q[1], S * 3.3, 'red', 0.5 * J);

      // floor plate with the pool of light on it
      block(A, -TH, 0, 'gold', 1, 1, 1.4);
      ctx.save(); poly(sheet(A, 0)); ctx.clip();
      q = pt(0, 0, 0); ctx.translate(q[0], q[1]); ctx.scale(1, Math.max(0.25, se));
      glow(0, 0, S * 2.7, 'stage', 0.55); ctx.restore();
      edge(sheet(SLAB + 0.12, 0), 'teal', 6, 0.12 + 0.2 * tight);
      rod(A - 0.16, A - 0.16, 0, GAP, narrow ? 3 : 5);

      // the covolume: a lit slab with vertical shading, brightest where it is thinnest
      var b = sheet(SLAB, 0), t = sheet(SLAB, zc), faces = [[b[0], b[3], t[3], t[0]], [b[0], b[1], t[1], t[0]]];
      for (i = 0; i < 2; i++) {
        var g = ctx.createLinearGradient(0, t[0][1], 0, b[0][1] + 1);
        g.addColorStop(0, fig.color('teal', (i ? 0.95 : 0.7))); g.addColorStop(0.55, fig.color('teal', (i ? 0.6 : 0.4) + 0.25 * tight)); g.addColorStop(1, fig.color('teal', i ? 0.85 : 0.6));
        poly(faces[i]); ctx.fillStyle = fig.c.stage; ctx.fill(); ctx.fillStyle = g; ctx.fill();
        edge(faces[i], 'teal', 2, 1);
      }
      // the shared main height, a dashed line around the slab's level
      p = sheet(A, GAP / 2);
      ctx.beginPath(); ctx.moveTo(p[3][0], p[3][1]); ctx.lineTo(p[0][0], p[0][1]); ctx.lineTo(p[1][0], p[1][1]);
      fig.stroke({ color: 'fg', width: 1.25, dash: [5, 5], alpha: 0.6 }); ctx.stroke(); ctx.setLineDash([]);

      // the ceiling sheet pressing on it
      var hot = full || J > 0.02 ? 'red' : 'blue';
      p = sheet(A, zc);
      fill(p, 'blue', 0.34, 0.55);
      if (J > 0.02) fill(p, 'red', 0.45 * J);
      edge(p, hot, 8, 0.16 + 0.25 * J); edge(p, hot, 2.4, 1);

      // m red blocks between the sheet and the beam
      var hb = mv > 0 ? s / mv : 0, px = hb * S * ce, count = Math.ceil(mv - 1e-6), gapB = px > 5 ? 0.09 * hb : 0;
      for (i = count - 1; i >= 0; i--) {
        var z1 = GAP - i * hb, z0 = Math.max(zc, z1 - hb);
        if (z1 - z0 < 1e-4) continue;
        var k = 0.82 + 0.18 * (i % 2);
        block(BLOCK, z0 + gapB, z1, 'red', k, 1, 0);
        if (px > 2.6) {
          var c0 = pt(-BLOCK, BLOCK, z1), c1 = pt(-BLOCK, -BLOCK, z1), c2 = pt(BLOCK, -BLOCK, z1);
          ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.lineTo(c2[0], c2[1]);
          fig.stroke({ color: 'stage', width: Math.min(1.5, px * 0.2) }); ctx.stroke();
        }
      }

      // side rods, the beam, and the front rod that carries the bead
      rod(-A + 0.16, A - 0.16, zc, GAP, narrow ? 3 : 5); rod(A - 0.16, -A + 0.16, zc, GAP, narrow ? 3 : 5);
      rod(-A + 0.16, A - 0.16, 0, zc, narrow ? 3 : 5); rod(A - 0.16, -A + 0.16, 0, zc, narrow ? 3 : 5);
      block(A, GAP, GAP + TH, 'blue', 0.8, 0.82, 1.6);
      rod(-A, -A, 0, GAP, narrow ? 3 : 5);
      q = pt(-A, -A, zc); yLow = pt(-A, -A, 0)[1]; yHigh = pt(-A, -A, GAP)[1];
      bead.x = q[0]; bead.y = -q[1]; bead.color = hot;
      glow(q[0], q[1], 26, hot, 0.5);

      // labels on leaders from the right corner of each plate
      var size = narrow ? 11.5 : 14.5, lx = pt(A, -A, 1)[0] + (narrow ? 14 : 30);
      function lead(z, key, color, dy) {
        var c = pt(A, -A, z);
        fig.line(c[0] + 4, c[1], lx - 5, c[1] + dy, { color: color, width: 1.25, alpha: 0.6 });
        fig.label(key, lx, c[1] + dy, { anchor: 'w', color: color, size: size });
      }
      lead(GAP + TH / 2, narrow ? 'up' : 'top', 'blue', 0); lead(GAP / 2, 'main', 'fg', 0); lead(-TH / 2, narrow ? 'down' : 'bot', 'gold', 0);
      // brackets on the left: the drop in red and the slab in teal
      var bx = pt(-A, A, 1)[0] - (narrow ? 8 : 16);
      function bracket(z0, z1, key, color) {
        var y0 = pt(-A, A, z0)[1], y1 = pt(-A, A, z1)[1];
        if (y0 - y1 < 3) return;
        ctx.beginPath(); ctx.moveTo(bx + 5, y0 - 1); ctx.lineTo(bx, y0 - 1); ctx.lineTo(bx, y1 + 1); ctx.lineTo(bx + 5, y1 + 1);
        fig.stroke({ color: color, width: 1.6 }); ctx.stroke();
        if (y0 - y1 > 13) fig.label(key, bx - 6, (y0 + y1) / 2, { anchor: 'e', color: color, size: size });
      }
      bracket(zc, GAP, 'drop', 'red'); bracket(0, zc, 'vol', 'teal');

      // the bound 4 / m against m, with the current pair
      var rmax = 2 * GAP / m;
      if (wide) {
        var iw = Math.min(210, w * 0.19), ih = Math.min(130, h * 0.27), ix = w - iw - 26, iy = h - ih - 34, u = Math.log(64);
        var IX = function (v) { return ix + iw * Math.log(v) / u; }, IY = function (r) { return iy + ih * (1 - Math.min(1, r / 4)); };
        ctx.beginPath(); ctx.moveTo(ix, iy);
        for (i = 0; i <= 40; i++) ctx.lineTo(ix + iw * i / 40, IY(4 / Math.exp(u * i / 40)));
        fig.stroke({ color: 'red', width: 2 }); ctx.stroke();
        ctx.lineTo(ix + iw, iy); ctx.closePath(); ctx.fillStyle = fig.color('red', 0.12); ctx.fill();
        fig.line(ix, iy + ih, ix + iw, iy + ih, { color: 'muted', width: 1 }); fig.line(ix, iy, ix, iy + ih, { color: 'muted', width: 1 });
        [1, 4, 16, 64].forEach(function (v) { fig.line(IX(v), iy + ih, IX(v), iy + ih + 4, { color: 'muted', width: 1 }); fig.text(String(v), IX(v), iy + ih + 17, { color: 'muted', size: 11, align: 'center' }); });
        fig.label('m', ix + iw + 8, iy + ih, { anchor: 'w', color: 'muted', size: 13 });
        fig.label('R', ix - 8, iy + 4, { anchor: 'e', color: 'red', size: 13 });
        fig.line(IX(mv), iy + ih, IX(mv), IY(rv), { color: 'red', width: 1.25, dash: [3, 3], alpha: 0.7 });
        fig.circle(IX(mv), IY(rv), 11, { fill: 'red', alpha: 0.18 });
        fig.circle(IX(mv), IY(rv), 5, { fill: 'red', ring: 'stage', ringWidth: 2 });
      }
      fig.panel([[{ tex: 'R' }, fmt(R, 3), 'red'], [{ tex: 'Rmax' }, fmt(rmax, 3), 'fg'], [{ tex: 'mR' }, fmt(m * R, 2), 'red']],
        { x: narrow ? w - 104 : w - 158, y: 10, compact: narrow });
    };
  }
});
