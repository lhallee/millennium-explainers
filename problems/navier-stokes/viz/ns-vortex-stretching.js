/* The Burgers vortex family, an exact solution: in the strain (-a x/2, -a y/2, a z) the vorticity is
   Gamma/(pi delta^2) exp(-r^2/delta^2) with delta^2 = 4 nu/a + (1 - 4 nu/a) exp(-a t), and 1 + 4 nu t when a = 0. Here
   delta(0) = 1 and Gamma = pi, so the peak is 1/delta^2. The left stage is an orthographic view of the tube of radius
   delta with a gaussian glow, twelve helical guide lines, and a material slab that keeps its volume. The guide lines turn
   with the angular speed at r = delta, 0.316/delta^2, times a display gain of 6, held at a ceiling that the eye can follow. */
Kit.register('ns-vortex-stretching', {
  tex: { a: 'a', nu: '\\nu', t: 't', peak: '\\norm{\\omega}_{L^\\infty}', inv: 'e^{at}', steady: '\\frac{a\\Gamma}{4\\pi\\nu}', delta: '\\delta', w: '\\omega' },
  init: function (fig) {
    var fmt = Kit.fmt, TAU = 2 * Math.PI, H = 2.05, RING = 2.1, L0 = 1.15, NF = 12;
    var az = 35 * Math.PI / 180, el = 20 * Math.PI / 180, PSI0 = 0.35;
    var aS = fig.slider({ label: 'Strain', tex: 'a', min: 0, max: 3, step: 0.05, value: 1 });
    var nS = fig.slider({ label: 'Viscosity', tex: 'nu', min: 0, max: 0.2, step: 0.005, value: 0.03 });
    var flat = fig.toggle({ label: '2D', value: false });
    var play = fig.player({ label: 'Time', min: 0, max: 3, duration: 9, value: 0, reduced: 0.5, format: function (v) { return 't = ' + fmt(v, 2); } });
    var aF = fig.follow(1, { tau: 0.12 }), nF = fig.follow(0.03, { tau: 0.12 }), fl = fig.follow(0, { tau: 0.16 }), top = fig.follow(Math.log10(30), { tau: 0.16 });

    function split(w) { return Math.round(w * (w < 560 ? 0.48 : 0.52)); }
    var S = fig.plane({ x: [-2.35, 2.35], y: [-2.35, 2.35], equal: true, pad: 4, box: function (w, h) { return [0, 0, split(w), h]; } });
    var P = fig.plane({ x: [0, 3], y: [0.2, 30], yLog: true, box: function (w, h) { return [split(w), 0, w, h]; }, pad: { t: 26, r: 18, b: 30, l: 46 } });
    /* The camera handle sits on the equator ring, so it stays under the pointer: x gives the azimuth, then y the elevation. */
    function ringXY() { var p = PSI0 + az; return [RING * Math.cos(p), -RING * Math.sin(p) * Math.sin(el)]; }
    var p0 = ringXY();
    var cam = fig.drag({ plane: S, x: p0[0], y: p0[1], r: 6, color: 'muted', constrain: function (x, y) {
      var p = Math.acos(Kit.clamp(x / RING, -0.92, 0.92));
      az = p - PSI0;
      el = Math.asin(Kit.clamp(-y / (RING * Math.sin(p)), 0.09, 0.9));
      return ringXY();
    } });
    fig.onReset = function () { az = 35 * Math.PI / 180; el = 20 * Math.PI / 180; };

    function d2(t, a, nu) { if (a < 1e-4) return 1 + 4 * nu * t; var s = 4 * nu / a; return s + (1 - s) * Math.exp(-a * t); }
    function phase(t, a, nu) {
      var n = 60, s = 0;
      for (var i = 0; i < n; i++) s += Math.min(1.9 / d2((i + 0.5) * t / n, a, nu), 24);
      return s * t / n;
    }

    return function draw() {
      var ctx = fig.ctx, two = flat.value, narrow = fig.w < 560;
      aS.enable(!two);
      var a = aF.to(two ? 0 : aS.value).value, nu = nF.to(nS.value).value, f = Kit.clamp(fl.to(two ? 1 : 0).value, 0, 1), t = play.mapped;
      if (a < 1e-4) a = 0;
      var D2 = d2(t, a, nu), dl = Math.sqrt(D2), str = Math.exp(a * t), sn = Math.sin(el), cs = Math.cos(el);
      var cx = S.X(0), cy = S.Y(0), u = S.sx, b = S.box, i, j;
      // the tube lengthens with the fluid until it leaves the frame; in 2D it is a thin disk
      var L = Kit.lerp(Math.min(L0 * str, H), 0.07, f), Lpx = L * cs * u, open = Kit.clamp((L0 * str - H) / H, 0, 1) * (1 - f);
      function ell(z, r) { ctx.ellipse(cx, cy - z * cs * u, r * u, r * u * sn, 0, 0, TAU); }
      function half(z, r, front) { ctx.beginPath(); ctx.ellipse(cx, cy - z * cs * u, r * u, r * u * sn, 0, front ? 0 : Math.PI, front ? Math.PI : TAU); }

      // the equator plane: rings and spokes that turn with the camera, and the fluid drawn in along it
      for (i = 1; i <= 2; i++) { half(0, RING * i / 2, false); fig.stroke({ color: 'muted', width: 1, alpha: 0.4 }); ctx.stroke(); }
      ctx.beginPath();
      for (i = 0; i < 12; i++) { var g = az + i * TAU / 12; ctx.moveTo(cx + RING * u * Math.cos(g), cy + RING * u * sn * Math.sin(g)); ctx.lineTo(cx + 0.12 * u * Math.cos(g), cy + 0.12 * u * sn * Math.sin(g)); }
      fig.stroke({ color: 'muted', width: 1, alpha: 0.16 }); ctx.stroke();

      // the material slab: radius exp(-at/2), height exp(at), same volume; back wall first, front wall after the tube
      var sh = Kit.lerp(Math.min(0.3 * str, H + 0.05), 0.07, f), sr = 1.65 * Math.exp(-a * t / 2);
      function wall(front, al) {
        ctx.beginPath();
        ctx.ellipse(cx, cy - sh * cs * u, sr * u, sr * u * sn, 0, front ? Math.PI : 0, front ? 0 : Math.PI, true);
        ctx.ellipse(cx, cy + sh * cs * u, sr * u, sr * u * sn, 0, front ? 0 : Math.PI, front ? Math.PI : 0, front ? false : true);
        ctx.closePath(); ctx.fillStyle = fig.color('blue', al); ctx.fill();
      }
      ctx.beginPath(); ell(-sh, sr); ctx.fillStyle = fig.color('blue', 0.12); ctx.fill();
      fig.stroke({ color: 'blue', width: 1.1, alpha: 0.5 }); ctx.stroke();

      // gaussian glow, brighter as the peak vorticity grows
      var lum = Kit.clamp(0.42 + 0.16 * Math.log(1 / D2), 0.2, 0.95), gw = Math.max(2.3 * dl, 0.18) * u;
      var gr = ctx.createLinearGradient(cx - gw, 0, cx + gw, 0);
      for (i = 0; i <= 12; i++) { var r = (i / 6 - 1) * 2.3; gr.addColorStop(i / 12, fig.color('teal', lum * 0.62 * Math.max(0, Math.exp(-r * r / 1.6) - 0.036))); }
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.ellipse(cx, cy - Lpx, gw, gw * sn, 0, Math.PI, 0); ctx.ellipse(cx, cy + Lpx, gw, gw * sn, 0, 0, Math.PI); ctx.closePath(); ctx.fill();

      // tube wall: dark core, light edges
      var wp = Math.max(dl * u, 1.2), body = ctx.createLinearGradient(cx - wp, 0, cx + wp, 0);
      body.addColorStop(0, fig.color('teal', 0.62)); body.addColorStop(0.16, fig.color('teal', 0.3)); body.addColorStop(0.5, fig.color('teal', 0.1));
      body.addColorStop(0.84, fig.color('teal', 0.3)); body.addColorStop(1, fig.color('teal', 0.62));

      // helical guide lines, split into the far and the near side
      var ph = phase(t, a, nu) + az, tw = 1.5, M = narrow ? 18 : 28;
      function filaments(front) {
        ctx.beginPath();
        for (i = 0; i < NF; i++) {
          var on = false;
          for (j = 0; j <= M; j++) {
            var z = -L + 2 * L * j / M, th = i * TAU / NF + ph + tw * z, y = Math.sin(th);
            if ((y >= -0.02) !== front && Math.abs(y) > 0.02) { on = false; continue; }
            var X = cx + wp * Math.cos(th), Y = cy - z * cs * u + wp * sn * y;
            if (on) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
            on = true;
          }
        }
      }
      if (f < 0.98) {
        filaments(false); fig.stroke({ color: 'teal', width: 1, alpha: 0.35 }); ctx.stroke();
      }
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.ellipse(cx, cy - Lpx, wp, wp * sn, 0, Math.PI, 0); ctx.ellipse(cx, cy + Lpx, wp, wp * sn, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
      if (f < 0.98) {
        filaments(true);
        fig.stroke({ color: 'teal', width: 5, alpha: 0.2 }); ctx.stroke();
        fig.stroke({ color: 'teal', width: narrow ? 1.3 : 1.8, alpha: 0.95 }); ctx.stroke();
      }
      // the open end shows the profile, with swirl arcs that carry the rotation in 2D
      ctx.save(); ctx.translate(cx, cy - Lpx); ctx.scale(1, sn);
      var cap = ctx.createRadialGradient(0, 0, 0, 0, 0, wp * 1.02);
      cap.addColorStop(0, fig.color('teal', 0.3 + 0.6 * lum)); cap.addColorStop(0.5, fig.color('teal', 0.55 * lum + 0.12)); cap.addColorStop(1, fig.color('teal', 0.22));
      ctx.fillStyle = cap; ctx.globalAlpha = 1 - 0.6 * open; ctx.beginPath(); ctx.arc(0, 0, wp, 0, TAU); ctx.fill();
      ctx.beginPath();
      for (i = 0; i < 6; i++) for (j = 0; j <= 8; j++) {
        var rr = wp * (0.2 + 0.78 * j / 8), tt = ph + i * TAU / 6 - 1.5 * (j / 8);
        if (j) ctx.lineTo(rr * Math.cos(tt), rr * Math.sin(tt)); else ctx.moveTo(rr * Math.cos(tt), rr * Math.sin(tt));
      }
      fig.stroke({ color: 'stage', width: 1.6, alpha: 0.85 }); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, wp, 0, TAU); fig.stroke({ color: 'teal', width: 2 }); ctx.stroke();
      ctx.restore();

      if (f < 0.98) wall(true, 0.13 * (1 - f));
      ctx.beginPath(); ell(sh, sr); if (sh > L) { ctx.fillStyle = fig.color('blue', 0.08); ctx.fill(); }
      fig.stroke({ color: 'blue', width: 1.4, alpha: 0.85 }); ctx.stroke();
      half(-sh, sr, true); fig.stroke({ color: 'blue', width: 1.4, alpha: 0.7 }); ctx.stroke();
      fig.line(cx - sr * u, cy - sh * cs * u, cx - sr * u, cy + sh * cs * u, { color: 'blue', width: 1.2, alpha: 0.6 });
      fig.line(cx + sr * u, cy - sh * cs * u, cx + sr * u, cy + sh * cs * u, { color: 'blue', width: 1.2, alpha: 0.6 });

      // the initial tube as an outline
      var L1 = Kit.lerp(L0, 0.07, f), ghost = { color: 'muted', width: 1.2, dash: [4, 4], alpha: 0.85 };
      ctx.beginPath(); ell(L1, 1); fig.stroke(ghost); ctx.stroke(); half(-L1, 1, true); fig.stroke(ghost); ctx.stroke();
      fig.line(cx - u, cy - L1 * cs * u, cx - u, cy + L1 * cs * u, ghost); fig.line(cx + u, cy - L1 * cs * u, cx + u, cy + L1 * cs * u, ghost);
      ctx.setLineDash([]);

      // front of the equator, the inflow along it, and the outflow along the axis, with lengths set by the strain
      for (i = 1; i <= 2; i++) { half(0, RING * i / 2, true); fig.stroke({ color: 'muted', width: 1, alpha: i === 2 ? 0.7 : 0.25 }); ctx.stroke(); }
      if (a > 0.03) {
        var al = 0.2 + 0.16 * a, hd = narrow ? 6 : 9;
        for (i = 0; i < 6; i++) {
          g = az + (i + 0.5) * TAU / 6;
          var r1 = 2 - 0.1 - al, c1 = Math.cos(g) * u, s1 = Math.sin(g) * sn * u;
          fig.arrow(cx + 2 * c1, cy + 2 * s1, cx + r1 * c1, cy + r1 * s1, { color: 'blue', width: 2, head: hd, alpha: Math.sin(g) > 0 ? 0.95 : 0.5 });
        }
        var xo = 1.35 * u, z0 = 1.2 * cs * u, z1 = (1.2 + al) * cs * u;
        fig.arrow(cx - xo, cy - z0, cx - xo, cy - z1, { color: 'blue', width: 2, head: hd }); fig.arrow(cx + xo, cy - z0, cx + xo, cy - z1, { color: 'blue', width: 2, head: hd });
        fig.arrow(cx - xo, cy + z0, cx - xo, cy + z1, { color: 'blue', width: 2, head: hd }); fig.arrow(cx + xo, cy + z0, cx + xo, cy + z1, { color: 'blue', width: 2, head: hd });
      }

      // peak vorticity on a log axis
      P.view.y1 = Math.pow(10, top.to(Math.log10(Math.max(8, (narrow ? 8 : 1.6) * Math.exp(3 * (two ? 0 : aS.value))))).value); P.update();
      P.grid(); P.axes({ edge: true, xStep: 1, xLabel: 't' });
      var peak = function (s) { return 1 / d2(s, a, nu); };
      P.plot(function (s) { return Math.exp(a * s); }, { color: 'red', width: 2, dash: [7, 5] });
      var st = a > 0.03 && nu > 1e-4 ? a / (4 * nu) : 0;
      if (st) P.hline(st, { color: 'violet', width: 2, dash: [1.5, 5] });
      P.fillBetween(peak, P.v.y0, 0, t, { color: 'teal', alpha: 0.14 });
      P.plot(peak, { color: 'teal', width: 1.6, alpha: 0.45 });
      P.plot(peak, { color: 'teal', width: 3.4, from: 0, to: t });
      fig.circle(P.X(t), P.Y(1 / D2), 11, { fill: 'teal', alpha: 0.22 });
      P.point(t, 1 / D2, { color: 'teal', r: 5.5 });
      fig.legend([{ color: 'teal', tex: 'peak', width: 3.4 }, { color: 'red', tex: 'inv', dash: [7, 5] }, st && { color: 'violet', tex: 'steady', dash: [1.5, 5] }], { plane: P, at: 'nw', size: narrow ? 11 : 13 });
      fig.panel([[{ tex: 'delta' }, fmt(dl, 3), 'teal'], [{ tex: 'peak' }, fmt.sig(1 / D2), 'teal']], { plane: P, at: 'se' });
    };
  }
});
