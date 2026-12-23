/* Why the bare coupling must move with the lattice. Two windows of one physical size (side 1) refine together.
   Left, beta is fixed and the disc keeps its number of lattice steps; right, beta = 1 + 2 b0 log(1/a) and the disc
   keeps its physical size. One-loop scaling, a model: the length is proportional to a e^(beta/(2 b0)). */
Kit.register('ym-tuned-limit', {
  tex: { beta: '\\beta', xi: '\\xi', xia: '\\xi/a', a: 'a', fixed: '\\beta\\ \\text{fixed}', tuned: '\\beta\\ \\text{tuned}' },
  init: function (fig) {
    var STEPS0 = 2.5;                                 // the disc spans 2.5 steps at a = 1/4
    var B0 = 1, DIAL0 = 1, DIAL1 = 1.6;
    function twoB0(m) { return 11 * m / (24 * Math.PI * Math.PI); }
    function tunedBeta(m, a) { return B0 + twoB0(m) * Math.log(1 / a); }
    function length(m, a, beta) { return STEPS0 * a * Math.exp((beta - tunedBeta(m, 0.25)) / twoB0(m)); }
    [[2, 0.0644], [3, 0.0966]].forEach(function (c) {
      var d = tunedBeta(c[0], 1 / 32) - tunedBeta(c[0], 1 / 16);
      if (Math.abs(d - c[1]) > 6e-5) console.error('ym-tuned-limit: halving step ' + d);
      if (Math.abs(length(c[0], 1 / 64, tunedBeta(c[0], 1 / 64)) - STEPS0 / 4) > 1e-12) console.error('ym-tuned-limit: tuned length moved');
    });

    var group = fig.select({ label: 'Group', options: [['2', 'SU(2)'], ['3', 'SU(3)']], value: '2' });
    var T = fig.plane({ x: [2, 6], y: [0, 1], pad: { t: 0, r: 26, b: 0, l: 40 },
      box: function (w, h) { var half = Math.min(w / 2, 340); return [w / 2 - half, h - 42, w / 2 + half, h - 10]; } });
    var move = fig.tween(4), moving = false;
    var handle = fig.drag({ plane: T, x: 4, y: 0.72, r: 8, color: 'fg',
      constrain: function (x) {
        x = Kit.clamp(x, 2, 6);
        var n = Math.round(x);
        return [Math.abs(x - n) < 0.035 ? n : x, 0.72];
      },
      onDrag: function () { moving = false; } });
    fig.button({ label: 'Halve the spacing', onClick: function () {
      var from = handle.x, to = from > 5.99 ? 2 : Math.min(6, Math.floor(from + 1.001));
      move.set(from); moving = true; move.to(to, 800);
    } });
    fig.onReset = function () { moving = false; move.set(4); };

    /* The lattice of spacing s px centered on (cx, cy), as one path. */
    function mesh(ctx, cx, cy, half, s) {
      var n = Math.floor(half / s + 1e-6);
      ctx.beginPath();
      for (var i = -n; i <= n; i++) {
        ctx.moveTo(cx + i * s, cy - half); ctx.lineTo(cx + i * s, cy + half);
        ctx.moveTo(cx - half, cy + i * s); ctx.lineTo(cx + half, cy + i * s);
      }
    }
    function win(x, y, S, a, diam, tuned) {
      var ctx = fig.ctx, cx = x + S / 2, cy = y + S / 2, s = a * S, R = diam * S / 2;
      ctx.save();
      ctx.beginPath(); ctx.rect(x, y, S, S); ctx.clip();
      ctx.setLineDash([]);
      ctx.lineWidth = Kit.clamp(s / 14, 0.5, 1.2);
      ctx.strokeStyle = fig.color('muted', Kit.clamp(0.14 + s / 160, 0.16, 0.42));
      mesh(ctx, cx, cy, S / 2, s); ctx.stroke();
      if (s > 13) {
        ctx.fillStyle = fig.color('muted', 0.7);
        ctx.beginPath();
        var n = Math.floor(S / 2 / s);
        for (var i = -n; i <= n; i++) for (var j = -n; j <= n; j++) { ctx.moveTo(cx + i * s + 2, cy + j * s); ctx.arc(cx + i * s, cy + j * s, 2, 0, 6.2832); }
        ctx.fill();
      }
      // a soft halo, then the disc, then the part of the lattice that it covers
      var hr = R + Math.max(10, 0.28 * R), g = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, hr);
      g.addColorStop(0, fig.color('gold', 0.3)); g.addColorStop(1, fig.color('gold', 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, hr, 0, 6.2832); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832);
      ctx.fillStyle = fig.color('gold', 0.18); ctx.fill();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = fig.color('gold', Kit.clamp(0.25 + s / 60, 0.3, 0.75));
      ctx.lineWidth = Kit.clamp(s / 14, 0.6, 1.4);
      mesh(ctx, cx, cy, Math.min(S / 2, R + s), s); ctx.stroke();
      ctx.restore();
      ctx.restore();
      if (!tuned) {                                   // where the disc was at a = 1/4
        ctx.setLineDash([3, 5]); ctx.lineWidth = 1.25; ctx.strokeStyle = fig.color('muted', 0.8);
        ctx.beginPath(); ctx.arc(cx, cy, STEPS0 / 8 * S, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.lineWidth = 2.5; ctx.strokeStyle = fig.color('gold');
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke();
      fig.rect(x, y, S, S, tuned ? { color: 'teal', width: 2 } : { color: 'red', width: 1.6, dash: [6, 5] });
    }
    function dial(cx, cy, R, beta) {
      var ctx = fig.ctx, u = (beta - DIAL0) / (DIAL1 - DIAL0), ang = Math.PI * (1 + u), k;
      ctx.setLineDash([]);
      ctx.lineCap = 'round';
      ctx.lineWidth = 5; ctx.strokeStyle = fig.color('muted', 0.25);
      ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, 2 * Math.PI); ctx.stroke();
      ctx.strokeStyle = fig.color('blue');
      ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, ang); ctx.stroke();
      ctx.lineCap = 'butt';
      for (k = 0; k <= 6; k++) {
        var t = Math.PI * (1 + k / 6), c = Math.cos(t), s = Math.sin(t);
        fig.line(cx + c * (R - 9), cy + s * (R - 9), cx + c * (R - 5), cy + s * (R - 5), { color: 'muted', width: 1 });
      }
      fig.line(cx, cy, cx + Math.cos(ang) * (R - 6), cy + Math.sin(ang) * (R - 6), { color: 'fg', width: 2.2 });
      fig.circle(cx, cy, 3.5, { fill: 'fg' });
    }

    return function draw() {
      if (moving) { handle.x = move.value; if (!move.active) moving = false; }
      var m = Number(group.value), a = Math.pow(2, -handle.x), phone = fig.w < 640;
      var foot = phone ? 54 : 74, gap = phone ? 14 : 72, top = 6;
      var S = Math.floor(Math.min((fig.w - gap - 12) / 2, fig.h - top - foot - 46));
      var betas = [tunedBeta(m, 0.25), tunedBeta(m, a)];
      for (var i = 0; i < 2; i++) {
        var x = i ? fig.w / 2 + gap / 2 : fig.w / 2 - gap / 2 - S, diam = length(m, a, betas[i]);
        win(x, top, S, a, diam, i === 1);
        var R = phone ? 23 : 38, tx = x + 2 * R + (phone ? 18 : 28);
        dial(x + R + 5, top + S + (phone ? 38 : 58), R, betas[i]);
        var size = phone ? 11 : 12.5, lh = phone ? 15 : 20, ty = top + S + (phone ? 13 : 19), xr = Math.min(x + S, tx + 100);
        [['beta', Kit.fmt(betas[i], 3), 'blue'], ['xia', Kit.fmt(diam / a, 1), 'muted'], ['xi', Kit.fmt(diam, 3), 'gold']].forEach(function (r, k) {
          fig.label(r[0], tx, ty + k * lh, { id: r[0] + i, anchor: 'w', size: size + 1.5, color: r[2] });
          fig.text(r[1], xr, ty + k * lh, { size: size, mono: true, align: 'right', baseline: 'middle', color: r[2] });
        });
        fig.label(i ? 'tuned' : 'fixed', phone ? x + 6 : x + S, phone ? top + 5 : ty, { anchor: phone ? 'nw' : 'e', size: phone ? 12 : 14, color: i ? 'teal' : 'red' });
      }
      var y = T.Y(0.72);
      fig.line(T.box.l, y, T.box.r, y, { color: 'muted', width: 2, alpha: 0.6 });
      for (var k = 2; k <= 6; k++) {
        fig.line(T.X(k), y - 4, T.X(k), y + 4, { color: 'muted', width: 1.2 });
        fig.text('1/' + Math.pow(2, k), T.X(k), y + 23, { color: 'muted', size: 11.5, align: 'center' });
      }
      fig.label('a', T.box.l - 16, y, { anchor: 'e', size: 15, color: 'fg' });
    };
  }
});
