/* The field with p^2 elements as a p by p grid: a + b w sits in row a and column b, with b taken between -(p-1)/2 and
   (p-1)/2, so that Frobenius a + b w -> a - b w is the half turn of each row and the column b = 0 stands still.
   Second view: the points of y^2 = x^3 - x + 1 over F_p, with the point at infinity above the grid. */
Kit.register('rh2-frobenius-points', {
  tex: { a: 'a', b: 'b', x: 'x', y: 'y', Fp: '\\FF_p', Fp2: '\\FF_{p^2}', curve: '\\#C(\\FF_p)', p1: 'p+1', z: 'z', frob: '\\Frob(z)', inf: '\\infty', fixed: '\\Frob(z)=z', w: 'w^2' },
  init: function (fig) {
    var fmt = Kit.fmt, PS = [5, 7, 11, 13], NONSQ = { 5: 2, 7: 3, 11: 2, 13: 2 }, COUNT = { 5: 8, 7: 12, 11: 10, 13: 19 }, p = 7, buttons = {}, sel = null;
    var pts = {};
    PS.forEach(function (q) {
      var list = [], x, y, sq = {};
      for (y = 0; y < q; y++) sq[y * y % q] = true;
      if (sq[NONSQ[q]]) console.error('rh2-frobenius-points: ' + NONSQ[q] + ' is a square modulo ' + q);
      for (x = 0; x < q; x++) for (y = -(q - 1) / 2; y <= (q - 1) / 2; y++) if ((((y * y - x * x * x + x - 1) % q) + q) % q === 0) list.push([x, y]);
      pts[q] = list;
      if (list.length + 1 !== COUNT[q]) console.error('rh2-frobenius-points: ' + (list.length + 1) + ' points for p = ' + q + ', expected ' + COUNT[q]);
    });
    var turn = fig.tween(0), goal = 0, view = fig.tween(0), born = fig.tween(1);
    PS.forEach(function (q) {
      buttons[q] = fig.button({ label: 'p = ' + q, pressed: q === p, onClick: function () { choose(q); born.set(0); born.to(1, 600, 'outCubic'); } });
    });
    function choose(q) { p = q; sel = null; goal = 0; turn.set(0); PS.forEach(function (r) { buttons[r].press(r === q); }); }
    var play = fig.button({ label: 'Apply Frobenius', onClick: function () { goal++; turn.to(goal, 900, 'inOutCubic'); } });
    var curve = fig.toggle({ label: 'Curve points', value: false, onInput: function (v) { view.to(v ? 1 : 0, 700); } });
    fig.onReset = function () { choose(7); view.to(0, 400); born.set(1); };

    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), G = { x: 0, y: 0, dx: 1, dy: 1, h: 3 };
    function cell(px, py) {
      var b = Math.round((px - G.x) / G.dx), a = Math.round((G.y - py) / G.dy);
      return Math.abs(b) <= G.h && a >= 0 && a < p ? [a, b] : null;
    }
    var probe = fig.probe({ plane: S, crosshair: false, marker: false, pick: function (x, y) { var c = cell(x, y); sel = c && sel && c[0] === sel[0] && c[1] === sel[1] ? null : c; } });
    function name(a, b) {
      if (!b) return String(a);
      return (a ? a + (b < 0 ? ' − ' : ' + ') : b < 0 ? '−' : '') + (Math.abs(b) > 1 ? Math.abs(b) : '') + 'w';
    }
    /* An element as a lit bead. */
    var shine = 'stage';
    function bead(x, y, r, color, alpha, glow) {
      if (glow) { fig.circle(x, y, 2.1 * r, { fill: color, alpha: 0.1 * alpha }); fig.circle(x, y, 1.5 * r, { fill: color, alpha: 0.18 * alpha }); }
      fig.circle(x, y, r, { fill: color, alpha: alpha });
      fig.circle(x - 0.3 * r, y - 0.32 * r, 0.27 * r, { fill: shine, alpha: 0.55 * alpha });
    }

    return function draw() {
      var ctx = fig.ctx, narrow = fig.w < 560, h = (p - 1) / 2, v = view.value, u = 1 - v, a, b, i;
      S.view.x1 = fig.w; S.view.y0 = fig.h; S.view.y1 = 0; S.update();
      var top = narrow ? 74 : 40, dy = (fig.h - top - 38) / p, side = narrow ? 34 : 210;
      var dx = Math.min((fig.w - side - (narrow ? 14 : 210)) / p, 2.1 * dy);
      G.dx = dx; G.dy = dy; G.h = h; G.x = narrow ? fig.w / 2 + 10 : fig.w / 2; G.y = top + (p - 0.5) * dy;
      var r = Math.min(0.27 * dy, 0.3 * dx, 12) * (0.4 + 0.6 * born.value), gx = G.x, X = function (q) { return gx + q * dx; }, Y = function (q) { return G.y - q * dy; };
      play.enable(!curve.value);
      shine = parseInt(fig.color('stage').slice(1, 3), 16) > 128 ? 'stage' : 'fg';

      // floor: faint sockets, and the band of F_p
      for (a = 0; a < p; a++) for (b = -h; b <= h; b++) fig.circle(X(b), Y(a), r + 3, { fill: 'muted', alpha: 0.1 });
      if (u > 0.01) {
        fig.rect(X(0) - 0.4 * dx, top - 2, 0.8 * dx, p * dy + 4, { fill: 'gold', alpha: 0.13 * u });
        fig.line(X(0) - 0.4 * dx, top - 2, X(0) - 0.4 * dx, top + 2 + p * dy, { color: 'gold', width: 1.5, alpha: 0.5 * u });
        fig.line(X(0) + 0.4 * dx, top - 2, X(0) + 0.4 * dx, top + 2 + p * dy, { color: 'gold', width: 1.5, alpha: 0.5 * u });
      }

      // axis numbers and names
      for (b = -h; b <= h; b++) {
        var lx = v > 0.5 ? b + h : b;
        fig.text(lx < 0 ? '−' + -lx : String(lx), X(b), top + p * dy + 16, { color: v < 0.5 && !b ? 'gold' : 'muted', size: 11.5, align: 'center', weight: v < 0.5 && !b ? 700 : 500 });
      }
      for (a = 0; a < p; a++) { var ly = v > 0.5 ? a - h : a; fig.text(ly < 0 ? '−' + -ly : String(ly), X(-h) - 0.5 * dx - 8, Y(a), { color: 'muted', size: 11.5, align: 'right', baseline: 'middle' }); }
      fig.label(v > 0.5 ? 'x' : 'b', X(h) + 0.5 * dx + 6, top + p * dy + 12, { color: 'muted', size: 14 });
      fig.label(v > 0.5 ? 'y' : 'a', X(-h) - 0.5 * dx - 14, top - 10, { color: 'muted', size: 14 });

      var hot = probe.active ? cell(probe.x, probe.y) : null;
      hot = hot || sel;
      if (u > 0.01) {
        var phase = turn.value, cs = Math.cos(Math.PI * phase), sn = Math.sin(Math.PI * phase), lift = 0.4 * dy;
        // orbits
        ctx.beginPath();
        for (a = 0; a < p; a++) for (b = 1; b <= h; b++) { ctx.moveTo(X(b), Y(a)); ctx.ellipse(gx, Y(a), b * dx, lift * b / h, 0, 0, 2 * Math.PI); }
        fig.stroke({ color: 'muted', width: 1.1, alpha: 0.3 * u }); ctx.stroke();
        if (hot && hot[1]) {
          ctx.beginPath(); ctx.ellipse(gx, Y(hot[0]), Math.abs(hot[1]) * dx, lift * Math.abs(hot[1]) / h, 0, 0, 2 * Math.PI);
          fig.stroke({ color: 'fg', width: 6, alpha: 0.12 * u }); ctx.stroke(); fig.stroke({ color: 'fg', width: 2, alpha: 0.9 * u }); ctx.stroke();
        }
        // elements: those on the far half of an orbit first, so the near half passes in front
        for (var pass = 0; pass < 2; pass++) for (a = p - 1; a >= 0; a--) for (b = -h; b <= h; b++) {
          if (!b) continue;
          var up = sn * (b > 0 ? 1 : -1);
          if ((up > 0 ? 0 : 1) !== pass) continue;
          var ex = gx + b * dx * cs, ey = Y(a) - up * lift * Math.abs(b) / h, lit = hot && hot[0] === a && Math.abs(hot[1]) === Math.abs(b), rr = r * (1 - 0.18 * up);
          if (b > 0) bead(ex, ey, rr, lit ? 'fg' : 'muted', (lit ? 1 : 0.85) * u, lit);
          else { fig.circle(ex, ey, rr, { fill: 'stage', alpha: u }); fig.circle(ex, ey, rr - 1, { fill: lit ? 'fg' : 'muted', alpha: (lit ? 0.35 : 0.22) * u });
            ctx.globalAlpha = u; fig.circle(ex, ey, rr - 1, { fill: false, ring: lit ? 'fg' : 'muted', ringWidth: 2 }); ctx.globalAlpha = 1; }
        }
        for (a = 0; a < p; a++) bead(gx, Y(a), 1.12 * r, 'gold', u, true);
      }
      if (v > 0.01) {
        fig.line(X(-h) - 0.4 * dx, Y(h), X(h) + 0.4 * dx, Y(h), { color: 'muted', width: 1, alpha: 0.5 * v, dash: [4, 4] });
        var list = pts[p];
        for (i = 0; i < list.length; i++) if (list[i][1] > 0) fig.line(X(list[i][0] - h), Y(h + list[i][1]), X(list[i][0] - h), Y(h - list[i][1]), { color: 'gold', width: 1.25, alpha: 0.35 * v });
        for (i = 0; i < list.length; i++) bead(Kit.lerp(gx, X(list[i][0] - h), v), Y(h + list[i][1]), 1.12 * r, 'gold', v, true);
        var iy = top - (narrow ? 14 : 20);
        bead(gx, iy, Math.min(r, 9), 'gold', v, true);
        fig.label('inf', gx + 18, iy, { anchor: 'w', color: 'gold', size: 16, alpha: v });
      } else fig.label('Fp', gx, top - 8, { anchor: 's', color: 'gold', size: 16 });

      // readout
      var rows = v > 0.5 ? [[{ tex: 'curve' }, fmt(pts[p].length + 1), 'gold'], [{ tex: 'p1' }, fmt(p + 1), 'blue']]
        : [['elements', fmt(p * p)], ['fixed', fmt(p), 'gold'], [{ tex: 'w' }, fmt(NONSQ[p])]];
      if (v <= 0.5 && hot && !narrow) rows.push([{ tex: 'z' }, name(hot[0], hot[1])], [{ tex: 'frob' }, name(hot[0], -hot[1]), hot[1] ? 'fg' : 'gold']);
      fig.panel(rows, { plane: S, x: narrow ? fig.w - 100 : 12, y: narrow ? 6 : 12, compact: narrow });
    };
  }
});
