/* A field in four variables as a finite table. Left: the quarter plane (r, |y3|) in rectangular cells that widen with
   distance, morphing to the compactified radius sigma = |y| / (|y| + 1). Center: the ring over the picked cell, carrying
   sum exp(-|i1| - |i2|) cos(2 pi (2 i2 - i1) theta - 19 i1 phi) over the kept harmonics; the band inside it shows the
   picked harmonic alone. Right: the lattice of harmonics. The envelope and the weights are toys. */
Kit.register('ns-harmonic-cells', {
  tex: { r: 'r', z: '\\abs{y_3}', inf: '\\sigma=1', i1: '\\iota_1', i2: '\\iota_2', th: '\\theta', table: '\\text{cells}\\times\\text{harmonics}', E: 'E_\\iota' },
  init: function (fig) {
    var fmt = Kit.fmt, M = 9, FAR = 4.2, LAT = 6, SEG = 19 * 24, LEV = 7, TAU = 2 * Math.PI;
    var keep = fig.slider({ label: 'Harmonics kept', min: 1, max: 6, step: 1, value: 3 });
    var comp = fig.toggle({ label: 'Compactified radius', value: false });
    var time = fig.player({ label: 'Phase', tex: 'th', duration: 12, loop: true, value: 0, reduced: 0, format: function (v) { return v.toFixed(2); } });
    var pick = { a: 4, b: 3 }, dot = { p: 1, q: 1 };
    fig.onReset = function () { pick = { a: 4, b: 3 }; dot = { p: 1, q: 1 }; };
    var morph = fig.follow(0, { tau: 0.2 }), kF = fig.follow(3, { tau: 0.1 });

    /* Cell edges are equally spaced in sigma, so in r they widen: 1/8, 2/7, 1/2, 4/5, 5/4, 2, 7/2, 8, infinity. */
    var edge = [];
    for (var i = 0; i <= M; i++) edge.push(i === M ? 1e4 : i / (M - i));
    var SUB = 10, lines = [];                                   // edge polylines as (cos, sin, rho)
    (function () {
      for (var k = 0; k <= M; k++) for (var dir = 0; dir < 2; dir++) {
        var pts = new Float64Array(3 * (M * SUB + 1));
        for (var s = 0; s <= M * SUB; s++) {
          var v = s === M * SUB ? 1e4 : s / (M * SUB - s), x = dir ? v : edge[k], y = dir ? edge[k] : v, rho = Math.hypot(x, y) || 1e-9;
          pts[3 * s] = x / rho; pts[3 * s + 1] = y / rho; pts[3 * s + 2] = rho;
        }
        lines.push(pts);
      }
    })();
    var t = 0;
    function shown(rho) { return (1 - t) * rho / FAR + t * rho / (rho + 1); }    // radius on the panel, 1 at its edge
    function trace(pts, a, b, start) {
      var ctx = fig.ctx, X0 = A.X(0), Y0 = A.Y(0), U = A.X(1) - X0, step = a <= b ? 1 : -1;
      for (var s = a; s !== b + step; s += step) {
        var R = Math.min(shown(pts[3 * s + 2]), 40) * U, x = X0 + R * pts[3 * s], y = Y0 - R * pts[3 * s + 1];
        if (start && s === a) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
    }
    function cellPath(a, b) {                                  // the outline of cell (a, b), counterclockwise
      var ctx = fig.ctx;
      ctx.beginPath();
      trace(lines[2 * b + 1], a * SUB, (a + 1) * SUB, true); trace(lines[2 * (a + 1)], b * SUB, (b + 1) * SUB);
      trace(lines[2 * (b + 1) + 1], (a + 1) * SUB, a * SUB); trace(lines[2 * a], (b + 1) * SUB, b * SUB);
      ctx.closePath();
    }
    function cellCenter(a, b) {
      var c = function (k) { var s = (k + 0.5) / M; return s / (1 - s); }, x = c(a), y = c(b), rho = Math.hypot(x, y), s = rho / (rho + 1);
      return { x: x / rho * shown(rho), y: y / rho * shown(rho), env: 4 * s * (1 - s) };
    }

    var A = fig.plane({ x: [0, 1.04], y: [0, 1.04], equal: true, pad: { t: 22, r: 6, b: 26, l: 26 },
      box: function (w, h) { return w < 640 ? [0, 0, 0.47 * w, h] : [0, 0.145 * h, 0.35 * w, 0.985 * h]; } });
    var B = fig.plane({ x: [-LAT - 0.7, LAT + 0.7], y: [-LAT - 0.7, LAT + 0.7], equal: true, pad: { t: 22, r: 14, b: 22, l: 8 },
      box: function (w, h) { return w < 640 ? [w + 10, 0, w + 210, 200] : [0.73 * w, 0.08 * h, w, 0.8 * h]; } });
    function cellAt(x, y) {
      var R = Math.hypot(x, y), lo = 0, hi = 1e4, k;
      if (R < 1e-6 || (t > 0.5 && R >= 1)) return null;
      for (k = 0; k < 50; k++) { var m = (lo + hi) / 2; if (shown(m) < R) lo = m; else hi = m; }
      var f = function (v) { return Math.min(M - 1, Math.floor(M * v / (v + 1))); };
      return { a: f(lo * x / R), b: f(lo * y / R) };
    }
    function dotAt(x, y) { var p = Math.round(x), q = Math.round(y); return Math.abs(p) <= LAT && Math.abs(q) <= LAT ? { p: p, q: q } : null; }
    var pa = fig.probe({ plane: A, crosshair: false, marker: false, pick: function (x, y) { pick = cellAt(x, y) || pick; } });
    var pb = fig.probe({ plane: B, crosshair: false, marker: false, pick: function (x, y) { dot = dotAt(x, y) || dot; } });

    var cosT = new Float64Array(SEG + 1), sinT = new Float64Array(SEG + 1), val = new Float64Array(SEG), one = new Float64Array(SEG);
    for (i = 0; i <= SEG; i++) { cosT[i] = Math.cos(TAU * i / SEG); sinT[i] = Math.sin(TAU * i / SEG); }

    /* An annulus of colored steps. Segments of one level share a path, and runs of a level share an arc. */
    function band(vals, cx, cy, r0, r1, bump, warm, cool, top) {
      var ctx = fig.ctx;
      for (var L = -LEV; L <= LEV; L++) {
        if (!L) continue;
        var any = false, s = 0;
        ctx.beginPath();
        while (s < SEG) {
          if (Math.round(LEV * Math.max(-1, Math.min(1, vals[s]))) !== L) { s++; continue; }
          var e = s; while (e < SEG && Math.round(LEV * Math.max(-1, Math.min(1, vals[e]))) === L) e++;
          var k, R;
          for (k = s; k <= e; k++) { R = r1 + bump * vals[k % SEG]; ctx[k === s ? 'moveTo' : 'lineTo'](cx + R * cosT[k], cy - R * sinT[k]); }
          for (k = e; k >= s; k--) ctx.lineTo(cx + r0 * cosT[k], cy - r0 * sinT[k]);
          ctx.closePath(); any = true; s = e;
        }
        if (any) { ctx.fillStyle = fig.color(L > 0 ? warm : cool, top * Math.abs(L) / LEV); ctx.fill(); }
      }
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 640, th = time.value, K = kF.to(keep.value).value, k, s;
      t = morph.to(comp.value ? 1 : 0).value;
      var hc = pa.active ? cellAt(pa.x, pa.y) : null, hd = !narrow && pb.active ? dotAt(pb.x, pb.y) : null;

      // left: the envelope sigma (1 - sigma) as one radial fill, then the cells
      var ab = A.box, ox = A.X(0), oy = A.Y(0), U = A.X(1) - ox;
      ctx.save(); ctx.beginPath();
      if (t > 0.001) { ctx.rect(ab.l, ab.t, ab.w, ab.h); ctx.clip(); ctx.beginPath(); }
      var Rm = 1.45 - 0.45 * t, gr = ctx.createRadialGradient(ox, oy, 0, ox, oy, Rm * U);
      for (k = 0; k <= 18; k++) {                              // stops at equal steps of sigma
        var sg = k / 18 * 0.999, at = shown(sg / (1 - sg)) / Rm;
        if (at <= 1) gr.addColorStop(at, fig.color('blue', 0.05 + 2.4 * sg * (1 - sg)));
      }
      ctx.rect(ab.l, ab.t, ab.w, ab.h); ctx.clip();
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.arc(ox, oy, Rm * U, -Math.PI / 2, 0); ctx.closePath(); ctx.fillStyle = gr; ctx.fill();
      fig.stroke({ color: 'stage', width: 1.6, alpha: 0.9 }); ctx.beginPath();
      for (k = 0; k < lines.length - 2; k++) trace(lines[k], 0, M * SUB, true);
      ctx.stroke();
      fig.stroke({ color: 'muted', width: 0.9, alpha: 0.75 }); ctx.stroke();
      if (hc) { cellPath(hc.a, hc.b); ctx.fillStyle = fig.color('fg', 0.12); ctx.fill(); }
      cellPath(pick.a, pick.b); ctx.fillStyle = fig.color('gold', 0.3); ctx.fill(); fig.stroke({ color: 'gold', width: 2.4 }); ctx.stroke();
      if (t > 0.5) { fig.stroke({ color: 'violet', width: 2.2, alpha: 2 * t - 1, dash: [2, 4] }); ctx.beginPath(); ctx.arc(ox, oy, U, -Math.PI / 2, 0); ctx.stroke(); ctx.setLineDash([]); }
      ctx.restore();
      fig.arrow(ox, oy, ab.r + 2, oy, { color: 'muted', width: 1.3, head: 7 });
      fig.arrow(ox, oy, ox, ab.t - 4, { color: 'muted', width: 1.3, head: 7 });
      fig.label('r', ab.r, oy + 5, { anchor: 'ne', size: 14, color: 'muted' });
      fig.label('z', ox + 7, ab.t - 6, { anchor: 'sw', size: 14, color: 'muted', dy: 4 });
      if (t > 0.5) fig.label('inf', ox + 0.74 * U, oy - 0.74 * U, { anchor: 'sw', size: 13, color: 'violet', alpha: 2 * t - 1 });
      if (t < 0.3) [1, 2, 3, 4].forEach(function (v) { var x = ox + v / FAR * U; fig.line(x, oy, x, oy + 4, { color: 'muted', width: 1 }); fig.text(String(v), x, oy + 15, { size: 11, color: 'muted', align: 'center', alpha: 1 - t / 0.3 }); });

      // center: the ring
      var c = cellCenter(pick.a, pick.b), cx = narrow ? 0.735 * w : 0.54 * w, cy = 0.5 * h, R = narrow ? Math.min(0.225 * w, 0.4 * h) : Math.min(0.155 * w, 0.4 * h);
      var full = 1, At = 1, P0 = 1, wt = [0];
      for (k = 1; k <= LAT; k++) { var g = Math.max(0, Math.min(1, K - k + 1)) * Math.exp(-k); wt.push(2 * g); full += 2 * g; At += 2 * g * Math.cos(2 * TAU * k * th); P0 += 2 * g; }
      // the i2 sum factors out as At; the round part i1 = 0 is the midtone, so the color shows the rest
      var scale = c.env * At / full / (P0 - 1);
      for (s = 0; s < SEG; s++) {
        var psi = TAU * th + 19 * TAU * (s + 0.5) / SEG, v = 0;
        for (k = 1; k <= LAT && wt[k] > 0; k++) v += wt[k] * Math.cos(k * psi);
        val[s] = v * scale;
        one[s] = Math.cos(TAU * (2 * dot.q - dot.p) * th - 19 * dot.p * TAU * (s + 0.5) / SEG);
      }
      var pc = [A.X(Math.min(c.x, 1.02)), A.Y(Math.min(c.y, 1.02))], r0 = 0.62 * R, r1 = 0.88 * R, inner = 0.44 * R, inner1 = 0.54 * R;
      // the two tangents from the picked cell to the ring
      var far = Math.hypot(pc[0] - cx, pc[1] - cy), dir = Math.atan2(pc[1] - cy, pc[0] - cx), open = Math.acos(Math.min(1, 0.91 * R / far));
      fig.line(pc[0], pc[1], cx + 0.91 * R * Math.cos(dir + open), cy + 0.91 * R * Math.sin(dir + open), { color: 'gold', width: 1.2, alpha: 0.75 });
      fig.line(pc[0], pc[1], cx + 0.91 * R * Math.cos(dir - open), cy + 0.91 * R * Math.sin(dir - open), { color: 'gold', width: 1.2, alpha: 0.75 });
      ctx.beginPath(); ctx.arc(cx, cy, r1, 0, TAU); ctx.arc(cx, cy, r0, 0, TAU, true); ctx.fillStyle = fig.color('muted', 0.13); ctx.fill();
      band(val, cx, cy, r0, r1, 0.16 * R, 'gold', 'blue', 0.95);
      fig.stroke({ color: 'fg', width: 1.3, alpha: 0.8 }); ctx.beginPath();
      for (s = 0; s <= SEG; s++) { var rr = r1 + 0.16 * R * val[s % SEG]; ctx[s ? 'lineTo' : 'moveTo'](cx + rr * cosT[s], cy - rr * sinT[s]); }
      ctx.closePath(); ctx.stroke();
      fig.stroke({ color: 'muted', width: 1, alpha: 0.8 }); ctx.beginPath(); ctx.arc(cx, cy, r0, 0, TAU); ctx.stroke();
      band(one, cx, cy, inner, inner1, 0, 'teal', 'muted', 0.9);
      if (!narrow) {                                           // the picked harmonic is the inner band
        var lx = cx + inner1 * 0.92, ly = cy - inner1 * 0.39, dx = B.X(dot.p), dy = B.Y(dot.q);
        fig.line(lx, ly, dx, dy, { color: 'stage', width: 4 });
        fig.line(lx, ly, dx, dy, { color: 'teal', width: 1.4 });
        fig.circle(lx, ly, 3, { fill: 'teal', ring: 'stage', ringWidth: 1.5 });
      }
      // a hand at one crest: half a lobe spacing for every half unit of theta
      var ang = -TAU * th / 19, turn = -ang;
      fig.line(cx, cy, cx + 0.4 * R, cy, { color: 'muted', width: 1, dash: [3, 3] });
      fig.line(cx, cy, cx + 0.4 * R * Math.cos(ang), cy - 0.4 * R * Math.sin(ang), { color: 'violet', width: 2 });
      if (turn > 0.01) { fig.stroke({ color: 'violet', width: 1.6 }); ctx.beginPath(); ctx.arc(cx, cy, 0.3 * R, 0, turn); ctx.stroke(); }
      fig.circle(cx, cy, 2.6, { fill: 'violet' });

      if (narrow) return;
      // right: the lattice
      var kr = K + 0.5, bx = B.X(-kr), by = B.Y(kr), bw = B.X(kr) - bx, unit = B.X(1) - B.X(0);
      fig.rect(bx, by, bw, bw, { fill: 'teal', alpha: 0.08 });
      fig.rect(bx, by, bw, bw, { color: 'teal', width: 1.4, dash: [5, 4] });
      fig.line(B.X(-LAT - 0.6), B.Y(0), B.X(LAT + 0.6), B.Y(0), { color: 'muted', width: 1, alpha: 0.5 });
      fig.line(B.X(0), B.Y(-LAT - 0.6), B.X(0), B.Y(LAT + 0.6), { color: 'muted', width: 1, alpha: 0.5 });
      for (var pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        for (var p = -LAT; p <= LAT; p++) for (var q = -LAT; q <= LAT; q++) {
          var inside = Math.max(Math.abs(p), Math.abs(q)) <= Math.round(K);
          if (inside !== (pass === 1)) continue;
          var rd = Math.max(1.1, 0.62 * unit * Math.exp(-(Math.abs(p) + Math.abs(q)) / 2)), X = B.X(p), Y = B.Y(q);
          ctx.moveTo(X + rd, Y); ctx.arc(X, Y, rd, 0, TAU);
        }
        ctx.fillStyle = fig.color(pass ? 'teal' : 'muted', pass ? 1 : 0.55); ctx.fill();
      }
      if (hd) fig.circle(B.X(hd.p), B.Y(hd.q), 0.5 * unit, { fill: 'fg', alpha: 0.16 });
      fig.stroke({ color: 'fg', width: 2 }); ctx.beginPath(); ctx.arc(B.X(dot.p), B.Y(dot.q), Math.max(6, 0.46 * unit), 0, TAU); ctx.stroke();
      fig.label('i1', B.X(LAT + 0.6), B.Y(0) + 4, { anchor: 'ne', size: 14, color: 'muted', dy: 4 });
      fig.label('i2', B.X(0) + 6, B.Y(LAT + 0.6), { anchor: 'sw', size: 14, color: 'muted', dy: 4 });
      var side = 2 * keep.value + 1;
      fig.text((M * M) + ' × ' + (side * side) + ' = ' + fmt(M * M * side * side), (B.X(-LAT) + B.X(LAT)) / 2, B.Y(-LAT - 0.7) + 26, { size: 13, weight: 600, align: 'center', baseline: 'middle' });
      fig.label('table', (B.X(-LAT) + B.X(LAT)) / 2, B.Y(-LAT - 0.7) + 46, { size: 12, color: 'muted' });
    };
  }
});
