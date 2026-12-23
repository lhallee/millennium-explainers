/* Ricci flow on the four model spaces: the round sphere, the cylinder, flat space, and hyperbolic space, over their
   straight lines r^2(t) = r0^2 - 4t, r0^2 - 2t, r0^2, and r0^2 + 4t. */
Kit.register('pc3-round-clock', {
  tex: { s3: 'S^3', cyl: 'S^2 \\times \\RR', flat: '\\RR^3', hyp: 'H^3', R: 'R', r2: 'r^2', t: 't', r0: 'r_0' },
  init: function (fig) {
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, TAU = 2 * Math.PI, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 24, y: 20, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
    });
    function pane(box) {
      var V = fig.plane({ x: [-1, 1], y: [-1, 1], pad: 0, box: box });
      V.panZoom = true;                       // set after creation: drags reach pan() without adding Zoom buttons
      V.pan = function (dx, dy) { orbit.set(orbit.x + 0.45 * dx, orbit.y + 0.35 * dy); };
      V.zoom = function () {};
      return V;
    }
    function aim() {                          // rows: right, up, toward the viewer
      var a = orbit.x * RAD, e = orbit.y * RAD, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
      cam[0] = ca; cam[1] = -sa; cam[2] = 0;
      cam[3] = sa * se; cam[4] = ca * se; cam[5] = ce;
      cam[6] = -sa * ce; cam[7] = -ca * ce; cam[8] = se;
    }
    /* ---- Shades: mixtures of named colors with the stage, dark to lit, rebuilt when the theme changes. ---- */
    var shades = {}, shadeKey = '', LV = 40;
    function rgb(name) {
      var s = fig.c[name].trim();
      if (s[0] === '#') return [1, 3, 5].map(function (i) { return parseInt(s.slice(i, i + 2), 16); });
      return s.match(/[\d.]+/g).slice(0, 3).map(Number);
    }
    function mix(a, b, t) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; }); }
    function css(c) { return 'rgb(' + c.map(Math.round).join(',') + ')'; }
    function ramp(name, name2, t, fade) {     // t moves the hue toward name2, fade moves every shade toward the stage
      if (shadeKey !== fig.c.stage) { shades = {}; shadeKey = fig.c.stage; }
      t = Math.round(24 * (t || 0)); fade = Math.round(24 * (fade || 0));
      var key = name + name2 + t + '/' + fade;
      if (shades[key]) return shades[key];
      var st = rgb('stage'), dark = st[0] + st[1] + st[2] < 380, c = t ? mix(rgb(name), rgb(name2), t / 24) : rgb(name), out = [];
      for (var i = 0; i < LV; i++) {
        var u = i / (LV - 1), v = mix(st, c, dark ? 0.16 + 0.66 * u : 0.84 - 0.56 * u);
        if (u > 0.8) v = mix(v, dark ? rgb('fg') : st, 0.9 * (u - 0.8));
        out.push(css(mix(v, st, fade / 24)));
      }
      return (shades[key] = out);
    }
    /* ---- A surface of revolution about the x axis through (cx, cy), in pixels: rings of radius R[i] at X[i], with
       tint(i) the ramp of band i and soft(i), if given, how far its lines have faded. Planes across the axis separate the bands, so far to near needs no sort. ---- */
    var SEG = 32, MAXN = 76, CO = new Float64Array(SEG + 1), SI = new Float64Array(SEG + 1), NV = MAXN * (SEG + 1);
    var SX = new Float32Array(NV), SY = new Float32Array(NV), SV = new Float32Array(NV), SL = new Float32Array(NV);
    for (var sj = 0; sj <= SEG; sj++) { CO[sj] = Math.cos(sj / SEG * TAU); SI[sj] = Math.sin(sj / SEG * TAU); }
    function solid(cx, cy, X, R, n, tint, ringStep, soft) {
      var ctx = fig.ctx, W = SEG + 1, i, j, k = 0;
      for (i = 0; i < n; i++) {
        var a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = X[b] - X[a], dr = R[b] - R[a], l = Math.sqrt(dx * dx + dr * dr) || 1, nx = -dr / l, nr = dx / l;
        if (R[i] < 1e-3) { nx = i ? 1 : -1; nr = 0; }
        var x0 = cx + cam[0] * X[i], y0 = cy - cam[3] * X[i], v0 = cam[6] * nx, l0 = -0.5 * cam[0] * nx + 0.62 * cam[3] * nx;
        for (j = 0; j < W; j++, k++) {
          var c = CO[j], s = SI[j], v = v0 + nr * (cam[7] * c + cam[8] * s);
          SX[k] = x0 + cam[1] * R[i] * c; SY[k] = y0 - R[i] * (cam[4] * c + cam[5] * s);
          SV[k] = v; SL[k] = l0 - 0.5 * nr * cam[1] * c + 0.62 * nr * (cam[4] * c + cam[5] * s) + 0.6 * v;
        }
      }
      var up = cam[6] > 0, mesh = fig.color('fg', 0.17), rim = fig.color('fg', 0.62), old = [], now = [], was = 1;
      ctx.setLineDash([]); ctx.lineJoin = 'round';
      function outline(e, alpha) {            // a piece waits for the next band, which would paint over half of it
        if (!e.length) return;
        ctx.globalAlpha = alpha; ctx.strokeStyle = rim; ctx.lineWidth = 1.7; ctx.beginPath();
        for (var q = 0; q < e.length; q += 4) { ctx.moveTo(e[q], e[q + 1]); ctx.lineTo(e[q + 2], e[q + 3]); }
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      for (var m = 0; m < n - 1; m++) {
        i = up ? m : n - 2 - m;
        var sh = tint(i), g = [], ink = soft ? 1 - soft(i) : 1;
        ctx.lineWidth = 0.8;
        for (j = 0; j < SEG; j++) {
          var p = i * W + j, q0 = p + 1, r0 = p + W + 1, s0 = p + W, vp = SV[p], vq = SV[q0], vr = SV[r0], vs = SV[s0];
          if (vp <= 0 && vq <= 0 && vr <= 0 && vs <= 0) continue;
          var col = sh[Math.max(0, Math.min(LV - 1, Math.round(LV * (0.2 + 0.19 * (SL[p] + SL[q0] + SL[r0] + SL[s0])))))];
          ctx.fillStyle = col; ctx.strokeStyle = col;
          ctx.beginPath(); ctx.moveTo(SX[p], SY[p]); ctx.lineTo(SX[q0], SY[q0]); ctx.lineTo(SX[r0], SY[r0]); ctx.lineTo(SX[s0], SY[s0]); ctx.closePath();
          ctx.fill(); ctx.stroke();
          if (j % 4 === 0) g.push(p, s0);
          if (ringStep && i % ringStep === 0 && i) g.push(p, q0);
          if (vp > 0 && vq > 0 && vr > 0 && vs > 0) continue;
          for (var e = 0, hits = 0, ox = 0, oy = 0; e < 4; e++) {   // the outline runs where the normal turns away
            var u = e === 0 ? p : e === 1 ? q0 : e === 2 ? r0 : s0, w = e === 0 ? q0 : e === 1 ? r0 : e === 2 ? s0 : p;
            if ((SV[u] > 0) === (SV[w] > 0)) continue;
            var t = SV[u] / (SV[u] - SV[w]), hx = SX[u] + t * (SX[w] - SX[u]), hy = SY[u] + t * (SY[w] - SY[u]);
            if (hits++ === 0) { ox = hx; oy = hy; } else if (hits === 2) now.push(ox, oy, hx, hy);
          }
        }
        if (g.length) {
          ctx.globalAlpha = ink; ctx.strokeStyle = mesh; ctx.lineWidth = 1; ctx.beginPath();
          for (j = 0; j < g.length; j += 2) { ctx.moveTo(SX[g[j]], SY[g[j]]); ctx.lineTo(SX[g[j + 1]], SY[g[j + 1]]); }
          ctx.stroke(); ctx.globalAlpha = 1;
        }
        outline(old, was); old = now; now = []; was = ink;
      }
      outline(old, was);
    }
    /* A circle around the axis at x: its far half faint, its near half at full strength. */
    function loop(cx, cy, x, r, color, width) {
      var ctx = fig.ctx, x0 = cx + cam[0] * x, y0 = cy - cam[3] * x;
      for (var half = 0; half < 2; half++) {
        ctx.beginPath(); ctx.setLineDash([]);
        for (var j = 0, on = false; j <= 64; j++) {
          var c = Math.cos(j / 64 * TAU), s = Math.sin(j / 64 * TAU), front = cam[7] * c + cam[8] * s >= -0.02;
          if (front !== (half === 1)) { on = false; continue; }
          var px = x0 + cam[1] * r * c, py = y0 - r * (cam[4] * c + cam[5] * s);
          if (on) ctx.lineTo(px, py); else ctx.moveTo(px, py);
          on = true;
        }
        ctx.strokeStyle = fig.color(color, half ? 1 : 0.3); ctx.lineWidth = half ? width : 1.2; ctx.stroke();
      }
    }
    var SQ = { to: function (u) { return 2 * u * u; }, from: function (t) { return Math.sqrt(t / 2); } };
    var time = fig.player({ min: 0, max: 2, scale: SQ, duration: 9, autoplay: false, value: SQ.from(0.15), reduced: SQ.from(0.15), label: 'Time', format: function (t) { return 't = ' + Kit.fmt(t, 2); } });
    var r0 = fig.slider({ label: 'Initial radius', tex: 'r0', min: 0.5, max: 2, step: 0.05, value: 1 });
    function narrow() { return fig.w < 640; }
    function split(h) { return Math.round((narrow() ? 0.5 : 0.56) * h); }
    pane(function (w, h) { return [0, 0, w, split(h)]; });
    var P = fig.plane({ x: [0, 2], y: [0, 6], pad: { t: 16, r: 18, b: 26, l: 40 }, box: function (w, h) { return [0, split(h), w, h]; } });
    var SPACES = [
      { tex: 's3', rate: -4, scal: 6, color: 'teal' }, { tex: 'cyl', rate: -2, scal: 2, color: 'teal', dash: [7, 4] },
      { tex: 'flat', rate: 0, scal: 0, color: 'blue' }, { tex: 'hyp', rate: 4, scal: -6, color: 'red' }];

    /* The tiling of the hyperbolic plane by right-angled pentagons: each line is a unit normal n in Minkowski space,
       and reflecting the five sides of one tile in each other gives the rest. */
    var LINES = (function () {
      var ch = Math.cos(Math.PI / 4) / Math.sin(Math.PI / 5), sh = Math.sqrt(ch * ch - 1), base = [], all = [], seen = {};
      function add(n) {
        if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
        var key = n.map(function (v) { return Math.round(v * 50); }).join();
        if (n[2] > 14 || seen[key]) return;
        seen[key] = 1; all.push(n);
      }
      for (var k = 0; k < 5; k++) { var a = (k / 5 + 0.05) * TAU; base.push([ch * Math.cos(a), ch * Math.sin(a), sh]); }
      base.forEach(add);
      for (var i = 0; i < all.length && all.length < 90; i++) base.forEach(function (m) {
        var n = all[i], d = 2 * (n[0] * m[0] + n[1] * m[1] - n[2] * m[2]);
        add([n[0] - d * m[0], n[1] - d * m[1], n[2] - d * m[2]]);
      });
      return all.map(function (n) { return { x: n[0] / n[2], y: n[1] / n[2], r: 1 / n[2], mid: Math.atan2(n[1], n[0]) + Math.PI, half: Math.atan(n[2]) }; });
    })();
    var NB = 19, X = new Float64Array(41), R = new Float64Array(41);

    /* A bare circle: the kit's circle is a filled dot. */
    function rim(x, y, r, color, width, dash) {
      var ctx = fig.ctx; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.setLineDash(dash || []);
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); ctx.setLineDash([]);
    }
    function sphere(cx, cy, r, tone) {
      for (var i = 0; i < NB; i++) { var a = i / (NB - 1) * Math.PI; X[i] = -r * Math.cos(a); R[i] = i % (NB - 1) ? r * Math.sin(a) : 0; }
      var sh = ramp('blue', 'teal', tone);
      solid(cx, cy, X, R, NB, function () { return sh; }, 3);
    }
    function tube(cx, cy, r, len, tone) {     // the line direction goes on for ever, so both ends fade into the stage
      var n = 41;
      for (var i = 0; i < n; i++) { X[i] = len * (2 * i / (n - 1) - 1); R[i] = r; }
      function far(i) { return Math.pow(Kit.clamp((Math.abs(2 * (i + 0.5) / (n - 1) - 1) - 0.4) / 0.6, 0, 1), 1.2); }
      solid(cx, cy, X, R, n, function (i) { return ramp('blue', 'teal', tone, far(i)); }, 4, far);
    }
    function sheet(cx, cy, s) {               // flat space: one of its planes, tilted more than the solids so its grid opens
      var ctx = fig.ctx, e = Kit.clamp(orbit.y + 24, 12, 80) * RAD, ca = Math.cos(orbit.x * RAD), sa = Math.sin(orbit.x * RAD), se = Math.sin(e), sh = ramp('blue', 'blue', 0);
      function at(x, y) { return [cx + s * (ca * x - sa * y), cy - s * se * (sa * x + ca * y)]; }
      function run(pts) { ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); }
      ctx.setLineDash([]); ctx.beginPath(); run([at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)]); ctx.closePath();
      ctx.fillStyle = sh[20]; ctx.fill(); ctx.strokeStyle = fig.color('fg', 0.62); ctx.lineWidth = 1.7; ctx.stroke();
      ctx.beginPath();
      for (var k = -3; k < 4; k++) { run([at(k / 4, -1), at(k / 4, 1)]); run([at(-1, k / 4), at(1, k / 4)]); }
      ctx.strokeStyle = fig.color('fg', 0.32); ctx.lineWidth = 1; ctx.stroke();
    }
    function disk(cx, cy, r, tone, cell) {
      var ctx = fig.ctx, sh = ramp('blue', 'red', tone), g = ctx.createRadialGradient(cx - 0.3 * r, cy - 0.35 * r, 0.05 * r, cx, cy, r);
      g.addColorStop(0, sh[30]); g.addColorStop(0.6, sh[19]); g.addColorStop(1, sh[8]);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - cell, cy - cell, 2 * cell, 2 * cell); ctx.clip();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = g; ctx.fill(); ctx.clip();
      ctx.beginPath(); ctx.setLineDash([]);
      for (var i = 0; i < LINES.length; i++) {
        var L = LINES[i], a = L.mid - L.half;
        ctx.moveTo(cx + r * (L.x + L.r * Math.cos(a)), cy + r * (L.y + L.r * Math.sin(a)));
        ctx.arc(cx + r * L.x, cy + r * L.y, r * L.r, a, L.mid + L.half);
      }
      ctx.strokeStyle = fig.color('fg', 0.5); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(cx - cell, cy - cell, 2 * cell, 2 * cell); ctx.clip();
      rim(cx, cy, r, fig.color('fg', 0.62), 1.7);
      ctx.restore();
    }
    function ring(cx, cy, r) { rim(cx, cy, r, fig.color('muted', 0.9), 1.2, [4, 4]); }

    return function draw() {
      aim();
      var w = fig.w, nar = narrow(), H = split(fig.h), t = time.mapped, a = r0.value, cw = w / 4, cy = H / 2 + (nar ? 3 : 4), cell = Math.min(0.45 * cw, H / 2 - (nar ? 27 : 35));
      var base = cell * 0.62 * Math.pow(a, 0.55);
      SPACES.forEach(function (s, k) {
        var cx = cw * (k + 0.5), r2 = a * a + s.rate * t, r = base * Math.sqrt(Math.max(0, r2)) / a, scal = s.scal / r2, tone = Math.abs(scal) / (Math.abs(scal) + 5);
        var gone = r2 <= 1e-9;
        fig.label(s.tex, cx, 6, { anchor: 'n', color: gone ? 'muted' : 'fg', size: nar ? 13 : 16 });
        fig.line(cx - (nar ? 11 : 16), nar ? 26 : 31, cx + (nar ? 11 : 16), nar ? 26 : 31, { color: s.color, width: 2.4, dash: s.dash });   // the plot's key, where a legend would cover the lines
        if (k === 0) { ring(cx, cy, base); if (!gone && r > 0.4) sphere(cx, cy, r, tone); }
        if (k === 1) {
          var len = 0.98 * cell / Math.max(0.5, cam[0] * cam[0] > 0.25 ? Math.abs(cam[0]) : 0.5);
          if (!gone && r > 0.4) tube(cx, cy, r, len, tone);
          var q = Math.sqrt(cam[0] * cam[0] + cam[3] * cam[3]) || 1, ux = cam[0] / q, uy = -cam[3] / q, lx = 0.8 * len * cam[0], ly = -0.8 * len * cam[3];
          for (var side = -1; side < 2; side += 2) fig.line(cx - lx - side * uy * base, cy - ly + side * ux * base, cx + lx - side * uy * base, cy + ly + side * ux * base, { color: 'muted', width: 1.2, dash: [4, 4], alpha: 0.9 });
        }
        if (k === 2) sheet(cx, cy, 0.76 * cell);
        if (k === 3) { disk(cx, cy, 0.85 * r, tone, cell); ring(cx, cy, 0.85 * base); }
        var ty = H - (nar ? 10 : 14);
        if (gone) fig.text('gone', cx, ty, { color: 'red', size: 12.5, weight: 600, align: 'center', baseline: 'middle' });
        else {
          var str = ' = ' + (k === 2 ? '0' : Kit.fmt(scal, Math.abs(scal) >= 100 ? 0 : nar || Math.abs(scal) >= 10 ? 1 : 2)), wide = fig.labelSize('R', 12.5).w + fig.measure(str, 12.5, 600);
          fig.mathText([{ tex: 'R' }, str], cx - wide / 2, ty, { size: 12.5, weight: 600, color: k === 2 ? 'blue' : k === 3 ? 'red' : 'teal' });
        }
      });
      P.grid({ xStep: 0.5, yStep: 2 });
      P.axes({ edge: true, xStep: 0.5, yStep: 2, yLabel: nar ? null : 'r2' });
      fig.label('t', P.box.r + 6, P.box.b, { anchor: 'w', color: 'muted', size: 13, id: 'xaxis' });
      if (nar) fig.label('r2', P.box.l, P.box.t + 1, { anchor: 'sw', color: 'muted', size: 12, id: 'yaxis' });
      P.vline(t, { color: 'muted', width: 1.2, dash: [4, 4] });
      SPACES.forEach(function (s) {
        var end = s.rate < 0 ? Math.min(2, -a * a / s.rate) : 2;
        P.segment(0, a * a, end, a * a + s.rate * end, { color: s.color, width: 2.4, dash: s.dash });
      });
      var near = P.X(a * a / 2) - P.X(a * a / 4) < 34;
      SPACES.forEach(function (s, k) {
        var r2 = a * a + s.rate * t;
        if (s.rate < 0 && -a * a / s.rate <= 2) {
          var end = -a * a / s.rate, x = P.X(end), y = P.Y(0);
          fig.line(x - 5, y - 5, x + 5, y + 5, { color: 'red', width: 2.2 }); fig.line(x - 5, y + 5, x + 5, y - 5, { color: 'red', width: 2.2 });
          var str = Kit.fmt(end, end < 0.1 ? 3 : 2), dy = near && k === 0 ? 24 : 9;
          fig.rect(x + 6, y - dy - 11, fig.measure(str, 11.5, 600) + 4, 14, { fill: 'stage', alpha: 0.85 });
          fig.text(str, x + 8, y - dy, { color: 'red', size: 11.5, weight: 600 });
        }
        if (r2 > 0 && r2 <= 6) P.point(t, r2, { color: s.color, r: 5 });
      });
    };
  }
});
