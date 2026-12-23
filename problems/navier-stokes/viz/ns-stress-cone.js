/* Two wave families supply the stress c1 v1 + c2 v2 with c1, c2 > 0, because c1 and c2 are squares of amplitudes. Left:
   the plane of stresses, with the wedge of all supplies, the needed stress T, and the parallelogram from a two by two
   solve. Right: a top view of the annulus with two sets of crests that tilt in opposite senses; the line width is
   proportional to sqrt(c1) and sqrt(c2). A negative weight has no real amplitude, so its set turns into a dashed red
   outline. The vectors are toys. */
Kit.register('ns-stress-cone', {
  tex: { trt: 'T_{r\\theta}', trz: 'T_{rz}', T: 'T', v1: 'v_1', v2: 'v_2', c1: 'c_1', c2: 'c_2', s1: 'c_1v_1', s2: 'c_2v_2' },
  init: function (fig) {
    var fmt = Kit.fmt, TAU = 2 * Math.PI, D2R = Math.PI / 180, MIN = 10 * D2R, MAX = 170 * D2R, a1 = -22 * D2R, a2 = 68 * D2R;
    function stageH(h) { return Math.round(h * 0.56); }
    var P = fig.plane({ x: [-1.1, 2.1], y: [-1.15, 1.75], equal: true, pad: 10, box: function (w, h) { return w < 640 ? [0, 0, w, stageH(h)] : [0, 0, Math.round(w * 0.54), h]; } });
    function wrap(a) { return a - TAU * Math.round(a / TAU); }
    // The opening a2 - a1 stays between 10 and 170 degrees, whichever ray moves.
    var h1 = fig.drag({ plane: P, x: Math.cos(a1), y: Math.sin(a1), r: 6, color: 'teal', constrain: function (x, y) {
      var o = wrap(a2 - Math.atan2(y, x)); if (o < -Math.PI / 2) o = MAX;
      a1 = a2 - Kit.clamp(o, MIN, MAX); return [Math.cos(a1), Math.sin(a1)];
    } });
    var h2 = fig.drag({ plane: P, x: Math.cos(a2), y: Math.sin(a2), r: 6, color: 'teal', constrain: function (x, y) {
      var o = wrap(Math.atan2(y, x) - a1); if (o < -Math.PI / 2) o = MAX;
      a2 = a1 + Kit.clamp(o, MIN, MAX); return [Math.cos(a2), Math.sin(a2)];
    } });
    var T = fig.drag({ plane: P, x: 1.5, y: 0.2, r: 8, color: 'red', constrain: function (x, y) { return [Kit.clamp(x, -1, 2), Kit.clamp(y, -1.05, 1.65)]; } });
    var loop = fig.tween(0), looping = false, from = [1, 1];
    function solve(x, y) {
      var d = Math.sin(a2 - a1);
      return [(x * Math.sin(a2) - y * Math.cos(a2)) / d, (y * Math.cos(a1) - x * Math.sin(a1)) / d];
    }
    fig.button({ label: 'Loop', onClick: function () { from = solve(T.x, T.y); loop.set(0); loop.to(1, 6000, 'linear'); looping = true; } });
    fig.onReset = function () { looping = false; a1 = -22 * D2R; a2 = 68 * D2R; h1.set(Math.cos(a1), Math.sin(a1)); h2.set(Math.cos(a2), Math.sin(a2)); };

    function crests(cx, cy, r0, r1, tilt, phase, c) {
      var ctx = fig.ctx, n = 22, neg = c < 0, wd = Math.min(9, 4.4 * Math.sqrt(Math.abs(c)));
      if (!neg && wd < 0.15) return;
      if (neg) fig.stroke({ color: 'red', width: 1.3, dash: [4, 4], alpha: 0.9 }); else fig.stroke({ color: 'teal', width: wd, alpha: 0.72 });
      ctx.lineCap = neg ? 'butt' : 'round'; ctx.beginPath();
      for (var i = 0; i < n; i++) {
        for (var e = neg ? -1 : 0; e <= (neg ? 1 : 0); e += 2) {        // a missing wave is drawn as its two empty edges
          for (var m = 0; m <= 8; m++) {
            var f = m / 8, r = r0 + (r1 - r0) * f, a = TAU * i / n + phase + tilt * (f - 0.5) + e * 3 / r;
            ctx[m ? 'lineTo' : 'moveTo'](cx + r * Math.cos(a), cy - r * Math.sin(a));
          }
        }
      }
      ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'butt';
    }

    return function draw() {
      var w = fig.w, h = fig.h, narrow = w < 640, ctx = fig.ctx, sz = narrow ? 14 : 17;
      if (looping) {
        if (fig.activeDrag) looping = false;
        else {
          var u = loop.value, c10 = from[0], c20 = from[1], k1 = c10 + 0.25 * Math.sin(TAU * u), k2 = c20 - (c20 + 0.35) * (1 - Math.cos(TAU * u)) / 2;
          T.set(k1 * Math.cos(a1) + k2 * Math.cos(a2), k1 * Math.sin(a1) + k2 * Math.sin(a2));
          if (!loop.active) looping = false;
        }
      }
      fig.animate(true);
      var c = solve(T.x, T.y), c1 = c[0], c2 = c[1], e1 = [Math.cos(a1), Math.sin(a1)], e2 = [Math.cos(a2), Math.sin(a2)], X = function (v) { return P.X(v); }, Y = function (v) { return P.Y(v); };
      var O = [X(0), Y(0)], bad1 = c1 < 0, bad2 = c2 < 0, far = 5;

      P.grid({ xStep: 0.5, yStep: 0.5 });
      P.axes({ ticks: false });
      fig.label('trt', P.box.r - 2, O[1] + 6, { anchor: 'ne', color: 'muted', size: narrow ? 13 : 15 });
      fig.label('trz', O[0] - 6, P.box.t + 2, { anchor: 'ne', color: 'muted', size: narrow ? 13 : 15 });
      // The wedge of everything the two families can supply.
      P.clip(function () {
        var g = ctx.createRadialGradient(O[0], O[1], 0, O[0], O[1], X(2.3) - O[0]);
        g.addColorStop(0, fig.color('teal', 0.32)); g.addColorStop(1, fig.color('teal', 0.09));
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(O[0], O[1]); ctx.lineTo(X(far * e1[0]), Y(far * e1[1]));
        if (a2 - a1 > Math.PI / 2) ctx.lineTo(X(far * (e1[0] + e2[0])), Y(far * (e1[1] + e2[1])));
        ctx.lineTo(X(far * e2[0]), Y(far * e2[1])); ctx.closePath(); ctx.fill();
        fig.line(O[0], O[1], X(far * e1[0]), Y(far * e1[1]), { color: 'teal', width: 1.4, alpha: 0.65 });
        fig.line(O[0], O[1], X(far * e2[0]), Y(far * e2[1]), { color: 'teal', width: 1.4, alpha: 0.65 });
        // The parallelogram. A side with a negative weight is red and dashed.
        var A = [X(c1 * e1[0]), Y(c1 * e1[1])], B = [X(c2 * e2[0]), Y(c2 * e2[1])], Q = [X(T.x), Y(T.y)];
        ctx.fillStyle = fig.color(bad1 || bad2 ? 'red' : 'gold', 0.14); ctx.beginPath(); ctx.moveTo(O[0], O[1]); ctx.lineTo(A[0], A[1]); ctx.lineTo(Q[0], Q[1]); ctx.lineTo(B[0], B[1]); ctx.closePath(); ctx.fill();
        var s1 = bad1 ? { color: 'red', width: 2.6, dash: [6, 4] } : { color: 'gold', width: 3 }, s2 = bad2 ? { color: 'red', width: 2.6, dash: [6, 4] } : { color: 'gold', width: 3 };
        fig.line(B[0], B[1], Q[0], Q[1], { color: s1.color, width: 1.6, dash: s1.dash, alpha: 0.75 });
        fig.line(A[0], A[1], Q[0], Q[1], { color: s2.color, width: 1.6, dash: s2.dash, alpha: 0.75 });
        fig.arrow(O[0], O[1], X(e1[0]), Y(e1[1]), { color: 'teal', width: 2.4, head: 10 });
        fig.arrow(O[0], O[1], X(e2[0]), Y(e2[1]), { color: 'teal', width: 2.4, head: 10 });
        fig.line(O[0], O[1], A[0], A[1], s1); fig.line(O[0], O[1], B[0], B[1], s2);
        fig.arrow(O[0], O[1], Q[0], Q[1], { color: 'red', width: 2.6, head: 11 });
      });
      fig.circle(O[0], O[1], 3.5, { fill: 'fg' });
      // Labels outside the wedge, beside the tips.
      var px = Math.abs(X(1) - X(0)), ov = Math.max(0.15, 15 / px), o2 = Math.max(0.24, 17 / px), up = narrow ? 1 : 0;   // on a phone c1 v1 labels the opposite side
      fig.label('v1', X(e1[0] + ov * Math.sin(a1)), Y(e1[1] - ov * Math.cos(a1)), { anchor: 'c', color: 'teal', size: sz });
      fig.label('v2', X(e2[0] - ov * Math.sin(a2)), Y(e2[1] + ov * Math.cos(a2)), { anchor: 'c', color: 'teal', size: sz });
      fig.label('T', X(T.x) + 11, Y(T.y) - 9, { anchor: 'sw', color: 'red', size: sz + 1 });
      if (Math.abs(c1) > 0.3) fig.label('s1', X(c1 * e1[0] / 2 + up * c2 * e2[0] + (up ? -12 / px : 0.19) * Math.sin(a1)), Y(c1 * e1[1] / 2 + up * c2 * e2[1] - (up ? -12 / px : 0.19) * Math.cos(a1)), { anchor: 'c', color: bad1 ? 'red' : 'gold', size: sz - 3 });
      if (Math.abs(c2) > 0.3) fig.label('s2', X(c2 * e2[0] / 2 - o2 * Math.sin(a2)), Y(c2 * e2[1] / 2 + o2 * Math.cos(a2)), { anchor: 'c', color: bad2 ? 'red' : 'gold', size: sz - 3 });

      // The annulus from above.
      var l = narrow ? 0 : w * 0.54, t = narrow ? stageH(h) : 0, cx = (l + w) / 2, cy = (t + h) / 2, R = Math.min((w - l) / 2, (h - t) / 2) - (narrow ? 5 : 22), r0 = R * (narrow ? 0.52 : 0.46);
      fig.circle(cx, cy, R, { fill: fig.color('blue', 0.09) }); fig.circle(cx, cy, r0, { fill: 'stage' });
      var d = 0.09 * fig.t, i0 = r0 + 6, i1 = R - 6;
      crests(cx, cy, i0, i1, 0.62, d, c1);
      crests(cx, cy, i0, i1, -0.62, -d + 0.14, c2);
      fig.circle(cx, cy, R, { fill: false, ring: 'muted', ringWidth: 1.4 }); fig.circle(cx, cy, r0, { fill: false, ring: 'muted', ringWidth: 1.4 });
      var fs = narrow ? 11.5 : 15, dy = narrow ? 9 : 14;
      fig.mathText([{ tex: 'c1', color: bad1 ? 'red' : 'gold' }, ' = ' + fmt(c1, 2)], cx, cy - dy, { size: fs, align: 'center', color: bad1 ? 'red' : 'fg' });
      fig.mathText([{ tex: 'c2', color: bad2 ? 'red' : 'gold' }, ' = ' + fmt(c2, 2)], cx, cy + dy, { size: fs, align: 'center', color: bad2 ? 'red' : 'fg' });
    };
  }
});
