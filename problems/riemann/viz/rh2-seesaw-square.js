/* Model. Monotone paths on an m x m grid of spaces. Turning a unit square swaps "right, then up" for "up, then right" and
   keeps the composite: a step multiplies by the ratio of a positive function phi at its two ends, so every square
   commutes. h[i] is the number of turned squares in column i, and h never decreases from left to right. */
Kit.register('rh2-seesaw-square', {
  tex: { m: 'm', X:'X_0 \\to \\cdots \\to X_m', Y: 'Y_0 \\to \\cdots \\to Y_m' },
  init: function (fig) {
    var fmt = Kit.fmt, S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), K = 0.62;
    var h0 = [0, 1, 2, 2, 4], h = h0.slice(), m = 5, sweeping = false, act = null, tw = fig.tween(0), handles = [], ox = 0, oy = 0, a = 1, i;
    var Ms = fig.slider({ label: 'Lifts', tex: 'm', min: 2, max: 8, step: 1, value: 5 });
    function start() { sweeping = false; act = null; h = []; for (var c = 0; c < m; c++) h.push(m === 5 ? h0[c] : Kit.clamp(Math.round((c - 0.6) * 0.8), 0, m)); }
    function clear() { for (var c = 0; c < m; c++) h[c] = 0; }
    fig.button({ label: 'Turn all', onClick: function () { settle(); if (turns() === m * m) clear(); sweeping = true; step(); } });
    fig.button({ label: 'Turn back', onClick: function () { sweeping = false; act = null; clear(); fig.redraw(); } });
    fig.onReset = function () { m = 5; start(); };
    function turns() { for (var c = 0, s = 0; c < m; c++) s += h[c]; return s; }
    function canUp(c) { return h[c] < m && (c === m - 1 || h[c + 1] > h[c]); }
    function canDown(c) { return h[c] > 0 && (c === 0 || h[c - 1] < h[c]); }
    // act: the square in motion; tw runs from 0 (not turned) to 1 (turned)
    function settle() { if (!act) return; h[act.c] = act.to ? act.r + 1 : act.r; act = null; }
    function step() {
      settle();
      for (var guard = 0; guard < 65 && sweeping; guard++) {
        for (var c = 0, best = -1; c < m; c++) if (canUp(c) && (best < 0 || h[c] - c < h[best] - best)) best = c;
        if (best < 0) { sweeping = false; break; }
        act = { c: best, r: h[best], to: 1, free: null };
        tw.set(0); tw.to(1, Math.max(110, 3600 / (m * m)), 'inOutSine');
        if (tw.active) break;
        settle();
      }
      fig.redraw();
    }
    function X(p, q) { return ox + a * (p + q - m); }
    function Y(p, q) { return oy + a * K * (p - q); }
    function phi(p, q) { return Math.exp(0.21 * p + 0.13 * q + 0.3 * Math.sin(1.7 * p + 2.3 * q)); }
    // height on the stage of the free corner of a square at stage t of its turn about the diagonal
    function hinge(c, r, t) { return Y(c + 0.5, r + 0.5) + a * K * Math.cos(Math.PI * t) - a * 0.72 * Math.sin(Math.PI * t); }
    function add() {
      var d = fig.drag({ plane: S, x: 0, y: 0, r: 6, color: 'violet',
        onStart: function () { settle(); act = { c: d.c, r: d.r0, to: d.up ? 1 : 0, free: d }; tw.set(d.up ? 0 : 1); },
        constrain: function (x, y) {
          if (!fig.activeDrag) {                                        // an arrow key turns the square at once
            settle();
            act = { c: d.c, r: d.r0, to: d.up ? 1 : 0, free: null }; tw.set(d.up ? 0 : 1); tw.to(act.to, 420, 'inOutSine');
          } else if (act) tw.set(Kit.clamp(0.5 - (y - Y(act.c + 0.5, act.r + 0.5)) / (2.4 * a * K), 0, 1));
          return [d.x, d.y];
        },
        onEnd: function () { if (!act) return; act.free = null; act.to = tw.value > 0.5 ? 1 : 0; tw.to(act.to, 260, 'outCubic'); } });
      d.c = 0; d.r0 = 0; d.up = true;
      return d;
    }
    for (i = 0; i < 16; i++) handles.push(add());
    function cell(c, r, alpha) {
      var ctx = fig.ctx;
      ctx.beginPath(); ctx.moveTo(X(c, r), Y(c, r)); ctx.lineTo(X(c + 1, r), Y(c + 1, r)); ctx.lineTo(X(c + 1, r + 1), Y(c + 1, r + 1)); ctx.lineTo(X(c, r + 1), Y(c, r + 1)); ctx.closePath();
      ctx.fillStyle = fig.color('violet', alpha); ctx.fill();
      fig.stroke({ color: 'violet', width: 1.2, alpha: 0.5 }); ctx.stroke();
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, H = fig.h, narrow = w < 560, c, r, n;
      S.view.x1 = w; S.view.y0 = H; S.view.y1 = 0; S.update();
      if (Ms.value !== m) { m = Ms.value; start(); }
      if (act && !tw.active && !act.free) { if (sweeping) step(); else settle(); }
      a = Math.min(0.46 * w / m, 0.435 * H / (m * K)); ox = 0.5 * w; oy = 0.49 * H;

      // the board: a plate with its edge, then the grid and the turned squares
      var L = X(0, 0), Rr = X(m, m), T = Y(0, m), B = Y(m, 0), th = narrow ? 6 : 11;
      ctx.beginPath(); ctx.moveTo(L, oy); ctx.lineTo(ox, B); ctx.lineTo(Rr, oy); ctx.lineTo(Rr, oy + th); ctx.lineTo(ox, B + th); ctx.lineTo(L, oy + th); ctx.closePath(); ctx.fillStyle = fig.color('muted', 0.3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(L, oy); ctx.lineTo(ox, B); ctx.lineTo(Rr, oy); ctx.lineTo(ox, T); ctx.closePath(); ctx.fillStyle = fig.color('muted', 0.07); ctx.fill();
      ctx.beginPath();
      for (n = 0; n <= m; n++) { ctx.moveTo(X(n, 0), Y(n, 0)); ctx.lineTo(X(n, m), Y(n, m)); ctx.moveTo(X(0, n), Y(0, n)); ctx.lineTo(X(m, n), Y(m, n)); }
      fig.stroke({ color: 'muted', width: 1, alpha: 0.4 }); ctx.stroke();
      for (c = 0; c < m; c++) for (r = 0; r < h[c]; r++) if (!act || act.c !== c || act.r !== r) cell(c, r, 0.2);
      if (act) cell(act.c, act.r, 0.2 * tw.value);

      // the two chains, at the edges of the board
      ctx.beginPath(); ctx.moveTo(L, oy); ctx.lineTo(ox, T); ctx.lineTo(Rr, oy); fig.stroke({ color: 'teal', width: 3, alpha: 0.6 }); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(L, oy); ctx.lineTo(ox, B); ctx.lineTo(Rr, oy); fig.stroke({ color: 'gold', width: 3, alpha: 0.6 }); ctx.stroke();
      ctx.beginPath();
      for (c = 0; c <= m; c++) for (r = 0; r <= m; r++) { ctx.moveTo(X(c, r) + 2.4, Y(c, r)); ctx.arc(X(c, r), Y(c, r), 2.4, 0, 2 * Math.PI); }
      ctx.fillStyle = fig.color('muted', 0.8); ctx.fill();

      // the current path, its value, and the page being turned
      var pts = [], val = 1, pc = 0, prow = 0;
      function go(nc, nr) { val *= phi(nc, nr) / phi(pc, prow); pc = nc; prow = nr; pts.push(nc, nr); }
      for (c = 0; c < m; c++) {
        var lev = act && act.c === c ? act.r : h[c];
        while (prow < lev) go(c, prow + 1);
        go(c + 1, prow);
      }
      while (prow < m) go(m, prow + 1);
      if (act) {
        ctx.beginPath(); ctx.moveTo(X(act.c, act.r), Y(act.c, act.r)); ctx.lineTo(X(act.c + 0.5, act.r + 0.5), hinge(act.c, act.r, tw.value)); ctx.lineTo(X(act.c + 1, act.r + 1), Y(act.c + 1, act.r + 1)); ctx.closePath();
        ctx.fillStyle = fig.color('stage', 0.55); ctx.fill(); ctx.fillStyle = fig.color('violet', 0.5); ctx.fill();
      }
      ctx.beginPath(); ctx.moveTo(L, oy);
      for (n = 0; n < pts.length; n += 2) {
        if (act && pts[n] === act.c + 1 && pts[n + 1] === act.r) ctx.lineTo(X(act.c + 0.5, act.r + 0.5), hinge(act.c, act.r, tw.value));
        else ctx.lineTo(X(pts[n], pts[n + 1]), Y(pts[n], pts[n + 1]));
      }
      fig.stroke({ color: 'fg', width: narrow ? 9 : 13, alpha: 0.13 }); ctx.stroke(); fig.stroke({ color: 'fg', width: narrow ? 3 : 4 }); ctx.stroke();
      fig.circle(L, oy, 6, { fill: 'fg', ring: 'stage', ringWidth: 2 }); fig.circle(Rr, oy, 6, { fill: 'fg', ring: 'stage', ringWidth: 2 });

      // one handle on each corner that can hop; while a square turns, only the held one
      n = 0;
      if (!act && !sweeping) for (c = 0; c < m; c++) for (var up = 0; up < 2; up++) {
        if (!(up ? canUp(c) : canDown(c)) || n > 15) continue;
        var d = handles[n++], hc = up ? c + 1 : c;
        d.c = c; d.up = Boolean(up); d.r0 = up ? h[c] : h[c] - 1; d.x = X(hc, h[c]); d.y = Y(hc, h[c]); d.show(true);
      }
      for (; n < 16; n++) {
        var held = Boolean(act && act.free === handles[n]);
        handles[n].show(held);
      }
      if (act && act.free) { act.free.show(true); act.free.x = X(act.c + 0.5, act.r + 0.5); act.free.y = hinge(act.c, act.r, tw.value); }

      var fs = narrow ? 12 : 16;
      fig.label('X', narrow ? 10 : X(0, m / 2) - 8, narrow ? 50 : Y(0, m / 2) - 5, { anchor: narrow ? 'w' : 'se', color: 'teal', size: fs });
      fig.label('Y', narrow ? w - 10 : X(m, m / 2) + 8, narrow ? H - 24 : Y(m, m / 2) + 10, { anchor: narrow ? 'e' : 'nw', color: 'gold', size: fs });
      var done = turns();
      if (act) done += (tw.value > 0.5 ? act.r + 1 : act.r) - h[act.c];
      fig.panel([['turns', done + ' of ' + m * m, 'violet'], ['value', fmt(val, 4)]], { plane: S, at: 'ne', compact: false });
      fig.text('model', 10, 18, { color: 'muted', size: 11 });
    };
  }
});
