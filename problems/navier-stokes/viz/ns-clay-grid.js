/* Clay's four alternatives as a two by two board, and what each kind of result decides. (A) and (B) say that every smooth
   start stays smooth with f = 0; (C) and (D) say that some data and some allowed force break the flow. A forced breakdown
   gives (C) and (D) only. An unforced one is a breakdown with the allowed choice f = 0, so it gives (C) and (D) and, along
   the connectors, refutes (A) and (B). Global smoothness for f = 0 gives (A) and (B) and leaves (C) and (D) open. */
Kit.register('ns-clay-grid', {
  tex: { R3: '\\RR^3', T3: '\\TT^3', f0: 'f\\equiv 0', f: 'f' },
  init: function (fig) {
    var TAU = 2 * Math.PI, IDS = ['A', 'B', 'C', 'D'], mode = 'unforced', lit = {}, ask = {}, cross = {}, G = {};
    IDS.forEach(function (d) { lit[d] = fig.tween(d > 'B' ? 1 : 0); ask[d] = fig.tween(0); cross[d] = fig.tween(d < 'C' ? 1 : 0); });
    var run = fig.tween(1), force = fig.tween(0), badge = fig.follow(0, { tau: 0.1 });
    var MODES = [['forced', 'Force breaks it'], ['unforced', 'No force breaks it'], ['smooth', 'All smooth']], btn = {};
    MODES.forEach(function (m) { btn[m[0]] = fig.button({ label: m[1], pressed: m[0] === mode, onClick: function () { go(m[0]); } }); });
    var lean = fig.toggle({ label: 'Lean checked', value: false });
    function go(m) {
      mode = m;
      MODES.forEach(function (q) { btn[q[0]].press(q[0] === m); });
      IDS.forEach(function (d) {
        var upper = d < 'C';
        lit[d].to((m === 'smooth') === upper ? 1 : 0, 500);
        ask[d].to((m === 'forced' && upper) || (m === 'smooth' && !upper) ? 1 : 0, 500);
        if (upper && m === 'unforced') cross[d].set(0); else cross[d].to(0, 250);
      });
      force.to(m === 'unforced' ? 0 : 1, 500);
      if (m === 'unforced') { run.set(0); run.to(1, 1500, 'inOutSine'); } else run.to(0, 300);
    }
    fig.onReset = function () { go('unforced'); };
    fig.animate();

    function round(x, y, w, h, r) { var c = fig.ctx; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    /* A three-armed swirl of radius R. The decaying one slows, spreads, and fades; the collapsing one tightens and brightens. */
    function swirl(x, y, R, down, col, alpha, seed) {
      var ctx = fig.ctx, T = 4.6, u = ((fig.t + 1.6 + seed) % T) / T, fade = Math.min(1, u / 0.12, (1 - u) / 0.1), sc, turn, al, i, j;
      if (down) { sc = Math.exp(-2.1 * u * u) * 1.02; turn = 1.2 * (Math.exp(2.1 * u) - 1); al = 0.55 + 0.45 * u; }
      else { sc = 0.62 + 0.38 * Math.sqrt(u); turn = 3.4 * (1 - Math.exp(-2.4 * u)); al = 0.95 * Math.exp(-1.7 * u) + 0.1; }
      al *= alpha * fade;
      var g = ctx.createRadialGradient(x, y, 0, x, y, R * sc);
      g.addColorStop(0, fig.color(col, 0.5 * al)); g.addColorStop(0.35, fig.color(col, 0.2 * al)); g.addColorStop(1, fig.color(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R * sc, 0, TAU); ctx.fill();
      for (var b = 0; b < 3; b++) {
        ctx.beginPath();
        for (i = 0; i < 3; i++) for (j = 0; j <= 11; j++) {
          var q = (b + j / 11) / 3, r = R * sc * (0.07 + 0.9 * q), th = i * TAU / 3 + turn + 3.6 * (1 - q) + seed;
          if (j) ctx.lineTo(x + r * Math.cos(th), y - r * Math.sin(th)); else ctx.moveTo(x + r * Math.cos(th), y - r * Math.sin(th));
        }
        fig.stroke({ color: col, width: [3.4, 2.5, 1.4][b], alpha: al * [1, 0.8, 0.45][b] }); ctx.stroke();
      }
      if (down) fig.circle(x, y, 2 + 2.6 * u, { fill: col, alpha: al });
    }
    function hollowArrow(x0, y0, x1, y1, w, alpha) {
      var ctx = fig.ctx, L = Math.hypot(x1 - x0, y1 - y0), h = w * 1.9;
      ctx.save(); ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
      ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(L - h, -w / 2); ctx.lineTo(L - h, -w); ctx.lineTo(L, 0); ctx.lineTo(L - h, w); ctx.lineTo(L - h, w / 2); ctx.lineTo(0, w / 2); ctx.closePath();
      ctx.fillStyle = fig.color('stage', alpha); ctx.fill(); fig.stroke({ color: 'red', width: 1.8, alpha: alpha }); ctx.stroke(); ctx.restore();
    }

    return function draw() {
      var ctx = fig.ctx, W = fig.w, H = fig.h, narrow = W < 560, side = narrow ? 28 : Math.min(120, W * 0.12), mid = narrow ? 76 : Math.min(190, W * 0.19);
      var y0 = narrow ? 24 : 40, foot = narrow ? 20 : 28, gap = narrow ? 14 : 24, tw = (W - 2 * side - mid) / 2, th = (H - y0 - foot - gap) / 2, r = run.value, i;
      IDS.forEach(function (d, k) { G[d] = { x: side + (k % 2) * (tw + mid), y: y0 + (k > 1 ? th + gap : 0), w: tw, h: th }; });
      fig.label('R3', side + tw / 2, y0 / 2, { color: 'fg', size: narrow ? 15 : 20 });
      fig.label('T3', side + tw * 1.5 + mid, y0 / 2, { color: 'fg', size: narrow ? 15 : 20 });
      var mx = W / 2;
      function rowLabel(y, a, b, key, col) {
        var sz = narrow ? 11 : 13;
        fig.text(a, mx, y - (narrow ? 14 : 18), { color: 'fg', size: sz, weight: 600, align: 'center', baseline: 'middle' });
        fig.text(b, mx, y, { color: 'muted', size: narrow ? 10.5 : 12, align: 'center', baseline: 'middle' });
        fig.label(key, mx, y + (narrow ? 17 : 22), { color: col, size: narrow ? 12 : 15, id: 'row' + key });
      }
      rowLabel(G.A.y + th / 2, narrow ? 'smooth' : 'stays smooth', 'for all data', 'f0', 'muted');
      rowLabel(G.C.y + th / 2, narrow ? 'breaks' : 'breaks down', 'for some data', 'f', 'red');

      // connectors f = 0 on the outside of the board, from the lower tile up to the statement it refutes
      [['C', 'A', -1], ['D', 'B', 1]].forEach(function (c) {
        var lo = G[c[0]], up = G[c[1]], x = c[2] < 0 ? lo.x : lo.x + lo.w, ya = lo.y + lo.h * 0.5, yb = up.y + up.h * 0.5, bx = x + c[2] * side * (narrow ? 0.95 : 0.9);
        function bez(v) { var q = 1 - v; return [x * (q * q * q + v * v * v) + 3 * q * v * bx, q * q * q * ya + 3 * q * q * v * ya + 3 * q * v * v * yb + v * v * v * yb]; }
        function path(v0, v1) { ctx.beginPath(); for (var s = 0; s <= 30; s++) { var p = bez(Kit.lerp(v0, v1, s / 30)); if (s) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); } }
        path(0, 1); fig.stroke({ color: 'muted', width: 1.6, dash: [4, 4], alpha: 0.7 }); ctx.stroke(); ctx.setLineDash([]);
        var v = Kit.clamp(r / 0.62, 0, 1);
        if (v > 0.005) {
          path(0, v); fig.stroke({ color: 'gold', width: 8, alpha: 0.2 }); ctx.stroke(); fig.stroke({ color: 'gold', width: 2.8 }); ctx.stroke();
          var p = bez(v), q = bez(Math.max(0, v - 0.04));
          if (v < 1) { fig.circle(p[0], p[1], 10, { fill: 'gold', alpha: 0.25 }); fig.circle(p[0], p[1], 4.5, { fill: 'gold' }); }
          else fig.arrow(q[0], q[1], p[0], p[1], { color: 'gold', width: 2.8, head: narrow ? 8 : 11 });
        }
        var m = bez(0.5);
        if (!narrow) { fig.rect(m[0] - 23, m[1] - 11, 46, 22, { fill: 'stage', alpha: 0.95 }); fig.label('f0', m[0], m[1], { color: v > 0.5 ? 'gold' : 'muted', size: 15, id: 'cf' + c[0] }); }
      });

      var ck = mode === 'unforced' ? Kit.ease.inOutCubic(Kit.clamp((r - 0.62) / 0.38, 0, 1)) : 0, bd = badge.to(lean.value ? 1 : 0).value;
      IDS.forEach(function (d, k) {
        var t = G[d], l = lit[d].value, upper = k < 2, x = upper ? Math.max(ck, 0) : 0, cx = t.x + t.w / 2, cy = t.y + t.h / 2 + 4, R = Math.min(t.w * 0.36, t.h * 0.41);
        if (upper && mode !== 'unforced') x = cross[d].value;
        round(t.x, t.y, t.w, t.h, 8); ctx.fillStyle = fig.color('stage', 0.96); ctx.fill();
        if (l > 0.01) {
          var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, t.w * 0.62);
          g.addColorStop(0, fig.color('gold', 0.26 * l)); g.addColorStop(1, fig.color('gold', 0.06 * l)); ctx.fillStyle = g; ctx.fill();
          fig.stroke({ color: 'gold', width: 8, alpha: 0.16 * l }); ctx.stroke();
        }
        fig.stroke({ color: 'muted', width: 1.3, alpha: 0.75 * (1 - l) + 0.01 }); ctx.stroke();
        if (l > 0.01) { fig.stroke({ color: 'gold', width: 2.6, alpha: l, dash: mode === 'unforced' && bd > 0.5 ? [7, 5] : null }); ctx.stroke(); }
        ctx.setLineDash([]);
        var dim = 1 - 0.62 * ask[d].value - 0.55 * x;
        swirl(cx, cy, R, !upper, l > 0.5 ? 'gold' : 'teal', dim, k % 2 ? 0.9 : 0);
        if (!upper) {
          var fa = 0.25 + 0.75 * force.value, s = narrow ? 7 : 11;
          hollowArrow(cx - R * 1.12, cy + R * 0.66, cx - R * 0.48, cy + R * 0.29, s, fa * (1 - 0.4 * ask[d].value));
          if (!narrow) fig.label('f', cx - R * 1.12 + 2, cy + R * 0.66 - 21, { color: 'red', size: 15, alpha: fa, id: 'tf' + d });
        }
        fig.text('(' + d + ')', t.x + (narrow ? 7 : 13), t.y + (narrow ? 14 : 20), { color: l > 0.5 ? 'gold' : 'fg', size: 13, weight: 600, baseline: 'middle' });
        if (ask[d].value > 0.01) fig.text('?', cx, cy, { color: 'muted', size: narrow ? 40 : 64, weight: 600, align: 'center', baseline: 'middle', alpha: ask[d].value });
        if (x > 0.001) {
          var a = Math.min(1, 2 * x), b = Kit.clamp(2 * x - 1, 0, 1), ix = t.w * 0.18, iy = narrow ? 28 : 36, xl = t.x + ix, xr = t.x + t.w - ix, yt = t.y + iy, yb = t.y + t.h - iy;
          [[9, 0.2], [3.2, 1]].forEach(function (z) {
            fig.line(xl, yb, Kit.lerp(xl, xr, a), Kit.lerp(yb, yt, a), { color: 'red', width: z[0], alpha: z[1] });
            if (b > 0) fig.line(xr, yb, Kit.lerp(xr, xl, b), Kit.lerp(yb, yt, b), { color: 'red', width: z[0], alpha: z[1] });
          });
        }
        if (bd > 0.01 && !upper && mode !== 'smooth') {
          var br = (narrow ? 8 : 13) * bd, qx = t.x + t.w - (narrow ? 14 : 24), qy = t.y + (narrow ? 14 : 24), full = mode === 'forced';
          tick(qx, qy, br, full);
        }
      });
      function tick(x, y, s, full) {
        fig.circle(x, y, s, { fill: full ? 'gold' : 'stage', ring: 'gold', ringWidth: 2 });
        if (!full) return;
        ctx.beginPath(); ctx.moveTo(x - 0.45 * s, y + 0.02 * s); ctx.lineTo(x - 0.1 * s, y + 0.38 * s); ctx.lineTo(x + 0.48 * s, y - 0.36 * s);
        fig.stroke({ color: 'stage', width: Math.max(1.6, s * 0.18) }); ctx.stroke();
      }
      if (lean.value) {
        var fy = H - foot / 2, o = narrow ? 86 : 110;
        tick(mx - o, fy, 6, true); fig.text('theorem', mx - o + 12, fy, { color: 'muted', size: 12, baseline: 'middle' });
        tick(mx + 6, fy, 6, false); fig.text('needs a hypothesis', mx + 18, fy, { color: 'muted', size: 12, baseline: 'middle' });
      }
    };
  }
});
