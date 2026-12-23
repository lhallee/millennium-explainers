/* One spectrum, two readings. The ribbon is sum_j c_j e^(-E_j z) with z = tau e^(i phi), for tau in [0, 6]: real part up,
   imaginary part in depth. At phi = 0 it is a flat decay, and at 90 degrees it is a coil. The three levels are a model. */
Kit.register('ym-os-bridge', {
  tex: { E: 'E', tau: '\\tau', it: 'i\\tau', z: 'z=\\tau e^{i\\varphi}', phi: '\\varphi', re: '\\Re', im: '\\Im', sum: '\\textstyle\\sum_j c_j\\,e^{-E_jz}' },
  init: function (fig) {
    var C = [1, 0.6, 0.3], E0 = [0.6, 1.4, 2.6], TMAX = 6, N = 180, HALF = Math.PI / 2;
    var re = new Float64Array(N + 1), im = new Float64Array(N + 1);
    function fill(E, phi, count) {
      var ca = Math.cos(phi), sa = Math.sin(phi);
      if (phi >= HALF - 1e-9) ca = 0;
      for (var i = 0; i <= N; i++) {
        var t = TMAX * i / N, x = 0, y = 0;
        for (var j = 0; j < count; j++) { var m = C[j] * Math.exp(-E[j] * t * ca), p = E[j] * t * sa; x += m * Math.cos(p); y -= m * Math.sin(p); }
        re[i] = x; im[i] = y;
      }
    }
    (function () {
      var bad = 0, i;
      fill(E0, 0, 3); for (i = 0; i <= N; i++) bad = Math.max(bad, Math.abs(im[i]));
      fill(E0, HALF, 1); for (i = 0; i <= N; i++) bad = Math.max(bad, Math.abs(Math.hypot(re[i], im[i]) - 1));
      if (bad > 1e-12) console.error('ym-os-bridge: startup check failed by', bad);
    })();

    var turn = fig.player({ label: 'Direction of time', duration: 3.5, autoplay: false, value: 1, reduced: 1, format: function (u) { return Math.round(90 * u) + '°'; } });
    var G = { dx: 0, dy: 0, R: 1 };
    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    var V = fig.plane({ x: [0, 1], y: [0, 4], pad: { t: 34, r: 6, b: 20, l: 30 }, box: function (w, h) { return [0, 0, w * (w < 620 ? 0.26 : 0.21), h]; } });
    var levels = E0.map(function (e, j) {
      return fig.drag({ plane: V, x: 0.9 * C[j], y: e, r: 6.5, color: 'violet', constrain: function (x, y) { return [0.9 * C[j], Kit.clamp(y, 0, 4)]; } });
    });
    var hand = fig.drag({ plane: S, x: 0.5, y: 0.5, r: 8, color: 'fg', constrain: function (x, y) {
      var a = Kit.clamp(Math.atan2(G.dy - (1 - y) * fig.h, x * fig.w - G.dx), 0, HALF);
      turn.pause(); turn.set(a / HALF);
      return onArc(a);
    } });
    function onArc(a) { return [(G.dx + G.R * Math.cos(a)) / fig.w, 1 - (G.dy - G.R * Math.sin(a)) / fig.h]; }

    return function draw() {
      var w = fig.w, h = fig.h, small = w < 620, c = fig.ctx, i, j, phi = turn.value * HALF, ls = small ? 13 : 16;
      var E = levels.map(function (l) { return l.y; });

      // the spectrum: it never moves while the dial turns
      var b = V.box;
      V.axes({ x: false, edge: true, yStep: 1 });
      fig.label('E', b.l, b.t - 6, { anchor: 's', color: 'violet', size: ls });
      for (j = 0; j < 3; j++) {
        fig.line(V.X(0), V.Y(E[j]), V.X(0.9 * C[j]), V.Y(E[j]), { color: 'violet', width: 11, alpha: 0.14 });
        fig.line(V.X(0), V.Y(E[j]), V.X(0.9 * C[j]), V.Y(E[j]), { color: 'violet', width: 3 });
      }

      // the dial for the direction of time
      var x0 = w * (small ? 0.31 : 0.26), R = small ? w * 0.15 : Math.min(w * 0.15, h * 0.34), dy = h * 0.5 + R / 2, p;
      G.dx = x0; G.dy = dy; G.R = R;
      c.beginPath(); c.moveTo(x0, dy); c.arc(x0, dy, R, 0, -HALF, true); c.closePath(); c.fillStyle = fig.color('muted', 0.07); c.fill();
      fig.stroke({ color: 'muted', width: 1.5 }); c.beginPath(); c.arc(x0, dy, R, 0, -HALF, true); c.stroke();
      fig.line(x0, dy, x0 + R, dy, { color: 'muted', width: 1.2 }); fig.line(x0, dy, x0, dy - R, { color: 'muted', width: 1.2 });
      for (i = 0; i <= 6; i++) {
        var ta = i * HALF / 6;
        fig.line(x0 + (R - 5) * Math.cos(ta), dy - (R - 5) * Math.sin(ta), x0 + R * Math.cos(ta), dy - R * Math.sin(ta), { color: 'muted', width: 1.2 });
      }
      c.beginPath(); c.moveTo(x0, dy); c.arc(x0, dy, R * 0.45, 0, -phi, true); c.closePath(); c.fillStyle = fig.color('fg', 0.12); c.fill();
      fig.arrow(x0, dy, x0 + (R - 9) * Math.cos(phi), dy - (R - 9) * Math.sin(phi), { color: 'fg', width: 3, head: small ? 8 : 11 });
      p = onArc(phi); hand.x = p[0]; hand.y = p[1];
      fig.label('tau', x0 + R, dy + 13, { anchor: 'n', color: 'muted', size: ls });
      fig.label('it', x0 + 4, dy - R - 13, { anchor: 's', color: 'muted', size: ls });
      if (phi > 0.35) fig.label('phi', x0 + R * 0.6 * Math.cos(phi / 2), dy - R * 0.6 * Math.sin(phi / 2), { anchor: 'c', color: 'fg', size: ls });
      if (!small) fig.label('z', x0 + R / 2, dy + 42, { anchor: 'n', color: 'fg', size: 15 });

      // the ribbon in perspective: tau to the right, Re up, Im toward the reader
      var xl = small ? w * 0.56 : w * 0.5, xr = w - (small ? 14 : 30), H = Math.min(h * 0.19, (xr - xl) * 0.3), oy = h * 0.5, sx = (xr - xl - H * 1.0) / TMAX, xo = xl + H * 0.55;
      function X(t, y) { return xo + sx * t - 0.42 * H * y; }
      function Y(x, y) { return oy - H * x + 0.36 * H * y; }
      var floor = 1.95, a = Math.sin(phi);
      c.beginPath(); c.moveTo(X(0, -1.4), Y(-floor, -1.4)); c.lineTo(X(TMAX, -1.4), Y(-floor, -1.4)); c.lineTo(X(TMAX, 1.4), Y(-floor, 1.4)); c.lineTo(X(0, 1.4), Y(-floor, 1.4)); c.closePath();
      c.fillStyle = fig.color('muted', 0.07); c.fill();
      fig.stroke({ color: 'grid', width: 1 }); c.beginPath();
      for (i = 0; i <= TMAX; i++) { c.moveTo(X(i, -1.4), Y(-floor, -1.4)); c.lineTo(X(i, 1.4), Y(-floor, 1.4)); }
      c.stroke();
      fig.arrow(X(0, 0), Y(0, 0), X(TMAX, 0) + 10, Y(0, 0), { color: 'muted', width: 1.2, head: 6 });
      fig.line(X(0, 0), Y(-1.5, 0), X(0, 0), Y(2.1, 0), { color: 'muted', width: 1.2 });
      fig.line(X(0, -1.4), Y(0, -1.4), X(0, 1.4), Y(0, 1.4), { color: 'muted', width: 1.2 });
      fig.label('re', X(0, 0), Y(2.1, 0) - 2, { anchor: 's', color: 'muted', size: small ? 11.5 : 14 });
      fig.label('im', X(0, 1.4) - 2, Y(0, 1.4), { anchor: 'ne', color: 'muted', size: small ? 11.5 : 14 });
      fig.label('tau', X(TMAX, 0) + 8, Y(0, 0) - 8, { anchor: 'se', color: 'muted', size: ls, id: 'tau2' });

      // the Euclidean reading stays as a guide
      fill(E, 0, 3);
      fig.stroke({ color: 'blue', width: 1.8, dash: [6, 5], alpha: 0.9 }); c.beginPath();
      for (i = 0; i <= N; i += 3) c.lineTo(X(TMAX * i / N, 0), Y(re[i], 0));
      c.stroke(); c.setLineDash([]);

      fill(E, phi, 3);
      fig.stroke({ color: 'muted', width: 2, alpha: 0.4 }); c.beginPath();
      for (i = 0; i <= N; i += 2) c.lineTo(X(TMAX * i / N, im[i]), Y(-floor, im[i]));
      c.stroke();
      // spokes and web, the half behind the axis fainter than the half in front
      for (var side = 0; side < 2; side++) {
        c.beginPath();
        for (i = 0; i < N; i++) {
          if ((im[i] + im[i + 1] > 0) !== (side === 1)) continue;
          var u = TMAX * i / N, v = TMAX * (i + 1) / N;
          c.moveTo(X(u, 0), Y(0, 0)); c.lineTo(X(u, im[i]), Y(re[i], im[i])); c.lineTo(X(v, im[i + 1]), Y(re[i + 1], im[i + 1])); c.lineTo(X(v, 0), Y(0, 0));
        }
        c.fillStyle = fig.color('gold', side ? 0.24 : 0.13); c.fill();
        fig.stroke({ color: 'gold', width: 1, alpha: side ? 0.55 : 0.3 }); c.beginPath();
        for (i = 0; i <= N; i += 5) {
          if ((im[i] > 0) !== (side === 1)) continue;
          c.moveTo(X(TMAX * i / N, 0), Y(0, 0)); c.lineTo(X(TMAX * i / N, im[i]), Y(re[i], im[i]));
        }
        c.stroke();
        fig.stroke({ color: 'gold', width: side || a < 0.02 ? 3.2 : 2, alpha: side || a < 0.02 ? 1 : 0.65 }); c.beginPath();
        for (i = 0; i < N; i++) {
          if ((im[i] + im[i + 1] > 0) !== (side === 1)) continue;
          c.moveTo(X(TMAX * i / N, im[i]), Y(re[i], im[i])); c.lineTo(X(TMAX * (i + 1) / N, im[i + 1]), Y(re[i + 1], im[i + 1]));
        }
        c.stroke();
      }
      fig.label('sum', (xl + xr) / 2 + (small ? 14 : 30), small ? 6 : 26, { anchor: 'n', color: 'gold', size: small ? 11.5 : 16 });
    };
  }
});
