/* A toy transfer between the shells k = 2^n, n = 0..7, with exact budgets. In one step each shell gives up a quarter of its
   energy. In 3D it moves one shell up (shell 7 keeps its own). In 2D it splits 4/5 down and 1/5 up, the only split that
   keeps both sums, since 4/5 + 1/5 = 1 and (4/5)/4 + (1/5) 4 = 1; shells 0 and 7 then give nothing. Friction multiplies
   e_n by exp(-2 nu k^2) in each unit of time. Between steps the bars move on straight lines, so the sums stay exact. */
Kit.register('ns-energy-enstrophy', {
  tex: { e: 'e_n', z: 'k^2e_n', se: '\\sum e_n', sz: '\\sum k^2e_n', k: 'k=2^n', nu: '\\nu' },
  init: function (fig) {
    var fmt = Kit.fmt, NS = 8, STEPS = 12, ZLO = 0.1, ZHI = 32768, TAU = 2 * Math.PI, runs = [], runKey = '';
    var pos = fig.tween(0), stepping = false;
    var two = fig.select({ label: 'Dimension', options: [['3', '3D'], ['2', '2D']], value: '3' });
    var nu = fig.slider({ label: 'Viscosity', tex: 'nu', min: 0, max: 0.01, step: 0.0005, value: 0 });
    var play = fig.player({ label: 'Steps', min: 0, max: STEPS, duration: 15, value: 0, reduced: 4 / STEPS, format: function (v) { return fmt(v, 1); } });
    fig.button({ label: 'Step', onClick: function () {
      var from = stepping && pos.active ? pos.target : play.mapped, to = Math.floor(from + 1e-3) + 1;
      if (to > STEPS) { from = 0; to = 1; }
      play.pause(); pos.set(from); play.seek(to); stepping = true; pos.to(to, 900, 'inOutSine');
    } });
    fig.onReset = function () { stepping = false; };

    function moved(e, n, d3) { return d3 ? (n < NS - 1 ? e[n] / 4 : 0) : n > 0 && n < NS - 1 ? e[n] / 4 : 0; }
    function build(d3, v) {
      var e = [0, 0, 1, 0, 0, 0, 0, 0];
      runs = [e];
      for (var s = 0; s < STEPS; s++) {
        var q = e.slice();
        for (var n = 0; n < NS; n++) {
          var m = moved(e, n, d3);
          if (!m) continue;
          q[n] -= m;
          if (d3) q[n + 1] += m; else { q[n - 1] += 0.8 * m; q[n + 1] += 0.2 * m; }
        }
        for (n = 0; n < NS; n++) q[n] *= Math.exp(-2 * v * Math.pow(4, n));
        runs.push(q); e = q;
      }
    }
    var P = fig.plane({ x: [-0.6, 7.6], y: [0, 1.06], box: function (w, h) { return [0, 0, w - (w < 560 ? 104 : 250), h]; }, pad: { t: 30, r: 44, b: 40, l: 38 } });
    function zy(v) { return Kit.clamp(Math.log(v / ZLO) / Math.log(ZHI / ZLO), 0, 1); }

    return function draw() {
      var ctx = fig.ctx, d3 = two.value === '3', key = d3 + '|' + nu.value, n, i, narrow = fig.w < 560;
      if (key !== runKey) { runKey = key; build(d3, nu.value); }
      if (stepping && !pos.active && play.playing) stepping = false;
      var p = stepping && pos.active ? pos.value : play.mapped, s = Math.min(STEPS - 1, Math.floor(p)), f = p - s, g = Kit.ease.inOutSine(f);
      var a = runs[s], z = runs[s + 1], b = P.box, e = [], sumE = 0, sumZ = 0;
      for (n = 0; n < NS; n++) { e.push(Kit.lerp(a[n], z[n], g)); sumE += e[n]; sumZ += e[n] * Math.pow(4, n); }

      P.grid({ xTicks: [], yStep: 0.25 });
      P.axes({ edge: true, xTicks: [], yStep: 0.5 });
      // the teal scale on the right is logarithmic
      for (i = 0; i <= 4; i += 2) { var yy = b.b - b.h / 1.06 * zy(Math.pow(10, i)); fig.line(b.r, yy, b.r + 5, yy, { color: 'teal', width: 1.2 }); fig.text(i ? fmt.pow10(i) : '1', b.r + 8, yy, { color: 'teal', size: 11.5, baseline: 'middle' }); }
      fig.line(b.r, b.t, b.r, b.b, { color: 'teal', width: 1, alpha: 0.6 });
      fig.label('e', b.l + 2, b.t - 14, { anchor: 'w', color: 'blue', size: narrow ? 13 : 15 });
      fig.label('z', b.r + 36, b.t - 14, { anchor: 'e', color: 'teal', size: narrow ? 13 : 15 });

      var u = P.sx, tw = 0.84 * u, bw = 0.42 * u, H = b.h / 1.06, tops = [];
      for (n = 0; n < NS; n++) {
        var cx = P.X(n), k2 = Math.pow(4, n), zh = e[n] > 1e-12 ? H * zy(k2 * e[n]) : 0, eh = H * e[n];
        tops.push(b.b - eh);
        if (zh > 0.5) {
          var gr = ctx.createLinearGradient(0, b.b - zh, 0, b.b);
          gr.addColorStop(0, fig.color('teal', 0.5)); gr.addColorStop(1, fig.color('teal', 0.1));
          ctx.fillStyle = gr; ctx.fillRect(cx - tw / 2, b.b - zh, tw, zh);
          // stripes that get finer with the shell, a second cue for the scale
          var gap = Math.max(2.6, 26 / Math.pow(1.42, n));
          ctx.beginPath();
          for (var y = b.b - gap; y > b.b - zh; y -= gap) { ctx.moveTo(cx - tw / 2, y); ctx.lineTo(cx + tw / 2, y); }
          fig.stroke({ color: 'teal', width: 1, alpha: 0.38 }); ctx.stroke();
          fig.line(cx - tw / 2, b.b - zh, cx + tw / 2, b.b - zh, { color: 'teal', width: 2.6 });
        }
        if (eh > 0.3) {
          ctx.fillStyle = fig.color('stage'); ctx.fillRect(cx - bw / 2 - 1.5, b.b - eh - 1.5, bw + 3, eh + 1.5);
          var gb = ctx.createLinearGradient(0, b.b - eh, 0, b.b);
          gb.addColorStop(0, fig.color('blue', 0.95)); gb.addColorStop(1, fig.color('blue', 0.6));
          ctx.fillStyle = gb; ctx.fillRect(cx - bw / 2, b.b - eh, bw, eh);
        }
        fig.text(String(1 << n), cx, b.b + 13, { color: 'muted', size: 11.5, align: 'center', baseline: 'middle' });
      }
      fig.label('k', (b.l + b.r) / 2, b.b + 29, { color: 'muted', size: narrow ? 12 : 14 });
      // the starting bars
      fig.rect(P.X(2) - bw / 2, b.b - H, bw, H, { color: 'blue', width: 1.3, dash: [4, 4], alpha: 0.9 });
      fig.rect(P.X(2) - tw / 2, b.b - H * zy(16), tw, H * zy(16), { color: 'teal', width: 1.2, dash: [4, 4], alpha: 0.8 });
      fig.occRect(b.l, b.t, b.w, b.h);

      // the stream: dots leave the top of a bar and land on its neighbor, four down for each one up in 2D
      if (f > 0.001 && f < 0.999) {
        for (n = 0; n < NS; n++) {
          var m = moved(a, n, d3);
          if (m < 6e-4) continue;
          var cnt = d3 ? Math.max(3, Math.round(56 * m)) : 5 * Math.max(1, Math.round(12 * m)), r = narrow ? 2.1 : 3.2;
          for (i = 0; i < cnt; i++) {
            var v = Kit.clamp((f - 0.45 * (i + 0.5) / cnt) / 0.55, 0, 1);
            if (v <= 0 || v >= 1) continue;
            var to = d3 || i % 5 === 2 ? n + 1 : n - 1, w = Kit.ease.inOutSine(v), jit = ((i * 7) % 5 - 2) * bw * 0.09;
            var x = Kit.lerp(P.X(n), P.X(to), w) + jit, y0 = Kit.lerp(tops[n], tops[to], w), lift = (narrow ? 26 : 46) * 4 * v * (1 - v);
            fig.circle(x, y0 - lift, r * 2.3, { fill: 'blue', alpha: 0.2 });
            fig.circle(x, y0 - lift, r, { fill: 'blue', ring: 'stage', ringWidth: 1 });
          }
        }
      }

      // the two budgets
      var gx = b.r + 44, gw = fig.w - gx - (narrow ? 4 : 18), tb = narrow ? 20 : 44, y1 = b.b, y0g = b.t + (narrow ? 12 : 16);
      function gauge(x, frac, ref, col, id, txt) {
        var h = y1 - y0g, yv = y1 - h * frac, yr = y1 - h * ref;
        fig.rect(x - tb / 2, y0g, tb, h, { fill: 'muted', alpha: 0.1 });
        var gg = ctx.createLinearGradient(0, yv, 0, y1);
        gg.addColorStop(0, fig.color(col, 0.85)); gg.addColorStop(1, fig.color(col, 0.3));
        ctx.fillStyle = gg; ctx.fillRect(x - tb / 2, yv, tb, y1 - yv);
        if (col === 'teal') { ctx.beginPath(); for (var q = y1 - 7; q > yv; q -= 7) { ctx.moveTo(x - tb / 2, q); ctx.lineTo(x + tb / 2, q); } fig.stroke({ color: 'stage', width: 1, alpha: 0.5 }); ctx.stroke(); }
        fig.rect(x - tb / 2, y0g, tb, h, { color: 'muted', width: 1, alpha: 0.7 });
        fig.line(x - tb / 2 - 5, yr, x + tb / 2 + 5, yr, { color: 'fg', width: 1.6, dash: [4, 3] });
        fig.line(x - tb / 2, yv, x + tb / 2, yv, { color: col, width: 3 });
        fig.text(txt, x, y0g - 12, { color: col, size: narrow ? 11 : 12.5, weight: 500, mono: true, align: 'center', baseline: 'middle' });
        fig.label(id, x, y1 + (narrow ? 17 : 21), { color: col, size: narrow ? 10 : 14 });
      }
      gauge(gx + gw * 0.25, Kit.clamp(sumE, 0, 1), 1, 'blue', 'se', fmt(sumE, narrow ? 2 : 4));
      gauge(gx + gw * 0.76, Kit.clamp(Math.log(sumZ) / Math.log(16384), 0, 1), Math.log(16) / Math.log(16384), 'teal', 'sz', narrow ? fmt(Math.round(sumZ)) : fmt(sumZ, 2));
    };
  }
});
