/* Orders at the center add: k = ord(E) + ord(E^D), odd under the Heegner hypothesis. Gross-Zagier: k = 1 gives a point y_K of
   positive height, k >= 3 gives height 0. Heights are schematic except for conductor 37 with K = Q(sqrt(-7)). */
Kit.register('bsd-rank-one-wall', {
  tex: { E: 'E', D: 'E^D', K: 'E/K', h: '\\hhat(y_K)', yK: 'y_K', ord: '\\ran(E)', ex: 'N=37,\\ K=\\QQ(\\sqrt{-7})' },
  init: function (fig) {
    var TAU = 2 * Math.PI;
    function odd() { return A.value % 2 ? 0 : 1; }
    var A = fig.slider({ label: 'Order of', tex: 'E', min: 0, max: 4, step: 1, value: 1, onInput: function () { T.set(T.value); } });
    var T = fig.slider({ label: 'Order of', tex: 'D', min: 0, max: 1, step: 1, value: 0, format: function (v) { return String(2 * Math.round(v) + odd()); } });
    fig.onReset = function () { T.set(0); };
    var fa = fig.follow(1, { tau: 0.14 }), fb = fig.follow(0, { tau: 0.14 }), px = fig.follow(1, { tau: 0.16 });
    var ht = fig.tween(1), high = true;

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, small = w < 620, a = A.value, b = 2 * T.value + odd(), k = a + b, i, g;
      var va = fa.to(a).value, vb = fb.to(b).value;
      if ((k === 1) !== high) { high = k === 1; ht.to(high ? 1 : 0, 800, high ? 'inOutCubic' : 'inQuad'); }
      var base = h - (small ? 42 : 62), top = small ? 28 : 42, LW = small ? 0.36 * w : Math.min(0.34 * w, 460), z = ht.value;

      // two stacks and their sum
      var bh = (base - top - (small ? 8 : 14)) / 7, bw = small ? 24 : Math.min(76, LW * 0.2), xs = small ? [20, 56, 104] : [LW * 0.2, LW * 0.47, LW * 0.82];
      function stack(x, from, n, light) {
        for (var j = 0; j < n - 1e-3; j++) {
          var y0 = from + j, y1 = from + Math.min(j + 1, n), H = Math.max(1, (y1 - y0) * bh - (small ? 2 : 3));
          c.beginPath(); c.roundRect(x - bw / 2, base - y1 * bh, bw, H, Math.min(small ? 4 : 7, H / 2));
          var g = c.createLinearGradient(x - bw / 2, 0, x + bw / 2, 0);
          g.addColorStop(0, fig.color('blue', light ? 0.3 : 0.95)); g.addColorStop(1, fig.color('blue', light ? 0.12 : 0.6));
          c.fillStyle = g; c.fill(); fig.stroke({ color: 'blue', width: 1.4, alpha: 0.9 }); c.stroke();
        }
      }
      var sh = bh * (va + vb), gl = small ? 5 : 8;
      c.beginPath(); c.roundRect(xs[2] - bw / 2 - gl, base - sh - gl, bw + 2 * gl, sh + gl, 10); c.fillStyle = fig.color('blue', 0.13); c.fill();
      stack(xs[0], 0, va, false); stack(xs[1], 0, vb, true); stack(xs[2], 0, va, false); stack(xs[2], va, vb, true);
      fig.line(xs[0] - bw / 2 - 4, base, xs[2] + bw / 2 + gl, base, { color: 'muted', width: 1.4, alpha: 0.8 });
      var ks = ['E', 'D', 'K'], nums = [a, b, k], hs = [va, vb, va + vb], oy = base + (small ? 15 : 22);
      for (i = 0; i < 3; i++) {
        fig.label(ks[i], xs[i], oy, { color: 'blue', size: small ? 13 : 17 });
        fig.text(String(nums[i]), xs[i], base - hs[i] * bh - (small ? 11 : 20), { color: i === 2 ? 'fg' : 'blue', size: small ? 13 : 18, weight: 600, align: 'center', baseline: 'middle' });
      }
      fig.text('+', (xs[0] + xs[1]) / 2, oy, { color: 'muted', size: 13, weight: 600, align: 'center', baseline: 'middle' });
      fig.text('=', (xs[1] + xs[2]) / 2 - (small ? 3 : 0), oy, { color: 'muted', size: 13, weight: 600, align: 'center', baseline: 'middle' });

      // the landscape: one column for each order of E
      var x0 = LW + (small ? 18 : 74), x1 = w - (small ? 8 : 34), cw = (x1 - x0) / 5, wx = x0 + 2 * cw, lift = base - top - (small ? 14 : 44);
      function X(o) { return x0 + (o + 0.5) * cw; }
      g = c.createLinearGradient(0, base - 0.6 * lift, 0, base); g.addColorStop(0, fig.color('red', 0)); g.addColorStop(1, fig.color('red', 0.13));
      c.fillStyle = g; c.fillRect(wx, base - 0.6 * lift, x1 - wx, 0.6 * lift);
      g = c.createLinearGradient(0, top, 0, base); g.addColorStop(0, fig.color('gold', 0.1)); g.addColorStop(1, fig.color('gold', 0.01));
      c.fillStyle = g; c.fillRect(x0, top, wx - x0, base - top);
      fig.arrow(x0, base, x0, top - (small ? 6 : 10), { color: 'muted', width: 1.4, head: 7 });
      fig.label('h', x0 + 7, top - (small ? 15 : 18), { anchor: 'w', color: 'gold', size: small ? 12.5 : 16 });
      fig.line(x0, base, x1, base, { color: 'fg', width: 2.4, alpha: 0.8 });
      c.beginPath(); for (i = wx + 8; i < x1; i += 9) { c.moveTo(i, base + 1); c.lineTo(i - 6, base + 7); }
      fig.stroke({ color: 'red', width: 1, alpha: 0.55 }); c.stroke();
      for (i = 0; i < 5; i++) {                                                  // the places each order can put the point
        fig.text(String(i), X(i), base + (small ? 17 : 22), { color: i === a ? 'blue' : 'muted', size: 13, weight: 600, align: 'center', baseline: 'middle' });
        if (i < 2) {
          fig.line(X(i), base - 6, X(i), base - lift, { color: 'gold', width: 1, alpha: 0.25, dash: [2, 5] });
          c.beginPath(); c.arc(X(i), base - lift, small ? 6 : 9, 0, TAU); fig.stroke({ color: 'gold', width: 1.3, alpha: 0.5, dash: [3, 3] }); c.stroke(); c.setLineDash([]);
        }
        c.beginPath(); c.ellipse(X(i), base, small ? 7 : 12, small ? 2.6 : 4.4, 0, 0, TAU); fig.stroke({ color: 'red', width: 1.2, alpha: 0.5 }); c.stroke();
      }
      fig.label('ord', (x0 + x1) / 2, base + (small ? 33 : 47), { color: 'blue', size: small ? 11.5 : 15 });

      // the wall, a slab with a lit edge
      var wt = small ? 8 : 18, dep = small ? 6 : 14, wt0 = top - 6, L = wx - wt / 2, R = wx + wt / 2, up = dep * 0.7;
      c.fillStyle = fig.color('violet', 0.1); c.fillRect(wx - wt * 1.6, wt0, wt * 3.2, base - wt0);
      g = c.createLinearGradient(L, 0, R, 0); g.addColorStop(0, fig.color('violet', 0.95)); g.addColorStop(1, fig.color('violet', 0.55));
      c.fillStyle = g; c.fillRect(L, wt0, wt, base - wt0);
      c.beginPath(); c.moveTo(R, wt0); c.lineTo(R + dep, wt0 - up); c.lineTo(R + dep, base - up); c.lineTo(R, base); c.closePath(); c.fillStyle = fig.color('violet', 0.34); c.fill();
      c.beginPath(); c.moveTo(L, wt0); c.lineTo(R, wt0); c.lineTo(R + dep, wt0 - up); c.lineTo(L + dep, wt0 - up); c.closePath(); c.fillStyle = fig.color('violet', 0.6); c.fill();

      // the Heegner point: lit above the floor, or a hollow ring on it
      var x = X(px.to(a).value), y = base - lift * z, r = small ? 7 : 11, q = 1 - z;
      if (z > 0.03) {
        g = c.createLinearGradient(0, y, 0, base); g.addColorStop(0, fig.color('gold', 0.42 * z)); g.addColorStop(1, fig.color('gold', 0.02));
        c.beginPath(); c.moveTo(x - 2, y); c.lineTo(x + 2, y); c.lineTo(x + cw * 0.3, base - 1); c.lineTo(x - cw * 0.3, base - 1); c.closePath(); c.fillStyle = g; c.fill();
        g = c.createRadialGradient(x, y, r * 0.5, x, y, r * 3.4); g.addColorStop(0, fig.color('gold', 0.5 * z)); g.addColorStop(1, fig.color('gold', 0));
        c.beginPath(); c.arc(x, y, r * 3.4, 0, TAU); c.fillStyle = g; c.fill();
        fig.circle(x, y, r, { fill: 'gold', alpha: 0.25 + 0.75 * z, ring: 'stage', ringWidth: 2 });
      }
      if (q > 0.02) { fig.circle(x, y, r + 9 * q, { fill: 'red', alpha: 0.14 * q }); fig.circle(x, y, r, { fill: 'stage', alpha: q, ring: 'red', ringWidth: 0.2 + 2.6 * q }); }
      if (z > 0.9) {
        var val = a === 1 ? '0.102223' : '> 0', half = fig.measure(val, small ? 12 : 15, 600) / 2, ty = y + r + (small ? 13 : 20);
        fig.label('yK', x - r - 4, y, { anchor: 'e', color: 'gold', size: small ? 12.5 : 17 });
        fig.text(val, Math.min(x, L - half - 4), ty, { color: 'gold', size: small ? 12 : 15, weight: 600, align: 'center', baseline: 'middle' });
        if (a === 1 && !small) fig.label('ex', R + dep + 14, y, { anchor: 'w', color: 'muted', size: 14 });
      } else if (z < 0.1) {
        var tw = fig.measure('torsion', small ? 12 : 13, 600) / 2, tx = x;
        if (a === 1) tx = Math.min(tx, L - tw - 4);
        if (a === 2) tx = Math.max(tx, R + dep + tw + 4);
        fig.text('torsion', Math.min(tx, w - tw - 3), y - r - (small ? 13 : 20), { color: 'red', size: small ? 12 : 13, weight: 600, align: 'center', baseline: 'middle' });
      }
    };
  }
});
