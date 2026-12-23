/* The eight units modulo 24 as cells of a ring. A prime p sends the cell tau to p tau and carries the weight on it along.
   Dashed outlines keep the weights before the move. The primes below 100 stand beside their residue cells. */
Kit.register('rh2-frobenius-cells', {
  tex: { p: 'p', tau: '\\tau', map: '\\tau\\mapsto p\\,\\tau', kap: '\\kappa_\\tau', mod: 'p \\bmod 24' },
  init: function (fig) {
    var U = [1, 5, 7, 11, 13, 17, 19, 23], K0 = [6, 2, 4, 3, 5, 1, 3, 2], kap = K0.slice(), sel = 0, P = [], q, i;
    for (q = 5; q < 100; q++) { for (i = 2; i * i <= q && q % i; i++); if (i * i > q) P.push(q); }
    var move = fig.tween(0), prime = 5;
    function go() { move.set(0); move.to(1, 1100); }
    var ps = fig.slider({ label: 'Prime', tex: 'p', min: 0, max: P.length - 1, step: 1, value: 0, format: function (v) { return String(P[Math.round(v)]); },
      onInput: function (v) { prime = P[Math.round(v)]; go(); } });
    var ws = fig.slider({ label: 'Weight', tex: 'kap', min: 1, max: 8, step: 1, value: K0[0], onInput: function (v) { kap[sel] = v; } });
    var kf = kap.map(function (k) { return fig.follow(k, { tau: 0.09 }); });
    fig.onReset = function () { kap = K0.slice(); sel = 0; prime = 5; go(); };
    go();
    U.forEach(function (a) { P.forEach(function (p) { if (U.indexOf(p * a % 24) < 0) console.error('rh2-frobenius-cells: ' + p + ' leaves the ring'); }); });

    var cx = 0, cy = 0, rx = 1, ry = 1, unit = 10, spots = [];
    function base(k) { var a = (k + 0.5) * Math.PI / 4; return [cx + rx * Math.cos(a), cy - ry * Math.sin(a)]; }
    /* The arc from cell k to cell m, bent toward the center and to one side so that the way back is a different arc. */
    function arc(k, m) {
      var a = base(k), b = base(m), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = (b[1] - a[1]) * rx / ry;
      return [a, [Kit.lerp(mx, cx, 0.3) - 0.16 * dy, Kit.lerp(my, cy, 0.3) + 0.16 * dx * ry / rx], b];
    }
    function on(c, t) { var s = 1 - t; return [s * s * c[0][0] + 2 * s * t * c[1][0] + t * t * c[2][0], s * s * c[0][1] + 2 * s * t * c[1][1] + t * t * c[2][1]]; }

    var V = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    fig.probe({ plane: V, crosshair: false, marker: false, pick: function (x, y) {
      var px = V.X(x), py = V.Y(y), best = 15 * 15, hit = 0, k, d;
      spots.forEach(function (s) { d = (s[1] - px) * (s[1] - px) + (s[2] - py) * (s[2] - py); if (d < best) { best = d; hit = s[0]; } });
      if (hit) { prime = hit; ps.set(P.indexOf(hit)); go(); return; }
      for (k = 0; k < 8; k++) {
        // the column that now stands in cell m came from k
        var b = base(U.indexOf(prime * U[k] % 24));
        if (Math.abs(px - b[0]) < 18 && py < b[1] + 18 && py > b[1] - kap[k] * unit - 12) { sel = k; ws.set(kap[k]); return; }
      }
    } });

    function post(x, y, h, r, color, a, bold) {
      var c = fig.ctx, e = r * 0.42;
      c.beginPath(); c.moveTo(x - r, y - h); c.lineTo(x - r, y); c.ellipse(x, y, r, e, 0, Math.PI, 0, true); c.lineTo(x + r, y - h); c.closePath();
      var g = c.createLinearGradient(x - r, 0, x + r, 0);
      g.addColorStop(0, fig.color(color, a)); g.addColorStop(0.35, fig.color(color, Math.min(1, a * 1.25))); g.addColorStop(1, fig.color(color, a * 0.6));
      c.fillStyle = g; c.fill();
      c.beginPath(); c.ellipse(x, y - h, r, e, 0, 0, 7); c.fillStyle = fig.color(color, 1); c.fill();
      if (bold) { fig.stroke({ color: 'fg', width: 1.8 }); c.stroke(); }
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, k, m, t = move.value, r = narrow ? 8 : 13;
      rx = Math.min(w * 0.31, h * 0.78); ry = Math.min(rx * 0.5, h * 0.27); cx = w / 2; unit = Math.min(12, h * 0.025); cy = h * (narrow ? 0.57 : 0.58);
      var to = U.map(function (a) { return U.indexOf(prime * a % 24); }), near = { 0: 1, 7: 1 };

      // the ring
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7);
      fig.stroke({ color: 'muted', width: narrow ? 24 : 38, alpha: 0.09 }); ctx.stroke();
      fig.stroke({ color: 'muted', width: 1.2, alpha: 0.5 }); ctx.stroke();
      for (k = 0; k < 8; k++) {
        var b = base(k);
        ctx.beginPath(); ctx.ellipse(b[0], b[1], r * 1.7, r * 0.75, 0, 0, 7);
        ctx.fillStyle = fig.color('stage', 0.9); ctx.fill();
        fig.stroke({ color: k === to[sel] ? 'teal' : 'muted', width: k === to[sel] ? 2 : 1.2, alpha: 0.9 }); ctx.stroke();
      }

      // the arrows tau -> p tau, brightest for the chosen cell
      for (k = 0; k < 8; k++) {
        var hot = k === sel, col = 'teal', al = hot ? 1 : 0.42;
        if (to[k] === k) {
          b = base(k);
          ctx.beginPath(); ctx.ellipse(b[0], b[1], r * 2.3, r * 1.1, 0, 0, 7); fig.stroke({ color: col, width: hot ? 2.6 : 1.6, alpha: al }); ctx.stroke();
          continue;
        }
        var c = arc(k, to[k]), s, a = on(c, 0.07), z = on(c, 0.9), z1 = on(c, 0.86);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]);
        for (s = 0.1; s < 0.9; s += 0.04) { q = on(c, s); ctx.lineTo(q[0], q[1]); }
        ctx.lineTo(z[0], z[1]);
        if (hot) { fig.stroke({ color: col, width: 9, alpha: 0.16 }); ctx.stroke(); }
        fig.stroke({ color: col, width: hot ? 2.8 : 1.6, alpha: al }); ctx.stroke();
        var ux = z[0] - z1[0], uy = z[1] - z1[1], ul = Math.hypot(ux, uy) || 1, hs = hot ? 9 : 7;
        ux *= hs / ul; uy *= hs / ul;
        ctx.beginPath(); ctx.moveTo(z[0] + ux, z[1] + uy); ctx.lineTo(z[0] - 0.55 * uy, z[1] + 0.55 * ux); ctx.lineTo(z[0] + 0.55 * uy, z[1] - 0.55 * ux); ctx.closePath();
        ctx.fillStyle = fig.color(col, hot ? 1 : 0.6); ctx.fill();
      }

      // old weights as outlines, new ones as columns, far ones first
      var items = [];
      for (k = 0; k < 8; k++) {
        b = base(k); items.push([b[1] - 0.5, b[0], b[1], k, true]);
        q = to[k] === k ? b : on(arc(k, to[k]), t); items.push([q[1], q[0], q[1], k, false]);
      }
      items.sort(function (a, b) { return a[0] - b[0]; });
      items.forEach(function (a) {
        var H = kf[a[3]].to(kap[a[3]]).value * unit;
        if (a[4]) {
          if (t < 0.02 || to[a[3]] === a[3]) return;
          ctx.beginPath(); ctx.moveTo(a[1] - r - 3, a[2]); ctx.lineTo(a[1] - r - 3, a[2] - H); ctx.ellipse(a[1], a[2] - H, r + 3, 0.42 * (r + 3), 0, Math.PI, 2 * Math.PI); ctx.lineTo(a[1] + r + 3, a[2]);
          fig.stroke({ color: 'violet', width: 1.4, alpha: 0.85 * t, dash: [3, 3] }); ctx.stroke(); ctx.setLineDash([]);
          return;
        }
        var me = a[3] === sel;
        if (me) {
          var g = ctx.createRadialGradient(a[1], a[2] - H / 2, 2, a[1], a[2] - H / 2, H / 2 + 34);
          g.addColorStop(0, fig.color('blue', 0.35)); g.addColorStop(1, fig.color('blue', 0));
          ctx.fillStyle = g; ctx.fillRect(a[1] - H / 2 - 34, a[2] - H - 34, H + 68, H + 68);
        }
        post(a[1], a[2], H, r, 'blue', me ? 0.8 : 0.5, me);
        fig.text(String(kap[a[3]]), a[1], a[2] - H - r * 0.42 - 8, { align: 'center', baseline: 'middle', size: 11.5, weight: 600, color: me ? 'fg' : 'blue' });
      });

      // cell names, and the primes beside them
      spots = [];
      for (k = 0; k < 8; k++) {
        b = base(k);
        fig.text(String(U[k]), b[0], b[1] + r * 0.75 + 10, { align: 'center', baseline: 'middle', size: 13, weight: 600, color: k === to[sel] ? 'teal' : 'fg' });
        var mine = P.filter(function (p) { return p % 24 === U[k]; }), dir = b[0] > cx ? 1 : -1, below = k === 5 || k === 6;
        var step = narrow ? 13 : 18, gap = narrow ? 23 : 30;
        for (m = 0; m < mine.length; m++) {
          var x = below ? b[0] + (m - (mine.length - 1) / 2) * (narrow ? 22 : 28) : b[0] + dir * (r * 1.7 + (narrow ? 12 : 18)) + (narrow ? 0 : dir * Math.floor(m / 2) * gap);
          var y = below ? b[1] + r * 0.75 + (narrow ? 27 : 32) : narrow ? b[1] + (m - (mine.length - 1) / 2) * step + (k === 0 || k === 3 ? -5 : k === 4 || k === 7 ? 5 : 0) : b[1] + (m % 2 ? 1 : -1) * step / 2;
          spots.push([mine[m], x, y]);
          var act = mine[m] === prime;
          if (act) { fig.circle(x, y, narrow ? 11 : 14, { fill: 'gold', alpha: 0.24 }); fig.stroke({ color: 'gold', width: 1.6 }); ctx.stroke(); }
          fig.text(String(mine[m]), x, y, { align: 'center', baseline: 'middle', size: narrow ? 11.5 : 12.5, weight: act ? 700 : 500, color: 'gold' });
        }
      }
      fig.panel([[{ tex: 'p' }, String(prime), 'gold'], [{ tex: 'mod' }, String(prime % 24), 'gold'], [{ tex: 'map' }, U[sel] + ' → ' + U[to[sel]], 'teal']], { at: 'nw', margin: narrow ? 4 : 12, compact: narrow });
      fig.legend([{ color: 'blue', width: 6, tex: 'kap' }, { color: 'teal', width: 2.4, tex: 'map' }], { plane: V, at: 'ne' });
    };
  }
});
