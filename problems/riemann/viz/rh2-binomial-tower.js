/* The factors of C(2n, n) as a tower: one slab of thickness v_p log p for each prime p (Legendre's formula), beside a column
   of height 2n log 2. For mu > 1 the primes in (n, 2n] are laid on the tower mu - 1 more times, in red. */
Kit.register('rh2-binomial-tower', {
  tex: { n: 'n', mu: '\\mu', ceil: '2n\\log 2', size: '\\log\\tbinom{2n}{n}', theta: '\\sum_{n<p\\le 2n}\\log p', range: 'n<p\\le 2n' },
  init: function (fig) {
    var fmt = Kit.fmt, N0 = 10, n = N0, key = 0, slabs = [], theta = 0, total = 0, bright0 = 0, old = 1;
    var primes = [], q, i;
    for (q = 2; q <= 400; q++) { for (i = 0; i < primes.length && primes[i] * primes[i] <= q; i++) if (q % primes[i] === 0) break; if (i === primes.length || primes[i] * primes[i] > q) primes.push(q); }

    function build(m) {
      key = m; slabs = []; theta = 0; total = 0; bright0 = 0;
      for (var i = 0; i < primes.length && primes[i] <= 2 * m; i++) {
        var p = primes[i], v = 0, t = p;
        while (t <= 2 * m) { v += Math.floor(2 * m / t) - 2 * Math.floor(m / t); t *= p; }
        if (!v) continue;
        var s = { p: p, v: v, h: v * Math.log(p), y: total, glow: p > m };
        s.name = String(p) + (v > 1 ? fmt.sup(v) : '');
        slabs.push(s); total += s.h;
        if (s.glow) theta += s.h; else bright0 = total;
      }
    }
    build(N0);
    [[total, 12.127], [2 * N0 * Math.log(2), 13.863], [theta, 10.740]].forEach(function (c) {
      if (Math.abs(c[0] - c[1]) > 6e-4) console.error('rh2-binomial-tower: ' + c[0] + ', expected ' + c[1]);
    });

    var load = fig.tween(0), drop = fig.tween(1), pulse = fig.tween(0);
    load.to(1, 1700);
    var mu = fig.slider({ label: 'Divided', tex: 'mu', min: 1, max: 6, step: 1, value: 1, onInput: function (m) {
      if (m > old) { drop.set(0); drop.to(1, 750); }
      if (m > 1) { pulse.set(1); pulse.to(0, 1600); }
      old = m;
    } });
    var muF = fig.follow(1, { tau: 0.12 }), nF = fig.follow(Math.log(N0), { tau: 0.06 });
    function share(ln) { return 0.3 + 0.5 * (ln - Math.log(2)) / Math.log(100); }
    function squeeze(m) { return Math.max(1, 0.85 * (1 + 0.8 * (m - 1))); }

    var base = 300, H = 260, sq = 1;
    var flat = { X: function (x) { return x; }, Y: function (y) { return -y; }, toWorld: function (x, y) { return [x, -y]; }, v: { x0: 0, x1: 100, y0: 0, y1: 100 }, box: { w: 1, h: 1 } };
    var top = fig.drag({ plane: flat, x: 0, y: 0, r: 8, color: 'blue', constrain: function (x, y) {
      if (fig.activeDrag === top) n = Math.round(2 * Math.pow(100, ((base + y) / H * sq - 0.3) / 0.5));
      else n += (x - top.x) + (y - top.y) > 0 ? 1 : -1;
      n = Kit.clamp(n, 2, 200);
      return [top.x, top.y];
    } });
    fig.onReset = function () { n = N0; load.set(0); load.to(1, 1200); };

    /* A slab drawn as a solid: front, right side, and top. */
    function slab(x, y, w, h, dx, dy, color, a, cap) {
      var c = fig.ctx, g = h > 5 ? 1 : h > 2 ? 0.5 : 0, y1 = y - h + g;
      c.fillStyle = fig.color(color, a); c.fillRect(x, y1, w, h - g);
      c.fillStyle = fig.color(color, a * 0.55); c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w + dx, y - dy); c.lineTo(x + w + dx, y1 - dy); c.lineTo(x + w, y1); c.closePath(); c.fill();
      if (cap) {
        c.fillStyle = fig.color(color, Math.min(1, a * 1.15)); c.beginPath(); c.moveTo(x, y1); c.lineTo(x + dx, y1 - dy); c.lineTo(x + w + dx, y1 - dy); c.lineTo(x + w, y1); c.closePath(); c.fill();
      }
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, i, k;
      if (key !== n) build(n);
      var m = mu.value, C = 2 * n * Math.log(2);
      base = h - 26; H = base - 20;
      sq = squeeze(muF.to(m).value);
      var Hc = H * share(nF.to(Math.log(n)).value) / sq, u = Hc / C;
      var sw = narrow ? w * 0.25 : Math.min(230, w * 0.26), dx = narrow ? 12 : 22, dy = narrow ? 7 : 12;
      var tx = narrow ? w * 0.4 : w * 0.5 - sw * 0.55, cw = narrow ? 34 : 56, cx = tx + sw + dx + (narrow ? 24 : 64), yc = base - Hc, yt = base - total * u;

      // the floor, with a soft pool of light under the tower
      var gl = ctx.createRadialGradient(tx + sw / 2, base, 4, tx + sw / 2, base, sw);
      gl.addColorStop(0, fig.color('gold', 0.2)); gl.addColorStop(1, fig.color('gold', 0));
      ctx.fillStyle = gl; ctx.fillRect(tx - sw / 2, base - sw, 2 * sw, sw);
      fig.line(12, base + 0.5, w - 12, base + 0.5, { color: 'muted', width: 1, alpha: 0.5 });

      // the tower, slab by slab
      var L = load.value * (slabs.length + 5), inside = load.active;
      for (i = 0; i < slabs.length; i++) {
        var s = slabs[i], t = inside ? Kit.clamp((L - i) / 5, 0, 1) : 1;
        if (t <= 0) continue;
        var y = base - s.y * u - (1 - t) * (1 - t) * 150, sh = s.h * u;
        slab(tx, y, sw, sh, dx, dy, 'gold', (s.glow ? 0.88 : 0.34) * Math.min(1, 2 * t), i === slabs.length - 1 || t < 1 || !slabs[i + 1] || inside);
        if (sh > 14) fig.text(s.name, tx + sw / 2, y - sh / 2, { align: 'center', baseline: 'middle', size: 12.5, weight: 600, color: s.glow ? 'stage' : 'fg', alpha: t });
      }
      // the repeated copies, a hypothetical
      var yTop = yt, over = false;
      if (m > 1) {
        var d = drop.value, fall = (1 - d) * (1 - d) * 120, beat = pulse.active ? 0.5 + 0.5 * Math.cos(pulse.value * 6 * Math.PI) : 0;
        for (k = 1; k < m; k++) {
          var last = k === m - 1, off = last ? fall : 0, b0 = total + (k - 1) * theta - bright0;
          for (i = 0; i < slabs.length; i++) {
            if (!slabs[i].glow) continue;
            var lo = b0 + slabs[i].y, above = lo + slabs[i].h > C + 1e-9;
            over = over || above;
            slab(tx, base - lo * u - off, sw, slabs[i].h * u, dx, dy, 'red', (above ? 0.62 + 0.36 * beat : 0.42) * (last ? Math.min(1, 2 * d) : 1), last && i === slabs.length - 1);
          }
          fig.text('× ' + (k + 1), tx - 9, base - (total + (k - 0.5) * theta) * u - off, { align: 'right', baseline: 'middle', color: 'red', size: 12, weight: 600 });
        }
        yTop = base - (total + (m - 1) * theta) * u;
      }
      // the bracket of the primes in (n, 2n]
      var g1 = base - bright0 * u, bx = tx - 8;
      if (!inside && g1 - yt > 16) {
        ctx.beginPath(); ctx.moveTo(bx, yt + 1); ctx.lineTo(bx - 5, yt + 1); ctx.lineTo(bx - 5, g1 - 1); ctx.lineTo(bx, g1 - 1);
        fig.stroke({ color: 'gold', width: 1.6 }); ctx.stroke();
        fig.label('range', bx - 11, (yt + g1) / 2, { anchor: 'e', color: 'gold', size: narrow ? 11.5 : 14 });
      }

      // the column, with the exact height of the tower marked on it
      ctx.fillStyle = fig.color('blue', 0.2); ctx.fillRect(cx, yc, cw, Hc);
      ctx.fillStyle = fig.color('blue', 0.12); ctx.beginPath(); ctx.moveTo(cx + cw, base); ctx.lineTo(cx + cw + dx, base - dy); ctx.lineTo(cx + cw + dx, yc - dy); ctx.lineTo(cx + cw, yc); ctx.closePath(); ctx.fill();
      ctx.fillStyle = fig.color('blue', 0.36); ctx.beginPath(); ctx.moveTo(cx, yc); ctx.lineTo(cx + dx, yc - dy); ctx.lineTo(cx + cw + dx, yc - dy); ctx.lineTo(cx + cw, yc); ctx.closePath(); ctx.fill();
      fig.stroke({ color: 'blue', width: 1.4, alpha: 0.8 }); ctx.strokeRect(cx, yc, cw, Hc);
      fig.line(cx, yt, cx + cw, yt, { color: 'blue', width: 1.6 });
      fig.line(tx + sw + dx, yt, cx, yt, { color: 'gold', width: 1.2, alpha: 0.6, dash: [2, 4] });
      fig.line(tx - 14, yc, cx, yc, { color: over ? 'red' : 'blue', width: 5, alpha: 0.18 });
      fig.line(tx - 14, yc, cx, yc, { color: over ? 'red' : 'blue', width: 1.8, dash: [7, 5] });
      top.x = cx + cw / 2; top.y = -yc;
      fig.circle(top.x, yc, 17, { fill: 'blue', alpha: 0.2 });
      if (!narrow) {
        fig.label('ceil', cx + cw + dx + 10, yc - 4, { anchor: 'w', color: 'blue', size: 15 });
        fig.label('size', cx + cw + dx + 10, Math.max(yt, yc + 24), { anchor: 'w', color: 'gold', size: 14 });
      }
      fig.panel([[{ tex: 'n' }, fmt(n)], [{ tex: 'ceil' }, fmt(C, 3), 'blue'], [{ tex: 'size' }, fmt(total, 3), 'gold'], [{ tex: 'theta' }, fmt(theta, 3), 'gold']].concat(
        m > 1 ? [[{ tex: 'mu' }, '× ' + m, 'red']] : []), { at: 'nw', margin: narrow ? 4 : 12, compact: narrow });
    };
  }
});
