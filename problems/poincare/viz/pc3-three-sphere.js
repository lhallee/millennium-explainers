/* The three-sphere twice: the stereographic picture of the Hopf circles, with two chosen fibers that stay linked, and
   two balls glued along their boundary, with the slice at height w. */
Kit.register('pc3-three-sphere', {
  tex: { S2: 'S^2', w: 'w', lower: 'w \\le 0', upper: 'w \\ge 0' },
  init: function (fig) {
    var TAU = 2 * Math.PI, SEG = 72, BINS = 14;
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 35, y: 25, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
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
    function right(x, y, z) { return cam[0] * x + cam[1] * y + cam[2] * z; }
    function up(x, y, z) { return cam[3] * x + cam[4] * y + cam[5] * z; }
    function near(x, y, z) { return cam[6] * x + cam[7] * y + cam[8] * z; }
    /* ---- Shades: mixtures of a named color with the stage, dark to lit, rebuilt when the theme changes. ---- */
    var shades = {}, shadeKey = '';
    function rgb(name) {
      var s = fig.c[name].trim();
      if (s[0] === '#') return [1, 3, 5].map(function (i) { return parseInt(s.slice(i, i + 2), 16); });
      return s.match(/[\d.]+/g).slice(0, 3).map(Number);
    }
    function mix(a, b, t) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; }); }
    function css(c) { return 'rgb(' + c.map(Math.round).join(',') + ')'; }
    function ramp(key, name, name2, t) {
      if (shadeKey !== fig.c.stage) { shades = {}; shadeKey = fig.c.stage; }
      if (shades[key]) return shades[key];
      var st = rgb('stage'), dark = st[0] + st[1] + st[2] < 380, c = name2 ? mix(rgb(name), rgb(name2), t) : rgb(name), out = [];
      for (var i = 0; i < 32; i++) out.push(css(mix(st, c, dark ? 0.15 + 0.6 * i / 31 : 0.78 - 0.56 * i / 31)));
      return (shades[key] = out);
    }
    /* A lit sphere with a sparse mesh: hidden mesh lines at a quarter of the front strength, outline last. */
    function ball(cx, cy, R, name, mesh) {
      if (R < 0.5) return;
      var ctx = fig.ctx, r = ramp(name, name), g = ctx.createRadialGradient(cx - 0.38 * R, cy - 0.42 * R, 0.05 * R, cx - 0.1 * R, cy - 0.1 * R, 1.12 * R);
      g.addColorStop(0, r[31]); g.addColorStop(0.45, r[23]); g.addColorStop(1, r[4]);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fill();
      for (var pass = 0; mesh && pass < 2; pass++) {
        ctx.beginPath();
        for (var k = 0; k < 11; k++) {
          var pen = false;
          for (var i = 0; i <= 48; i++) {
            var t = i * Math.PI / 24, x, y, z;
            if (k < 6) { var a = k * Math.PI / 6, c = Math.cos(t); x = c * Math.cos(a); y = c * Math.sin(a); z = Math.sin(t); }
            else { var h = (k - 8) * Math.PI / 6; x = Math.cos(h) * Math.cos(t); y = Math.cos(h) * Math.sin(t); z = Math.sin(h); }
            if ((near(x, y, z) >= 0) !== (pass === 1)) { pen = false; continue; }
            var px = cx + R * right(x, y, z), py = cy - R * up(x, y, z);
            if (pen) ctx.lineTo(px, py); else ctx.moveTo(px, py);
            pen = true;
          }
        }
        ctx.lineWidth = 1; ctx.strokeStyle = fig.color('fg', pass ? 0.16 : 0.04); ctx.stroke();
      }
      ctx.lineWidth = 1.7; ctx.strokeStyle = fig.color('fg', 0.55);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
    }
    var mode = fig.select({ label: 'Show', options: [['hopf', 'Hopf circles'], ['balls', 'two balls']], value: 'hopf' });
    var W = fig.slider({ label: 'Fourth coordinate', tex: 'w', min: -1, max: 1, step: 0.01, value: -0.5 });
    function baseR() { return fig.w < 640 ? 40 : 58; }
    var S = fig.plane({ x: [-1, 1], y: [-1, 1], pad: 0, box: function (w, h) { var r = baseR(); return [w - 2 * r - 16, h - 2 * r - 14, w - 16, h - 14]; } });
    function onBase(x, y) { var r = Math.hypot(x, y), k = r > 0.97 ? 0.97 / r : 1; return [x * k, y * k]; }
    var one = fig.drag({ plane: S, x: -0.8138, y: 0.1607, r: 6, color: 'gold', constrain: onBase });
    var two = fig.drag({ plane: S, x: 0.8138, y: 0.1607, r: 6, color: 'teal', constrain: onBase });
    pane(function (w, h) { return fig.w < 640 ? [0.12 * w, 0.06 * h, 0.88 * w, 0.7 * h] : [0.08 * w, 0, 0.92 * w, h - 16]; });

    /* The fiber over the base point (2 eta, phi) as SEG + 1 projected points; NaN beside the projection point. */
    function fiber(angle, phi, out) {
      var c = Math.cos(angle / 2), s = Math.sin(angle / 2);
      for (var i = 0; i <= SEG; i++) {
        var t = TAU * i / SEG + 0.02, d = 1 - s * Math.sin(t + phi), k = d < 0.012 ? NaN : 1 / d;
        out[3 * i] = c * Math.cos(t) * k; out[3 * i + 1] = c * Math.sin(t) * k; out[3 * i + 2] = s * Math.cos(t + phi) * k;
      }
      return out;
    }
    var family = [];
    [38, 68, 98].forEach(function (deg, k) { for (var j = 0; j < 8; j++) family.push({ torus: k, pts: fiber(deg * RAD, TAU * (j + k / 3) / 8, new Float32Array(3 * SEG + 3)) }); });
    var gold = new Float32Array(3 * SEG + 3), teal = new Float32Array(3 * SEG + 3);
    /* The base sphere is seen from the front, tipped by 20 degrees. */
    var TIP = 20 * RAD, FRONT = [1, 0, 0, 0, Math.sin(TIP), Math.cos(TIP), 0, -Math.cos(TIP), Math.sin(TIP)];
    function choose(p, out) {
      var Z = Math.sqrt(Math.max(0, 1 - p.x * p.x - p.y * p.y)), z = p.y * Math.cos(TIP) + Z * Math.sin(TIP), f = Z * Math.cos(TIP) - p.y * Math.sin(TIP);
      return fiber(Math.acos(Kit.clamp(z, -1, 1)), Math.atan2(p.x, f), out);
    }
    /* Segments sorted into depth bins, five curves to a bin: three tori, gold, teal. */
    var bins = [];
    for (var q = 0; q < BINS * 5; q++) bins.push([]);
    function sortInto(pts, slot, cx, cy, s) {
      var px = 0, py = 0, pz = NaN;
      for (var i = 0; i <= SEG; i++) {
        var x = pts[3 * i], y = pts[3 * i + 1], z = pts[3 * i + 2], X = cx + s * right(x, y, z), Y = cy - s * up(x, y, z), Z = near(x, y, z);
        if (Z === Z && pz === pz) bins[5 * Kit.clamp(Math.floor(((Z + pz) / 2 + 3.2) / 6.4 * BINS), 0, BINS - 1) + slot].push(px, py, X, Y);
        px = X; py = Y; pz = Z;
      }
    }
    function lay(list, color, width, cap) {
      if (!list.length) return;
      var ctx = fig.ctx;
      ctx.beginPath();
      for (var i = 0; i < list.length; i += 4) { ctx.moveTo(list[i], list[i + 1]); ctx.lineTo(list[i + 2], list[i + 3]); }
      ctx.lineCap = cap; ctx.lineWidth = width; ctx.strokeStyle = color; ctx.stroke(); ctx.lineCap = 'round';
    }

    function hopf(w, h) {
      var narrow = w < 640, cx = w / 2, cy = narrow ? 0.4 * h : h / 2, s = narrow ? Math.min(0.17 * w, 0.14 * h) : Math.min(0.12 * w, 0.18 * h), i, b, k;
      for (i = 0; i < bins.length; i++) bins[i].length = 0;
      for (i = 0; i < family.length; i++) sortInto(family[i].pts, family[i].torus, cx, cy, s);
      sortInto(choose(one, gold), 3, cx, cy, s);
      sortInto(choose(two, teal), 4, cx, cy, s);
      var st = rgb('stage'), blue = rgb('blue'), halo = fig.color('stage');
      fig.ctx.setLineDash([]);
      for (b = 0; b < BINS; b++) {              // far to near; nearer circles are stronger
        var f = b / (BINS - 1);
        for (k = 0; k < 3; k++) {
          lay(bins[5 * b + k], halo, 4, 'butt');
          lay(bins[5 * b + k], css(mix(st, blue, (0.3 + 0.6 * f) * (1 - 0.23 * k))), 1.3 + 0.7 * f, 'round');
        }
        lay(bins[5 * b + 3], halo, 9, 'butt'); lay(bins[5 * b + 4], halo, 9, 'butt');
        lay(bins[5 * b + 3], fig.color('gold'), 3 + f, 'round'); lay(bins[5 * b + 4], fig.color('teal'), 3 + f, 'round');
      }
      // the base sphere, in its own fixed view
      var r = baseR(), bx = S.X(0), by = S.Y(0), keep = cam.slice();
      fig.circle(bx, by, r + 5, { fill: 'stage', alpha: 0.9 });
      cam.set(FRONT); ball(bx, by, r, 'blue', true); cam.set(keep);
      fig.label('S2', bx - r - 4, by - r + 6, { anchor: 'e', color: 'blue', size: 14 });
    }

    function balls(w, h) {
      var narrow = w < 640, R = narrow ? Math.min(0.2 * w, 0.3 * h) : Math.min(0.17 * w, 0.37 * h), gap = narrow ? 0.245 * w : 0.225 * w, cy = 0.47 * h, v = W.value, rad = Math.sqrt(Math.max(0, 1 - v * v));
      var p = [0.52, -0.74, 0.427], ends = [], ctx = fig.ctx;
      for (var side = 0; side < 2; side++) {
        var cx = w / 2 + (side ? gap : -gap), here = v === 0 || (v > 0) === (side === 1);
        var g = ctx.createRadialGradient(cx - 0.4 * R, cy - 0.45 * R, 0, cx, cy, R);
        g.addColorStop(0, fig.color('blue', 0.08)); g.addColorStop(0.7, fig.color('blue', 0.16)); g.addColorStop(1, fig.color('blue', 0.38));
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = g; ctx.fill();
        if (here) { if (rad < 0.03) fig.circle(cx, cy, 3.5, { fill: 'blue' }); else ball(cx, cy, R * rad, 'blue', true); }
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.lineWidth = 1.7; ctx.strokeStyle = fig.color('fg', 0.6); ctx.stroke();
        for (var half = 0; half < 2; half++) {   // the equator of the boundary, back then front
          ctx.beginPath();
          for (var i = 0, pen = false; i <= 60; i++) {
            var x = Math.cos(TAU * i / 60), y = Math.sin(TAU * i / 60), X = cx + R * right(x, y, 0), Y = cy - R * up(x, y, 0);
            if ((near(x, y, 0) >= 0) !== (half === 1)) { pen = false; continue; }
            if (pen) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
            pen = true;
          }
          ctx.lineWidth = 1.2; ctx.strokeStyle = fig.color('blue', half ? 0.8 : 0.2); ctx.stroke();
        }
        ends.push([cx + R * right(p[0], p[1], p[2]), cy - R * up(p[0], p[1], p[2])]);
        fig.label(side ? 'upper' : 'lower', cx, cy + R + 12, { anchor: 'n', color: here ? 'blue' : 'muted', size: 15 });
      }
      var hid = near(p[0], p[1], p[2]) < 0 ? 0.35 : 1;
      fig.line(ends[0][0], ends[0][1], ends[1][0], ends[1][1], { color: 'gold', width: 1.5, dash: [4, 5], alpha: 0.7 * hid });
      for (var e = 0; e < 2; e++) fig.circle(ends[e][0], ends[e][1], 6.5, { fill: 'gold', alpha: hid, ring: 'stage', ringWidth: 2 });
      fig.text('slice radius ' + Kit.fmt(rad, 2), w / 2, cy + R + (narrow ? 54 : 26), { color: 'blue', size: 12.5, weight: 600, align: 'center', baseline: 'middle' });
    }

    return function draw() {
      aim();
      var isHopf = mode.value === 'hopf';
      W.show(!isHopf); one.show(isHopf); two.show(isHopf);
      if (isHopf) hopf(fig.w, fig.h); else balls(fig.w, fig.h);
    };
  }
});
