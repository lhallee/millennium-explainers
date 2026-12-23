/* Reduced distance and reduced volume on the shrinking round three-sphere, seen backward from a point where r = 1:
   r^2 = 1 + 4 tau, and L-geodesics sweep their angle in proportion to arctan(2 sqrt(tau')). */
Kit.register('pc3-reduced-volume', {
  tex: { tau: '\\tau', V: '\\Vred(\\tau)', q: 'q', p: 'p', th: '\\vartheta', ell: '\\ell(q, \\tau)', Vs: '\\Vred' },
  init: function (fig) {
    var TILT = 0.36, TOP = Math.pow(4 * Math.PI, 1.5), LOW = 35.235, shades = {}, shadeKey = '';
    var T = fig.slider({ label: 'Backward time', tex: 'tau', min: 0.001, max: 1000, scale: 'log', value: 1 });
    var ease = fig.follow(0);
    function narrow() { return fig.w < 640; }
    var P = fig.plane({ x: [0.001, 1000], y: [33.5, 46], xLog: true, pad: { t: 22, r: 18, b: 28, l: 38 }, box: function (w, h) { return narrow() ? [0, 0.56 * h, w, h] : [0.52 * w, 0, w, h]; } });
    var A = fig.plane({ x: [0, 1], y: [0, 1], pad: 0, box: function (w, h) { return narrow() ? [0, 0, w, 0.55 * h] : [0, 0, 0.5 * w, h]; } });
    var G = { cx: 200, y0: 40, H: 300, R: 140 }, held = 1.9;   // the cone on the screen, and the angle of q from the base point
    var q = fig.drag({ plane: A, x: 0.5, y: 0.2, r: 7.5, color: 'gold', label: 'q', labelAnchor: 'nw',
      constrain: function (x, y) {
        var X = A.X(x), Y = A.Y(y), best = 1e9, at = held;
        for (var i = -90; i <= 90; i++) { var a = i / 90 * Math.PI, p = spot(1, a), d = Math.pow(p[0] - X, 2) + Math.pow(p[1] - Y, 2); if (d < best) { best = d; at = a; } }
        held = at;
        return place();
      } });
    function size(v) { var tau = G.tau || 1; return G.R * Math.sqrt((1 + 4 * tau * v * v) / (1 + 4 * tau)); }   // v = sqrt(tau'/tau) is the depth
    function spot(v, a) { var r = size(v); return [G.cx + r * Math.sin(a), G.y0 + v * G.H + TILT * r * Math.cos(a)]; }
    function place() { var p = spot(1, held); return A.toWorld(p[0], p[1]); }
    function reduced(tau, th) { var s = Math.sqrt(tau), A = Math.atan(2 * s); return (3 * (s - A / 2) + th * th / A) / (2 * s); }
    function volume(tau) {
      var n = 160, sum = 0, k = Math.pow((1 + 4 * tau) / tau, 1.5) * 4 * Math.PI, s = Math.sqrt(tau), A = Math.atan(2 * s), top = Math.min(Math.PI, 9 * Math.sqrt(A * s)), d = top / n;
      for (var i = 1; i < n; i++) { var th = i * d, sn = Math.sin(th); sum += Math.exp(-(3 * (s - A / 2) + th * th / A) / (2 * s)) * sn * sn; }
      return k * sum * d;
    }
    var xs = [], ys = [];
    for (var i0 = 0; i0 <= 120; i0++) { xs.push(Math.pow(10, -3 + 6 * i0 / 120)); ys.push(volume(xs[i0])); }
    function rgb(name) {
      var s = fig.c[name].trim();
      if (s[0] === '#') return [1, 3, 5].map(function (i) { return parseInt(s.slice(i, i + 2), 16); });
      return s.match(/[\d.]+/g).slice(0, 3).map(Number);
    }
    function mix(a, b, t) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; }); }
    function ramp(t) {                        // blue toward teal by curvature, 32 shades from dark to lit
      if (shadeKey !== fig.c.stage) { shades = {}; shadeKey = fig.c.stage; }
      t = Math.round(16 * t);
      if (shades[t]) return shades[t];
      var st = rgb('stage'), dark = st[0] + st[1] + st[2] < 380, c = mix(rgb('blue'), rgb('teal'), t / 16), out = [];
      for (var i = 0; i < 32; i++) out.push('rgb(' + mix(st, c, dark ? 0.16 + 0.6 * i / 31 : 0.82 - 0.56 * i / 31).map(Math.round).join(',') + ')');
      return (shades[t] = out);
    }
    /* A surface point is on the near side when its angle is within turn(v) of the front. */
    function turn(v) { var e = 0.01, d = (size(Math.min(1, v + e)) - size(Math.max(0, v - e))) / (Math.min(1, v + e) - Math.max(0, v - e)); return Math.acos(Kit.clamp(-TILT * d / G.H, -1, 1)); }
    function strand(th, color, width, alpha) {  // one L-geodesic from p down to the sphere at tau
      var ctx = fig.ctx, s = Math.sqrt(G.tau), full = Math.atan(2 * s), n = 60;
      for (var pass = 0; pass < 2; pass++) {
        ctx.beginPath(); ctx.setLineDash(pass ? [] : [3, 4]);
        for (var i = 0, on = false; i <= n; i++) {
          var v = i / n, a = th * Math.atan(2 * s * v) / full, front = Math.abs(a) <= turn(v) + 0.02;
          if (front !== (pass === 1)) { on = false; continue; }
          var p = spot(v, a);
          if (on) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
          on = true;
        }
        ctx.strokeStyle = fig.color(color, pass ? alpha : 0.45 * alpha); ctx.lineWidth = pass ? width : Math.max(1.1, 0.6 * width); ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    return function draw() {
      var tau = Math.exp(ease.to(Math.log(T.value)).value), nar = narrow(), b = A.box, ctx = fig.ctx, i, j, NV = 22, NA = 40;
      G.tau = tau; G.R = Math.min(0.37 * b.w, 0.62 * b.h); G.cx = b.l + (nar ? 0.45 : 0.54) * b.w; G.y0 = b.t + (nar ? 20 : 34) + TILT * size(0); G.H = b.b - (nar ? 16 : 26) - TILT * G.R - G.y0;
      
      function arc(v, from, to, style) { ctx.beginPath(); for (var k = 0; k <= 40; k++) { var p = spot(v, from + (to - from) * k / 40); if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); } ctx.strokeStyle = style; ctx.stroke(); }
      ctx.setLineDash([]); ctx.lineJoin = 'round';
      var rows = [], edges = [];
      for (i = 0; i <= NV; i++) { var v = i / NV, m = turn(v), row = []; for (j = 0; j <= NA; j++) row.push(spot(v, m * (2 * j / NA - 1))); rows.push(row); edges.push(m); }
      for (i = 0; i < NV; i++) {
        var vm = (i + 0.5) / NV, scal = 6 / (1 + 4 * tau * vm * vm), sh = ramp(scal / (scal + 2.5));
        for (j = 0; j < NA; j++) {
          var a = edges[i] * (2 * (j + 0.5) / NA - 1), col = sh[Math.max(0, Math.min(31, Math.round(6 + 24 * Math.cos(0.9 * (a + 0.55)))))], r0 = rows[i], r1 = rows[i + 1];
          ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 0.8; ctx.beginPath();
          ctx.moveTo(r0[j][0], r0[j][1]); ctx.lineTo(r0[j + 1][0], r0[j + 1][1]); ctx.lineTo(r1[j + 1][0], r1[j + 1][1]); ctx.lineTo(r1[j][0], r1[j][1]); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }
      var topR = size(0), lid = ramp(6 / 8.5);
      ctx.beginPath(); ctx.ellipse(G.cx, G.y0, topR, TILT * topR, 0, 0, 2 * Math.PI); ctx.fillStyle = lid[29]; ctx.fill(); ctx.strokeStyle = fig.color('fg', 0.62); ctx.lineWidth = 1.6; ctx.stroke();
      ctx.lineWidth = 1;
      for (i = 1; i < 6; i++) arc(i / 6, -turn(i / 6), turn(i / 6), fig.color('fg', 0.2));
      ctx.setLineDash([3, 4]); arc(1, turn(1), 2 * Math.PI - turn(1), fig.color('fg', 0.25)); ctx.setLineDash([]);
      ctx.strokeStyle = fig.color('fg', 0.62); ctx.lineWidth = 1.7;
      [0, NA].forEach(function (k) { ctx.beginPath(); rows.forEach(function (r, i) { if (i) ctx.lineTo(r[k][0], r[k][1]); else ctx.moveTo(r[k][0], r[k][1]); }); ctx.stroke(); });
      // the weight e^(-l) around the last sphere, as the width of a violet band
      for (i = 0; i < 48; i++) {
        var t0 = -Math.PI + i / 48 * 2 * Math.PI, t1 = t0 + 2 * Math.PI / 48, mid = (t0 + t1) / 2, wt = Math.exp(reduced(tau, 0) - reduced(tau, mid)), p0 = spot(1, t0), p1 = spot(1, t1), vis = Math.abs(mid) <= turn(1);
        if (wt > 0.004) fig.line(p0[0], p0[1], p1[0], p1[1], { color: 'violet', width: 1 + 8 * wt, alpha: vis ? 0.9 : 0.35 });
      }
      for (i = 1; i < 4; i++) strand(held * i / 4, 'gold', 1.4, 0.75);
      strand(held, 'gold', 3, 1);
      var base = spot(0, 0);
      fig.circle(base[0], base[1], 5, { fill: 'gold', ring: 'stage', ringWidth: 1.6 });
      fig.label('p', base[0], base[1] - 5, { anchor: 's', color: 'fg', size: 14 });
      var at = place(); q.x = at[0]; q.y = at[1];
      var ax = b.l + (nar ? 16 : 26);
      fig.arrow(ax, G.y0, ax, G.y0 + G.H, { color: 'muted', width: 1.4, head: 7 });
      fig.label('tau', ax + 7, G.y0 + G.H, { anchor: 'sw', color: 'muted', size: 14 });
      fig.text('0', ax + 8, G.y0 + 4, { color: 'muted', size: 11.5 });

      var V = volume(tau), dec = [[0.001, '0.001'], [0.01, '0.01'], [0.1, '0.1'], [1, '1'], [10, '10'], [100, '100'], [1000, '1,000']];
      P.view.y0 = nar ? 29 : 33.5; P.update();  // a narrow plot needs clear space under the lower line for its labels
      P.grid({ xTicks: dec.map(function (d) { return d[0]; }), yStep: nar ? 4 : 2 }); P.axes({ edge: true, xTicks: dec, yStep: nar ? 4 : 2, xLabel: 'tau' });
      fig.label('V', P.box.l, P.box.t - 1, { anchor: 'sw', color: 'muted', size: 13, id: 'yaxis' });
      P.hline(TOP, { color: 'blue', width: 1.6, dash: [6, 4] }); P.hline(LOW, { color: 'teal', width: 1.6, dash: [6, 4] });
      fig.text('44.547', P.box.r - 4, P.Y(TOP) - 7, { color: 'blue', size: 12, weight: 600, align: 'right' });
      fig.text('35.235', P.box.l + 6, P.Y(LOW) + 15, { color: 'teal', size: 12, weight: 600 });
      P.path(xs, ys, { color: 'violet', width: 2.8 });
      P.vline(tau, { color: 'muted', width: 1.2, dash: [4, 4] });
      P.point(tau, V, { color: 'violet', r: 6 });
      fig.panel([[{ tex: 'th' }, Kit.fmt(Math.abs(held) / Math.PI, 2) + 'π', 'gold'], [{ tex: 'ell' }, Kit.fmt(reduced(tau, held), 2), 'gold'], [{ tex: 'Vs' }, Kit.fmt(V, 2), 'violet']], nar ? { plane: A, x: b.r - 106, y: b.t + 6, compact: true } : { plane: P, x: P.box.l + 12, y: P.Y(42) });
    };
  }
});
