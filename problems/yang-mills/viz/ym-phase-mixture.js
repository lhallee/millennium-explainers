/* Two phases and their blend, a model. The phases have averages +1 and -1 and connected correlation e^(-r) in each; the
   blend with weights w and 1 - w has e^(-r) + 4 w (1 - w), which never falls below its plateau. With two equal phases
   the plateau is zero for every w. The panes are textures of arrows, up for +1 and down for -1, with a fixed seed. */
Kit.register('ym-phase-mixture', {
  tex: { r: 'r', w: 'w', w1: '1-w', pure: 'e^{-r}', plateau: '4w(1-w)' },
  init: function (fig) {
    var RMAX = 8, NX = 11, NY = 7;
    function plateau(w, second) { return w * (1 - w) * (1 - second) * (1 - second); }     // averages 1 and second
    if (plateau(0.5, -1) !== 1 || plateau(0, -1) !== 0 || plateau(1, -1) !== 0 || plateau(0.3, 1) !== 0) console.error('ym-phase-mixture: plateau');
    var weight = fig.slider({ label: 'Weight', tex: 'w', min: 0, max: 1, step: 0.01, value: 0.5, marks: [0.5] });
    var same = fig.toggle({ label: 'Identical phases', value: false, onInput: function (v) { flip.to(v ? 1 : -1, 700); } });
    var flip = fig.tween(-1), w = fig.follow(0.5, { tau: 0.08 });
    var P = fig.plane({ x: [0, RMAX], y: [0, 2.1], pad: { t: 10, r: 20, b: 28, l: 34 }, box: function (W, H) { return [0, Math.round(H * (W < 640 ? 0.4 : 0.42)), W, H]; } });
    function blend(r) { return Math.exp(-r) + plateau(w.value, flip.value); }
    var probe = fig.drag({ plane: P, x: 5, y: 1, r: 8, color: 'gold', constrain: function (x) { x = Kit.clamp(x, 0, RMAX); return [x, blend(x)]; } });
    fig.onReset = function () { flip.set(-1); w.set(0.5); };

    // tilts of the arrows about their phase's direction, smoothed so that neighbors agree
    var seed = 77, tilt = [[], []];
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 - 0.5; }
    tilt.forEach(function (t) {
      var raw = [], i, j;
      for (i = 0; i < (NX + 1) * (NY + 1); i++) raw.push(rnd());
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) { var a = j * (NX + 1) + i; t.push(0.62 * (raw[a] + raw[a + 1] + raw[a + NX + 1] + raw[a + NX + 2])); }
    });

    /* One pane's texture: arrows whose vertical part is the phase's average, light behind an up arrow only. */
    function texture(x, y, W, H, t, avg, alpha) {
      if (alpha < 0.004) return;
      var ctx = fig.ctx, cw = W / NX, ch = H / NY, L = Math.min(cw, ch) * 0.4, base = (1 - avg) / 2 * Math.PI, i, j;
      ctx.beginPath();
      for (j = 0; j < NY; j++) for (i = (j % 2); i < NX; i += 2) ctx.rect(x + i * cw, y + j * ch, cw, ch);
      ctx.fillStyle = fig.color('gold', 0.13 * alpha * (0.5 + 0.5 * avg)); ctx.fill();
      ctx.beginPath();
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
        var a = base + t[j * NX + i], dx = Math.sin(a) * L, dy = -Math.cos(a) * L, cx = x + (i + 0.5) * cw, cy = y + (j + 0.5) * ch;
        var hx = cx + dx, hy = cy + dy;
        ctx.moveTo(cx - dx, cy - dy); ctx.lineTo(hx, hy);
        ctx.moveTo(hx - 0.62 * dx - 0.42 * dy, hy - 0.62 * dy + 0.42 * dx); ctx.lineTo(hx, hy); ctx.lineTo(hx - 0.62 * dx + 0.42 * dy, hy - 0.62 * dy - 0.42 * dx);
      }
      ctx.setLineDash([]); ctx.lineWidth = L > 9 ? 2 : 1.3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = fig.color('gold', alpha); ctx.stroke(); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter';
    }

    return function draw() {
      var v = w.to(weight.value).value, second = flip.value, plat = plateau(v, second), ctx = fig.ctx, phone = fig.w < 640;
      probe.y = blend(probe.x);
      var top = phone ? 20 : 26, bottom = P.outer.t - (phone ? 2 : 8), gap = phone ? 12 : 44, slide = phone ? 5 : 12;
      var H = bottom - top, W = Math.min((fig.w - 2 * gap - 24) / 3, H * 1.9), x0 = (fig.w - 3 * W - 2 * gap) / 2;
      var xs = [x0, x0 + W + gap, x0 + 2 * (W + gap)];

      // the pure phases, each as strong as its weight allows, then the blend of two sliding sheets
      [0, 2].forEach(function (k) {
        var share = k ? 1 - v : v;
        fig.rect(xs[k], top, W, H, { fill: 'teal', alpha: 0.07 });
        texture(xs[k], top, W, H, tilt[k ? 1 : 0], k ? second : 1, 0.35 + 0.35 * share);
        fig.rect(xs[k], top, W, H, { color: 'teal', width: 2 });
        // a bar whose length is the weight, along the pane's upper edge
        fig.rect(xs[k], top - 5, W, 3, { fill: 'muted', alpha: 0.25 });
        fig.rect(k ? xs[k] : xs[k] + W * (1 - share), top - 5, W * share, 3, { fill: 'gold' });
      });
      var impure = plat > 0.002;
      ctx.save();
      ctx.beginPath(); ctx.rect(xs[1] - slide - 2, top - slide / 2 - 2, W + 2 * slide + 4, H + slide + 4); ctx.clip();
      fig.rect(xs[1] - slide * (1 - v), top, W, H, { color: 'gold', width: 1, alpha: 0.5 * v });
      fig.rect(xs[1] + slide * v, top, W, H, { color: 'gold', width: 1, alpha: 0.5 * (1 - v) });
      texture(xs[1] - slide * (1 - v), top, W, H, tilt[0], 1, v);
      texture(xs[1] + slide * v, top, W, H, tilt[1], second, 1 - v);
      ctx.restore();
      fig.rect(xs[1], top, W, H, impure ? { color: 'red', width: 2, dash: [6, 5] } : { color: 'teal', width: 2 });
      var ym = top + H / 2, a = phone ? 2 : 9, hd = phone ? 5 : 8;
      fig.arrow(xs[0] + W + a - (phone ? 1 : 0), ym, xs[1] - a - (phone ? 0 : slide / 2), ym, { color: 'muted', width: 1.6, head: hd });
      fig.arrow(xs[2] - a + (phone ? 1 : 0), ym, xs[1] + W + a + (phone ? 0 : slide / 2), ym, { color: 'muted', width: 1.6, head: hd });
      fig.label('w', xs[0] + W / 2, top - 7, { anchor: 's', size: phone ? 12 : 13.5, color: 'gold' });
      fig.label('w1', xs[2] + W / 2, top - 7, { anchor: 's', size: phone ? 12 : 13.5, color: 'gold' });
      fig.text(Kit.fmt(v, 2) + ' : ' + Kit.fmt(1 - v, 2), xs[1] + W / 2, top - 8, { color: 'gold', size: phone ? 11 : 12, mono: true, align: 'center' });

      // connected correlation against distance
      var b = P.box, ex = function (r) { return Math.exp(-r); };
      P.grid({ yStep: 1 });
      P.axes({ edge: true, yStep: 1, xStep: phone ? 2 : 1 });
      fig.label('r', b.r + 5, b.b, { anchor: 'w', size: 14, color: 'muted' });
      if (impure) {
        P.fillBetween(plat, 0, 0, RMAX, { color: 'red', alpha: 0.1 });
        P.hline(plat, { color: 'red', width: 1.6, dash: [6, 5] });
      }
      P.plot(blend, { color: 'gold', width: 6, alpha: 0.16 });
      P.plot(blend, { color: 'gold', width: 2.6 });
      P.plot(ex, { color: 'teal', width: 2.2, dash: impure ? null : [7, 7] });
      var X = P.X(probe.x), yt = P.Y(ex(probe.x)), side = probe.x > RMAX * 0.7 ? -1 : 1, an = side > 0 ? 'left' : 'right';
      fig.line(X, P.Y(probe.y), X, b.b, { color: 'fg', width: 1, dash: [3, 4], alpha: 0.6 });
      fig.circle(X, yt, 5, { fill: 'teal', ring: 'stage', ringWidth: 2 });
      fig.text(Kit.fmt(probe.y, 3), X + side * 13, P.Y(probe.y) - 11, { color: 'gold', size: 12, mono: true, align: an });
      if (P.Y(probe.y) < yt - 26) fig.text(Kit.fmt(ex(probe.x), 3), X + side * 11, Math.min(yt - 8, b.b - 9), { color: 'teal', size: 12, mono: true, align: an });
      if (impure && P.Y(plat) < b.b - 14) fig.label('plateau', b.r - 4, P.Y(plat) + 3, { anchor: 'ne', size: phone ? 12 : 14, color: 'red', alpha: Kit.clamp(plat * 5, 0, 1) });
      fig.label('pure', P.X(0.62), P.Y(ex(0.62)), { anchor: 'ne', dx: -3, dy: 2, size: phone ? 12 : 14, color: 'teal' });
    };
  }
});
