/* The product formula for a fraction alpha built from 2, 3, 5, 7, and 11. The left pan holds log|alpha|, the right pan a
   weight v log p for each prime of the numerator and a balloon for each prime of the denominator. The two sides are equal
   by unique factorization, so the beam swings after a change and settles level. */
Kit.register('rh2-place-balance', {
  tex: { size: '\\log|\\alpha|', places: '\\sum_p v_p(\\alpha)\\log p', eq: '\\alpha =', p2: '2', p3: '3', p5: '5', p7: '7', p11: '11' },
  init: function (fig) {
    var fmt = Kit.fmt, PR = [2, 3, 5, 7, 11], LG = PR.map(Math.log), E0 = [2, -2, 1, 0, 0], E = E0.slice(), CAP = 4;
    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), swing = fig.tween(1), amp = 0, blue = fig.follow(size(), { tau: 0.13 }), fly = fig.tween(1), gone = [], grow = [], i, down = [0, 0];
    for (i = 0; i < 5; i++) grow.push(fig.follow(E0[i], { tau: 0.13 }));
    var G = { num: 0, den: 0, l: 0, r: 0, bar: 0 };
    function size() { for (var k = 0, s = 0; k < 5; k++) s += E[k] * LG[k]; return s; }
    function count(sign) { for (var k = 0, s = 0; k < 5; k++) s += Math.max(0, sign * E[k]); return s; }
    function change(k, by) {
      var v = E[k] + by;
      if (whole.value && v < 0) return;
      if ((by > 0 && v > 0 && count(1) >= CAP) || (by < 0 && v < 0 && count(-1) >= CAP)) return;
      E[k] = v; kick(by * LG[k]);
    }
    function kick(d) { amp = Kit.clamp(0.05 * d, -0.14, 0.14); swing.set(0); swing.to(1, 1700, 'linear'); fig.redraw(); }
    var whole = fig.toggle({ label: 'Integers only', value: false, onInput: function (on) {
      if (!on) return;
      gone = [];
      for (var k = 0, up = 0; k < 5; k++) if (E[k] < 0) { gone.push([k, -E[k]]); up -= E[k] * LG[k]; E[k] = 0; }
      if (up) { fly.set(0); fly.to(1, 1100, 'inQuad'); kick(up); }
    } });
    fig.onReset = function () { E = E0.slice(); gone = []; amp = 0; };

    // chips: five in the tray, then those of the fraction, each showing its prime
    var tray = [], placed = [];
    function drop(d, x, y) {
      var inBox = x > G.l - 26 && x < G.r + 26 && y > G.num - 30 && y < G.den + 30, still = Math.hypot(x - down[0], y - down[1]) < 5;
      if (d.sign) {                                                      // a chip of the fraction: off it, or across the bar
        var across = inBox && !still && (y < G.bar) !== (d.sign > 0);
        if (!inBox || still || across) change(d.k, -d.sign);
        if (across) change(d.k, -d.sign);
      } else if (still) change(d.k, 1);
      else if (inBox) change(d.k, y < G.bar ? 1 : -1);
      fig.redraw();
    }
    function chip(k, sign) {
      var d = fig.drag({ plane: S, x: 0, y: 0, r: 13, color: 'gold',
        onStart: function (x, y) { down = [x, y]; },
        constrain: function (x, y) {
          if (fig.activeDrag) return [x, y];
          change(d.k, y < d.y || x > d.x ? 1 : -1);                      // arrow keys raise and lower the exponent
          return [d.x, d.y];
        },
        onEnd: function (x, y) { drop(d, x, y); } });
      d.k = k; d.sign = sign;
      return d;
    }
    for (i = 0; i < 5; i++) tray.push(chip(i, 0));
    for (i = 0; i < 2 * CAP; i++) { placed.push(chip(0, 1)); placed[i].show(false); }

    function drum(x, y, r, t, color, tone) {
      var ctx = fig.ctx, k = 0.28 * r;
      ctx.beginPath(); ctx.ellipse(x, y, r, k, 0, 0, Math.PI); ctx.lineTo(x - r, y - t); ctx.ellipse(x, y - t, r, k, 0, Math.PI, 0, true); ctx.closePath();
      var g = ctx.createLinearGradient(x - r, 0, x + r, 0);
      g.addColorStop(0, fig.color(color, 0.5)); g.addColorStop(0.35, fig.color(color, 0.85)); g.addColorStop(1, fig.color(color, 0.38));
      ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); ctx.ellipse(x, y - t, r, k, 0, 0, 2 * Math.PI); ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color(color, tone); ctx.fill();
      fig.stroke({ color: 'stage', width: 1, alpha: 0.7 }); ctx.stroke();
    }
    function balloon(x, y, r, y0, x0, color, alpha) {
      var ctx = fig.ctx;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0, (y + y0) / 2, x, y + 1.15 * r); fig.stroke({ color: 'muted', width: 1.25, alpha: 0.8 * alpha }); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x, y, r, 1.15 * r, 0, 0, 2 * Math.PI);
      ctx.fillStyle = fig.color('stage', alpha); ctx.fill();
      var g = ctx.createRadialGradient(x - 0.35 * r, y - 0.45 * r, 0.1 * r, x, y, 1.2 * r);
      g.addColorStop(0, fig.color(color, 0.25 * alpha)); g.addColorStop(1, fig.color(color, 0.8 * alpha));
      ctx.fillStyle = g; ctx.fill(); fig.stroke({ color: color, width: 1.75, alpha: alpha }); ctx.stroke();
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, k, j;
      S.view.x1 = w; S.view.y0 = h; S.view.y1 = 0; S.update();
      var B = blue.to(size()).value, u = swing.value, tilt = amp * Math.sin(u * 5.5 * Math.PI) * Math.pow(1 - u, 2);
      var cx = 0.5 * w, strip = narrow ? 74 : 104, py = h - strip - (narrow ? 34 : 56), arm = Math.min(0.31 * w, 1.05 * h), pr = Math.min(0.13 * w, 0.2 * h), unit = 0.5 * (py - 0.05 * h) / 7.5, lift = narrow ? 10 : 18;

      // the stand, then the beam as a bar with a lit top face
      ctx.beginPath(); ctx.ellipse(cx, h - strip - 4, 0.2 * arm + 14, 0.05 * arm + 4, 0, 0, 2 * Math.PI); ctx.fillStyle = fig.color('muted', 0.3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx, py - 4); ctx.lineTo(cx + 0.09 * arm + 5, h - strip - 5); ctx.lineTo(cx - 0.09 * arm - 5, h - strip - 5); ctx.closePath(); ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color('muted', 0.55); ctx.fill();
      var c = Math.cos(tilt), s = Math.sin(tilt), lx = cx - arm * c, ly = py - arm * s, rx = cx + arm * c, ry = py + arm * s, th = narrow ? 5 : 8;
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.lineTo(rx, ry + th); ctx.lineTo(lx, ly + th); ctx.closePath(); ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color('muted', 0.8); ctx.fill();
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.lineTo(rx + 6, ry - 6); ctx.lineTo(lx + 6, ly - 6); ctx.closePath(); ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color('muted', 0.45); ctx.fill();
      fig.circle(cx, py + th / 2, narrow ? 4 : 6, { fill: 'fg', ring: 'stage', ringWidth: 2 });
      function pan(x, y) {
        fig.line(x, y, x, y - lift, { color: 'muted', width: 4 });
        ctx.beginPath(); ctx.ellipse(x, y - lift + 4, pr, 0.28 * pr, 0, 0, 2 * Math.PI); ctx.fillStyle = fig.color('muted', 0.8); ctx.fill();
        ctx.beginPath(); ctx.ellipse(x, y - lift, pr, 0.28 * pr, 0, 0, 2 * Math.PI); ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.fillStyle = fig.color('muted', 0.28); ctx.fill(); fig.stroke({ color: 'muted', width: 1.5 }); ctx.stroke();
      }
      pan(lx, ly); pan(rx, ry);

      // left: the ordinary size, a weight when it is positive and a balloon when it is negative
      var r0 = 0.44 * pr, yl = ly - lift, yr = ry - lift, bal = Math.sqrt(unit * 0.42) * 3.1;
      if (B > 0.01) drum(lx, yl, r0, B * unit, 'blue', 0.95);
      if (B < -0.01) balloon(lx, yl - 0.32 * py, bal * Math.sqrt(-B), yl, lx, 'blue', 1);
      if (Math.abs(B) <= 0.01) { ctx.beginPath(); ctx.ellipse(lx, yl, r0, 0.28 * r0, 0, 0, 2 * Math.PI); fig.stroke({ color: 'blue', width: 1.5, dash: [4, 3] }); ctx.stroke(); ctx.setLineDash([]); }

      // right: the primes. Weights stack at the left of the pan, balloons pull at its right
      var up = 0, den = [], xw = count(-1) ? rx - 0.36 * pr : rx, sh = 0;
      for (k = 0; k < 5; k++) {
        var v = grow[k].to(E[k]).value;
        for (j = 0; j < v - 0.01; j++) { var f = Math.min(1, v - j), t = f * LG[k] * unit; drum(xw, yr - up, r0, t, 'gold', 0.95); if (t > 13) fig.text(String(PR[k]), xw, yr - up - t / 2 + 0.26 * r0, { color: 'stage', size: 12, weight: 700, align: 'center', baseline: 'middle' }); up += t; }
        for (j = 0; j < -v - 0.01; j++) den.push([k, Math.min(1, -v - j)]);
      }
      for (j = 0; j < den.length; j++) {
        k = den[j][0]; var br = bal * Math.sqrt(LG[k]) * Math.sqrt(den[j][1]), bx = rx + pr * (0.62 + 0.42 * (j % 2)) + (j > 1 ? 0.2 * pr : 0), byy = yr - py * (0.3 + 0.17 * j);
        balloon(bx, byy, br, yr, rx + 0.5 * pr, 'gold', 1);
        fig.text(String(PR[k]), bx, byy, { color: 'fg', size: 12, weight: 700, align: 'center', baseline: 'middle' });
      }
      if (fly.value < 1) for (j = 0; j < gone.length; j++) for (var q = 0; q < gone[j][1]; q++, sh++)
        balloon(rx + pr * (0.62 + 0.42 * (sh % 2)) + 14 * Math.sin(6 * fly.value + sh), yr - py * (0.3 + 0.17 * sh) - fly.value * h, bal * Math.sqrt(LG[gone[j][0]]), yr - 0.2 * py - fly.value * h, rx + 0.7 * pr, 'gold', 1 - fly.value);

      // level line
      fig.line(cx - arm - pr, py + th + 9, cx + arm + pr, py + th + 9, { color: 'muted', width: 1, dash: [3, 5], alpha: 0.6 });

      // the fraction and the tray
      var y0 = h - strip / 2, step = narrow ? 30 : 36, x0 = narrow ? 24 : 0.5 * w - 6.2 * step, num = 1, dn = 1, a = 0, b = 0, n = 0;
      fig.rect(0, h - strip + 2, w, strip - 2, { fill: 'muted', alpha: 0.07 });
      for (k = 0; k < 5; k++) {
        var dt = tray[k], held = fig.activeDrag === dt;
        fig.circle(x0 + k * step, y0, 13, { color: 'gold', fill: 'gold', alpha: 0.25 });
        if (!held) { dt.x = x0 + k * step; dt.y = y0; }
        fig.label('p' + PR[k], dt.x, dt.y, { anchor: 'c', color: 'stage', size: 13, id: 't' + k });
      }
      G.l = x0 + 5 * step + (narrow ? 34 : 70); G.r = G.l + CAP * (narrow ? 28 : 32) - 4; G.num = y0 - (narrow ? 18 : 24); G.den = y0 + (narrow ? 18 : 24); G.bar = y0;
      var mid = (G.l + G.r) / 2, na = count(1), nb = count(-1), gapx = narrow ? 28 : 32;
      fig.label('eq', G.l - 8, y0, { anchor: 'e', color: 'fg', size: narrow ? 14 : 17 });
      for (k = 0; k < 5; k++) for (j = 0; j < Math.abs(E[k]); j++) {
        var pos = E[k] > 0, pc = placed[n++], i0 = pos ? a++ : b++;
        if (pos) num *= PR[k]; else dn *= PR[k];
        if (fig.activeDrag !== pc) { pc.k = k; pc.sign = pos ? 1 : -1; pc.x = mid + (i0 - ((pos ? na : nb) - 1) / 2) * gapx; pc.y = pos ? G.num : G.den; }
        pc.show(true); fig.label('p' + PR[pc.k], pc.x, pc.y, { anchor: 'c', color: 'stage', size: 13, id: 'f' + n });
      }
      for (; n < 2 * CAP; n++) placed[n].show(false);
      if (!na) fig.text('1', mid, G.num, { color: 'muted', size: 13, weight: 600, align: 'center', baseline: 'middle' });
      if (!nb) fig.text('1', mid, G.den, { color: 'muted', size: 13, weight: 600, align: 'center', baseline: 'middle' });
      fig.line(G.l - 2, y0, G.r + 2, y0, { color: 'fg', width: 2 });
      if (!narrow) fig.text('= ' + fmt(num) + (dn > 1 ? '/' + fmt(dn) : ''), G.r + 16, y0, { color: 'fg', size: 13, weight: 600, baseline: 'middle' });

      var fs = narrow ? 12 : 15, yt = py + th + (narrow ? 12 : 16);
      fig.label('size', lx, yt, { anchor: 'n', color: 'blue', size: fs }); fig.label('places', rx, yt - (narrow ? 2 : 4), { anchor: 'n', color: 'gold', size: narrow ? 10 : 13 });
      var val = fmt(Math.abs(size()) < 1e-9 ? 0 : size(), 3);
      fig.text(val, lx, 16, { color: 'blue', size: 13, weight: 600, align: 'center', baseline: 'middle' });
      fig.text(val, rx, 16, { color: 'gold', size: 13, weight: 600, align: 'center', baseline: 'middle' });
    };
  }
});
