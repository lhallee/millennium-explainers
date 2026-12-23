/* Left: a square lattice with its straight and diagonal mirrors, and one gold flag with all its images (filled when an even
   number of reflections made it, hollow when odd). Right: what positivity across those mirrors says about energy H and
   momentum P. The mirror t = 0 gives H >= 0; tilting it by 45 degrees either way gives H + P >= 0 and H - P >= 0. */
Kit.register('ym-rp-mirrors', {
  tex: { t0: 't=0', x0: 'x=0', d1: 't=x', d2: 't=-x', P: 'P', H: 'H', plus: 'H+P\\ge 0', minus: 'H-P\\ge 0', pos: 'H\\ge 0', cone: 'H\\ge\\lvert P\\rvert',
    quarter: '90^\\circ' },
  init: function (fig) {
    var Q = Math.PI / 4, FLAG = [[0, -0.5], [0, 0.55], [0.62, 0.3], [0, 0.05]];   // relative to the flag's center
    function rot(k) { var c = Math.cos(k * Q), s = Math.sin(k * Q); return [c, -s, s, c]; }
    function mir(k) { var c = Math.cos(2 * k * Q), s = Math.sin(2 * k * Q); return [c, s, s, -c]; }   // mirror at angle k * 45 degrees
    function mul(A, B) { return [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]]; }
    /* Partway through a reflection in the line at angle phi: the distance to the mirror is scaled by u, from 1 to -1. */
    function fold(phi, u) { var c = Math.cos(phi), s = Math.sin(phi); return [c * c + u * s * s, (1 - u) * c * s, (1 - u) * c * s, s * s + u * c * c]; }
    // Startup checks: neighboring mirrors make a quarter turn, and each mirror keeps the lattice.
    var ok = mul(mir(1), mir(0)).every(function (v, i) { return Math.abs(v - rot(2)[i]) < 1e-12; });
    for (var a = 0; a < 4; a++) ok = ok && mir(a).every(function (v) { return Math.abs(v - Math.round(v)) < 1e-12; });
    if (!ok) console.error('ym-rp-mirrors: mirror check failed');

    var S = fig.tween(1), D = fig.tween(1), step = fig.tween(2);
    var mode = fig.select({ label: 'Mirrors', options: [['both', 'Straight and diagonal'], ['straight', 'Straight'], ['diag', 'Diagonal']], value: 'both',
      onInput: function (v) { S.to(v === 'diag' ? 0 : 1, 600); D.to(v === 'straight' ? 0 : 1, 800); step.set(2); } });
    var twice = fig.button({ label: 'Reflect twice', onClick: function () { step.set(0); step.to(2, 1700, 'linear'); } });
    var L = fig.plane({ x: [-3.7, 3.7], y: [-3.7, 3.7], equal: true, pad: 8, box: function (w, h) { return [0, 0, w * 0.5 - 6, h]; } });
    var R = fig.plane({ x: [-3, 3], y: [-1.7, 3.5], pad: { t: 14, r: 14, b: 14, l: 14 }, box: function (w, h) { return [w * 0.5 + 6, 0, w, h]; } });
    var flag = fig.drag({ plane: L, x: 2.35, y: 1.25, r: 6, color: 'gold',
      constrain: function (x, y) { var r = Math.hypot(x, y); if (r < 1e-6) return [0.7, 0]; var k = Kit.clamp(r, 0.7, 3.1) / r; return [x * k, y * k]; } });
    var trial = fig.drag({ plane: R, x: 1.95, y: 0.55, r: 7, color: 'red',
      constrain: function (x, y) { return [Kit.clamp(x, -2.7, 2.7), Kit.clamp(y, -1.45, 3.1)]; } });
    fig.onReset = function () { S.set(1); D.set(1); step.set(2); };

    function poly(P, pts, st) {
      var ctx = fig.ctx;
      ctx.beginPath();
      for (var i = 0; i < pts.length; i++) { var X = P.X(pts[i][0]), Y = P.Y(pts[i][1]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.closePath();
      if (st.fill) { ctx.fillStyle = fig.color(st.fill, st.alpha); ctx.fill(); }
      if (st.color) { fig.stroke({ color: st.color, width: st.width || 2, dash: st.dash, alpha: st.lineAlpha }); ctx.stroke(); ctx.setLineDash([]); }
    }
    /* The flag after the linear map A = [a, b, c, d], by rows. */
    function drawFlag(A, st) {
      var pts = FLAG.map(function (f) { var x = flag.x + f[0], y = flag.y + f[1]; return [A[0] * x + A[1] * y, A[2] * x + A[3] * y]; });
      poly(L, pts, st);
      fig.line(L.X(pts[0][0]), L.Y(pts[0][1]), L.X(pts[1][0]), L.Y(pts[1][1]), { color: 'gold', width: st.pole || 2.5, alpha: st.lineAlpha });
    }
    function mirror(phi, al, bright) {
      if (al < 0.01) return;
      var r = 3.62 / Math.max(Math.abs(Math.cos(phi)), Math.abs(Math.sin(phi))), c = r * Math.cos(phi), s = r * Math.sin(phi);
      fig.line(L.X(-c), L.Y(-s), L.X(c), L.Y(s), { color: 'violet', width: 9, alpha: (bright ? 0.32 : 0.1) * al });
      fig.line(L.X(-c), L.Y(-s), L.X(c), L.Y(s), { color: 'violet', width: bright ? 3 : 2, alpha: al });
    }
    function halfPlane(ang) {   // cos(ang) H + sin(ang) P >= 0, with hatches on the forbidden side
      var c = Math.cos(ang), s = Math.sin(ang), e = [c * 9, -s * 9], n = [s * 9, c * 9];
      poly(R, [[-e[0], -e[1]], e, [e[0] + n[0], e[1] + n[1]], [-e[0] + n[0], -e[1] + n[1]]], { fill: 'violet', alpha: 0.11 });
      R.segment(-e[0], -e[1], e[0], e[1], { color: 'violet', width: 2 });
      var ctx = fig.ctx;
      fig.stroke({ color: 'violet', width: 1, alpha: 0.5 });
      ctx.beginPath();
      for (var u = -5; u <= 5; u += 0.3) { ctx.moveTo(R.X(c * u), R.Y(-s * u)); ctx.lineTo(R.X(c * u - 0.14 * s - 0.1 * c), R.Y(-s * u - 0.14 * c + 0.1 * s)); }
      ctx.stroke();
    }

    return function draw() {
      var narrow = fig.w < 600, both = mode.value === 'both', i, j, u = step.value, moving = step.active, sz = narrow ? 11.5 : 14, ctx = fig.ctx;
      twice.enable(both);
      // the lattice
      for (i = -3; i <= 3; i++) {
        fig.line(L.X(i), L.Y(-3.4), L.X(i), L.Y(3.4), { color: 'muted', width: 1, alpha: 0.28 });
        fig.line(L.X(-3.4), L.Y(i), L.X(3.4), L.Y(i), { color: 'muted', width: 1, alpha: 0.28 });
      }
      for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) fig.circle(L.X(i), L.Y(j), narrow ? 1.6 : 2.4, { fill: 'muted', alpha: 0.65 });
      // the mirrors, with x across and t upward
      mirror(0, S.value, moving && u < 1);
      mirror(2 * Q, S.value, false);
      mirror(Q, D.value, moving && u >= 1);
      mirror(3 * Q, D.value, false);
      var o = narrow ? 3 : 6;
      if (S.value > 0.01) {
        fig.label('t0', L.X(-3.6), L.Y(0) - o, { anchor: 'sw', color: 'violet', size: sz, alpha: S.value });
        fig.label('x0', L.X(0) - (narrow ? 0 : o), L.Y(3.65) - (narrow ? 2 : 0), { anchor: narrow ? 's' : 'ne', color: 'violet', size: sz, alpha: S.value });
      }
      if (D.value > 0.01) {
        fig.label('d1', L.X(narrow ? -3.62 : -2.75), L.Y(-3.65) + (narrow ? 3 : 0), { anchor: narrow ? 'nw' : 'sw', color: 'violet', size: sz, alpha: D.value });
        fig.label('d2', L.X(narrow ? 3.62 : 2.75), L.Y(-3.65) + (narrow ? 3 : 0), { anchor: narrow ? 'ne' : 'se', color: 'violet', size: sz, alpha: D.value });
      }
      // the images: even ones filled, odd ones hollow
      var fade = moving ? 0.3 : 1;
      for (i = 0; i < 4; i++) {
        var al = i === 2 ? Math.max(S.value, D.value) : S.value * D.value, am = i % 2 ? D.value : S.value;
        if (i && al > 0.01) drawFlag(rot(2 * i), { fill: 'gold', alpha: 0.3 * al * fade, color: 'gold', width: 1.5, lineAlpha: 0.7 * al * fade });
        if (am > 0.01) drawFlag(mir(i), { color: 'gold', width: 1.4, dash: [3, 3], pole: 1.4, lineAlpha: 0.65 * am * fade });
      }
      drawFlag([1, 0, 0, 1], { fill: 'gold', alpha: 0.85, color: 'gold', width: 2 });
      // two reflections make a quarter turn
      if (both && S.value * D.value > 0.6) {
        var r = Math.hypot(flag.x, flag.y), th = Math.atan2(flag.y, flag.x), grow = moving ? Kit.clamp(u - 1, 0, 1) : 1;
        if (moving) {
          var A = u < 1 ? fold(0, Math.cos(Math.PI * Kit.ease.inOutSine(u))) : mul(fold(Q, Math.cos(Math.PI * Kit.ease.inOutSine(u - 1))), mir(0));
          drawFlag(A, { fill: 'gold', alpha: 0.7, color: 'gold', width: 2.5 });
        } else drawFlag(rot(2), { fill: 'gold', alpha: 0.55, color: 'gold', width: 2 });
        if (grow > 0.15) {
          var ra = Kit.clamp(r * 0.5, 0.55, 1.3), te = th + Math.PI / 2 * grow, tb = te - 0.2, tm = (Math.floor(th / Q + 1) + 0.5) * Q, rl = ra + 0.45;   // the label sits between two mirrors
          fig.stroke({ color: 'fg', width: 2 });
          ctx.beginPath(); ctx.arc(L.X(0), L.Y(0), ra * L.sx, -th, -tb, true); ctx.stroke();
          fig.arrow(L.X(ra * Math.cos(tb)), L.Y(ra * Math.sin(tb)), L.X(ra * Math.cos(te)), L.Y(ra * Math.sin(te)), { color: 'fg', width: 2, head: narrow ? 6 : 9 });
          fig.label('quarter', L.X(rl * Math.cos(tm)), L.Y(rl * Math.sin(tm)), { color: 'fg', size: sz, alpha: grow });
        }
      }
      fig.circle(L.X(0), L.Y(0), 3.5, { fill: 'violet', ring: 'stage', ringWidth: 1.5 });

      // the plane of momentum and energy
      var d = D.value, ang = d * Q, bx = R.box, tn = Math.tan(ang);
      R.clip(function () {
        halfPlane(ang);
        halfPlane(-ang);
        poly(R, [[0, 0], [8, 8 * tn], [8, 12], [-8, 12], [-8, 8 * tn]], { fill: 'teal', alpha: 0.2 });
        fig.line(R.X(0), R.Y(0), R.X(8), R.Y(8 * tn), { color: 'teal', width: 3.5 });
        fig.line(R.X(0), R.Y(0), R.X(-8), R.Y(8 * tn), { color: 'teal', width: 3.5 });
      });
      R.arrow(-2.95, 0, 2.95, 0, { color: 'muted', width: 1.2, head: 7 });
      R.arrow(0, -1.65, 0, 3.4, { color: 'muted', width: 1.2, head: 7 });
      fig.label('P', bx.r - 2, R.Y(0) - 4, { anchor: 'se', color: 'muted', size: sz });
      fig.label('H', R.X(0) + 8, bx.t, { anchor: 'nw', color: 'muted', size: sz });
      if (d > 0.5) {
        fig.label('cone', R.X(0) + 8, R.Y(narrow ? 2.85 : 2.6), { anchor: 'w', color: 'teal', size: sz + (narrow ? 1 : 3), alpha: 2 * d - 1 });
        var ly = R.Y(narrow ? -0.12 : -0.85), ls = narrow ? 10.5 : sz;
        fig.label('plus', bx.r - 2, ly, { anchor: 'ne', color: 'violet', size: ls, alpha: 2 * d - 1 });
        fig.label('minus', bx.l + 2, ly, { anchor: 'nw', color: 'violet', size: ls, alpha: 2 * d - 1 });
      } else fig.label('pos', R.X(0) + 8, R.Y(2.6), { anchor: 'w', color: 'teal', size: sz + 3, alpha: 1 - 2 * d });
      // the trial state, and how far it is from the half-plane it violates
      var p = trial.x, H = trial.y, sg = p >= 0 ? -1 : 1, val = Math.cos(ang) * H + sg * Math.sin(ang) * p, inside = val >= -1e-9;
      trial.color = inside ? 'teal' : 'red';
      if (!inside) {
        var fx = p - val * sg * Math.sin(ang), fy = H - val * Math.cos(ang);
        fig.line(R.X(p), R.Y(H), R.X(fx), R.Y(fy), { color: 'red', width: 2, dash: [5, 4] });
        fig.circle(R.X(fx), R.Y(fy), 4, { fill: 'stage', ring: 'red', ringWidth: 2 });
      }
      fig.stroke({ color: trial.color, width: 1.6, dash: inside ? null : [3, 5] });
      ctx.beginPath(); ctx.arc(R.X(p), R.Y(H), 13, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
    };
  }
});
