/* Curves that run into the past of a flow with surgery. Space is across and time is up. In flat space an L-geodesic is
   straight in the square root of backward time, so each curve is the taut string in (x, sqrt(tau)) that stays inside the
   space. A string that comes near a scar pays a toll that grows as delta falls. The costs are schematic. */
Kit.register('pc3-surviving-curves', {
  tex: { delta: '\\delta', ell: '\\ell', half: '\\tfrac32', base: '(p, t_0)', t: 't', T1: 'T_1', T2: 'T_2', T3: 'T_3' },
  init: function (fig) {
    var lerp = Kit.lerp, clamp = Kit.clamp, TOP = 0.97, LOW = 0.05;
    var SCARS = [{ x: 0.3, y: 0.7, side: 1, name: 'T3' }, { x: -0.36, y: 0.52, side: -1, name: 'T2' }, { x: 0.5, y: 0.33, side: 1, name: 'T1' }];
    var delta = fig.slider({ label: 'Accuracy', tex: 'delta', min: 0.01, max: 0.3, scale: 'log', value: 0.08, format: function (v) { return Kit.fmt(v, 2); } });
    var lg = fig.follow(Math.log(0.08));
    var P = fig.plane({ x: [-1.08, 1.08], y: [0, 1], pad: 0, box: function (w, h) { var n = w < 640; return [n ? 20 : 48, 8, w - (n ? 86 : 0.24 * w), h - 8]; } });
    var picked = 1;
    function end(x, k) {
      return fig.drag({ plane: P, x: x, y: LOW, r: 7, color: 'gold', constrain: function (x) { return [clamp(x, -0.9, 0.9), LOW]; },
        onStart: function () { picked = k; }, onDrag: function () { picked = k; } });
    }
    var ends = [end(-0.26, 0), end(0.7, 1)], bars = [fig.follow(0.4, { tau: 0.14 }), fig.follow(3, { tau: 0.14 })];
    fig.onReset = function () { picked = 1; };

    /* The right and left edges of the space, from the top down: narrow just after a surgery, wide just before it. */
    function edge(ctx, side) {
      var X = function (x) { return P.X(x); }, Y = function (y) { return P.Y(y); };
      if (side > 0) {
        ctx.lineTo(X(0.42), Y(1));
        ctx.bezierCurveTo(X(0.52), Y(0.9), X(0.42), Y(0.76), X(0.3), Y(0.7));
        ctx.bezierCurveTo(X(0.5), Y(0.7), X(0.8), Y(0.69), X(0.78), Y(0.58));
        ctx.bezierCurveTo(X(0.77), Y(0.47), X(0.6), Y(0.39), X(0.5), Y(0.33));
        ctx.bezierCurveTo(X(0.7), Y(0.33), X(1.02), Y(0.32), X(1.02), Y(0.2));
        ctx.lineTo(X(0.98), Y(0));
      } else {
        ctx.lineTo(X(-1), Y(0));
        ctx.bezierCurveTo(X(-1.02), Y(0.18), X(-0.98), Y(0.3), X(-0.9), Y(0.4));
        ctx.bezierCurveTo(X(-0.82), Y(0.51), X(-0.56), Y(0.52), X(-0.36), Y(0.52));
        ctx.bezierCurveTo(X(-0.5), Y(0.6), X(-0.6), Y(0.82), X(-0.42), Y(1));
      }
    }
    var S = function (y) { return Math.sqrt(Math.max(0, TOP - y)); };
    /* Corners of the taut string from the base point to x = xq at the bottom. */
    function taut(xq) {
      var pts = [[0, 0], [xq, S(LOW)]];
      for (var pass = 0; pass < 3; pass++) {
        var worst = 0, at = null, slot = 0;
        SCARS.forEach(function (c) {
          var s = S(c.y), k = 1;
          while (pts[k][0 + 1] < s) k++;
          var a = pts[k - 1], b = pts[k], x = a[0] + (b[0] - a[0]) * (s - a[1]) / (b[1] - a[1]), over = c.side * (x - c.x);
          if (over > worst + 1e-9) { worst = over; at = [c.x, s]; slot = k; }
        });
        if (!at) break;
        pts.splice(slot, 0, at);
      }
      return pts;
    }
    function at(pts, s) { var k = 1; while (k < pts.length - 1 && pts[k][1] < s) k++; var a = pts[k - 1], b = pts[k]; return a[0] + (b[0] - a[0]) * (s - a[1]) / (b[1] - a[1]); }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 640, b = P.box, d = Math.exp(lg.to(Math.log(delta.value)).value);
      var reach = 0.035 + 0.22 * d, hot = [false, false, false], i;
      var hex = fig.c.stage.trim(), dark = hex[0] === '#' && parseInt(hex.slice(1, 3), 16) < 128;

      /* The space. */
      ctx.beginPath(); ctx.moveTo(P.X(-0.42), P.Y(1)); edge(ctx, 1); edge(ctx, -1); ctx.closePath();
      var g = ctx.createLinearGradient(b.l, 0, b.r, 0);
      g.addColorStop(0, fig.color('blue', dark ? 0.12 : 0.3)); g.addColorStop(0.42, fig.color('blue', dark ? 0.34 : 0.1)); g.addColorStop(1, fig.color('blue', dark ? 0.1 : 0.34));
      ctx.fillStyle = g; ctx.fill();
      ctx.save(); ctx.clip();
      for (i = 1; i < 12; i++) fig.line(b.l, P.Y(i / 12), b.r, P.Y(i / 12), { color: 'blue', width: 1, alpha: 0.16 });
      ctx.restore();
      ctx.lineJoin = 'round'; fig.stroke({ color: 'fg', width: 1.7, alpha: 0.55 });
      ctx.beginPath(); ctx.moveTo(P.X(0.42), P.Y(1)); edge(ctx, 1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(P.X(-1), P.Y(0)); edge(ctx, -1); ctx.stroke();

      /* Time runs up. */
      var tx = b.l - (narrow ? 8 : 18);
      fig.arrow(tx, b.b - 4, tx, b.t + 4, { color: 'muted', width: 1.3, head: 7 });
      fig.label('t', tx + 5, b.t + 4, { anchor: 'nw', color: 'muted', size: narrow ? 13 : 15 });

      var data = ends.map(function (e) {
        var pts = taut(e.x), touch = -1;
        SCARS.forEach(function (c, k) { if (Math.abs(at(pts, S(c.y)) - c.x) < reach) { touch = k; hot[k] = true; } });
        var base = 0.3 + 0.95 * e.x * e.x;                                     // flat space: distance squared over time
        return { pts: pts, touch: touch, cost: touch < 0 ? Math.min(base, 1.36) : 1.75 + 0.5 * base + 0.95 * Math.log(0.3 / d) };
      });

      /* The scars: the zone within a fixed multiple of h, and the seam. */
      SCARS.forEach(function (c, k) {
        var x = P.X(c.x), y = P.Y(c.y), rx = reach * (b.w / 2.16), sx = c.side;
        fig.line(b.l + (narrow ? 0 : 4), y, b.r - 4, y, { color: 'red', width: 1, alpha: 0.35, dash: [2, 5] });
        fig.circle(x, y, rx, { fill: 'red', alpha: hot[k] ? 0.32 : 0.14 });
        fig.stroke({ color: 'red', width: 1.4, alpha: hot[k] ? 1 : 0.6 }); ctx.beginPath(); ctx.arc(x, y, rx, 0, 2 * Math.PI); ctx.stroke();
        var L = narrow ? 9 : 14;
        ctx.lineCap = 'round';
        fig.line(x - sx * 2, y, x + sx * L * 1.7, y, { color: 'red', width: 4 });
        for (var j = 0; j < 3; j++) fig.line(x + sx * L * (0.25 + 0.55 * j), y - 5, x + sx * L * (0.25 + 0.55 * j), y + 5, { color: 'red', width: 1.6 });
        ctx.lineCap = 'butt';
        fig.label(c.name, sx > 0 ? b.r - 2 : b.l + 4, y - 3, { anchor: sx > 0 ? 'se' : 'sw', color: 'red', size: narrow ? 12 : 15 });
      });

      /* The curves: solid when clear, dashed when they touch a scar. */
      data.forEach(function (c, k) {
        var s1 = S(LOW), j;
        for (var pass = 0; pass < 2; pass++) {
          fig.stroke(pass ? { color: 'gold', width: k === picked ? 3.4 : 2.2, alpha: k === picked ? 1 : 0.8, dash: c.touch >= 0 ? [8, 6] : null } : { color: 'stage', width: 7, alpha: 0.8 });
          ctx.beginPath();
          for (j = 0; j <= 48; j++) { var s = s1 * j / 48; ctx[j ? 'lineTo' : 'moveTo'](P.X(at(c.pts, s)), P.Y(TOP - s * s)); }
          ctx.stroke();
        }
        ctx.setLineDash([]);
        SCARS.forEach(function (z) { var x = at(c.pts, S(z.y)); if (Math.abs(x - z.x) < reach) fig.circle(P.X(x), P.Y(z.y), 5, { fill: 'red', ring: 'stage', ringWidth: 2 }); });
      });
      fig.circle(P.X(0), P.Y(TOP), 6, { fill: 'fg', ring: 'stage', ringWidth: 2 });
      fig.label('base', P.X(0) - (narrow ? 11 : 16), P.Y(TOP) + 1, { anchor: 'e', color: 'fg', size: narrow ? 12 : 15 });

      /* The bill: one bar for each curve, against the threshold. */
      var zl = b.r + (narrow ? 16 : 0.055 * w), zr = w - (narrow ? 6 : 0.035 * w), y0 = h - 30, yt = narrow ? 24 : 34, unit = (y0 - yt) / 5.4, bw = narrow ? 17 : Math.min(46, (zr - zl) * 0.26);
      var thr = y0 - 1.5 * unit;
      fig.line(zl, y0, zr, y0, { color: 'muted', width: 1.4 });
      data.forEach(function (c, k) {
        var v = bars[k].to(c.cost).value, x = lerp(zl, zr, k ? 0.72 : 0.28), top = y0 - Math.min(v, 5.25) * unit, bad = c.touch >= 0;
        fig.rect(x - bw / 2, top, bw, y0 - top, { fill: 'violet', alpha: k === picked ? 0.85 : 0.5 });
        fig.rect(x - bw / 2, top, bw, y0 - top, { color: 'violet', width: k === picked ? 2.2 : 1.2 });
        if (v > 5.25) for (var j = 0; j < 2; j++) fig.line(x - bw / 2 - 4, top + 16 + 6 * j, x + bw / 2 + 4, top + 9 + 6 * j, { color: 'stage', width: 3 });
        fig.line(x - 10, y0 + 13, x + 10, y0 + 13, { color: 'gold', width: k === picked ? 3.4 : 2.2, dash: bad ? [6, 4] : null });
      });
      fig.line(zl - 4, thr, zr + 2, thr, { color: 'stage', width: 5, alpha: 0.7 });
      fig.line(zl - 4, thr, zr + 2, thr, { color: 'fg', width: 1.8, dash: [6, 4] });
      fig.label('half', zl - 6, thr, { anchor: 'e', color: 'fg', size: narrow ? 13 : 17 });
      fig.label('ell', (zl + zr) / 2, narrow ? 2 : 6, { anchor: 'n', color: 'violet', size: narrow ? 15 : 19 });
    };
  }
});
