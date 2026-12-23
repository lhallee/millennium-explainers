/* The refined formula as a balance. The beam is also the fraction bar: four factors stand on it, the torsion square
   hangs below it, and the tilt follows the logarithm of (right side)/(left side). */
Kit.register('bsd-leading-term-ledger', {
  tex: { L: '\\frac{L^{(r)}(E,1)}{r!}', Ls: 'L^{(r)}/r!', om: '\\Omega_E', reg: '\\Reg_E', sha: '\\#\\Sha', cp: '\\prod c_p', tors: '\\#E(\\QQ)_{\\tors}^{\\,2}', r: 'r' },
  init: function (fig) {
    var fmt = Kit.fmt, TAU = 2 * Math.PI;
    var DATA = {
      11: { r: 0, L: 0.253842, v: [1.269209, 1, 1, 5, 5] }, 37: { r: 1, L: 0.306, v: [5.986917, 0.051111, 1, 1, 1] },
      389: { r: 2, L: 0.759317, v: [4.980425, 0.15246, 1, 1, 1] }, 5077: { r: 3, L: 1.73185, v: [4.151688, 0.417144, 1, 1, 1] }
    };
    var KEYS = ['om', 'reg', 'sha', 'cp', 'tors'], NAMES = ['Period', 'Regulator', 'Sha', 'Tamagawa', 'Torsion'];
    var COL = ['gold', 'gold', 'teal', 'gold', 'gold'];
    var curve = fig.select({ label: 'Conductor', options: [['11', '11 (rank 0)'], ['37', '37 (rank 1)'], ['389', '389 (rank 2)'], ['5077', '5077 (rank 3)']], value: '11' });
    var on = [true, true, true, true, true], slot = on.map(function () { return fig.tween(1); });
    var tilt = fig.follow(0, { tau: 0.16 }), openT = fig.follow(0, { tau: 0.14 });
    function flip(i) { on[i] = !on[i]; btn[i].press(on[i]); slot[i].to(on[i] ? 1 : 0, 650, 'inOutCubic'); }
    var btn = NAMES.map(function (s, i) { return fig.button({ label: s, pressed: true, onClick: function () { flip(i); } }); });
    fig.onReset = function () { for (var i = 0; i < 5; i++) { on[i] = true; btn[i].press(true); slot[i].set(1); } };
    var G = [], page = fig.plane({ x: [0, 1], y: [1, 0], pad: 0 });
    function at(x, y) {
      for (var i = 0; i < G.length; i++) if (Math.abs(x * fig.w - G[i].x) < G[i].w / 2 + 3 && Math.abs(y * fig.h - G[i].y) < G[i].h / 2 + 3) return i;
      return -1;
    }
    var pr = fig.probe({ plane: page, crosshair: false, marker: false, pick: function (x, y) { var i = at(x, y); if (i >= 0) flip(i); } });

    function glass(w, h, color, a, hot) {
      var c = fig.ctx, g = c.createLinearGradient(0, -h / 2, 0, h / 2);
      g.addColorStop(0, fig.color(color, 0.34 * a)); g.addColorStop(1, fig.color(color, 0.1 * a));
      c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, Math.min(10, w * 0.18));
      c.fillStyle = fig.color('stage', 0.9); c.fill(); c.fillStyle = g; c.fill();
      if (hot) { fig.stroke({ color: color, width: 7, alpha: 0.16 }); c.stroke(); }
      fig.stroke({ color: color, width: hot ? 2.4 : 1.6, alpha: 0.25 + 0.7 * a, dash: a < 0.5 ? [4, 3] : [] }); c.stroke(); c.setLineDash([]);
    }
    function glyph(i, x, y, s, a, d) {
      var c = fig.ctx, k, j;
      if (i === 0) {                                                            // a closed loop: the period
        c.beginPath(); c.ellipse(x, y, s * 0.95, s * 0.6, -0.25, 0, TAU);
        fig.stroke({ color: 'gold', width: 6, alpha: 0.18 * a }); c.stroke(); fig.stroke({ color: 'gold', width: 2.2, alpha: a }); c.stroke();
      } else if (i === 1) {                                                     // one cell of the lattice of points
        var q = [[-0.95, 0.55], [0.35, 0.55], [0.95, -0.55], [-0.35, -0.55]];
        c.beginPath(); for (k = 0; k < 4; k++) c.lineTo(x + q[k][0] * s, y + q[k][1] * s); c.closePath();
        c.fillStyle = fig.color('gold', 0.28 * a); c.fill(); fig.stroke({ color: 'gold', width: 1.6, alpha: a }); c.stroke();
        for (k = 0; k < 4; k++) fig.circle(x + q[k][0] * s, y + q[k][1] * s, Math.max(1.8, s * 0.13), { fill: 'gold', alpha: a });
      } else if (i === 2) {                                                     // a grid of locks with one element lit
        for (j = -1; j <= 1; j++) for (k = -1; k <= 1; k++) {
          c.beginPath(); c.roundRect(x + (k * 0.6 - 0.24) * s, y + (j * 0.6 - 0.24) * s, 0.48 * s, 0.48 * s, 2);
          if (!j && !k) { c.fillStyle = fig.color('teal', a); c.fill(); } else { fig.stroke({ color: 'teal', width: 1, alpha: 0.5 * a }); c.stroke(); }
        }
      } else {
        var n = Math.round(d.v[i]);
        for (k = 0; k < n; k++) {
          var an = -Math.PI / 2 + k * TAU / n, R = n > 1 ? 0.62 * s : 0, X = x + R * Math.cos(an), Y = y + R * Math.sin(an), z = 0.42 * s;
          if (i === 3) { c.beginPath(); c.roundRect(X - z / 2, Y - z / 2, z, z, 2); c.fillStyle = fig.color('gold', a); c.fill(); }
          else fig.circle(X, Y, z * 0.5, { fill: 'gold', alpha: a });
        }
      }
    }

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, small = w < 620, d = DATA[curve.value], i;
      var R = 1; for (i = 0; i < 5; i++) if (on[i]) R *= i === 4 ? 1 / (d.v[i] * d.v[i]) : d.v[i];
      var equal = Math.abs(R / d.L - 1) < 2e-5, th = tilt.to(equal ? 0 : 0.15 * Math.tanh(Math.log(R / d.L) / 1.6)).value;
      var op = openT.to(d.r > 1 ? 1 : 0).value;
      var B = small ? 0.47 * w : Math.min(0.44 * w, 520), cx = w / 2, cy = Math.round(h * 0.58), cs = Math.cos(th), sn = Math.sin(th);
      function X(u, v) { return cx + u * cs - v * sn; }
      function Y(u, v) { return cy + u * sn + v * cs; }
      var ch = small ? 58 : Math.min(112, h * 0.27), gap = small ? 3 : 12, u0 = small ? 0.1 * B : 0.13 * B, cw = (B - u0) / 4 - gap;

      // the stand
      var foot = h - 12, sg = c.createLinearGradient(0, cy, 0, foot);
      sg.addColorStop(0, fig.color('muted', 0.55)); sg.addColorStop(1, fig.color('muted', 0.08));
      c.beginPath(); c.moveTo(cx - 5, cy); c.lineTo(cx + 5, cy); c.lineTo(cx + 24, foot); c.lineTo(cx - 24, foot); c.closePath(); c.fillStyle = sg; c.fill();
      fig.line(cx - 46, foot, cx + 46, foot, { color: 'muted', width: 2, alpha: 0.6 });
      fig.line(cx - B, cy, cx + B, cy, { color: 'muted', width: 1, alpha: 0.35, dash: [2, 6] });         // the level the beam should reach
      c.lineCap = 'round';
      fig.line(X(-B, 0), Y(-B, 0), X(B, 0), Y(B, 0), { color: 'fg', width: 11, alpha: 0.09 });
      fig.line(X(-B, 0), Y(-B, 0), X(B, 0), Y(B, 0), { color: 'fg', width: 3.2, alpha: 0.85 });

      // the L-value
      var lw = small ? 0.62 * B : 0.46 * B, lu = -B + lw / 2 + (small ? 4 : 0.14 * B), lx = X(lu, -ch / 2 - 4), ly = Y(lu, -ch / 2 - 4);
      c.save(); c.translate(lx, ly); c.rotate(th); glass(lw, ch, 'blue', 1, true); c.restore();
      fig.label(small ? 'Ls' : 'L', lx, ly - (small ? 12 : 16), { color: 'blue', size: small ? 13 : 17 });
      fig.text(fmt(d.L, 6), lx, ly + (small ? 14 : 34), { color: 'blue', size: small ? 12.5 : 16, weight: 600, align: 'center', baseline: 'middle' });

      // the factors; one that is taken out waits above, smaller and dashed
      var hov = pr.active ? at(pr.x, pr.y) : -1;
      G.length = 0;
      for (i = 0; i < 5; i++) {
        var s = slot[i].value, tor = i === 4;
        var hh = tor ? (small ? 44 : ch * 0.68) : ch, ww = tor ? (small ? 104 : Math.max(136, 1.5 * cw)) : cw;
        var u = tor ? u0 + ww / 2 + (small ? 12 : 16) : u0 + (cw + gap) * (i + 0.5), v = tor ? hh / 2 + 5 : -hh / 2 - 4;
        var k = 0.6 + 0.4 * s, x = Kit.lerp(tor ? cx : cx + u, X(u, v), s), y = Kit.lerp(8 + 0.3 * ch, Y(u, v), s);
        G.push({ x: x, y: y, w: ww * k, h: hh * k });
        c.save(); c.translate(x, y); c.rotate(th * s); c.scale(k, k);
        glass(ww, hh, COL[i], s, hov === i);
        glyph(i, tor ? -ww * 0.34 : 0, tor ? 0 : -hh * 0.22, tor ? (small ? 11 : Math.min(hh * 0.3, ww * 0.12)) : Math.min(ww * 0.36, hh * 0.22), 0.35 + 0.65 * s, d);
        c.restore();
        if (tor) fig.label('tors', x + ww * k * 0.13, y, { color: 'gold', size: (small ? 11.5 : 15) * k, alpha: 0.4 + 0.6 * s });
        else {
          fig.label(KEYS[i], x, y + hh * k * 0.13, { color: COL[i], size: (small ? 11 : 15) * k, alpha: 0.4 + 0.6 * s });
          if (s > 0.6) fig.text(small ? fmt.sig(d.v[i]).replace('5.11×10⁻²', '0.0511') : fmt(d.v[i], d.v[i] % 1 ? 6 : 0), x, y + hh * 0.37, { color: 'fg', size: small ? 10.5 : 12.5, weight: 600, align: 'center', baseline: 'middle', alpha: (s - 0.6) / 0.4 });
        }
        if (!small && i < 3) fig.text('×', X(u0 + (cw + gap) * (i + 1), -ch / 2), Y(u0 + (cw + gap) * (i + 1), -ch / 2), { color: 'muted', size: 13, weight: 600, align: 'center', baseline: 'middle' });
      }
      var vu = small ? u0 + 64 : 0.82 * B, vv = small ? 64 : 38;
      fig.text((equal ? '= ' : '') + fmt.compact(Number(R.toPrecision(6)), 6), X(vu, vv), Y(vu, vv), { color: equal ? 'gold' : 'red', size: small ? 12 : 16, weight: 600, align: 'center', baseline: 'middle' });

      // the sign at the pivot: solid where the equality is proved, hatched where it is only observed
      var pc = !equal || op > 0.5 ? 'red' : 'teal', pr0 = small ? 13 : 22, q = pr0 * 0.55, bh = pr0 * 0.24, hatch = equal && op > 0.5, yy, m;
      fig.circle(cx, cy, pr0 + 8, { fill: pc, alpha: 0.14 });
      fig.circle(cx, cy, pr0, { fill: 'stage', ring: pc, ringWidth: 2.2 });
      for (i = -1; i <= 1; i += 2) {
        yy = cy + i * pr0 * 0.27;
        c.save(); c.beginPath(); c.rect(cx - q, yy - bh / 2, 2 * q, bh); c.fillStyle = fig.color(pc, hatch ? 0.25 : 1); c.fill();
        if (hatch) {
          c.clip(); c.beginPath(); for (m = -q - bh; m < q + bh; m += 4) { c.moveTo(cx + m, yy + bh); c.lineTo(cx + m + 2 * bh, yy - bh); }
          fig.stroke({ color: 'red', width: 1.5 }); c.stroke();
        }
        c.restore();
      }
      if (!equal) fig.line(cx - q * 0.6, cy + q, cx + q * 0.6, cy - q, { color: 'red', width: 2.4 });
      fig.mathText([{ tex: 'r' }, ' = ' + d.r], small ? 8 : 24, small ? 14 : 26, { size: 13, weight: 600, color: 'fg' });
    };
  }
});
