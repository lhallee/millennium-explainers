/* The conjecture in dimensions 1 to 13, topological over smooth, filled in as the years pass. Above the two rows stands the
   number of smooth structures on the sphere, on a logarithmic scale, with an arrow where it is infinite. */
Kit.register('pc3-dimension-ledger', {
  tex: { n: 'n', inf: '\\infty', S: 'S^n', theta: '\\abs{\\Theta_n}' },
  init: function (fig) {
    var N = 13, NOW = 2026, COUNT = [0, 1, 1, 1, Infinity, 1, 1, 28, 2, 8, 6, 992, 1, 3];
    /* For each dimension: the year and the source of each answer, and the year from which the count is known. */
    var FACT = [null];
    for (var n = 1; n <= N; n++) {
      FACT.push({
        top: n < 3 ? { year: 0, by: 'classical' } : n === 3 ? { year: 2003, by: 'Perelman' } : n === 4 ? { year: 1982, by: 'Freedman' } : { year: 1961, by: 'Smale' },
        smooth: n < 3 ? { year: 0, by: 'classical', ok: true } : n === 3 ? { year: 2003, by: 'Perelman', ok: true } : n === 4 ? { year: 2026, by: 'OpenAI, family 381', ok: false }
          : n === 7 ? { year: 1956, by: 'Milnor', ok: false } : { year: 1963, by: 'Kervaire and Milnor', ok: COUNT[n] === 1 },
        counted: n < 3 ? 0 : n === 3 ? 2003 : n === 4 ? 2026 : 1963
      });
    }
    var T = fig.player({ label: 'Year', min: 1900, max: NOW, duration: 9, autoplay: false, value: 1, reduced: 1, format: function (y) { return String(Math.round(y)); } });
    var D = fig.slider({ label: 'Dimension', tex: 'n', min: 1, max: N, step: 1, value: 4 });
    var P = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), geo = { x0: 0, pitch: 1 };
    function column(x) { var k = Math.floor((x - geo.x0) / geo.pitch) + 1; return k >= 1 && k <= N ? k : 0; }
    var probe = fig.probe({ plane: P, crosshair: false, marker: false, pick: function (x) { var k = column(P.X(x)); if (k) D.set(k); } });
    var pop = [], bar = [];
    for (n = 0; n <= N; n++) { pop.push([fig.follow(1, { tau: 0.12 }), fig.follow(1, { tau: 0.12 })]); bar.push(fig.follow(1, { tau: 0.2 })); }
    var glide = fig.follow(4, { tau: 0.09 });

    function mark(x, y, r, ok, alpha) {
      var ctx = fig.ctx;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      fig.stroke({ color: ok ? 'teal' : 'red', width: Math.max(2.2, r * 0.3), alpha: alpha }); ctx.beginPath();
      if (ok) { ctx.moveTo(x - r * 0.85, y + r * 0.05); ctx.lineTo(x - r * 0.2, y + r * 0.68); ctx.lineTo(x + r * 0.9, y - r * 0.65); }
      else { ctx.moveTo(x - r * 0.7, y - r * 0.7); ctx.lineTo(x + r * 0.7, y + r * 0.7); ctx.moveTo(x + r * 0.7, y - r * 0.7); ctx.lineTo(x - r * 0.7, y + r * 0.7); }
      ctx.stroke(); ctx.lineCap = 'butt';
    }
    function cell(x, y, w, h, fact, ok, shown) {
      var ctx = fig.ctx, s = 0.75 + 0.25 * shown;
      ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 6);
      fig.stroke({ color: 'muted', width: 1, alpha: 0.5 * (1 - shown), dash: [3, 3] }); ctx.stroke(); ctx.setLineDash([]);
      if (shown < 0.98) fig.text('?', x, y, { size: 13, weight: 500, color: 'muted', align: 'center', baseline: 'middle', alpha: 0.8 * (1 - shown) });
      if (shown < 0.02) return;
      ctx.beginPath(); ctx.roundRect(x - w * s / 2, y - h * s / 2, w * s, h * s, 6);
      ctx.fillStyle = fig.color(ok ? 'teal' : 'red', (ok ? 0.17 : 0.24) * shown); ctx.fill();
      fig.stroke({ color: ok ? 'teal' : 'red', width: 1.3, alpha: 0.75 * shown }); ctx.stroke();
      mark(x, y, Math.min(w, h) * 0.27 * s, ok, shown);
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 640, year = Math.round(T.mapped), sel = D.value, k, f;
      var x0 = narrow ? 8 : 118, pitch = (w - x0 - (narrow ? 8 : 20)) / N, X = function (i) { return x0 + (i - 0.5) * pitch; };
      geo.x0 = x0; geo.pitch = pitch;
      var ch = narrow ? 25 : 46, cw = pitch - (narrow ? 4 : 10), base = narrow ? 82 : 0.375 * h, roof = narrow ? 23 : 36;
      var yn = base + (narrow ? 11 : 17), y1 = narrow ? yn + 35 : yn + 41, y2 = narrow ? y1 + 41 : y1 + ch + 8;
      var over = probe.active ? column(P.X(probe.x)) : 0;

      /* The chosen column, and the one under the pointer. */
      var gx = X(glide.to(sel).value), low = y2 + ch / 2 + 6;
      if (over && over !== sel) { ctx.beginPath(); ctx.roundRect(X(over) - pitch / 2, roof - 14, pitch, low - roof + 14, 8); ctx.fillStyle = fig.color('muted', 0.1); ctx.fill(); }
      ctx.beginPath(); ctx.roundRect(gx - pitch / 2, narrow ? 3 : 8, pitch, low - (narrow ? 3 : 8), 8);
      ctx.fillStyle = fig.color('gold', 0.09); ctx.fill(); fig.stroke({ color: 'gold', width: 2.2 }); ctx.stroke();

      /* The number of smooth structures. */
      fig.line(x0, base, x0 + N * pitch, base, { color: 'muted', width: 1.2, alpha: 0.7 });
      var unit = (base - roof - (narrow ? 12 : 16)) / 3.45;                 // one decade
      for (k = 1; k <= N; k++) {
        f = FACT[k];
        var up = bar[k].to(year >= f.counted ? 1 : 0).value, c = COUNT[k], many = c > 1, bw = Math.min(narrow ? 15 : 34, cw), x = X(k), col = many ? 'red' : 'teal';
        if (up < 0.02) continue;
        if (c === Infinity) {
          var tip = base - (base - roof) * up, neck = Math.min(base, tip + bw * 0.6), g = ctx.createLinearGradient(0, base, 0, tip);
          g.addColorStop(0, fig.color('red', 0.3)); g.addColorStop(1, fig.color('red', 0.95)); ctx.fillStyle = g;
          ctx.beginPath(); ctx.moveTo(x - bw * 0.36, base); ctx.lineTo(x - bw * 0.36, neck); ctx.lineTo(x - bw * 0.68, neck); ctx.lineTo(x, tip); ctx.lineTo(x + bw * 0.68, neck); ctx.lineTo(x + bw * 0.36, neck); ctx.lineTo(x + bw * 0.36, base); ctx.closePath(); ctx.fill();
          fig.label('inf', x, tip - 1, { anchor: 's', color: 'red', size: narrow ? 14 : 20, alpha: up });
          continue;
        }
        var bh = (unit * (0.18 + Math.log(c) / Math.LN10)) * up;
        ctx.beginPath(); ctx.roundRect(x - bw / 2, base - bh, bw, bh, [3, 3, 0, 0]);
        ctx.fillStyle = fig.color(col, many ? 0.55 : 0.4); ctx.fill(); fig.stroke({ color: col, width: 1.3, alpha: 0.9 }); ctx.stroke();
        fig.text(String(c), x, base - bh - (narrow ? 7 : 10), { size: narrow ? 10.5 : 13, weight: 600, color: many ? 'red' : 'teal', align: 'center', baseline: 'middle', alpha: up });
      }
      for (k = 1; k <= N; k++) fig.text(String(k), X(k), yn, { size: narrow ? 11 : 13, weight: k === sel ? 700 : 500, color: k === sel ? 'gold' : 'muted', align: 'center', baseline: 'middle' });

      /* The two rows. */
      for (k = 1; k <= N; k++) {
        f = FACT[k];
        cell(X(k), y1, cw, ch, f.top, true, Kit.clamp(pop[k][0].to(year >= f.top.year ? 1 : 0).value, 0, 1));
        cell(X(k), y2, cw, ch, f.smooth, f.smooth.ok, Kit.clamp(pop[k][1].to(year >= f.smooth.year ? 1 : 0).value, 0, 1));
      }
      if (narrow) {
        fig.text('topological', x0 + 2, y1 - ch / 2 - 8, { size: 11, weight: 600, baseline: 'middle', halo: true });
        fig.text('smooth', x0 + 2, y2 - ch / 2 - 8, { size: 11, weight: 600, baseline: 'middle', halo: true });
      } else {
        fig.text('structures', x0 - 14, (roof + base) / 2 + 8, { size: 13, weight: 600, color: 'muted', align: 'right', baseline: 'middle' });
        fig.text('smooth', x0 - 14, (roof + base) / 2 - 9, { size: 13, weight: 600, color: 'muted', align: 'right', baseline: 'middle' });
        fig.label('n', x0 - 14, yn, { anchor: 'e', color: 'muted', size: 15 });
        fig.text('topological', x0 - 14, y1, { size: 13, weight: 600, align: 'right', baseline: 'middle' });
        fig.text('smooth', x0 - 14, y2, { size: 13, weight: 600, align: 'right', baseline: 'middle' });
      }

      /* The card of the chosen dimension. */
      f = FACT[sel];
      var top = low + (narrow ? 7 : 16), bot = h - (narrow ? 4 : 12), left = narrow ? 8 : x0, right = narrow ? w - 8 : x0 + N * pitch;
      ctx.beginPath(); ctx.roundRect(left, top, right - left, bot - top, 9); ctx.fillStyle = fig.color('muted', 0.08); ctx.fill();
      var openS = year < f.smooth.year, openT = year < f.top.year, c0 = COUNT[sel], known = year >= f.counted;
      var rows = [
        ['topological', openT ? null : true, openT ? 'open' : f.top.by + (f.top.year ? ', ' + f.top.year : '')],
        ['smooth', openS ? null : f.smooth.ok, openS ? 'open' : f.smooth.by + (f.smooth.year ? ', ' + f.smooth.year : '')],
        ['structures', undefined, !known ? 'not known' : c0 === Infinity ? 'infinitely many' : String(c0)]
      ];
      var lx = left + (narrow ? 58 : 118), lh = (bot - top) / 3.3, s = narrow ? 11.5 : 13;
      fig.mathText([{ tex: 'n' }, ' = ' + sel], left + (narrow ? 10 : 24), (top + bot) / 2, { size: narrow ? 14 : 22, weight: 600, color: 'gold' });
      rows.forEach(function (r, i) {
        var y = (top + bot) / 2 + (i - 1) * lh, mx = lx + (narrow ? 80 : 108), tint = r[1] === undefined ? (!known ? 'muted' : c0 > 1 ? 'red' : 'teal') : r[1] === null ? 'muted' : r[1] ? 'teal' : 'red';
        fig.text(r[0], lx, y, { size: s, color: 'muted', baseline: 'middle' });
        if (typeof r[1] === 'boolean') mark(mx, y, narrow ? 5 : 6.5, r[1], 1);
        fig.text(r[2], mx + (narrow ? 13 : 20), y, { size: s, weight: 600, color: i === 2 ? tint : r[1] === null ? 'muted' : 'fg', baseline: 'middle' });
      });
    };
  }
});
