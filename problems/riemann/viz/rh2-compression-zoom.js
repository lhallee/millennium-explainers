/* One dot is 1,000 lines: 17,000 dots, with nested windows of 300 and 76 dots drawn to area scale. The 76 dots of the last
   window become the 113 theorems (a root and branches of 1, 26, 18, and 67), and seven ideas grow from the root. The
   placement of dots and nodes is ours. */
Kit.register('rh2-compression-zoom', {
  init: function (fig) {
    var N = 17000, NA = 300, NB = 76, U = new Float32Array(N), V = new Float32Array(N), i, j, b;
    var IDEAS = ['Short forms', 'Enough forms', 'Integral forms', 'Comparison', 'Layers', 'Count at x', 'One side'];
    var SIZES = [1, 26, 18, 67], HUE = ['violet', 'gold', 'blue', 'teal'];
    var play = fig.player({ label: 'Zoom', duration: 10, autoplay: true, value: 0, reduced: 0.67, format: function (u) { var z = 3 * u; return z < 0.6 ? 'all lines' : z < 1.25 ? '300,000' : z < 1.7 ? '76,000' : z < 2.45 ? 'theorems' : 'ideas'; } });
    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), pick = -1, idea = -1, spots = [], zNow = 0, img = null, key = '';

    // evenly spread points of [-1, 1]^2 (an additive recurrence), sorted by window size so that dot k lies in window k
    (function () {
      var g = 1.32471795724, us = new Float32Array(N), vs = new Float32Array(N), key = new Float64Array(N), k, n;
      for (k = 0; k < N; k++) { us[k] = 2 * ((0.5 + (k + 1) / g) % 1) - 1; vs[k] = 2 * ((0.5 + (k + 1) / (g * g)) % 1) - 1; key[k] = Math.floor(Math.max(Math.abs(us[k]), Math.abs(vs[k])) * 1e9) * N + k; }
      key.sort();                                                       // numbers that carry the index: quicker than a sort of objects
      for (k = 0; k < N; k++) { n = key[k] % N; U[k] = us[n]; V[k] = vs[n]; }
    })();
    var WA = Math.sqrt(NA / N), WB = Math.sqrt(NB / N);

    // the tree on the unit disc: rings around the root, each branch in its own sector
    var T = [{ x: 0, y: 0, p: -1, b: -1, d: 0 }], RING = [0, 0.2, 0.42, 0.62, 0.81, 0.98], a0 = -0.35;
    for (b = 0; b < 4; b++) {
      var wide = 2 * Math.PI * (SIZES[b] + 5) / 132, head = T.length, prev = [head], left = SIZES[b] - 1, part = 14;
      T.push({ x: RING[1] * Math.cos(a0 + wide / 2), y: RING[1] * Math.sin(a0 + wide / 2), a: a0 + wide / 2, p: 0, b: b, d: 1 });
      for (var ring = 2; ring <= 5 && left > 0; ring++) {
        var n = ring === 5 ? left : Math.round(left * ring / part), now = [];
        part -= ring; left -= n;
        for (i = 0; i < n; i++) {
          var a = a0 + wide * (i + 0.5) / n, best = prev[0], rr = RING[ring] * (1 + (i % 2 ? 0.025 : -0.025));
          for (j = 0; j < prev.length; j++) if (Math.abs(T[prev[j]].a - a) < Math.abs(T[best].a - a)) best = prev[j];
          now.push(T.length); T.push({ x: rr * Math.cos(a), y: rr * Math.sin(a), a: a, p: best, b: b, d: ring });
        }
        if (now.length) prev = now;
      }
      a0 += wide;
    }
    if (T.length !== 113) console.error('rh2-compression-zoom: the tree has ' + T.length + ' nodes, not 113');

    fig.onReset = function () { pick = idea = -1; };
    fig.onRelease = function () { if (img) img.width = img.height = 0; img = null; key = ''; };
    fig.probe({ plane: S, crosshair: false, marker: false, pick: function (x, y) {
      var hit = -1, near = 26 * 26;
      for (var k = 0; k < spots.length; k++) { var q = (spots[k][0] - x) * (spots[k][0] - x) + (spots[k][1] - y) * (spots[k][1] - y); if (q < near) { near = q; hit = k; } }
      if (zNow > 2.5) idea = hit === idea ? -1 : hit;
      else if (zNow > 1.75) { hit = hit < 0 ? -1 : T[hit].b; pick = hit === pick ? -1 : hit; }
      fig.redraw();
    } });

    function dots(ctx, from, to, cx, cy, W, H, size, w, h) {
      ctx.beginPath();
      for (var k = from; k < to; k++) { var x = cx + U[k] * W - size / 2, y = cy + V[k] * H - size / 2; if (x < w && y < h && x + size > 0 && y + size > 0) ctx.rect(x, y, size, size); }
      ctx.fill();
    }
    function tag(text, x, y, color, alpha, w) {
      var tw = text.length * 6.7 + 12;
      x = Kit.clamp(x, tw / 2 + 4, w - tw / 2 - 4);
      fig.rect(x - tw / 2, y - 10, tw, 20, { fill: 'stage', alpha: 0.9 * alpha, radius: 5 });
      fig.text(text, x, y + 4, { color: color, size: 12, weight: 600, align: 'center', alpha: alpha });
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, z = 3 * play.value, E = Kit.ease.inOutSine, k, x, y;
      S.view.x1 = w; S.view.y0 = h; S.view.y1 = 0; S.update();
      zNow = z; spots = [];
      var cx = w / 2, cy = h / 2, W = 0.485 * w, H = 0.47 * h, s1 = 0.96 / WA, s2 = 0.96 / WB;
      var ls = z < 1 ? E(z) * Math.log(s1) : Kit.lerp(Math.log(s1), Math.log(s2), E(Kit.clamp((z - 1) * 2, 0, 1))), s = Math.exp(ls);
      var t = Kit.ease.inOutCubic(Kit.clamp((z - 1.5) * 2, 0, 1)), v = Kit.ease.inOutCubic(Kit.clamp((z - 2.1) / 0.8, 0, 1));
      var sp = Math.sqrt(4 * W * H / N), size = 0.56 * sp * (s < 2.5 ? s : 2.5 * Math.pow(s / 2.5, 0.45)), dust = 1 - Kit.clamp((z - 1.5) * 4, 0, 1);

      // the dust: a cached picture while all of it is in view, then the dots themselves
      if (dust > 0 && s < 2.5) {
        var q = Math.min(2, 2200 / w), id = fig.color('muted') + fig.color('teal') + w + 'x' + h;
        if (id !== key || !img) {
          img = img || document.createElement('canvas'); img.width = Math.round(2 * W * q + 8); img.height = Math.round(2 * H * q + 8); key = id;
          var c2 = img.getContext('2d'), sz = 0.56 * sp * q;
          c2.fillStyle = fig.color('muted', 0.7); dots(c2, NA, N, img.width / 2, img.height / 2, W * q, H * q, sz, 1e5, 1e5);
          c2.fillStyle = fig.color('blue'); dots(c2, NB, NA, img.width / 2, img.height / 2, W * q, H * q, sz, 1e5, 1e5);
          c2.fillStyle = fig.color('teal'); dots(c2, 0, NB, img.width / 2, img.height / 2, W * q, H * q, sz, 1e5, 1e5);
        }
        var iw = img.width / q * s, ih = img.height / q * s;
        ctx.drawImage(img, cx - iw / 2, cy - ih / 2, iw, ih);
      } else if (dust > 0) {
        var out = Math.min(N, Math.ceil(N * 1.25 / (0.92 * s * s)) + 40);
        ctx.fillStyle = fig.color('muted', 0.7 * dust); dots(ctx, NA, Math.max(NA, out), cx, cy, W * s, H * s, size, w, h);
        ctx.fillStyle = fig.color('blue', dust); dots(ctx, NB, NA, cx, cy, W * s, H * s, size, w, h);
        if (z <= 1.5) { ctx.fillStyle = fig.color('teal'); dots(ctx, 0, NB, cx, cy, W * s, H * s, size, w, h); }
      }

      // the nested windows, to area scale
      [[1, 'muted', '17,000,000 lines'], [WA, 'blue', '300,000 lines'], [WB, 'teal', '76,000 lines']].forEach(function (o, n) {
        var a = W * o[0] * s, c = H * o[0] * s, al = dust * Kit.clamp((1.35 * w / 2 - a) / (0.2 * w), 0, 1);
        if (al <= 0) return;
        fig.rect(cx - a, cy - c, 2 * a, 2 * c, { color: o[1], width: 8, alpha: 0.18 * al, radius: 4 }); fig.rect(cx - a, cy - c, 2 * a, 2 * c, { color: o[1], width: 2, alpha: al, radius: 4 });
        tag(o[2], cx, n === 2 && z < 0.9 ? cy + c + 14 : Math.max(16, cy - c - 13), n ? o[1] : 'fg', al, w);
      });

      // 76 dots become 113 nodes; the last 37 split off from the first 37
      if (z > 1.5) {
        var fade = 1 - 0.86 * v, RX = (narrow ? 0.46 : 0.45) * w * (1 + 0.1 * v), RY = 0.45 * h * (1 + 0.1 * v), pos = [];
        for (k = 0; k < 113; k++) { j = k < NB ? k : k - NB; pos.push([Kit.lerp(cx + U[j] * W * s, cx + T[k].x * RX, t), Kit.lerp(cy + V[j] * H * s, cy + T[k].y * RY, t)]); }
        if (t > 0.4) for (b = -1; b < 4; b++) {
          ctx.beginPath();
          for (k = 1; k < 113; k++) if (T[k].b === b) { ctx.moveTo(pos[T[k].p][0], pos[T[k].p][1]); ctx.lineTo(pos[k][0], pos[k][1]); }
          if (b >= 0) { fig.stroke({ color: HUE[b], width: pick === b ? 2.4 : 1.4, alpha: (t - 0.4) / 0.6 * fade * (pick < 0 ? 0.5 : pick === b ? 1 : 0.14) }); ctx.stroke(); }
        }
        var rad = narrow ? 3.6 : 6.5;
        for (k = 112; k >= 0; k--) {
          var o = T[k], big = k === 0 ? 2 : o.d === 1 ? 1.5 : 1, r = Kit.lerp(size / 2, rad * big, t), al = fade * (pick < 0 || o.b === pick || k === 0 ? 1 : 0.2), col = k === 0 ? 'fg' : HUE[o.b];
          if (pick >= 0 && o.b === pick) fig.circle(pos[k][0], pos[k][1], r * 2, { fill: col, alpha: 0.2 * fade });
          for (n = 0; n < 2; n++) {
            var am = n ? t : 1 - t;
            if (am < 0.01) continue;
            ctx.beginPath(); ctx.roundRect(pos[k][0] - r, pos[k][1] - r, 2 * r, 2 * r, r * t); ctx.fillStyle = fig.color(n ? col : 'teal', n ? al * (t < 1 ? t : 1) : al); ctx.fill();
          }
          if (z <= 2.5) spots[k] = pos[k];
        }
      }

      // the seven ideas grow from the root
      if (v > 0) {
        for (k = 0; k < 7; k++) {
          var th = Math.PI * (k - 2) / 3 - Math.PI / 6, f = k ? v : 0, hot = idea < 0 || idea === k, R = (narrow ? 11 : 20) * v * (idea === k ? 1.25 : 1), aa = hot ? 1 : 0.35;
          x = cx + f * 0.35 * w * Math.cos(th); y = cy + f * 0.34 * h * Math.sin(th) - (narrow ? 6 : 10) * v;
          if (z > 2.5) spots[k] = [x, y];
          fig.circle(x, y, R * 2.3, { fill: 'gold', alpha: 0.1 * v * aa }); fig.circle(x, y, R * 1.6, { fill: 'gold', alpha: 0.2 * v * aa });
          fig.circle(x, y, R, { fill: 'gold', alpha: aa, ring: 'stage', ringWidth: 2 });
          if (v > 0.6) tag(IDEAS[k], x, y + R + (narrow ? 15 : 22), 'fg', (v - 0.6) / 0.4 * aa, w);
        }
      }
      var row = z < 1.7 ? ['one dot', '1,000 lines'] : z < 2.45 ? (pick < 0 ? ['theorems', '113'] : ['branch', SIZES[pick] + ' of 113', HUE[pick]]) : ['ideas', '7', 'gold'];
      if (!narrow || z < 2.45) fig.panel([row], { plane: S, at: narrow ? 'se' : 'ne', compact: false });
    };
  }
});
