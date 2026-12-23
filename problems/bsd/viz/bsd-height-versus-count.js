/* One table of heights summed twice. By rows the total is at least 2m, by columns at most m plus the defect Q, so Q >= m.
   Beside it, the computed average T_L for conductors 37, 389, and 5077 (all primes up to 10^5, 161 values of L from 2 to
   log 10^5, times 1000), which tends to the analytic rank m like 1/L. */
Kit.register('bsd-height-versus-count', {
  tex: { twom: '2m', m: 'm', Q: '\\mathcal Q', T: 'T_L', L: 'L', N: 'N', lim: '\\ran=m', rows: '\\textstyle\\sum_{\\text{rows}}', cols: '\\textstyle\\sum_{\\text{columns}}' },
  init: function (fig) {
    var TL = {
      37: [1081,1096,1101,1101,1094,1083,1072,1067,1076,1084,1093,1103,1112,1118,1129,1137,1144,1150,1154,1157,1156,1157,1158,1159,1152,1148,1143,1138,1133,1130,1131,1130,1135,1143,1150,1155,1158,1162,1162,1159,1155,1151,1151,1150,1147,1140,1138,1140,1140,1141,1143,1144,1141,1141,1140,1137,1137,1137,1138,1140,1140,1140,1140,1140,1139,1138,1138,1138,1135,1134,1129,1124,1121,1120,1120,1123,1126,1129,1130,1131,1131,1131,1128,1124,1123,1123,1122,1123,1120,1117,1116,1116,1116,1115,1114,1113,1114,1115,1116,1117,1116,1114,1113,1113,1113,1112,1111,1111,1110,1109,1108,1106,1105,1105,1104,1103,1103,1104,1104,1104,1103,1103,1103,1102,1102,1102,1102,1102,1101,1100,1100,1099,1098,1097,1095,1093,1092,1092,1093,1094,1094,1095,1095,1095,1095,1095,1094,1093,1092,1091,1090,1089,1089,1088,1087,1087,1087,1088,1088,1088,1087],
      389: [1009,1058,1093,1120,1147,1172,1192,1214,1245,1272,1300,1329,1354,1376,1401,1436,1466,1483,1499,1512,1528,1544,1557,1564,1577,1584,1588,1591,1599,1607,1612,1611,1610,1605,1603,1601,1598,1597,1598,1602,1608,1619,1632,1646,1660,1676,1690,1701,1711,1717,1722,1724,1727,1731,1735,1738,1742,1744,1746,1749,1751,1754,1756,1758,1759,1761,1763,1766,1768,1771,1773,1773,1774,1774,1774,1774,1776,1777,1780,1784,1787,1790,1794,1799,1801,1804,1808,1810,1811,1812,1814,1819,1825,1830,1834,1836,1836,1837,1837,1837,1838,1838,1840,1840,1839,1839,1837,1835,1833,1833,1835,1837,1838,1840,1842,1843,1846,1848,1850,1853,1856,1858,1861,1864,1865,1866,1866,1867,1868,1869,1869,1868,1869,1871,1871,1872,1872,1873,1875,1876,1877,1878,1878,1878,1878,1879,1878,1877,1877,1876,1876,1877,1878,1880,1882,1884,1886,1887,1887,1888,1889],
      5077: [1230,1277,1311,1337,1352,1362,1368,1381,1408,1431,1458,1488,1513,1535,1559,1589,1618,1655,1688,1718,1753,1783,1807,1829,1855,1880,1901,1920,1937,1951,1966,1982,2002,2020,2040,2059,2081,2102,2126,2153,2180,2203,2225,2242,2256,2267,2273,2279,2282,2285,2287,2288,2286,2284,2284,2281,2283,2286,2288,2292,2297,2301,2305,2309,2317,2324,2333,2340,2349,2358,2368,2377,2386,2393,2401,2407,2412,2418,2423,2430,2438,2447,2458,2467,2476,2482,2485,2488,2491,2495,2499,2505,2509,2512,2516,2521,2527,2531,2534,2535,2537,2538,2540,2543,2546,2549,2551,2554,2557,2559,2561,2563,2565,2568,2571,2575,2577,2579,2579,2579,2579,2581,2582,2584,2586,2588,2590,2593,2597,2601,2605,2611,2618,2623,2627,2630,2633,2635,2638,2642,2645,2648,2651,2654,2656,2659,2661,2664,2666,2667,2668,2670,2669,2669,2669,2668,2667,2668,2669,2670,2671]
    };
    var COND = [0, 37, 389, 5077], EULER = 0.5772156649, L1 = Math.log(1e5), NP = 160;
    var refill = fig.tween(1);
    var ms = fig.slider({ label: 'Points', tex: 'm', min: 1, max: 3, step: 1, value: 2, onInput: function () { refill.set(0); refill.to(1, 1300, 'linear'); } });
    var ls = fig.slider({ label: 'Length', tex: 'L', min: 2, max: 11.51, step: 0.01, value: 9.21, format: function (v) { return v.toFixed(2); } });
    var tg = fig.toggle({ label: 'Remove first correction', value: false });
    var fix = fig.follow(0, { tau: 0.16 }), top = fig.follow(2.9, { tau: 0.2 });
    fig.onReset = function () { refill.set(0); refill.to(1, 1300, 'linear'); };
    function split(w) { return Math.round(w * (w < 620 ? 0.45 : 0.46)); }
    var P = fig.plane({
      x: [2, 11.7], y: [-0.45, 2.9], pad: 0,
      box: function (w, h) { return w < 620 ? [split(w) + 22, 12, w - 8, h - 24] : [split(w) + 46, 26, w - 28, h - 36]; }
    });
    fig.probe({ plane: P, crosshair: false, marker: false, pick: function (x) { ls.set(Kit.clamp(Math.round(x * 100) / 100, 2, 11.51)); } });
    function corr(m, L) { return 2 / L * (Math.log(2 * Math.PI / Math.sqrt(COND[m])) + EULER); }
    function raw(m, L) {
      var a = TL[COND[m]], u = Kit.clamp((L - 2) / (L1 - 2), 0, 1) * NP, i = Math.min(NP - 1, Math.floor(u));
      return (a[i] + (a[i + 1] - a[i]) * (u - i)) / 1000;
    }
    function seg(t, a, b) { var u = Kit.clamp((t - a) / (b - a), 0, 1); return 1 - Math.pow(1 - u, 3); }
    /* an oblique glass block: front face with bottom left corner (x, y), then the lit top and the shaded side */
    function block(x, y, w, h, d, col, alpha) {
      if (h < 0.6) return;
      var c = fig.ctx, ex = 0.8 * d, ey = 0.5 * d;
      function face(p, a) { c.beginPath(); for (var i = 0; i < p.length; i += 2) c[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); c.closePath(); c.fillStyle = fig.color(a < 0 ? 'stage' : col, a < 0 ? 1 : a * alpha); c.fill(); }
      face([x, y, x + w, y, x + w + ex, y - ey, x + w + ex, y - h - ey, x + ex, y - h - ey, x, y - h], -1);
      face([x, y, x + w, y, x + w, y - h, x, y - h], 0.5);
      face([x, y - h, x + w, y - h, x + w + ex, y - h - ey, x + ex, y - h - ey], 0.8);
      face([x + w, y, x + w + ex, y - ey, x + w + ex, y - h - ey, x + w, y - h], 0.28);
      fig.stroke({ color: col, width: 1.2, alpha: 0.95 * alpha }); c.lineJoin = 'round';
      c.strokeRect(x, y - h, w, h);
      c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + ex, y - h - ey); c.lineTo(x + w + ex, y - h - ey); c.lineTo(x + w, y - h); c.moveTo(x + w + ex, y - h - ey); c.lineTo(x + w + ex, y - ey); c.lineTo(x + w, y); c.stroke();
    }

    function table(m, w, h, sm) {
      var c = fig.ctx, t = refill.value, W = split(w), d = sm ? 7 : 15, i, j;
      var tx = sm ? 8 : W * 0.06, tw = W * (sm ? 0.36 : 0.40), base = h - (sm ? 34 : 56), ph = base - (sm ? 34 : 62);
      var rh = ph / 4, cw = tw / 3, bh = rh * (sm ? 0.5 : 0.52), x0 = tx + (3 - m) * cw / 2;
      // the slab the table stands on
      for (i = 0; i < 4; i++) {
        var y = base - (3 - i) * rh, in1 = seg(t, i * 0.09, i * 0.09 + 0.3);
        fig.line(x0 - 3, y + 1, x0 + m * cw + 3, y + 1, { color: 'muted', width: 1, alpha: 0.4 });
        for (j = 0; j < m; j++) if (in1 > 0.02) block(x0 + j * cw + cw * 0.12 - (1 - in1) * 22, y, cw * 0.62, bh, d * 0.75, 'gold', in1);
      }
      // two bars, filled by rows and by columns
      var bw = W * (sm ? 0.13 : 0.12), b1 = W * (sm ? 0.52 : 0.57), b2 = W * (sm ? 0.75 : 0.79), unit = ph * 0.94 / (2 * m) * (0.62 + 0.38 * m / 3);
      var h1 = 2 * m * unit * seg(t, 0.3, 0.62), h2 = m * unit * seg(t, 0.36, 0.62), h3 = m * unit * seg(t, 0.64, 1);
      var g = c.createRadialGradient(b2 + bw / 2, base - 1.5 * m * unit, 4, b2 + bw / 2, base - 1.5 * m * unit, bw * 1.9);
      g.addColorStop(0, fig.color('blue', 0.3 * seg(t, 0.64, 1))); g.addColorStop(1, fig.color('blue', 0));
      c.fillStyle = g; c.fillRect(b2 - bw * 1.5, base - 1.5 * m * unit - bw * 2, bw * 4, bw * 4);
      fig.line(b1 - 6, base + 1, b2 + bw + d + 4, base + 1, { color: 'muted', width: 1.4, alpha: 0.6 });
      for (i = 0; i < 4; i++) block(b1, base - i * h1 / 4, bw, h1 / 4 - 0.5, d, 'gold', 1);
      block(b2, base, bw, h2 - 0.5, d, 'gold', 1);
      block(b2, base - h2, bw, h3, d, 'blue', 1);
      if (h1 > 4) fig.line(b1 - 5, base - h1, b2 + bw + d + 3, base - h1, { color: 'fg', width: 1.4, dash: [5, 4], alpha: 0.75 });
      var fs = sm ? 13 : 18;
      fig.label('twom', b1 + bw / 2 + d * 0.4, base - h1 - d * 0.5 - 3, { anchor: 's', color: 'gold', size: fs });
      if (h2 > fs) fig.label('m', b2 + bw / 2, base - h2 / 2, { color: 'fg', size: fs });
      if (h3 > fs) fig.label('Q', b2 + bw / 2, base - h2 - h3 / 2, { color: 'fg', size: fs });
      fig.label('rows', b1 + bw / 2, base + 5, { anchor: 'n', color: 'muted', size: sm ? 10 : 13.5 });
      fig.label('cols', b2 + bw / 2 + (sm ? 1 : 0), base + 5, { anchor: 'n', color: 'muted', size: sm ? 10 : 13.5 });
    }

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, sm = w < 620, m = ms.value, L = ls.value, k = fix.to(tg.value ? 1 : 0).value, i, x;
      P.view.y1 = top.to(m + 0.9).value; if (P.update) P.update();
      table(m, w, h, sm);
      P.grid({ xStep: sm ? 3 : 1, yStep: 1 });
      P.axes({ xStep: sm ? 3 : 1, yStep: 1, edge: true });
      P.hline(m, { color: 'violet', width: 2 });
      function val(l) { return raw(m, l) - k * corr(m, l); }
      function trace(f, to, st) {
        c.beginPath(); for (i = 0; i <= NP; i++) { x = 2 + (L1 - 2) * i / NP; if (x > to) { c.lineTo(P.X(to), P.Y(f(to))); break; } c[i ? 'lineTo' : 'moveTo'](P.X(x), P.Y(f(x))); }
        c.lineJoin = 'round'; fig.stroke(st); c.stroke(); c.setLineDash([]);
      }
      if (k > 0.01) trace(function (l) { return raw(m, l); }, L1, { color: 'blue', width: 1.4, dash: [4, 4], alpha: 0.6 * k });
      trace(val, L1, { color: 'blue', width: 1.6, alpha: 0.32 });
      trace(val, L, { color: 'blue', width: 9, alpha: 0.15 });
      trace(val, L, { color: 'blue', width: 2.8 });
      var px = P.X(L), py = P.Y(val(L));
      fig.line(px, py, px, P.Y(P.view.y0), { color: 'muted', width: 1.2, dash: [3, 4], alpha: 0.8 });
      fig.line(px, py, px, P.Y(m), { color: 'violet', width: 2.4, alpha: 0.7 });
      fig.circle(px, py, sm ? 4.5 : 6, { fill: 'blue', ring: 'stage', ringWidth: 2 });
      fig.label('lim', P.X(2) + 6, P.Y(m) - 4, { anchor: 'sw', color: 'violet', size: sm ? 12.5 : 16 });
      fig.label('L', P.X(P.view.x1) - 2, P.Y(P.view.y0) - 5, { anchor: 'se', color: 'muted', size: sm ? 13 : 16 });
      fig.panel([[{ tex: 'N' }, String(COND[m]), 'fg'], [{ tex: 'L' }, L.toFixed(2), 'fg'], [{ tex: 'T' }, val(L).toFixed(3), 'blue']],
        { plane: P, at: 'se', id: 'v', size: sm ? 12 : 13, margin: sm ? 22 : 30 });
    };
  }
});
