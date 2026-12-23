/* A cartoon of the unforced cascade. Left: nested boxes, each at the center of its parent and carrying a striped packet
   at its own angle. The view is a camera whose depth J follows the step j, so a step zooms by the fixed factor 1/RATIO
   and the child's stripes grow from nothing. Below: the times t_j = 1 - 2^-j. Right: bars on log axes, the gradient 2^j
   at time t_j and the initial cost k_j^m exp(-sqrt(k_j)) with k_j = 4^j. The bars' coordinates are log10 of the values;
   the cost axis starts at COST0. All numbers are toys. */
Kit.register('ns-parent-child', {
  tex: { grad: '2^{j}', cost: 'k_j^{m}\\,e^{-\\sqrt{k_j}}', j: 'j', tj: 't_j', T: 'T_*', m: 'm',
    b0: 'U_0', b1: 'U_1', b2: 'U_2', b3: 'U_3', b4: 'U_4', b5: 'U_5', b6: 'U_6', b7: 'U_7' },
  init: function (fig) {
    var fmt = Kit.fmt, JMAX = 7, RATIO = 0.56, N = 320, COST0 = -58, j = 3;
    var J = fig.tween(j), back, next;
    function go(k) { j = Kit.clamp(k, 0, JMAX); J.to(j, 700, 'inOutCubic'); }
    back = fig.button({ label: 'Previous', onClick: function () { go(j - 1); } });
    next = fig.button({ label: 'Next generation', onClick: function () { go(j + 1); } });
    var ms = fig.slider({ label: 'Derivatives', tex: 'm', min: 0, max: 6, step: 1, value: 2 });
    var mf = fig.follow(2, { tau: 0.12 });
    var row = fig.select({ label: 'Bars', options: [['grad', 'gradient reached'], ['cost', 'initial cost']], value: 'grad' });
    fig.onReset = function () { j = 3; J.set(3); };
    var split = function (w) { return Math.round(w * 0.5); };
    var G = fig.plane({ x: [-0.6, JMAX + 0.6], y: [0, 2.4], pad: { t: 30, r: 14, b: 22, l: 50 }, box: function (w, h) { return w < 640 ? [0, Math.round(h * 0.64), w, h] : [split(w), 0, w, Math.round(h / 2)]; } });
    var C = fig.plane({ x: [-0.6, JMAX + 0.6], y: [COST0, 9], pad: { t: 30, r: 14, b: 22, l: 50 }, box: function (w, h) { return w < 640 ? [0, Math.round(h * 0.64), w, h] : [split(w), Math.round(h / 2), w, h]; } });

    // One packet: five stripes under a smooth round envelope, tinted once per theme.
    var tile = null, tint = '';
    function packet() {
      if (tile && tint === fig.c.teal) return tile;
      tint = fig.c.teal;
      var cv = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(N, N) : document.createElement('canvas');
      cv.width = N; cv.height = N;
      var cx = cv.getContext('2d'), g = cx.createLinearGradient(0, 0, N, 0), W = 7, K = 12, i;
      for (i = 0; i <= W * K; i++) g.addColorStop(i / (W * K), fig.color('teal', 0.02 + 0.93 * Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * (i / K - W / 2)), 1.6)));
      cx.fillStyle = g; cx.fillRect(0, 0, N, N);
      var e = cx.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
      for (i = 0; i <= 10; i++) e.addColorStop(i / 10, 'rgba(0,0,0,' + Math.pow(Math.cos(Math.PI / 2 * Math.pow(i / 10, 2.2)), 1.2).toFixed(3) + ')');
      cx.globalCompositeOperation = 'destination-in'; cx.fillStyle = e; cx.fillRect(0, 0, N, N);
      tile = cv;
      return tile;
    }
    fig.onRelease = function () { tile = null; };

    function bars(P, value, color, key, floor, cam) {
      P.axes({ edge: true, xStep: 1, yTicks: P === G ? [[0, '1'], [1, '10'], [2, '100']] : [[-50, fmt.pow10(-50)], [-25, fmt.pow10(-25)], [0, '1']], size: 11 });
      if (P === C) P.hline(0, { color: 'muted', width: 1, alpha: 0.7, dash: [3, 4] });
      var bw = Math.min(34, (P.X(1) - P.X(0)) * 0.6), y0 = P.box.b;
      for (var i = 0; i <= JMAX; i++) {
        var on = Kit.clamp(cam - i + 1, 0, 1), yv = P.Y(Math.max(floor, value(i))), x = P.X(i) - bw / 2, hh = Math.max(2, y0 - yv);
        fig.rect(x, y0 - hh, bw, hh, { color: color, width: 1, dash: [3, 3], alpha: 0.5 * (1 - on) + 0.001 });
        if (on > 0.001) {
          fig.rect(x, y0 - hh * on, bw, hh * on, { fill: color, alpha: i === j ? 0.95 : 0.5 });
          fig.line(x, y0 - hh * on, x + bw, y0 - hh * on, { color: color, width: 2.4 });
        }
      }
      fig.label(key, P.box.l + 2, P.outer.t + 5, { anchor: 'nw', color: color, size: 14 });
      fig.label('j', P.box.r + 1, P.box.b - 3, { anchor: 'sw', color: 'muted', size: 12.5, id: 'j' + key });
    }

    return function draw() {
      var cam = J.value, w = fig.w, h = fig.h, narrow = w < 640, ctx = fig.ctx, i;
      row.show(narrow); back.enable(j > 0); next.enable(j < JMAX);
      var areaW = narrow ? w : split(w), areaH = narrow ? Math.round(h * 0.64) : h, tl = narrow ? 34 : 54;
      var S = Math.min(areaW - (narrow ? 24 : 40), areaH - tl - 14), cx = areaW / 2, cy = 8 + S / 2;

      // The ladder. Box i has side BASE S RATIO^(i - J): the current box fills under half of the stage.
      ctx.save(); ctx.beginPath(); ctx.rect(cx - S / 2, cy - S / 2, S, S); ctx.clip();
      var img = packet(), side, labels = [];
      for (i = 0; i <= Math.min(JMAX, Math.ceil(cam) + 1); i++) {
        side = 0.5 * S * Math.pow(RATIO, i - cam);
        var a = Kit.clamp(cam - i + 1, 0, 1), old = Kit.clamp(1.25 - 0.3 * (cam - i), 0.3, 1);
        if (side * RATIO > 3 * S) continue;                     // everything on the stage lies inside the child
        if (a > 0.001) {
          var g = ctx.createRadialGradient(cx, cy, side * 0.3, cx, cy, side * 0.54);     // clear the parent's stripes behind the child
          g.addColorStop(0, fig.color('stage', 0.96 * a)); g.addColorStop(1, fig.color('stage', 0));
          ctx.fillStyle = g; ctx.fillRect(cx - side * 0.6, cy - side * 0.6, side * 1.2, side * 1.2);
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.35 + i * 1.15); ctx.globalAlpha = a * old;
          ctx.drawImage(img, -side / 2, -side / 2, side, side);
          ctx.restore();
        }
        if (side < 1.45 * S) {
          var cur = i === j;
          fig.rect(cx - side / 2, cy - side / 2, side, side, { color: cur ? 'gold' : 'muted', width: cur ? 2.6 : 1.3, dash: a < 0.5 ? [4, 4] : [], alpha: a < 0.5 ? 0.8 : 1 });
          if (side < S * 0.98 && side > 0.2 * S) labels.push([i, side, cur]);
        }
      }
      ctx.restore();
      fig.rect(cx - S / 2, cy - S / 2, S, S, { color: 'muted', width: 1, alpha: 0.5 });
      labels.forEach(function (q) { fig.label('b' + q[0], cx - q[1] / 2 + 5, cy - q[1] / 2 + 3, { anchor: 'nw', color: q[2] ? 'gold' : 'fg', size: narrow ? 12 : 14.5 }); });

      // The time line, with the final instant at its right end.
      var x0 = cx - S / 2 + 4, x1 = cx + S / 2 - 22, ty = cy + S / 2 + (narrow ? 13 : 22), tx = function (q) { return x0 + (x1 - x0) * (1 - Math.pow(2, -q)); };
      fig.line(x0, ty, x1, ty, { color: 'muted', width: 1.4 });
      fig.line(x0, ty, tx(cam), ty, { color: 'gold', width: 3.4 });
      for (i = 0; i <= JMAX; i++) fig.line(tx(i), ty - 6, tx(i), ty + 6, { color: i <= cam + 1e-6 ? 'gold' : 'muted', width: i <= cam + 1e-6 ? 2 : 1.3 });
      fig.line(x1, ty - 10, x1, ty + 10, { color: 'red', width: 2, dash: [3, 3] });
      fig.label('T', x1 + 5, ty, { anchor: 'w', color: 'red', size: 13 });
      fig.circle(tx(cam), ty, 6, { fill: 'gold', ring: 'stage', ringWidth: 2 });
      if (!narrow) for (i = 0; i <= 3; i++) fig.text(['0', '1/2', '3/4', '7/8'][i], tx(i), ty + 21, { color: 'muted', size: 11.5, align: 'center' });

      var m = mf.to(ms.value).value, L2 = Math.log10(2), LE = Math.LOG10E;
      if (!narrow || row.value === 'grad') bars(G, function (q) { return q * L2; }, 'red', 'grad', 0, cam);
      if (!narrow || row.value === 'cost') bars(C, function (q) { return m * q * 2 * L2 - Math.pow(2, q) * LE; }, 'blue', 'cost', COST0, cam);
    };
  }
});
