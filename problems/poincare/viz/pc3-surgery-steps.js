/* One surgery in six stops. Every shape is a surface of revolution about a horizontal axis, drawn from its profile;
   the whole drawing is a function of one number p in [1, 6], so the scrubber, Play, and the step buttons agree. */
Kit.register('pc3-surgery-steps', {
  tex: {
    delta: '\\delta', r: 'r', rho: '\\rho', dr: '\\delta\\rho', h: 'h', omega: '\\Omega_\\rho', m1: 'M_1', m2: 'M_2', m3: 'M_3',
    inf: 'R \\to \\infty', keep: 'R \\le \\rho^{-2}', neck: 'R = h^{-2}', vol: '\\Vol \\ge c\\,h^3',
    before: 'M_1 \\csum M_2', after: 'M_1 \\sqcup M_2', to: '\\longrightarrow', known: 'S^3/G'
  },
  init: function (fig) {
    var NAMES = ['singular time', 'keep the wide part', 'find the neck', 'cut', 'cap', 'resume'];
    var TAU = 2 * Math.PI, clamp = Kit.clamp, lerp = Kit.lerp, smooth = Kit.ease.inOutCubic;
    var P = fig.player({ label: 'Step', min: 1, max: 6, duration: 14, autoplay: false, value: 0, reduced: 0.8,
      pace: function (u, p) { return 0.25 + 1.6 * Math.pow(Math.sin(Math.PI * p), 2); },
      format: function (p) { var k = Math.round(p); return k + ' ' + NAMES[k - 1]; } });
    var glide = fig.tween(1, { ease: 'linear' }), gliding = false;
    function step(d) {
      P.pause();
      var from = P.mapped, to = clamp(d > 0 ? Math.floor(from + 1.02) : Math.ceil(from - 1.02), 1, 6);
      glide.set(from); gliding = true; glide.to(to, 1100 * Math.abs(to - from) + 100);
    }
    fig.button({ label: 'Back', onClick: function () { step(-1); } });
    fig.button({ label: 'Next', onClick: function () { step(1); } });
    var delta = fig.slider({ label: 'Accuracy', tex: 'delta', min: 0.02, max: 0.3, scale: 'log', value: 0.1, format: function (v) { return Kit.fmt(v, 2); } });
    var dl = fig.follow(Math.log(0.1));
    fig.onReset = function () { gliding = false; };

    var N = 60, bufs = [];
    for (var b = 0; b < 24; b++) bufs.push({ x: new Float64Array(N + 12), r: new Float64Array(N + 12), n: 0 });

    /* Radius of a bell with a horn, in units of the bell: a round end, then a trumpet that closes at u = 1. */
    function bell(u, a) {
      if (u < a) { var c = (a - u) / a; return Math.sqrt(Math.max(0, 1 - c * c)); }
      var v = (u - a) / (1 - a);
      return (1 - Math.pow(v, 6)) / (1 + Math.pow(v / 0.38, 2.6));
    }

    return function draw() {
      if (gliding) { P.seek(glide.value); if (!glide.active) gliding = false; }
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 640, p = P.mapped, used = 0;
      var hex = fig.c.stage.trim(), dark = hex[0] === '#' ? parseInt(hex.slice(1, 3), 16) < 128 : false;
      var part = function (k) { return smooth(clamp(p - k, 0, 1)); };
      var drop = part(1), find = part(2), cut = part(3), cap = part(4), go = part(5);
      var d = Math.exp(dl.to(Math.log(delta.value)).value), q = clamp(Math.log(0.3 / d) / Math.log(15), 0, 1);
      var vRho = lerp(0.26, 0.42, q), vH = lerp(0.6, 0.8, q);                    // where the horn has radius rho, and h
      var Rb = Math.min((narrow ? 0.155 : 0.17) * h, 0.13 * w), y1 = (narrow ? 0.22 : 0.25) * h, y2 = (narrow ? 0.585 : 0.65) * h;
      var m = narrow ? 8 : 0.045 * w, L = 0.385 * w - m * 0.5, a = clamp(Rb / L, 0.2, 0.4);
      var lw = narrow ? 1.4 : 1.7;

      function shade(name, y, R, alpha) {                                      // lit from above, in one named color
        var g = ctx.createLinearGradient(0, y - R, 0, y + R);
        g.addColorStop(0, fig.color(name, alpha * (dark ? 0.62 : 0.26)));
        g.addColorStop(0.3, fig.color(name, alpha * (dark ? 0.78 : 0.16)));
        g.addColorStop(1, fig.color(name, alpha * (dark ? 0.16 : 0.66)));
        return g;
      }
      function trace(s, y, open) {                                             // the closed silhouette of a profile
        ctx.beginPath();
        var i;
        for (i = 0; i < s.n; i++) ctx[i ? 'lineTo' : 'moveTo'](s.x[i], y - s.r[i]);
        if (open) ctx.moveTo(s.x[s.n - 1], y + s.r[s.n - 1]);
        for (i = s.n - 1; i >= 0; i--) ctx.lineTo(s.x[i], y + s.r[i]);
        if (!open) ctx.closePath();
      }
      function body(s, y, R, name, alpha, hot0, hot1) {
        if (alpha < 0.01) return;
        trace(s, y);
        ctx.fillStyle = fig.color('stage', alpha); ctx.fill();
        ctx.fillStyle = shade(name, y, R, alpha); ctx.fill();
        if (hot0 != null) {                                                    // curvature: red where the horn is thin
          var g = ctx.createLinearGradient(hot0, 0, hot1, 0);
          g.addColorStop(0, fig.color('red', 0)); g.addColorStop(1, fig.color('red', 0.8 * alpha));
          ctx.fillStyle = g; ctx.fill();
        }
        trace(s, y, true);
        ctx.lineJoin = 'round'; fig.stroke({ color: 'fg', width: lw, alpha: 0.62 * alpha }); ctx.stroke();
      }
      function ghost(s, y, alpha) {
        if (alpha < 0.01) return;
        trace(s, y); fig.stroke({ color: 'muted', width: 1.1, alpha: 0.6 * alpha, dash: [3, 4] }); ctx.stroke(); ctx.setLineDash([]);
      }
      function ring(x, y, r, color, width, alpha) {                            // a cross-sphere: far half faint, near half full
        if (r < 0.5 || alpha < 0.01) return;
        fig.stroke({ color: color, width: width, alpha: alpha * 0.28 });
        ctx.beginPath(); ctx.ellipse(x, y, 0.27 * r, r, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        fig.stroke({ color: color, width: width, alpha: alpha });
        ctx.beginPath(); ctx.ellipse(x, y, 0.27 * r, r, 0, Math.PI / 2, 1.5 * Math.PI); ctx.stroke();
      }
      function sample(from, to, X, R, n, pole) {                                // pole: points crowd toward a round end
        var s = bufs[used++]; s.n = n;
        for (var i = 0; i < n; i++) { var v = i / (n - 1), u = from + (to - from) * (pole ? v * v : v); s.x[i] = X(u); s.r[i] = R(u); }
        return s;
      }

      /* A kept component: bell at x0, horn toward dir. */
      function kept(x0, dir, y, key, lead) {
        var X = function (u) { return x0 + dir * L * u; }, R = function (u) { return Rb * bell(u, a); };
        var U = function (v) { return a + (1 - a) * v; };
        var uRho = U(vRho), uH = U(vH), uN = lerp(uRho, uH, find), rH = R(uH), i, k;
        var whole = sample(0, 1, X, R, N, true);
        if (cut <= 0) body(whole, y, Rb, 'blue', 1, X(U(0.15)), X(1));
        else {
          ghost(whole, y, cut * (1 - 0.35 * go));
          var s = sample(0, uH, X, R, N - 10, true);
          if (cap >= 1) {                                                      // capped, and then rounding out
            for (i = 1; i <= 10; i++) { s.x[s.n] = X(uH) + dir * rH * 1.15 * Math.sin(i * Math.PI / 20); s.r[s.n] = rH * Math.cos(i * Math.PI / 20); s.n++; }
            var cx = x0 + dir * Rb * 1.02;
            for (i = 0; i < s.n; i++) {
              var th = Math.PI * i / (s.n - 1);
              s.x[i] = lerp(s.x[i], cx - dir * Rb * 1.02 * Math.cos(th), 0.9 * go); s.r[i] = lerp(s.r[i], Rb * 1.02 * Math.sin(th), 0.9 * go);
            }
          }
          body(s, y, Rb, 'blue', 1, X(U(0.15)), X(U(lerp(1.05, 3, go))));
          if (cap >= 1) {                                                      // the new cap keeps its color for a while
            ctx.save(); ctx.beginPath(); var xc = s.x[s.n - 11];
            ctx.rect(dir > 0 ? xc : xc - 2 * Rb, y - 1.2 * Rb, 2 * Rb, 2.4 * Rb); ctx.clip();
            body(s, y, Math.max(rH, s.r[s.n - 11]), 'teal', 1 - 0.55 * go); ctx.restore();
          } else {
            var off = 1.5 * Rb * (1 - cap) * dir, c = bufs[used++]; c.n = 11;
            for (i = 0; i <= 10; i++) { c.x[i] = X(uH) + off + dir * rH * 1.15 * Math.sin(i * Math.PI / 20); c.r[i] = rH * Math.cos(i * Math.PI / 20); }
            body(c, y, rH, 'teal', clamp(cap * 3, 0, 1));
            if (cap > 0) ring(c.x[0], y, rH, 'teal', 2, clamp(cap * 3, 0, 1));
          }
          var away = clamp(1.6 * cut - 0.6, 0, 1);                             // the narrow side leaves
          if (away < 1) {
            var t = sample(uH, 1, function (u) { return X(u) + dir * 26 * away; }, R, 22);
            body(t, y, rH, 'blue', 1 - away, X(uH) - dir * 10, X(1));
          }
        }
        for (k = 1; k <= 7; k++) {
          var uk = k <= 3 ? a * k * 0.5 : a + (k - 3) * 0.13;
          if (uk < uH && go < 1) ring(X(uk), y, R(uk), 'blue', 1, 0.5 * (1 - go) * (dark ? 0.9 : 1));
        }
        if (go > 0) for (k = 1; k <= 5; k++) { var e = Math.PI * k / 6; ring(x0 + dir * Rb * 1.02 * (1 - Math.cos(e)), y, Rb * 1.0 * Math.sin(e), 'blue', 1, 0.45 * go); }
        if (go < 1) {
          var rr = R(uRho);                                                    // the edge of the kept set
          ring(X(uRho), y, rr, 'gold', 2.2, Math.max(0.0, drop) * (1 - go));
          if (lead) fig.label('rho', X(uRho), y - rr - 4, { anchor: 's', color: 'gold', size: narrow ? 13 : 16, alpha: drop * (1 - go), id: 'rho' + key });
        }
        if (find > 0 && cap < 1) {                                             // the neck, sliding in to radius h
          var half = 1.7 * R(uN) / L, u1 = cut > 0 ? uH : Math.min(uN + half, 0.98);
          body(sample(Math.max(uN - half, 0), u1, X, R, 16), y, R(uN), 'teal', Math.min(1, find * 4) * (1 - 0.6 * cap));
          ring(X(uN), y, R(uN), cut > 0 ? 'red' : 'teal', cut > 0 ? 3 : 2, 1 - cap);
          if (cut > 0 && cap < 0.6) { var e2 = rH + (narrow ? 7 : 12); fig.line(X(uH), y - e2, X(uH), y + e2, { color: 'red', width: 2.4, alpha: cut * (1 - cap / 0.6) }); }
        }
        if (lead && find > 0 && go < 1) fig.label('h', X(uN), y - R(uN) - (narrow ? 8 : 14), { anchor: 's', color: cut > 0 && cap < 0.5 ? 'red' : 'teal', size: narrow ? 13 : 16, alpha: find * (1 - go), id: 'h' + key });
        if (cap > 0) fig.label(key, x0 + dir * Rb * 0.98, y, { color: 'fg', size: narrow ? 14 : 19, alpha: cap });
        return X(1);
      }

      var tipL = kept(m, 1, y1, 'm1', true), tipR = kept(w - m, -1, y1, 'm2', false), tipC = kept(m, 1, y2, 'm3', false);

      /* What misses the kept set: a double horn between the bells, and a small closed piece. */
      var x0 = tipL + 3, x1 = tipR - 3, rD = 0.2 * Rb, sink = 10 * drop;
      var dh = sample(0, 1, function (u) { return x0 + (x1 - x0) * u; }, function (u) { return 0.45 * rD * Math.pow(4 * u * (1 - u), 0.8); }, 40);
      ghost(dh, y1, drop * (1 - 0.35 * go));
      body(dh, y1 + sink, rD, 'red', 1 - drop);
      var bx = (narrow ? 0.545 : 0.5) * w, bR = 0.24 * Rb;
      var blob = sample(0, 1, function (u) { return bx - bR * 1.25 * Math.cos(Math.PI * u); }, function (u) { return bR * Math.sin(Math.PI * u); }, 30);
      ghost(blob, y2, drop * (1 - 0.35 * go));
      body(blob, y2 + sink, bR, 'red', 1 - drop);
      if (drop > 0) fig.label('known', bx, y2 + bR + 6, { anchor: 'n', color: 'muted', size: narrow ? 11 : 13, alpha: drop });
      if (p < 2) {
        fig.label('inf', (tipL + tipR) / 2, y1 - rD - (narrow ? 8 : 14), { anchor: 's', color: 'red', size: narrow ? 12 : 15, alpha: 1 - drop });
      }

      /* The readout: what this stop did, in symbols and a few words. */
      var k = Math.round(p), rx = narrow ? 0.81 * w : 0.77 * w, ry = y2 - (narrow ? 9 : 12), fs = narrow ? 12.5 : 18, ts = narrow ? 10.5 : 13;
      var word = ['curvature blows up', 'the rest is known', 'almost a cylinder', 'thin side removed', 'connected sum undone', 'flow restarts'][k - 1];
      if (narrow && k === 5) word = 'sum undone';
      if (k === 1) fig.label('inf', rx, ry, { color: 'red', size: fs, id: 'infb' });
      else if (k === 2) fig.label('keep', rx, ry, { color: 'gold', size: fs });
      else if (k === 3) fig.label('neck', rx, ry, { color: 'teal', size: fs });
      else if (k === 4) fig.label('vol', rx, ry, { color: 'red', size: fs });
      else if (narrow) { fig.label('before', rx, ry - 18, { color: 'muted', size: fs }); fig.label('after', rx, ry, { color: 'fg', size: fs }); }
      else fig.mathText([{ tex: 'before', color: 'muted' }, '  ', { tex: 'to', color: 'muted' }, '  ', { tex: 'after', color: 'fg' }], rx, ry, { size: fs, align: 'center' });
      fig.text(word, rx, ry + (narrow ? 17 : 26), { color: 'muted', size: ts, align: 'center', baseline: 'middle' });

      /* The scales on a logarithmic ruler, broken before zero. */
      var ly = h - (narrow ? 26 : 36), lx = narrow ? 22 : 0.09 * w, rw = w - 2 * lx, dec = function (v) { return lx + rw * (-Math.log(v) / Math.LN10) / 4.15; };
      var xh = dec(0.45 * d * d), xe = Math.min(xh + (narrow ? 14 : 26), lx + rw - 20);
      fig.line(lx, ly, xe, ly, { color: 'muted', width: 1.4 });
      fig.line(xe - 2, ly + 5, xe + 3, ly - 5, { color: 'muted', width: 1.4 }); fig.line(xe + 3, ly + 5, xe + 8, ly - 5, { color: 'muted', width: 1.4 });
      fig.line(xe + 6, ly, lx + rw, ly, { color: 'muted', width: 1.4 });
      fig.circle(lx + rw, ly, 3, { fill: 'stage', ring: 'muted', ringWidth: 1.4 });
      fig.text('0', lx + rw, ly + 15, { color: 'muted', size: 12, align: 'center', baseline: 'middle' });
      [['r', 1, 'blue'], ['rho', d, 'gold'], ['dr', d * d, 'muted'], ['h', 0.45 * d * d, 'teal']].forEach(function (s) {
        var x = dec(s[1]);
        fig.line(x, ly - 7, x, ly + 7, { color: s[2], width: s[0] === 'dr' ? 1.4 : 2.6 });
        fig.label(s[0], x, ly + 8, { anchor: 'n', color: s[2], size: narrow ? 12.5 : 15, id: 'ruler' + s[0] });
      });
    };
  }
});
