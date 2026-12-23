/* The Gram matrix of n rows, each made of r independent uniform unit vectors of R^4: its 4r top eigenvalues divided by n
   tend to 1/4, so all 4r directions are present. For the matrix (xi_i xi_j) with random signs the mean is the identity
   too, but one eigenvalue carries everything. */
Kit.register('bsd-gram-directions', {
  tex: { G: '\\tfrac1n\\,G', q: '\\tfrac14', one: '1', r: 'r', rk: '\\rank G', dev: '\\sum_i(\\lambda_i-\\tfrac14)^2', lam: '\\lambda_i', dirs: 'e_1,\\ldots,e_r', n: 'n' },
  init: function (fig) {
    var MAXN = 2000, seed = 11, grow = fig.tween(1);
    var rs = fig.slider({ label: 'Points', tex: 'r', min: 1, max: 3, step: 1, value: 2, onInput: function (v) { ns.setRange(4 * v, MAXN, 1); } });
    var ns = fig.slider({ label: 'Rows', tex: 'n', min: 8, max: MAXN, step: 1, value: 200, scale: 'log', format: function (v) { return String(Math.round(v)); } });
    var sg = fig.toggle({ label: 'Random signs', value: false });
    fig.button({ label: 'New sample', onClick: function () { seed = seed * 7 + 5 & 0xffff; grow.set(0.6); grow.to(1, 600); } });
    fig.onReset = function () { seed = 11; ns.setRange(8, MAXN, 1); ns.set(200); };
    var S = fig.follow(0, { tau: 0.2 }), grp = fig.follow(0, { tau: 0.28 }), hs = [], key = '', ev = [], heat = new Float64Array(400), hn = 8, dev = 0, rank = 8;
    for (var q = 0; q < 12; q++) hs.push(fig.follow(0.25, { tau: 0.12 }));

    function rng(a) { return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    var X = new Float64Array(MAXN * 12), xk = '';
    function sample(r) {                                        // rows of unit quaternions, by Shoemake's formula
      if (xk === r + '|' + seed) return; xk = r + '|' + seed;
      var R = rng(seed * 977 + r), D = 4 * r;
      for (var i = 0; i < MAXN; i++) for (var b = 0; b < r; b++) {
        var u = R(), a = 2 * Math.PI * R(), e = 2 * Math.PI * R(), p = Math.sqrt(1 - u), s = Math.sqrt(u), o = i * D + 4 * b;
        X[o] = p * Math.sin(a); X[o + 1] = p * Math.cos(a); X[o + 2] = s * Math.sin(e); X[o + 3] = s * Math.cos(e);
      }
    }
    function eigen(A, D) {                                      // cyclic Jacobi, eigenvalues only
      for (var sw = 0; sw < 7; sw++) for (var p = 0; p < D; p++) for (var s = p + 1; s < D; s++) {
        var g = A[p * D + s]; if (Math.abs(g) < 1e-13) continue;
        var th = (A[s * D + s] - A[p * D + p]) / (2 * g), t = (th < 0 ? -1 : 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), co = 1 / Math.sqrt(t * t + 1), si = t * co, k, x, y;
        for (k = 0; k < D; k++) { x = A[k * D + p]; y = A[k * D + s]; A[k * D + p] = co * x - si * y; A[k * D + s] = si * x + co * y; }
        for (k = 0; k < D; k++) { x = A[p * D + k]; y = A[s * D + k]; A[p * D + k] = co * x - si * y; A[s * D + k] = si * x + co * y; }
      }
      var out = []; for (p = 0; p < D; p++) out.push(A[p * D + p]); return out.sort(function (a, b) { return b - a; });
    }
    function compute(r, n, signs) {
      var kk = [r, n, signs, seed].join('|'); if (kk === key) return; key = kk;
      var D = 4 * r, i, j, k, v; hn = Math.min(20, n);
      if (signs) {
        var R = rng(seed * 31 + 7), xi = []; for (i = 0; i < 20; i++) xi.push(R() < 0.5 ? -1 : 1);
        for (i = 0; i < hn; i++) for (j = 0; j < hn; j++) heat[i * 20 + j] = xi[i] * xi[j];
        ev = [1]; for (i = 1; i < D; i++) ev.push(0); rank = 1; dev = 0;
        return;
      }
      sample(r);
      var A = new Float64Array(D * D);
      for (i = 0; i < n; i++) for (j = 0; j < D; j++) { v = X[i * D + j]; for (k = j; k < D; k++) A[j * D + k] += v * X[i * D + k]; }
      for (j = 0; j < D; j++) for (k = j; k < D; k++) A[k * D + j] = A[j * D + k] = A[j * D + k] / n;
      ev = eigen(A, D); rank = 0; dev = 0;
      for (i = 0; i < D; i++) { if (ev[i] > 1e-9) rank++; dev += (ev[i] - 0.25) * (ev[i] - 0.25); }
      for (i = 0; i < hn; i++) for (j = 0; j < hn; j++) { v = 0; for (k = 0; k < D; k++) v += X[i * D + k] * X[j * D + k]; heat[i * 20 + j] = v / r; }
    }

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, sm = w < 620, r = rs.value, n = Math.max(4 * r, Math.round(ns.value)), signs = sg.value, D = 4 * r, i, j, g;
      compute(r, n, signs);
      var sv = S.to(signs ? 1 : 0).value, gv = grp.to(!signs && n >= 60 ? 1 : 0).value, zoom = 0.44 + (1.12 - 0.44) * sv;
      // the matrix: a tilted-glass board of its first entries
      var bs = Math.round(Math.min(w * (sm ? 0.29 : 0.27), h * 0.62)), bx = sm ? 8 : Math.round(w * 0.045), by = Math.round((h - bs) / 2 - (sm ? 0 : 6)), cs = bs / hn, dp = sm ? 5 : 10;
      c.beginPath(); c.moveTo(bx + bs, by); c.lineTo(bx + bs + dp, by + dp * 0.7); c.lineTo(bx + bs + dp, by + bs + dp * 0.7); c.lineTo(bx + dp, by + bs + dp * 0.7); c.lineTo(bx, by + bs); c.lineTo(bx + bs, by + bs); c.closePath();
      c.fillStyle = fig.color('blue', 0.22); c.fill();
      fig.rect(bx, by, bs, bs, { fill: 'stage' });
      for (i = 0; i < hn; i++) for (j = 0; j < hn; j++) {
        var v = heat[i * 20 + j]; if (Math.abs(v) < 0.03) continue;
        c.fillStyle = fig.color(v > 0 ? 'blue' : 'muted', 0.08 + 0.84 * Math.min(1, Math.abs(v)));
        c.fillRect(bx + j * cs + 0.5, by + i * cs + 0.5, cs - 1, cs - 1);
      }
      fig.rect(bx, by, bs, bs, { color: 'muted', width: 1.2, alpha: 0.7 });
      fig.label('G', bx + bs / 2, by - 6, { anchor: 's', color: 'blue', size: sm ? 14 : 18 });
      fig.text(signs ? 'signs' : 'model', bx + bs / 2, by + bs + (sm ? 20 : 28), { align: 'center', color: 'muted', size: sm ? 12 : 13, weight: 500 });

      // the columns
      var x0 = bx + bs + (sm ? 34 : w * 0.085), x1 = w - (sm ? 14 : w * 0.05), base = h - (sm ? 40 : 66), H = base - (sm ? 30 : 54), dx = sm ? 7 : 20, dy = sm ? 7 : 18;
      var gap = (sm ? 5 : 20) * gv, pitch = (x1 - x0 - dx - 3 * gap) / D, bw = pitch * (sm ? 0.66 : 0.6);
      function Y(a) { return base - a / zoom * H; }
      function face(p, col, a) { c.beginPath(); for (var k = 0; k < p.length; k += 2) c[k ? 'lineTo' : 'moveTo'](p[k], p[k + 1]); c.closePath(); c.fillStyle = fig.color(col, a); c.fill(); }
      var L = x0 - 8, Rr = x1 - dx + 4;
      face([L, base, Rr, base, Rr + dx, base - dy, L + dx, base - dy], 'muted', 0.14);
      // the level 1/4: back half of the plane, then the columns, then its front edge
      var yq = Y(0.25);
      face([L, yq, Rr, yq, Rr + dx, yq - dy, L + dx, yq - dy], 'violet', 0.2);
      fig.line(L + dx, yq - dy, Rr + dx, yq - dy, { color: 'violet', width: 1.2, alpha: 0.6 });
      for (i = 0; i < D; i++) {
        var set = Math.floor(i / r), hv = hs[i].to(ev[i]).value * grow.value, x = x0 + i * pitch + set * gap + (pitch - bw) / 2, e = bw * 0.36, ey = e * 0.85, bz = base - dy * 0.28, sx = x + dx * 0.28;
        var gone = signs && i > 0, yt = bz - hv / zoom * H;
        if (gone) {
          c.beginPath(); c.rect(sx, bz - (base - yq), bw, base - yq); fig.stroke({ color: 'red', width: 1.4, dash: [4, 4], alpha: 0.85 * sv }); c.stroke(); c.setLineDash([]);
          face([sx, bz, sx + bw, bz, sx + bw + e, bz - ey, sx + e, bz - ey], 'red', 0.5 * sv);
          if (hv < 0.004) continue;
        }
        var au = set === 0 ? gv : 0;
        for (j = 0; j < 2; j++) {
          var col = j ? 'gold' : 'blue', al = j ? au : 1 - au; if (al < 0.01) continue;
          if (!j || au > 0.99) face([sx, bz, sx + bw, bz, sx + bw + e, bz - ey, sx + bw + e, yt - ey, sx + e, yt - ey, sx, yt], 'stage', 0.82);
          g = c.createLinearGradient(0, yt, 0, bz); g.addColorStop(0, fig.color(col, 0.72 * al)); g.addColorStop(1, fig.color(col, 0.26 * al));
          c.fillStyle = g; c.fillRect(sx, yt, bw, bz - yt);
          face([sx, yt, sx + bw, yt, sx + bw + e, yt - ey, sx + e, yt - ey], col, 0.92 * al);
          face([sx + bw, bz, sx + bw + e, bz - ey, sx + bw + e, yt - ey, sx + bw, yt], col, 0.3 * al);
          fig.stroke({ color: col, width: 1.2, alpha: 0.9 * al }); c.strokeRect(sx, yt, bw, bz - yt);
        }
      }
      fig.line(L, yq, Rr, yq, { color: 'violet', width: 2.4 });
      fig.line(L, base, L, Y(zoom * 0.97), { color: 'muted', width: 1.4, alpha: 0.7 });
      fig.label('q', L - 5, yq, { anchor: 'e', color: 'violet', size: sm ? 14 : 18 });
      if (sv > 0.4) fig.label('one', L - 5, Y(1), { anchor: 'e', color: 'muted', size: sm ? 13 : 15, alpha: sv });
      fig.label('lam', L, Y(zoom * 0.97) - 3, { anchor: 's', color: 'blue', size: sm ? 13 : 17 });
      // four sets of r columns
      if (gv > 0.05) for (i = 0; i < 4; i++) {
        var a0 = x0 + i * r * pitch + i * gap + pitch * 0.12, a1 = a0 + r * pitch - pitch * 0.24, yb = base + 7, co = i ? 'muted' : 'gold';
        c.beginPath(); c.moveTo(a0, yb); c.lineTo(a0, yb + 5); c.lineTo(a1, yb + 5); c.lineTo(a1, yb); fig.stroke({ color: co, width: i ? 1.3 : 2.2, alpha: gv }); c.stroke();
        fig.label('r', (a0 + a1) / 2, yb + 8, { anchor: 'n', id: 'r' + i, color: co, size: sm ? 13 : 16, alpha: gv });
      }
      fig.panel([[{ tex: 'rk' }, String(rank), signs ? 'red' : 'blue'], signs ? null : [{ tex: 'dev' }, dev.toFixed(4), 'blue']], { at: 'ne', id: 'v' + (signs ? 1 : 0), size: sm ? 11 : 13, margin: sm ? 2 : 12 });
    };
  }
});
