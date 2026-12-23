/* L(E,s) near the center for ranks 0 to 3, with a lens around s = 1. L and Lambda come from Taylor series at s = 1,
   computed with mpmath from the incomplete gamma sums, so the lens stays exact at every zoom. */
Kit.register('bsd-l-near-one', {
  tex: { L: 'L(E,s)', Lam: '\\Lambda(E,s)', s: 's', one: '1', m0: 'c_0', m1: 'c_1(s-1)', m2: 'c_2(s-1)^2', m3: 'c_3(s-1)^3', c0: 'c_0', c1: 'c_1', c2: 'c_2', c3: 'c_3' },
  init: function (fig) {
    var TAY = {
      '11': [0.2538418608559, 0.3087085339632, 0.01132805421792, -0.03670687762044, 0.008856179853078, 0.0007681234981974, -0.0009846890829841, 0.0002634432054819,
        -2.11649165722e-5, -8.489810896081e-6, 3.727284180201e-6, -7.287992011327e-7, 5.553566427491e-8, 1.258499845808e-8, -5.524837049877e-9, 1.087665553709e-9,
        -1.183210295612e-10, -6.558968174597e-13, 3.351830473623e-12, -8.113970224704e-13, 1.162800522811e-13, -9.290283008579e-15, -3.111608174137e-16, 2.55714339367e-16,
        -5.059453570759e-17, 6.34799758655e-18, -4.802110464539e-19, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0],
      '37': [0, 0.3059997738341, 0.1865477972682, -0.1367914630972, 0.01610664684964, 0.01859551753988, -0.01181561983261, 0.003263256912076,
        -0.0001803375477994, -0.0002461113859749, 0.0001246720441985, -3.359941678265e-5, 4.937599536212e-6, 2.019249868535e-7, -3.656922184082e-7, 1.244000458175e-7,
        -2.652623962817e-8, 3.542986558886e-9, -7.28578296043e-11, -1.154298396857e-10, 3.935714971998e-11, -8.199772650646e-12, 1.197629932026e-12, -1.020112092866e-13,
        -5.196223966847e-15, 4.225832509455e-15, -1.020536728325e-15, 1.691727574511e-16, -2.045118813416e-17, 1.479886895916e-18, 6.186759344253e-20, -4.508488635569e-20,
        0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0],
      '389': [0, 0, 0.7593165002884, -0.4303023375834, -0.19350931383, 0.4599715583736, -0.3671749321466, 0.1726479266688,
        -0.0397608234513, -0.01100535058125, 0.01687624762029, -0.01008480359049, 0.004118884798984, -0.001210473364201, 0.0002155538777437, 1.343151324115e-5,
        -3.022102174925e-5, 1.506589973408e-5, -5.186641490038e-6, 1.382378134859e-6, -2.810916045183e-7, 3.550029633872e-8, 2.116860408454e-9, -3.080787812273e-9,
        1.194612827318e-9, -3.31082154666e-10, 7.353736817194e-11, -1.318044827738e-11, 1.74578834041e-12, -9.132954791492e-14, -3.718526027187e-14, 1.67379790622e-14,
        -4.462611114153e-15, 9.345507177645e-16, -1.625247450491e-16, 2.322002093241e-17, -2.46023200905e-18, 9.14770824893e-20, 4.092988568599e-20, -1.479605824575e-20,
        0, 0, 0, 0, 0, 0, 0, 0],
      '5077': [0, 0, 0, 1.731849900119, -3.205905588444, 2.80009237167, -0.8275167809334, -1.246995819399,
        2.312877984786, -2.25132901548, 1.579443062522, -0.8483770414468, 0.3382539979918, -0.07774120683483, -0.01623920447971, 0.03167452544314,
        -0.02257580482371, 0.01176609735427, -0.004996530295919, 0.001774208866055, -0.0005180030132487, 0.000113189368109, -1.022147045679e-5, -6.271094658024e-6,
        4.788884820915e-6, -2.154112813773e-6, 7.702228396442e-7, -2.346183215362e-7, 6.199685115742e-8, -1.405936927709e-8, 2.588708031036e-9, -3.075655227514e-10,
        -2.040496004228e-11, 2.823712583469e-11, -1.158570249356e-11, 3.556153259969e-12, -9.241664322778e-13, 2.110301796288e-13, -4.265495745277e-14, 7.51570952337e-15,
        -1.090475748504e-15, 1.040785225401e-16, 4.966306633338e-18, -5.975148935437e-18, 2.01331495907e-18, -5.098585349561e-19, 1.102024286941e-19, -2.113916112887e-20]
    };
    var LAM = {
      '11': [0.133992261, 0, 0.01709594, 0, 0.00101970411, 0, 3.81980852e-5, 0,
        1.01705753e-6, 0, 2.06316801e-8, 0, 3.33506381e-10, 0, 4.43388035e-12, 0],
      '37': [0, 0.296238909, 0, 0.0561695953, 0, 0.00493145206, 0, 0.000269778558,
        0, 1.04195584e-5, 0, 3.04798429e-7, 0, 7.06755575e-9, 0, 1.34142535e-10],
      '389': [0, 0, 2.38351434, 0, 0.970203816, 0, 0.174123641, 0,
        0.018840968, 0, 0.0014054299, 0, 7.79697682e-5, 0, 3.37925957e-6, 0],
      '5077': [0, 0, 0, 19.6396599, 0, 14.2568107, 0, 4.46290308,
        0, 0.830182871, 0, 0.105338035, 0, 0.00985770451, 0, 0.000715714151]
    };
    var KEYS = ['11', '37', '389', '5077'], fmt = Kit.fmt, NS = 200, R = {};
    KEYS.forEach(function (k, r) {              // the visible range of each graph, and the size of Lambda
      var lo = 0, hi = 0, big = 0;
      for (var i = 0; i <= 80; i++) { var u = -0.8 + i / 50, v = poly(TAY[k], u); lo = Math.min(lo, v); hi = Math.max(hi, v); big = Math.max(big, Math.abs(poly(LAM[k], u))); }
      R[k] = { r: r, lo: lo - 0.12 * (hi - lo), hi: hi + 0.16 * (hi - lo), big: big };
    });
    function poly(t, u) { var v = 0; for (var i = t.length - 1; i >= 0; i--) v = v * u + t[i]; return v; }
    var from = '389', shown = '389', mix = fig.tween(1);
    var sel = fig.select({ label: 'Conductor', options: KEYS, value: '389', onInput: function (v) { from = shown; shown = v; mix.set(0); mix.to(1, 800); } });
    var zoom = fig.player({ label: 'Zoom', min: 1, max: 100, scale: 'log', duration: 6, autoplay: false, value: 0.5, format: function (v) { return '×' + fmt(v, v < 9.95 ? 1 : 0); } });
    fig.onReset = function () { from = shown = '389'; mix.set(1); };
    function split(w) { return w < 560 ? 0.55 * w : 0.6 * w; }
    var M = fig.plane({ x: [0.2, 1.8], y: [-1, 1], pad: { t: 24, r: 10, b: 30, l: 42 }, box: function (w, h) { return [0, w < 560 ? 15 : 0, split(w), h]; } });
    var G = {};
    function lens(w, h) {
      var sm = w < 560, x0 = split(w), av = w - x0 - (sm ? 14 : 48);
      G.sm = sm; G.r = Math.min(av / 2, (h - (sm ? 22 : 54)) * 0.33); G.x = x0 + (sm ? 6 : 24) + av / 2; G.y = (sm ? 8 : 20) + G.r; G.b = G.y + G.r + (sm ? 20 : 26);
      G.hw = Math.min(av / 2, 190);
    }
    var S = fig.plane({ x: [0.2, 1.8], y: [-1.15, 1.15], pad: { t: 0, r: 0, b: 0, l: 0 }, box: function (w, h) { lens(w, h); return [G.x - G.hw, G.b, G.x + G.hw, h - (G.sm ? 14 : 28)]; } });
    fig.probe({ plane: M, color: 'blue', snap: function (x) { return [x, poly(TAY[shown], x - 1)]; }, rows: function (x, y) { return [[{ tex: 's' }, fmt(x, 3)], [{ tex: 'L' }, fmt(y, 5), 'blue']]; } });
    var xs = new Float64Array(NS + 1), ys = new Float64Array(NS + 1), zs = new Float64Array(NS + 1);

    return function draw() {
      var m = mix.value, a = R[from], b = R[shown], ta = TAY[from], tb = TAY[shown], ctx = fig.ctx, i, u, sm = G.sm, r = b.r, c = tb[r];
      function val(u) { return m >= 1 ? poly(tb, u) : Kit.lerp(poly(ta, u), poly(tb, u), m); }
      M.view.y0 = Kit.lerp(a.lo, b.lo, m); M.view.y1 = Kit.lerp(a.hi, b.hi, m); M.update();
      for (i = 0; i <= NS; i++) { u = -0.8 + 1.6 * i / NS; xs[i] = 1 + u; ys[i] = val(u); }
      M.grid({ xStep: 0.4 });
      M.axes({ edge: true, xTicks: [[0.2, '0.2'], [0.6, '0.6'], { at: 1, tex: 'one' }, [1.4, '1.4'], [1.8, '1.8']] });
      M.hline(0, { color: 'muted', width: 1.4 });
      M.vline(1, { color: 'violet', width: 2.4 });
      M.plot(function (x) { return c * Math.pow(x - 1, r); }, { color: 'gold', width: 1.8, dash: [6, 5], alpha: 0.85 * m, from: 0.45, to: 1.55 });
      M.path(xs, ys, { color: 'blue', width: 9, alpha: 0.15 }); M.path(xs, ys, { color: 'blue', width: 3 });

      /* The lens: a circle of half-width h about (1, 0). Its vertical scale puts the monomial's edge value at 60% of the radius. */
      var h = 0.4 / zoom.mapped, top = 0.6 * G.r / (Math.abs(c) * Math.pow(h, r)), X = M.X(1), Y = M.Y(0), w = Math.max(3, h * M.sx), D = Math.hypot(G.x - X, G.y - Y), an = Math.atan2(G.y - Y, G.x - X), be = Math.acos(Kit.clamp((w - G.r) / D, -1, 1));
      for (i = -1; i <= 1; i += 2) { var q = an + i * be; fig.line(X + w * Math.cos(q), Y + w * Math.sin(q), G.x + G.r * Math.cos(q), G.y + G.r * Math.sin(q), { color: 'muted', width: 1, alpha: 0.6 }); }
      fig.circle(X, Y, w, { fill: 'fg', alpha: 0.06 }); fig.circle(X, Y, w, { fill: false, ring: 'fg', ringWidth: 1.6 });
      fig.circle(G.x, G.y, G.r, { fill: 'stage' });
      ctx.save(); ctx.beginPath(); ctx.arc(G.x, G.y, G.r, 0, 2 * Math.PI); ctx.clip();
      fig.line(G.x - G.r, G.y, G.x + G.r, G.y, { color: 'muted', width: 1.2 }); fig.line(G.x, G.y - G.r, G.x, G.y + G.r, { color: 'violet', width: 2.2 });
      ctx.setLineDash([]); ctx.lineJoin = 'round';
      function curve(f, color, width, alpha) {
        ctx.beginPath();
        for (var k = 0; k <= 100; k++) { var t = -h + 2 * h * k / 100; ctx.lineTo(G.x + G.r * t / h, G.y - Kit.clamp(top * f(t), -3 * G.r, 3 * G.r)); }
        ctx.strokeStyle = fig.color(color, alpha); ctx.lineWidth = width; ctx.stroke();
      }
      curve(function (t) { return c * Math.pow(t, r); }, 'gold', sm ? 6 : 8, 0.6 * m);
      curve(val, 'blue', sm ? 2 : 2.8, 1);
      ctx.restore();
      fig.circle(G.x, G.y, G.r, { fill: false, ring: 'fg', ringWidth: 2 });
      ctx.fillStyle = fig.c.stage; ctx.fillRect(G.x - (sm ? 44 : 54), G.y + G.r + 2, sm ? 88 : 108, sm ? 14 : 21);
      fig.mathText([{ tex: 's' }, ' = 1 ± ' + fmt.compact(h, h < 0.01 ? 4 : h < 0.1 ? 3 : 2)], G.x, G.y + G.r + (sm ? 9 : 13), { size: sm ? 11 : 12, mono: true, align: 'center', color: 'muted' });

      /* Lambda, scaled to its largest value: even or odd about the center. */
      S.vline(1, { color: 'violet', width: 1.8 }); S.hline(0, { color: 'muted', width: 1.2 });
      function lam(u) { return Kit.lerp(poly(LAM[from], u) / a.big, poly(LAM[shown], u) / b.big, m); }
      for (i = 0; i <= NS; i++) zs[i] = lam(xs[i] - 1);
      S.path(xs, zs, { color: 'blue', width: 2.4 });
      var e = lam(0.6), g = lam(-0.6);
      S.segment(0.4, g, 1.6, e, { color: 'muted', width: 1.2, dash: [3, 4] }); S.point(0.4, g, { color: 'blue', r: 4 }); S.point(1.6, e, { color: 'blue', r: 4 });
      fig.label('Lam', sm ? S.box.r - 2 : S.box.l + 2, S.box.b + 2, { anchor: sm ? 'se' : 'w', color: 'blue', size: sm ? 11.5 : 13.5, dy: sm ? 0 : 10 });
      if (sm) { fig.label('L', M.box.l + 4, 11, { anchor: 'w', color: 'blue', size: 12 }); fig.label('m' + r, M.box.r, 11, { anchor: 'e', color: 'gold', size: 12 }); fig.mathText([{ tex: 'c' + r }, ' = ' + fmt(c, 6)], M.box.r, 28, { align: 'right', color: 'gold', size: 11, mono: true }); }
      else fig.legend([{ color: 'blue', tex: 'L', width: 3 }, { color: 'gold', tex: 'm' + r, dash: [6, 5], width: 2 }], { plane: M, at: 'auto', prefer: ['nw', 'ne', 'se', 'sw'], size: sm ? 12 : 14, id: 'main' });
      if (!sm) fig.panel([[{ tex: 'c' + r }, fmt(c, 6), 'gold']], { plane: M, at: 'auto', prefer: ['se', 'sw', 'ne', 'nw'], id: 'lead' });
    };
  }
});
