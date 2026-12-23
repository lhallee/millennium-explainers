/* What a machine has compared with its proof. Six statements in five Lean files carry 48 passed checks in total; the log
   names no check and gives no count per row, so the 6 by 8 grid of unnamed tiles is only a layout. Below the gap: two
   results in the library without a row of their own (outline), and two that stand on papers alone (hatched). */
Kit.register('bsd-check-matrix', {
  tex: {
    r0: '\\ralg=\\ran', r1: '\\#\\Sha(E/\\QQ)<\\infty', r2: '\\#\\Sha(A/k)<\\infty', r3: '\\text{BSD},\\ \\FF_q(B)', r4: '\\text{Tate},\\ \\QQ_\\ell', r5: '\\text{Tate},\\ \\ZZ_\\ell',
    s0: '\\text{RH for }E', s1: '\\corank\\Sel_{\\ell^\\infty}\\!=\\ralg', s2: '\\text{RH for }\\Sym^m', s3: '\\text{Tate},\\ \\dim>2'
  },
  init: function (fig) {
    var ROWS = [
      { file: 'BSD.lean', lines: '53-56', decl: 'WeierstrassCurve.Affine.Rat.weakBSD', what: 'Rank equality for every elliptic curve over Q' },
      { file: 'ShaFiniteness.lean', lines: '74', decl: 'WeierstrassCurve.Affine.Rat.finite_tateShafarevich', what: 'Sha is finite for every elliptic curve over Q' },
      { file: 'ShaAV.lean', lines: '126-127', decl: 'SAV.AbVar.finite_tateShafarevich', what: 'Sha is finite for abelian varieties over number fields' },
      { file: 'FunctionFieldBSD.lean', lines: '721-748', decl: 'OAI.ArithmeticGeometry.FunctionField.Comparator.birch_swinnerton_dyer', what: 'Full formula over global function fields' },
      { file: 'TateDivisorsSurface.lean', lines: '327-334', decl: 'Comparator.tate_divisors_surface', what: 'Tate for divisors, dimension at most 2, rational coefficients' },
      { file: 'TateDivisorsSurface.lean', lines: '339-346', decl: 'Comparator.tate_divisors_surface_integral', what: 'Tate for divisors, dimension at most 2, integral coefficients' },
      { lib: true, what: 'Zeros of L(E,s): proved in the library, no row of its own' },
      { lib: true, what: 'Selmer corank equals rank: proved in the library, no row of its own' },
      { what: 'Higher symmetric powers: proved in a paper only' },
      { what: 'Divisors in any dimension, finitely generated fields: paper only' }
    ];
    var sel = 0, wave = fig.tween(1), byFile = fig.follow(0, { tau: 0.2 }), glow = fig.follow(0, { tau: 0.09 });
    function flip() { wave.set(0); wave.to(1, 1000, 'linear'); }
    var view = fig.select({ label: 'View', options: [['t', 'by theorem'], ['f', 'by file']], value: 't', onInput: flip });
    fig.onReset = function () { sel = 0; flip(); };
    var P = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), ys = [], rh = 20;
    fig.probe({ plane: P, crosshair: false, marker: false, pick: function (x, y) { var py = P.Y(y); for (var i = 0; i < 10; i++) if (Math.abs(py - ys[i]) <= rh / 2 + 2) sel = i; } });
    function rr(x, y, w, h, r) { var c = fig.ctx; c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
    function hatch(x, y, w, h, col, a) {
      var c = fig.ctx; c.save(); rr(x, y, w, h, 5); c.clip(); c.beginPath();
      for (var s = x - h; s < x + w; s += 8) { c.moveTo(s, y + h); c.lineTo(s + h, y); }
      fig.stroke({ color: col, width: 1.3, alpha: a }); c.stroke(); c.restore();
    }

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, sm = w < 620, v = byFile.to(view.value === 'f' ? 1 : 0).value, W = Math.min(w - (sm ? 12 : 48), 1120), x0 = (w - W) / 2, i, j, g;
      var foot = sm ? 40 : 62, top = sm ? 5 : 16, gap = sm ? 8 : 18, step = (h - foot - top - gap) / 10;
      rh = step * (sm ? 0.84 : 0.8);
      for (i = 0; i < 10; i++) ys[i] = top + step * (i + 0.5) + (i > 5 ? gap : 0);
      // in the view by file the two rows for divisors close up inside one slab, and the other rows spread a little
      var close = v * step * 0.09; ys[4] += close; ys[5] -= close;
      var nameW = sm ? 142 : Math.max(204, Math.min(250, W * 0.25)), endW = sm ? 62 : Math.min(180, W * 0.17), tx = x0 + nameW, tw = W - nameW - endW, tp = tw / 8, tile = Math.min(tp * 0.82, sm ? 40 : 84), th = rh * 0.76, d = sm ? 2.5 : 5;
      // selection
      var sy = glow.to(sel).value, a = Math.floor(sy), yy = ys[a] + (ys[Math.min(9, a + 1)] - ys[a]) * (sy - a);
      g = c.createLinearGradient(x0, 0, x0 + W, 0); var sc = sel < 8 ? 'teal' : 'muted'; g.addColorStop(0, fig.color(sc, 0.3)); g.addColorStop(1, fig.color(sc, 0.08));
      rr(x0 - 4, yy - step / 2 + 0.5, W + 8, step - 1, 6); c.fillStyle = g; c.fill(); fig.rect(x0 - 4, yy - step / 2 + 3, 3, step - 6, { fill: sc });
      // file slabs
      if (v > 0.02) for (i = 0; i < 5; i++) {
        var ya = ys[i] - rh / 2 - 0.5, yb = (i === 4 ? ys[5] : ys[i]) + rh / 2 + 0.5;
        rr(x0 + 3, ya, W - 3, yb - ya, 6); fig.stroke({ color: i === 4 ? 'teal' : 'muted', width: i === 4 ? 2 : 1.2, alpha: v * (i === 4 ? 1 : 0.65) }); c.stroke();
      }
      for (i = 0; i < 6; i++) {
        var y = ys[i], R = ROWS[i];
        if (v < 0.98) fig.label('r' + i, x0 + 8, y, { anchor: 'w', color: 'fg', size: sm ? 12.5 : 17, alpha: 1 - v });
        if (v > 0.02 && i !== 5) {
          var fy = i === 4 ? (ys[4] + ys[5]) / 2 : y, nm = R.file, fs = sm ? 10.5 : 12.5;
          if (sm && i === 4) ['TateDivisors', 'Surface.lean'].forEach(function (part, q) { fig.text(part, x0 + 9, fy + (q ? 6.5 : -6.5), { mono: true, size: 11, baseline: 'middle', alpha: v }); });
          else fig.text(nm, x0 + 10, fy, { mono: true, size: fs, baseline: 'middle', alpha: v });
        }
        var f = Math.abs(Math.cos(Math.PI * Kit.clamp(wave.value * 1.7 - i * 0.12, 0, 1)));
        for (j = 0; j < 8; j++) {
          var cx = tx + tp * (j + 0.5), hw = tile / 2 * Math.max(0.06, f), y1 = y - th / 2 - d * 0.3;
          c.beginPath(); c.moveTo(cx - hw, y1 + th); c.lineTo(cx - hw + d, y1 + th + d * 0.7); c.lineTo(cx + hw + d, y1 + th + d * 0.7); c.lineTo(cx + hw + d, y1 + d * 0.7); c.lineTo(cx + hw, y1); c.lineTo(cx + hw, y1 + th); c.closePath(); c.fillStyle = fig.color('teal', 0.3); c.fill();
          g = c.createLinearGradient(0, y1, 0, y1 + th); g.addColorStop(0, fig.color('teal', 0.95)); g.addColorStop(1, fig.color('teal', 0.6));
          c.fillStyle = g; c.fillRect(cx - hw, y1, 2 * hw, th);
          fig.line(cx - hw + 1, y1 + 1, cx + hw - 1, y1 + 1, { color: 'stage', width: 1, alpha: 0.5 });
        }
        fig.text(R.lines, x0 + W - 6, y, { mono: true, size: sm ? 11 : 12.5, color: 'muted', align: 'right', baseline: 'middle' });
      }
      for (i = 6; i < 10; i++) {
        var lib = ROWS[i].lib, yy2 = ys[i] - th / 2, px = tx + (tp - tile) / 2, pw = tw - (tp - tile);
        fig.label('s' + (i - 6), x0 + 8, ys[i], { anchor: 'w', color: 'fg', size: sm ? 12 : 17 });
        if (lib) { rr(px, yy2, pw, th, 5); c.fillStyle = fig.color('teal', 0.09); c.fill(); fig.stroke({ color: 'teal', width: 2 }); c.stroke(); }
        else { hatch(px, yy2, pw, th, 'muted', 0.55); rr(px, yy2, pw, th, 5); fig.stroke({ color: 'muted', width: 1.3 }); c.stroke(); }
        fig.text(lib ? 'library' : 'paper', x0 + W - 6, ys[i], { size: sm ? 12 : 13, weight: 600, color: lib ? 'teal' : 'muted', align: 'right', baseline: 'middle' });
      }
      // footer: the selected row, and the total
      var S = ROWS[sel], fy0 = h - foot, right = '48 / 48', note = '6 × 8 layout is ours';
      fig.line(x0, fy0 + 3, x0 + W, fy0 + 3, { color: 'muted', width: 1, alpha: 0.4 });
      var l1 = fy0 + (sm ? 14 : 22), l2 = fy0 + (sm ? 30 : 44), room = W - (sm ? 112 : 190);
      fig.text(right, x0 + W - 6, l1, { mono: true, size: 12.5, weight: 600, color: 'teal', align: 'right', baseline: 'middle' });
      fig.text(sm ? 'layout ours' : note, x0 + W - 6, l2, { size: sm ? 11 : 12, color: 'muted', align: 'right', baseline: 'middle' });
      if (S.file) {
        var a1 = S.file + (S.lines.indexOf('-') > 0 ? ', lines ' : ', line ') + S.lines, dc = S.decl;
        if (sm) { a1 = S.file + ':' + S.lines; dc = dc.split('.').pop(); }
        else if (fig.measure(dc, 12.5, 500, true) > room) dc = dc.split('.').pop();
        if (sm) fig.text(a1, x0 + 4, l1, { mono: true, size: 11, baseline: 'middle' });
        else fig.text(S.what + '. ' + a1, x0 + 4, l1, { size: 13, weight: 600, baseline: 'middle' });
        fig.text(dc, x0 + 4, l2, { mono: true, size: sm ? 11 : 12.5, color: 'teal', baseline: 'middle' });
      } else fig.wrap(S.what, room, sm ? 12 : 13, 600).slice(0, 2).forEach(function (s, q) { fig.text(s, x0 + 4, q ? l2 : l1, { size: sm ? 12 : 13, weight: 600, baseline: 'middle' }); });
    };
  }
});
