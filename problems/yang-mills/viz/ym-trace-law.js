/* The leading trace law C / (r^8 L^2), L = log(1/r), against a pure power c / r^8, after both are multiplied by r^8 (first
   view) or by r^8 L^2 (second view). The reader slides the one point where they meet. The vertical axis is logarithmic, so
   the gap between the curves is their ratio, which no choice of c and no change of view can remove. */
Kit.register('ym-trace-law', {
  tex: { L: '\\log(1/r)', trace: '\\dfrac{C}{\\log^2(1/r)}', power: 'c', climb: 'c\\,\\log^2(1/r)', small: 'r \\to 0',
    y1: 'r^8\\,\\langle\\Theta\\Theta\\rangle', y2: 'r^8\\log^2(1/r)\\,\\langle\\Theta\\Theta\\rangle', C2: 'C=9/\\pi^4', C3: 'C=24/\\pi^4' },
  init: function (fig) {
    var X0 = 2, X1 = 40, PI4 = Math.pow(Math.PI, 4), LEVEL = { su2: 9 / PI4, su3: 24 / PI4 };
    if (Math.abs(LEVEL.su2 - 0.0924) > 5e-5 || Math.abs(LEVEL.su3 - 0.2464) > 5e-5) console.error('ym-trace-law: level check failed');
    var m = fig.tween(0), lev = fig.tween(Math.log(LEVEL.su2)), meet = 9;
    var view = fig.select({ label: 'Multiply by', options: [['r8', 'r⁸'], ['log', 'r⁸ log²(1/r)']], value: 'r8',
      onInput: function (v) { m.to(v === 'log' ? 1 : 0, 850); } });
    var group = fig.select({ label: 'Group', options: [['su2', 'SU(2)'], ['su3', 'SU(3)']], value: 'su2',
      onInput: function (v) { lev.to(Math.log(LEVEL[v]), 600); } });
    var P = fig.plane({ x: [X0, X1], y: [2e-5, 0.2], yLog: true, pad: { t: 16, r: 20, b: 32, l: 58 } });
    function gold(x) { return Math.exp(lev.value) * Math.pow(x, 2 * m.value - 2); }
    function blue(x) { return Math.exp(lev.value) * Math.pow(x, 2 * m.value) / (meet * meet); }
    var h = fig.drag({ plane: P, x: meet, y: gold(meet), r: 8, color: 'blue',
      constrain: function (x, y) {           // the nearest point of the gold curve, in pixels
        var px = P.X(x), py = P.Y(Math.max(y, 1e-9)), best = meet, bd = Infinity;
        for (var u = 3; u <= 34; u += 0.05) { var dx = P.X(u) - px, dy = P.Y(gold(u)) - py, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = u; } }
        return [best, gold(best)];
      },
      onDrag: function (x) { meet = x; } });
    fig.onReset = function () { meet = 9; m.set(view.value === 'log' ? 1 : 0); lev.set(Math.log(LEVEL[group.value])); };

    /* The ratio of the two curves at x, as a double arrow between them. */
    function ratio(x, side) {
      var t = P.box.t + 2, b = P.box.b - 2, a = Kit.clamp(P.Y(gold(x)), t, b), c = Kit.clamp(P.Y(blue(x)), t, b), px = P.X(x), mid = (a + c) / 2;
      if (Math.abs(a - c) < 26) return;
      var s = a < c ? 1 : -1, q = x * x / (meet * meet);
      fig.arrow(px, mid, px, a + 5 * s, { color: 'red', width: 1.5, head: 7 });
      fig.arrow(px, mid, px, c - 5 * s, { color: 'red', width: 1.5, head: 7 });
      fig.text('×' + Kit.fmt(q > 1 ? q : 1 / q, 1), px + 8 * side, side > 0 ? Math.min(a, c) - 9 : mid, { color: 'red', size: 12.5, weight: 700, align: side > 0 ? 'left' : 'right', baseline: 'middle' });
    }

    return function draw() {
      var k = m.value, narrow = fig.w < 560;
      P.view.y0 = Math.exp(Kit.lerp(Math.log(2e-5), Math.log(1.5e-3), k)); P.view.y1 = Math.exp(Kit.lerp(Math.log(0.2), Math.log(12), k)); P.update();
      h.y = gold(meet); h.x = meet;
      P.grid({ xStep: narrow ? 10 : 5 });
      P.axes({ edge: true, xStep: narrow ? 10 : 5 });
      var b = P.box;
      P.fillBetween(gold, blue, X0, X1, { color: 'red', alpha: 0.1 });
      // the guide line starts below the axis name when it would cross it
      var mx = P.X(meet), yl = fig.labelSize(k < 0.5 ? 'y1' : 'y2', 13);
      fig.line(mx, mx < b.l + yl.w + 14 ? b.t + yl.h + 6 : b.t, mx, b.b, { color: 'muted', width: 1, dash: [3, 5], alpha: 0.7 });
      P.plot(blue, { color: 'blue', width: 2.5, dash: [9, 5] });
      P.plot(gold, { color: 'gold', width: 7, alpha: 0.18 });
      P.plot(gold, { color: 'gold', width: 3 });
      ratio(narrow ? 36 : 37.5, -1);
      ratio(narrow ? 3.4 : 3, 1);
      fig.label('L', b.r - 2, b.b - 6, { anchor: 'se', color: 'muted', size: 13 });
      if (!narrow) {
        var lw = fig.labelSize('L', 13).w;
        fig.arrow(b.r - lw - 56, b.b - 15, b.r - lw - 16, b.b - 15, { color: 'muted', width: 1.3, head: 7 });
        fig.label('small', b.r - lw - 64, b.b - 6, { anchor: 'se', color: 'muted', size: 13 });
      }
      // curve names, crossfading between the views
      var xl = narrow ? 20 : 22, sz = narrow ? 13 : 15;
      if (k < 0.99) {
        fig.label('trace', P.X(xl), P.Y(gold(xl)) + 9, { anchor: 'ne', color: 'gold', size: sz - 1, alpha: 1 - k });
        fig.label('power', P.X(xl), P.Y(blue(xl)) - 7, { anchor: 's', color: 'blue', size: sz + 2, alpha: 1 - k });
        fig.label('y1', b.l + 8, b.t + 1, { anchor: 'nw', color: 'muted', size: 13, alpha: 1 - k });
      }
      if (k > 0.01) {
        var lk = group.value === 'su2' ? 'C2' : 'C3', xg = P.X(narrow ? 16 : 24), yg = P.Y(gold(24)) + 9, ls = fig.labelSize(lk, sz);
        fig.label(lk, xg, yg, { anchor: 'nw', color: 'gold', size: sz, alpha: k });
        fig.text('= ' + Kit.fmt(LEVEL[group.value], 4), xg + ls.w + 6, yg + ls.h / 2, { color: 'gold', size: 12.5, weight: 600, baseline: 'middle', alpha: k });
        fig.label('climb', P.X(xl), P.Y(Math.min(blue(xl), P.view.y1 * 0.5)) - 9, { anchor: 'se', color: 'blue', size: sz, alpha: k });
        fig.label('y2', b.l + 8, b.t + 1, { anchor: 'nw', color: 'muted', size: 13, alpha: k });
      }
    };
  }
});
