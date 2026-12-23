/* Three singular flows on one clock s = -log(1 - t), each seen through a lens that keeps its own core the same size.
   Left, unforced Euler: packets inside packets, each generation at its own angle. Center, forced Navier-Stokes: a core
   that slowly turns slender, pulses in its annulus, and a force of bounded length. Right, unforced Navier-Stokes, given a
   certificate: a ring with nineteen lobes that returns to itself every period 0.36. The drawings are toys. */
Kit.register('ns-three-routes', {
  tex: {
    e0: '\\nu=0,\\; f\\equiv0', e1: '\\nu>0,\\; f\\not\\equiv0', e2: '\\nu>0,\\; f\\equiv0', nu: '\\nu', f: 'f', ratio: '\\lz/\\lr', S: '\\Per'
  },
  init: function (fig) {
    var TAU = 2 * Math.PI, h = 0.05, PER = 0.36, SMAX = 8, clamp = Kit.clamp, NAMES = ['Euler', 'Forced', 'Unforced'];
    var clock = fig.player({ label: 'Clock s', duration: 26, min: 0, max: SMAX, value: 3 / SMAX, reduced: 3 / SMAX, format: function (v) { return v.toFixed(2); } });
    var solo = -1, tab = 1, btn = NAMES.map(function (n, i) { return fig.button({ label: n, pressed: false, onClick: function () { tab = i; solo = solo === i ? -1 : i; } }); });
    var slim = fig.toggle({ label: 'Core slenderness', value: false });
    fig.onReset = function () { solo = -1; tab = 1; };
    var vis = [fig.follow(1), fig.follow(1), fig.follow(1)], plotF = fig.follow(0, { tau: 0.14 });
    var geo = [0, 1, 2].map(function () { return { x: 0, y: 0, w: 10, h: 10 }; });
    function inset(i) {
      return fig.plane({ x: [0, SMAX], y: [0.9, 1.6], pad: { t: 8, r: 10, b: 6, l: 30 }, box: function () { var g = geo[i], ph = g.ph; return [g.x - g.w / 2 + 12, g.y + g.h / 2 - ph, g.x + g.w / 2 - 12, g.y + g.h / 2 - 4]; } });
    }
    geo.forEach(function (g) { g.ph = 60; });
    var I1 = inset(1), I2 = inset(2);

    /* Euler: a stack of round packets. The lens zooms in, so each packet grows until its child takes over. */
    function euler(cx, cy, R, s) {
      var ctx = fig.ctx, gen = 0.95 * s + 0.35, B = 2.7, j0 = Math.floor(gen);
      for (var j = Math.max(0, j0 - 1); j <= j0 + 3; j++) {
        var r = 0.94 * R * Math.pow(B, gen - j - 0.35), a = 0.5 + 2.39996 * j, grow = clamp((r - 3) / (0.3 * R), 0, 1);
        if (r < 3) continue;
        var ca = Math.cos(a), sa = Math.sin(a), rr = Math.min(r, R), lines = 5 + (j * 3) % 4, gap = r / lines, side = gap * 0.27;
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, TAU); ctx.fillStyle = fig.color('stage', 0.9); ctx.fill(); ctx.fillStyle = fig.color('teal', 0.07); ctx.fill();
        for (var tone = 0; tone < 3; tone++) {                 // three strengths, strongest at the middle of the packet
          ctx.beginPath();
          for (var k = -lines; k <= lines; k++) {
            var d = (k + 0.5) * gap, u = Math.abs(d) / r, z = u < 0.34 ? 0 : u < 0.67 ? 1 : 2;
            if (z !== tone || Math.abs(d) + side >= rr) continue;
            var c0 = Math.sqrt(rr * rr - (d - side) * (d - side)), c1 = Math.sqrt(rr * rr - (d + side) * (d + side));
            ctx.moveTo(cx + (d - side) * ca - c0 * sa, cy + (d - side) * sa + c0 * ca); ctx.lineTo(cx + (d - side) * ca + c0 * sa, cy + (d - side) * sa - c0 * ca);
            ctx.lineTo(cx + (d + side) * ca + c1 * sa, cy + (d + side) * sa - c1 * ca); ctx.lineTo(cx + (d + side) * ca - c1 * sa, cy + (d + side) * sa + c1 * ca); ctx.closePath();
          }
          ctx.fillStyle = fig.color('teal', [0.78, 0.5, 0.26][tone] * (0.35 + 0.65 * grow)); ctx.fill();
        }
        fig.stroke({ color: 'teal', width: 1.6, alpha: 0.5 + 0.5 * grow }); ctx.beginPath(); ctx.arc(cx, cy, rr, 0, TAU); ctx.stroke();
      }
      fig.circle(cx, cy, 2.6, { fill: 'fg' });
    }

    /* Forced: a vertical core seen a little from above. Spirals run in at mid-height and leave along the axis. */
    function core(cx, cy, R, s) {
      var ctx = fig.ctx, rc = 0.2 * R, H = 0.56 * R * Math.exp(h * s), tilt = 0.3, spin = 5.2 * s, k, q, a;
      function pulses(front) {                                 // wavy arcs that rise and fade in the annulus
        for (var p = 0; p < 5; p++) {
          var life = (s * 1.1 + p / 5) % 1, amp = Math.pow(Math.sin(Math.PI * life), 2), z = (p - 2) * 0.17 * R, rad = 2.35 * rc;
          ctx.beginPath();
          for (var i = 0; i <= 36; i++) {
            var t = (front ? 0 : Math.PI) + Math.PI * i / 36, wob = amp * 0.05 * R * Math.sin(15 * t + 9 * s + p);
            ctx[i ? 'lineTo' : 'moveTo'](cx + rad * Math.cos(t), cy - z + wob + rad * tilt * Math.sin(t));
          }
          fig.stroke({ color: 'teal', width: front ? 2.4 : 1.4, alpha: (front ? 0.95 : 0.45) * (0.1 + 0.9 * amp) }); ctx.stroke();
        }
      }
      function spirals(front) {
        ctx.beginPath();
        for (k = 0; k < 6; k++) {
          var up = k % 2 ? 1 : -1, pen = false;
          for (q = 0; q <= 60; q++) {
            var u = q / 60, r = rc * (0.42 + 1.55 * Math.pow(1 - u, 3)), th = Math.PI * k / 3 + spin + 11 * Math.pow(u, 0.8), sn = Math.sin(th);
            if (sn > 0 !== front) { pen = false; continue; }
            ctx[pen ? 'lineTo' : 'moveTo'](cx + r * Math.cos(th), cy - up * H * Math.pow(u, 1.35) + r * tilt * sn); pen = true;
          }
        }
        fig.stroke({ color: 'gold', width: front ? 2 : 1.1, alpha: front ? 1 : 0.4 }); ctx.stroke();
      }
      pulses(false); spirals(false);
      var g = ctx.createLinearGradient(cx - rc, 0, cx + rc, 0);
      g.addColorStop(0, fig.color('gold', 0.05)); g.addColorStop(0.4, fig.color('gold', 0.34)); g.addColorStop(1, fig.color('gold', 0.05));
      ctx.beginPath(); ctx.ellipse(cx, cy - H, 0.55 * rc, 0.55 * rc * tilt, 0, Math.PI, 0); ctx.quadraticCurveTo(cx + 0.95 * rc, cy, cx + 0.55 * rc, cy + H);
      ctx.ellipse(cx, cy + H, 0.55 * rc, 0.55 * rc * tilt, 0, 0, Math.PI); ctx.quadraticCurveTo(cx - 0.95 * rc, cy, cx - 0.55 * rc, cy - H); ctx.fillStyle = g; ctx.fill();
      spirals(true); pulses(true);
      for (k = 0; k < 8; k++) {                                // the force: arrows whose length stays the same
        a = TAU * (k + 0.5) / 8; var x = cx + 0.76 * R * Math.cos(a), y = cy + 0.62 * R * Math.sin(a), L = 0.1 * R, tx = -Math.sin(a), ty = 0.8 * Math.cos(a);
        fig.arrow(x - L * tx, y - L * ty, x + L * tx, y + L * ty, { color: 'red', width: 2, head: 8 });
      }
    }

    /* Unforced: the lobed ring, with the rings of past periods sliding out of the lens as it zooms. */
    function lobes(cx, cy, R, r, ph, amp) {
      var ctx = fig.ctx, n = 19 * 12;
      ctx.beginPath();
      for (var i = 0; i < n; i++) { var a = TAU * i / n, rr = Math.min(R, r * (1 + amp * Math.cos(19 * a - ph))); ctx[i ? 'lineTo' : 'moveTo'](cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
      ctx.closePath();
    }
    function ring(cx, cy, R, s) {
      var ctx = fig.ctx, r = 0.56 * R, ph = TAU * s / PER, m = Math.floor(s / PER + 1e-9);
      for (var k = m; k >= Math.max(0, m - 4); k--) {
        var rk = r * Math.exp((s - k * PER) / 2);              // lengths shrink by exp(-S/2) in each period
        if (rk > 0.93 * R) break;
        lobes(cx, cy, R, rk, 0, 0.1); fig.stroke({ color: 'muted', width: 1.1, alpha: 0.75 * clamp(1 - (rk - r) / (0.4 * R), 0.12, 1) }); ctx.stroke();
      }
      ctx.save(); lobes(cx, cy, R, r, ph, 0.13); ctx.fillStyle = fig.color('stage'); ctx.fill();
      var g = ctx.createRadialGradient(cx, cy, 0.35 * r, cx, cy, 1.13 * r);
      g.addColorStop(0, fig.color('teal', 0)); g.addColorStop(0.72, fig.color('teal', 0.5)); g.addColorStop(1, fig.color('teal', 0.14));
      ctx.fillStyle = g; ctx.fill(); fig.stroke({ color: 'gold', width: 2.6 }); ctx.stroke();
      lobes(cx, cy, R, 0.62 * r, ph, 0.13); fig.stroke({ color: 'gold', width: 1.3, alpha: 0.7 }); ctx.stroke(); ctx.restore();
      // the phase of the period, as a hand on a dotted violet dial
      var d = 0.27 * r, a = TAU * (s / PER - m) - Math.PI / 2;
      fig.stroke({ color: 'violet', width: 1.6, dash: [2, 4] }); ctx.beginPath(); ctx.arc(cx, cy, d, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      fig.stroke({ color: 'violet', width: 2.6 }); ctx.beginPath(); ctx.arc(cx, cy, d, -Math.PI / 2, a); ctx.stroke();
      fig.circle(cx + d * Math.cos(a), cy + d * Math.sin(a), 3.6, { fill: 'violet', ring: 'stage', ringWidth: 1.5 });
    }

    /* A lamp has a shape for each state: lit is a filled disk with rays, dark is a hollow disk with a slash. */
    function lamp(x, y, on, color, key, word, i, alpha, small) {
      var ctx = fig.ctx, r = small ? 6 : 7;
      if (on) {
        fig.circle(x, y, r + 6, { fill: color, alpha: 0.18 }); fig.circle(x, y, r - 0.5, { fill: color });
        fig.stroke({ color: color, width: 1.5 }); ctx.beginPath();
        for (var k = 0; k < 8; k++) { var a = TAU * k / 8; ctx.moveTo(x + (r + 2.5) * Math.cos(a), y + (r + 2.5) * Math.sin(a)); ctx.lineTo(x + (r + 5) * Math.cos(a), y + (r + 5) * Math.sin(a)); }
        ctx.stroke();
      } else { fig.stroke({ color: 'muted', width: 1.4 }); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.moveTo(x - r * 0.7, y + r * 0.7); ctx.lineTo(x + r * 0.7, y - r * 0.7); ctx.stroke(); }
      fig.text(word, x, y + r + 16, { size: 11, align: 'center', color: on ? 'fg' : 'muted', weight: on ? 600 : 500 });
    }
    var LAMPS = [[0, 0, 0], [1, 1, 0], [1, 0, 1]];

    return function draw() {
      var w = fig.w, H = fig.h, narrow = w < 640, ctx = fig.ctx, s = clock.mapped, i, pf = plotF.to(slim.value ? 1 : 0).value, only = narrow ? tab : solo;
      for (i = 0; i < 3; i++) btn[i].press(only === i);
      var foot = narrow ? 46 : 54, head = narrow ? 24 : 50, cw = narrow ? w : w / 3;
      for (i = 0; i < 3; i++) {
        var g = geo[i], v = narrow ? (i === tab ? 1 : 0) : vis[i].to(solo < 0 || solo === i ? 1 : 0.13).value;
        g.x = narrow ? w / 2 : cw * (i + 0.5); g.y = (head + H - foot) / 2; g.w = cw - (narrow ? 12 : 18); g.h = H - head - foot; g.v = v; g.ph = narrow ? 48 : 74;
      }
      if (pf > 0.5) { I1.update(); I2.update(); }
      for (i = 0; i < 3; i++) {
        g = geo[i]; if (!g.v) continue;
        ctx.save(); ctx.globalAlpha = g.v;
        var room = i ? pf * g.ph : 0, R = Math.min(g.w / 2 - 6, (g.h - room) / 2 - 4), cy = g.y - room / 2, left = g.x - g.w / 2;
        ctx.beginPath(); ctx.roundRect(left, 6, g.w, H - 12, 10); ctx.fillStyle = fig.color('muted', 0.045); ctx.fill();
        // the hypothesis: a dashed frame around the third column only
        fig.stroke(i === 2 ? { color: 'red', width: 1.8, dash: [7, 5] } : { color: 'muted', width: 1, alpha: 0.4 }); ctx.stroke(); ctx.setLineDash([]);
        if (!narrow) {
          fig.text(NAMES[i], left + 14, 27, { size: 13, weight: 600 });
          if (i === 2) fig.text('needs certificate', left + 14, 44, { size: 11, color: 'red', weight: 600 });
        } else if (i === 2) fig.text('needs certificate', left + 12, 23, { size: 11, color: 'red', weight: 600 });
        fig.label('e' + i, left + g.w - 12, narrow ? 12 : 16, { anchor: 'ne', size: narrow ? 13 : 14, alpha: g.v });
        [euler, core, ring][i](g.x, cy, R, s);
        var dx = Math.min(92, g.w / 3.4), ly = H - foot + 8;
        lamp(g.x - dx, ly, LAMPS[i][0], 'blue', 'nu', 'viscosity', i, g.v, narrow); lamp(g.x, ly, LAMPS[i][1], 'red', 'f', 'force', i, g.v, narrow); lamp(g.x + dx, ly, LAMPS[i][2], 'gold', 'S', 'exact repeat', i, g.v, narrow);
        if (i && pf > 0.5) {
          var Q = i === 1 ? I1 : I2, fn = i === 1 ? function (x) { return Math.exp(h * x); } : function () { return 1; };
          Q.frame({ fill: 'stage', alpha: 0.9 });
          Q.axes({ edge: true, xTicks: [], yTicks: [[1, '1'], [1.5, '1.5']] });
          Q.plot(fn, { color: 'violet', width: 1.4, dash: [2, 4] }); Q.plot(fn, { color: 'gold', width: 2.6, from: 0, to: Math.max(0.02, s) });
          Q.point(s, fn(s), { color: 'gold', r: 4.5 });
          fig.label('ratio', Q.box.l + 8, Q.box.t - 2, { id: 'ratio' + i, anchor: 'nw', size: 13, color: 'gold', alpha: g.v });
        }
        ctx.restore();
      }
    };
  }
});
