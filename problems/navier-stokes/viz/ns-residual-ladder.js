/* Rounds of correction against a fixed loss. Left: the bound q^(h sigma_j - K_m) on log-log axes, one line per round,
   teal while it still grows and gold once it decays. Right: the ladder of rounds, with the four operations of a round as
   icons that light in turn before the line swings down. sigma_j = 1/5 + j/10 is the paper's; K_m = 1 + m is a toy. */
Kit.register('ns-residual-ladder', {
  tex: {
    xl: '\\log_{10}\\tfrac1q', yl: '\\log_{10}q^{\\,h\\sigma_j-K_m}', sig: '\\sigma_j', exp: 'h\\sigma_j-K_m', j: 'j', m: 'm', h: 'h',
    flat: 'h\\sigma_j=K_m'
  },
  init: function (fig) {
    var fmt = Kit.fmt, clamp = Kit.clamp, lerp = Kit.lerp, XM = 8, STILL = 30, RUNG = 4;
    var pos = fig.tween(0), goal = STILL;                      // rounds done, with the fraction of the round in progress
    pos.to(STILL, 5200, 'inOutQuad');                         // reduced motion jumps straight to the still
    function add(n) {
      goal = Math.min(goal + n, 2000);
      var left = goal - pos.value;
      pos.to(goal, left <= 1.001 ? 1500 * left : Math.min(4200, 1100 + 260 * left), 'linear');
    }
    fig.button({ label: 'Correct once', onClick: function () { add(1); } });
    fig.button({ label: 'Correct ten times', onClick: function () { add(10); } });
    var mS = fig.slider({ label: 'Derivatives', tex: 'm', values: [0, 1, 2, 3], value: 0, format: String });
    var hS = fig.slider({ label: 'Exaggerated', tex: 'h', min: 0.05, max: 0.5, step: 0.01, value: 0.5 });
    fig.onReset = function () { goal = 0; pos.set(0); };
    var hF = fig.follow(0.5), kF = fig.follow(1);

    function side(w) { return w < 640 ? 0 : Math.min(250, 0.27 * w); }
    var P = fig.plane({ x: [0, XM], y: [-6, 8], pad: { t: 30, r: 50, b: 34, l: 42 }, box: function (w, h) { return [0, 0, w - side(w), h]; } });
    function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }

    /* The four operations: wave, amplitude, torus, moment. */
    function icon(k, x, y, r, color, alpha, width) {
      var ctx = fig.ctx, i;
      fig.stroke({ color: color, alpha: alpha, width: width });
      ctx.beginPath();
      if (k === 0) for (i = 0; i <= 16; i++) { var u = i / 16; ctx[i ? 'lineTo' : 'moveTo'](x - r + 2 * r * u, y - 0.6 * r * Math.sin(4 * Math.PI * u)); }
      else if (k === 1) {
        ctx.moveTo(x, y - r); ctx.lineTo(x, y + r);
        ctx.moveTo(x - 0.45 * r, y - 0.5 * r); ctx.lineTo(x, y - r); ctx.lineTo(x + 0.45 * r, y - 0.5 * r);
        ctx.moveTo(x - 0.45 * r, y + 0.5 * r); ctx.lineTo(x, y + r); ctx.lineTo(x + 0.45 * r, y + 0.5 * r);
      } else if (k === 2) {
        ctx.ellipse(x, y, r, 0.66 * r, 0, 0, 2 * Math.PI);
        ctx.moveTo(x + 0.45 * r, y - 0.08 * r); ctx.ellipse(x, y - 0.08 * r, 0.45 * r, 0.24 * r, 0, 0, Math.PI);
      } else {
        for (i = 0; i <= 14; i++) { var v = -1 + i / 7; ctx[i ? 'lineTo' : 'moveTo'](x + r * v, y + 0.7 * r - 1.45 * r * Math.exp(-5 * v * v)); }
        ctx.moveTo(x - r, y + 0.7 * r); ctx.lineTo(x + r, y + 0.7 * r);
      }
      ctx.stroke();
    }

    function ladder(p, h, K, need) {
      var w = fig.w, x0 = w - side(w) + 10, x1 = w - 18, H = fig.h, mid = 0.56 * H, dy = Math.min(46, (H - 40) / 9), r = Math.min(8.5, dy * 0.2);
      var rail0 = x0 + 34, rail1 = x1 - 4, step = (rail1 - rail0) / RUNG, ctx = fig.ctx;
      var done = Math.floor(p + 1e-9), f = p - done, base = Math.max(p, 3.4), top = 18, bot = H - 14;
      var Y = function (j) { return mid - (j - base) * dy; };
      ctx.save(); ctx.beginPath(); ctx.rect(x0 - 10, top, x1 - x0 + 28, bot - top); ctx.clip();
      var yLow = Math.min(bot, Y(-0.5));
      fig.line(rail0, top, rail0, yLow, { color: 'muted', width: 1.4, alpha: 0.75 });
      fig.line(rail1, top, rail1, yLow, { color: 'muted', width: 1.4, alpha: 0.75 });
      for (var j = Math.max(0, Math.floor(base - 8)); j < base + 9; j++) {
        var y = Y(j);
        if (y < top - dy || y > bot + dy) continue;
        var fade = clamp(Math.min(y - top, bot - y) / 40, 0, 1), on = j <= done, next = j === done + 1, col = j >= need ? 'gold' : 'teal';
        fig.line(rail0, y, rail1, y, { color: on ? col : 'muted', width: on ? 2.4 : 1, alpha: (on ? 0.95 : 0.45) * fade });
        fig.text(String(j), rail0 - 8, y, { size: 11.5, weight: 600, align: 'right', baseline: 'middle', color: on ? col : 'muted', alpha: fade * (on ? 1 : 0.7) });
        if (j === 0) continue;                                 // round 0 is the state before any correction
        for (var k = 0; k < RUNG; k++) {
          var lit = on ? 1 : next ? clamp(f / 0.62 * RUNG - k, 0, 1) : 0, ix = rail0 + (k + 0.5) * step, iy = y + dy * 0.45;
          if (lit > 0 && lit < 1) fig.circle(ix, iy, r + 5, { fill: col, alpha: 0.22 * Math.sin(Math.PI * lit) + 0.06 });
          icon(k, ix, iy, r, lit > 0 ? col : 'muted', fade * (lit > 0 ? 0.35 + 0.6 * lit : 0.32), lit > 0 ? 1.7 : 1.1);
        }
      }
      var ys = Y(10 * K / h - 2);                              // where the slope is exactly zero
      if (ys > top && ys < bot) fig.line(rail0 - 26, ys, rail1 + 12, ys, { color: 'violet', width: 1.8, dash: [2, 4] });
      ctx.restore();
      var yb = Y(p);
      fig.circle(rail0, yb, 5.5, { fill: p >= need - 1e-9 ? 'gold' : 'teal', ring: 'stage', ringWidth: 2 });
      return ys;
    }

    return function draw() {
      var h = hF.to(hS.value).value, K = kF.to(1 + mS.value).value, p = pos.value, narrow = fig.w < 640;
      var zero = 10 * (1 + mS.value) / hS.value - 2, need = Math.max(0, Math.floor(zero + 1e-9) + 1);   // first j above 10 K / h - 2
      var done = Math.floor(p + 1e-9), f = p - done, swing = smooth((f - 0.62) / 0.38), ctx = fig.ctx;
      var slope = function (j) { return K - h * (0.2 + j / 10); };
      var b = P.box, y0 = P.Y(0);

      // above slope zero the bound grows, below it the bound decays
      fig.rect(b.l, b.t, b.w, y0 - b.t, { fill: 'red', alpha: 0.05 });
      fig.rect(b.l, y0, b.w, b.b - y0, { fill: 'gold', alpha: 0.07 });
      P.grid({ xStep: 2, yStep: 2 });
      P.axes({ edge: true, xStep: 2, yStep: 2 });
      fig.label('xl', b.r, b.b - 5, { anchor: 'se', size: 13, color: 'muted' });
      fig.label('yl', b.l + 4, b.t - 4, { anchor: 'sw', size: 13, color: 'muted' });
      P.hline(0, { color: 'violet', width: 2, dash: [2, 5] });

      // the fan of rounds: every tenth one stays readable, the last few fade
      var stride = 10 * Math.max(1, Math.ceil(done / 60)), used = [];
      function round(j, width, alpha) { P.segment(0, 0, XM, slope(j) * XM, { color: j >= need ? 'gold' : 'teal', width: width, alpha: alpha }); }
      function tag(j, strong) {
        var s = slope(j), x = b.r + 6, y = P.Y(s * XM), al = 'left', col = j >= need ? 'gold' : 'teal';
        if (y < b.t) { x = P.X(P.v.y1 / s); y = b.t - 8; al = 'center'; if (x < b.l + 150) return; }
        if (y > b.b) { x = P.X(P.v.y0 / s); y = b.b - 9; al = 'right'; x -= 6; }
        for (var i = 0; i < used.length; i++) if (Math.abs(used[i][0] - x) < 34 && Math.abs(used[i][1] - y) < 14) return;
        used.push([x, y]);
        fig.text(narrow && !strong ? String(j) : 'j = ' + j, x, y, { size: 11.5, weight: 600, color: col, align: al, baseline: 'middle', alpha: strong ? 1 : 0.8 });
      }
      for (var j = Math.max(0, done - 9); j < done; j++) round(j, 1, 0.12 + 0.35 * Math.pow(1 - (done - j) / 10, 2));
      for (j = 0; j < done; j += stride) round(j, 1.6, 0.55);
      if (swing > 0) round(done, 1.6, 0.5);
      var sNow = lerp(slope(done), slope(done + 1), swing), gold = (swing > 0.5 ? done + 1 : done) >= need, col = gold ? 'gold' : 'teal';
      P.segment(0, 0, XM, sNow * XM, { color: col, width: 9, alpha: 0.16 });
      P.segment(0, 0, XM, sNow * XM, { color: col, width: 3.4 });
      if (sNow > 0 && sNow * XM > P.v.y1) {                     // the bound leaves the frame: a red caret where it does
        var cx = P.X(P.v.y1 / sNow);
        ctx.beginPath(); ctx.moveTo(cx - 6, b.t + 9); ctx.lineTo(cx, b.t + 1); ctx.lineTo(cx + 6, b.t + 9); ctx.fillStyle = fig.color('red'); ctx.fill();
      }
      fig.circle(P.X(0), y0, 4, { fill: 'fg', ring: 'stage' });
      tag(done, true);
      for (j = 0; j < done; j += stride) tag(j, false);

      if (!narrow) ladder(p, h, K, need);
      fig.occRect(b.l, b.t, 1, 1);
      fig.panel([
        [{ tex: 'j' }, fmt(done), done >= need ? 'gold' : 'teal'],
        narrow ? null : [{ tex: 'sig' }, fmt(0.2 + done / 10, 1)],
        [{ tex: 'exp' }, fmt.signed(hS.value * (0.2 + done / 10) - 1 - mS.value, 2), done >= need ? 'gold' : 'teal'],
        ['decays from j', fmt(need), 'gold']
      ], { plane: P, at: 'sw' });
    };
  }
});
