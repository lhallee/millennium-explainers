/* A bounded sequence and its subsequences, a model: s_p = 0.5 + 0.35 cos p for boxes p = 1 to 400. The j-th pick for a
   chosen height s is the first p after the last pick with |s_p - s| < 0.3 / j, so the picks converge to s for any s in
   the range. Nothing here is data about Yang-Mills correlations. */
Kit.register('ym-volume-subsequences', {
  tex: { s: 's', s2: "s'", sp: 's_p', p: 'p', L: 'L_p' },
  init: function (fig) {
    var PMAX = 400, TOL = 0.3, S = new Float64Array(PMAX + 1), p;
    for (p = 1; p <= PMAX; p++) S[p] = 0.5 + 0.35 * Math.cos(p);
    function picks(s) { var out = []; for (var q = 1; q <= PMAX; q++) if (Math.abs(S[q] - s) < TOL / (out.length + 1)) out.push(q); return out; }
    for (var g = 17; g <= 83; g++) if (picks(g / 100).length < 12) console.error('ym-volume-subsequences: only ' + picks(g / 100).length + ' picks at ' + g / 100);

    var run = fig.player({ label: 'Boxes', min: 1, max: PMAX, scale: 'sqrt', duration: 9, value: 1, autoplay: false,
      format: function (v) { return 'p = ' + Math.round(v); } });
    var two = fig.toggle({ label: 'Compare two limits', value: true });
    var P = fig.plane({ x: [0, 408], y: [0.06, 0.94], pad: { t: 10, r: 44, b: 62, l: 40 } });
    function height(y) {
      return fig.drag({ plane: P, x: 408, y: y, r: 8, color: 'teal', constrain: function (x, v) { return [408, Kit.clamp(v, 0.17, 0.83)]; } });
    }
    var A = height(0.72), B = height(0.3), cache = [{ s: NaN, list: [] }, { s: NaN, list: [] }];
    function chosen(n, s) { var c = cache[n]; if (c.s !== s) { c.s = s; c.list = picks(s); } return c.list; }

    /* The band s +- 0.3 / j narrows at each pick; picks are discs for the first height and squares for the second. */
    function funnel(s, list, upto, square, soft) {
      var ctx = fig.ctx, b = P.box, i, j, x, n = 0;
      while (n < list.length && list[n] <= upto) n++;
      var xe = P.X(upto);
      ctx.save(); ctx.beginPath(); ctx.rect(b.l, b.t, b.w, b.h); ctx.clip();
      for (var side = 0; side < 2; side++) {
        ctx.beginPath();
        for (var sg = 1; sg >= -1; sg -= 2) {
          var pts = [[P.X(0), P.Y(s + sg * TOL)]];
          for (i = 0; i < n; i++) { x = P.X(list[i]); pts.push([x, P.Y(s + sg * TOL / (i + 1))], [x, P.Y(s + sg * TOL / (i + 2))]); }
          pts.push([xe, P.Y(s + sg * TOL / (n + 1))]);
          if (sg < 0 && !side) pts.reverse();
          for (j = 0; j < pts.length; j++) { if (j || (sg < 0 && !side)) ctx.lineTo(pts[j][0], pts[j][1]); else ctx.moveTo(pts[j][0], pts[j][1]); }
        }
        if (!side) { ctx.closePath(); ctx.fillStyle = fig.color('teal', soft ? 0.1 : 0.14); ctx.fill(); }
        else { ctx.lineWidth = 1; ctx.setLineDash([]); ctx.strokeStyle = fig.color('teal', 0.5); ctx.stroke(); }
      }
      ctx.restore();
      fig.line(b.l, P.Y(s), P.X(408), P.Y(s), { color: 'teal', width: 2.5, dash: square ? [8, 5] : null });
      ctx.beginPath();
      for (i = 0; i < n; i++) { x = P.X(list[i]); j = P.Y(S[list[i]]); if (i) ctx.lineTo(x, j); else ctx.moveTo(x, j); }
      ctx.lineWidth = 1.25; ctx.strokeStyle = fig.color('teal', 0.75); ctx.stroke();
      for (i = 0; i < n; i++) {
        x = P.X(list[i]); j = P.Y(S[list[i]]);
        var r = (fig.w < 640 ? 3.2 : 4.6) + (upto - list[i] < 4 && upto < PMAX ? 2.5 : 0);
        if (square) { fig.rect(x - r, j - r, 2 * r, 2 * r, { fill: 'teal' }); fig.rect(x - r, j - r, 2 * r, 2 * r, { color: 'stage', width: 1.5 }); }
        else fig.circle(x, j, r + 0.4, { fill: 'teal', ring: 'stage', ringWidth: 1.5 });
      }
      return n;
    }

    return function draw() {
      var ctx = fig.ctx, b = P.box, phone = fig.w < 640, upto = Math.round(run.mapped), q;
      B.show(two.value);
      fig.rect(b.l, P.Y(0.85), P.X(400) - b.l, P.Y(0.15) - P.Y(0.85), { fill: 'muted', alpha: 0.07 });
      fig.line(b.l, P.Y(0.85), P.X(400), P.Y(0.85), { color: 'muted', width: 1.25, alpha: 0.7 });
      fig.line(b.l, P.Y(0.15), P.X(400), P.Y(0.15), { color: 'muted', width: 1.25, alpha: 0.7 });
      // boxes not reached yet are faint
      for (var part = 0; part < 2; part++) {
        ctx.beginPath();
        var rr = phone ? 1.3 : 2;
        for (q = part ? upto + 1 : 1; q <= (part ? PMAX : upto); q++) { var x = P.X(q), y = P.Y(S[q]); ctx.moveTo(x + rr, y); ctx.arc(x, y, rr, 0, 6.2832); }
        ctx.fillStyle = fig.color('muted', part ? 0.16 : 0.55); ctx.fill();
      }
      if (two.value) funnel(B.y, chosen(1, B.y), upto, true, true);
      funnel(A.y, chosen(0, A.y), upto, false, false);
      if (upto < PMAX) fig.line(P.X(upto), b.t, P.X(upto), b.b, { color: 'fg', width: 1.25, alpha: 0.7 });

      fig.line(b.l, b.b, b.r, b.b, { color: 'muted', width: 1.2 });
      fig.line(b.l, b.b, b.l, b.t, { color: 'muted', width: 1.2 });
      [0.15, 0.5, 0.85].forEach(function (v) { fig.text(v.toFixed(2), b.l - 6, P.Y(v), { color: 'muted', size: 11, align: 'right', baseline: 'middle' }); });
      [1, 100, 200, 300, 400].forEach(function (v) {
        fig.line(P.X(v), b.b, P.X(v), b.b + 4, { color: 'muted', width: 1 });
        fig.text(String(v), P.X(v), b.b + 16, { color: 'muted', size: 11.5, align: 'center' });
        // the box itself, growing with p
        var z = (phone ? 6 : 7) + (phone ? 18 : 24) * Math.sqrt(v / PMAX), on = v <= upto, y1 = b.b + 57 - z / 2 - (phone ? 2 : 0) - (31 - z) / 2, cx = P.X(v);
        fig.rect(cx - z / 2, y1 - z / 2 + 2, z, z, { fill: 'muted', alpha: on ? 0.18 : 0.04 });
        fig.rect(cx - z / 2, y1 - z / 2 + 2, z, z, { color: 'muted', width: 1.4, alpha: on ? 1 : 0.35 });
      });
      fig.label('p', P.X(350), b.b + 12, { anchor: 'c', size: 13, color: 'muted' });
      fig.label('L', P.X(350), b.b + 40, { anchor: 'c', size: 13, color: 'muted' });
      fig.label('sp', b.l - 6, b.t + 2, { anchor: 'e', size: 13, color: 'muted' });
      fig.label('s', P.X(408), P.Y(A.y), { anchor: 'w', dx: 14, size: 16, color: 'teal' });
      if (two.value) fig.label('s2', P.X(408), P.Y(B.y), { anchor: 'w', dx: 14, size: 16, color: 'teal' });
    };
  }
});
