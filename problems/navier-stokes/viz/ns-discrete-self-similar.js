/* A ring of vorticity with 19 lobes, Omega = rho^2 exp(-rho^2) [1 + eps cos(19 phi - 2 pi s / S)], in physical space
   (left, shrinking as exp(-s/2), with the outlines of the rings one, two, and three periods earlier) and in the zooming
   frame (right, fixed size, inside a violet clock that shows s mod S). The phase depends on phi and s only through
   phi - 2 pi s / (19 S), so the picture at any s is the picture at s = 0 turned rigidly: the field is painted once into
   an offscreen canvas and then rotated and scaled. The gold outline is the level set Omega = 0.6 max(rho^2 e^-rho^2).
   The dashed teal outline is the same level set at s = S/2 and stays put. The numbers 19, pi/19, and 0.36 are from
   Alpoge and Buckmaster 2026; the lobe shape is a toy. */
Kit.register('ns-discrete-self-similar', {
  tex: { x: 'x', y: 'y', s: 's', S: '\\Per', half: 's=\\Per/2', zero: 's=0', scale: 'e^{-\\Per/2}', turn: '\\pi/19' },
  init: function (fig) {
    var fmt = Kit.fmt, TAU = 2 * Math.PI, LOBES = 19, EPS = 0.35, SMAX = 3.6, RMAX = 2.35, LEVEL = 0.6 / Math.E, NB = 32, N = 384;
    var play = fig.player({ label: 'Time s', min: 0, max: SMAX, duration: 24, loop: true, reduced: 0, format: function (v) { return fmt(v, 2); } });
    var per = fig.slider({ label: 'Period', tex: 'S', min: 0.2, max: 1, step: 0.01, value: 0.36, marks: [{ at: 0.36, color: 'violet', title: '0.36' }], snap: [0.36] });
    var smooth = fig.toggle({ label: 'Continuous', value: false });
    var hop = fig.tween(0), hopping = false;
    fig.button({ label: 'Advance half a period', onClick: function () {
      var s = play.mapped, h = per.value / 2;
      play.pause();
      if (s + h > SMAX) s = s % per.value;
      hop.set(s); hopping = true; hop.to(s + h, 900, 'inOutCubic');
    } });
    var phys = fig.toggle({ label: 'Physical space', value: false });
    fig.onReset = function () { hopping = false; };
    var eps = fig.follow(EPS, { tau: 0.14 });

    // Outer and inner radius of the level set over one lobe, by bisection on each side of the crest rho = 1.
    var outer = new Float64Array(NB + 1), inner = new Float64Array(NB + 1), tabEps = -1;
    function level(e) {
      if (Math.abs(e - tabEps) < 1e-4) return;
      tabEps = e;
      for (var i = 0; i <= NB; i++) {
        var c = LEVEL / (1 + e * Math.cos(TAU * i / NB)), a = 1, b = 3, k, m;
        for (k = 0; k < 26; k++) { m = (a + b) / 2; if (m * m * Math.exp(-m * m) > c) a = m; else b = m; }
        outer[i] = a; a = 0; b = 1;
        for (k = 0; k < 26; k++) { m = (a + b) / 2; if (m * m * Math.exp(-m * m) > c) b = m; else a = m; }
        inner[i] = b;
      }
    }
    // The painted field, as two alpha masks (with lobes and without), tinted when the theme changes.
    var tiles = null, tint = '';
    var masks = fig.job(function* () {
      var A = new Uint8ClampedArray(N * N), B = new Uint8ClampedArray(N * N);
      for (var j = 0; j < N; j++) {
        for (var i = 0; i < N; i++) {
          var X = ((i + 0.5) / N * 2 - 1) * RMAX, Y = (1 - (j + 0.5) / N * 2) * RMAX, r2 = X * X + Y * Y, f = r2 * Math.exp(-r2) * Math.E;
          var lob = r2 > 0.01 ? Math.cos(LOBES * Math.atan2(Y, X)) : 0;
          A[j * N + i] = 200 * Math.pow(Math.max(0, f * (1 + EPS * lob) / (1 + EPS)), 1.35);
          B[j * N + i] = 200 * Math.pow(f / (1 + EPS), 1.35);
        }
        if (j % 4 === 3) yield j / N;
      }
      return [A, B];
    });
    function paint() {
      if (!masks.done) return null;
      if (tiles && tint === fig.c.teal) return tiles;
      tint = fig.c.teal;
      var h = /^#([0-9a-f]{6})$/i.exec(tint.trim()), v = parseInt(h ? h[1] : '0b7a64', 16);
      tiles = masks.result.map(function (mask) {
        var cv = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(N, N) : document.createElement('canvas');
        cv.width = N; cv.height = N;
        var cx = cv.getContext('2d'), im = cx.createImageData(N, N), px = im.data;
        for (var i = 0; i < N * N; i++) { px[4 * i] = v >> 16; px[4 * i + 1] = v >> 8 & 255; px[4 * i + 2] = v & 255; px[4 * i + 3] = mask[i]; }
        cx.putImageData(im, 0, 0);
        return cv;
      });
      return tiles;
    }
    fig.onRelease = function () { tiles = null; };

    function field(cx, cy, k, turn) {               // k: px per unit of rho
      var t = paint(), ctx = fig.ctx, w = eps.value / EPS;
      if (!t) return;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-turn); ctx.imageSmoothingQuality = 'high';
      if (w > 0.002) { ctx.globalAlpha = Math.min(1, w); ctx.drawImage(t[0], -RMAX * k, -RMAX * k, 2 * RMAX * k, 2 * RMAX * k); }
      if (w < 0.998) { ctx.globalAlpha = Math.max(0, 1 - w); ctx.drawImage(t[1], -RMAX * k, -RMAX * k, 2 * RMAX * k, 2 * RMAX * k); }
      ctx.restore();
    }
    function outline(cx, cy, k, turn, tab, style) {
      var ctx = fig.ctx, step = k < 30 ? 4 : 2, n = LOBES * NB;
      fig.stroke(style); ctx.lineJoin = 'round'; ctx.beginPath();
      for (var i = 0; i < n; i += step) {
        var a = TAU * i / n + turn, r = tab[i % NB] * k;
        ctx[i ? 'lineTo' : 'moveTo'](cx + r * Math.cos(a), cy - r * Math.sin(a));
      }
      ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
    }
    function ring(cx, cy, r, style) { fig.stroke(style); fig.ctx.beginPath(); fig.ctx.arc(cx, cy, r, 0, TAU); fig.ctx.stroke(); fig.ctx.setLineDash([]); }

    return function draw() {
      if (hopping) { play.seek(Math.min(SMAX, hop.value)); if (!hop.active) hopping = false; }
      var s = play.mapped, S = per.value, narrow = fig.w < 640, w = fig.w, h = fig.h, ctx = fig.ctx;
      phys.show(narrow);
      level(eps.to(smooth.value ? 0 : EPS).value);
      var turn = TAU * s / (LOBES * S), foot = narrow ? 26 : 34, top = 8, H = h - foot - top;
      var both = !narrow, cell = both ? w / 2 : w, R = Math.min(cell / 2 - (both ? 26 : 14), H / 2 - 6), cy = top + H / 2;
      var showL = both || phys.value, showR = both || !phys.value, cxL = cell / 2, cxR = both ? 1.5 * cell : cell / 2, i;
      var kR = 0.88 * R / 2.05, kL = R / 1.75, z = Math.exp(-s / 2);

      if (showL) {
        var half = Math.min(cell / 2 - 10, H / 2);
        ctx.save(); ctx.beginPath(); ctx.rect(cxL - half, cy - half, 2 * half, 2 * half); ctx.clip();
        for (i = -3; i <= 3; i++) { fig.line(cxL + i * half / 3, cy - half, cxL + i * half / 3, cy + half, { color: 'grid', width: 1 }); fig.line(cxL - half, cy + i * half / 3, cxL + half, cy + i * half / 3, { color: 'grid', width: 1 }); }
        for (i = 3; i >= 1; i--) {
          var sp = s - i * S;
          if (sp < -1e-9) continue;
          var kp = kL * Math.exp(-sp / 2), al = 0.85 - 0.2 * i;
          outline(cxL, cy, kp, turn - TAU * i / LOBES, outer, { color: 'teal', width: 1.2, alpha: al });
        }
        fig.circle(cxL, cy, inner[NB / 2] * kL * z, { fill: 'stage' });
        field(cxL, cy, kL * z, turn);
        outline(cxL, cy, kL * z, turn, outer, { color: 'gold', width: kL * z > 40 ? 2.4 : 1.6 });
        outline(cxL, cy, kL * z, turn, inner, { color: 'gold', width: kL * z > 40 ? 1.8 : 1.1 });
        ctx.restore();
        fig.rect(cxL - half, cy - half, 2 * half, 2 * half, { color: 'muted', width: 1, alpha: 0.5 });
        fig.label('x', cxL - half + 8, cy - half + 6, { anchor: 'nw', color: 'fg', size: 16 });
        // The lens: the disk of physical space that the right stage shows.
        var lr = R / kR * kL * z;
        ring(cxL, cy, lr, { color: 'violet', width: 1.5, dash: [2, 4], alpha: lr < half ? 0.95 : 0 });
        if (both && lr < half) {
          var d = cxR - cxL, dr = R - lr, a0 = Math.asin(Math.min(1, dr / d));     // the two outer tangents of the disks
          for (i = -1; i <= 1; i += 2) fig.line(cxL - lr * Math.sin(a0), cy + i * lr * Math.cos(a0), cxR - R * Math.sin(a0), cy + i * R * Math.cos(a0), { color: 'violet', width: 1.2, dash: [2, 4], alpha: 0.6 });
        }
      }
      if (showR) {
        fig.circle(cxR, cy, R, { fill: 'stage' });
        field(cxR, cy, kR, turn);
        var ghost = eps.value / EPS;
        if (ghost > 0.02) {
          outline(cxR, cy, kR, Math.PI / LOBES, outer, { color: 'teal', width: 1.6, dash: [4, 4], alpha: ghost });
          outline(cxR, cy, kR, Math.PI / LOBES, inner, { color: 'teal', width: 1.3, dash: [4, 4], alpha: ghost });
        }
        outline(cxR, cy, kR, turn, outer, { color: 'gold', width: 2.8 });
        outline(cxR, cy, kR, turn, inner, { color: 'gold', width: 2.2 });
        // One marked lobe, so that the slow turn can be followed.
        var tr = outer[0] * kR;
        fig.circle(cxR + tr * Math.cos(turn), cy - tr * Math.sin(turn), 5, { fill: 'gold', ring: 'stage', ringWidth: 2 });
        // The clock: one lap of the hand is one period.
        var ph = s / S % 1, ca = -Math.PI / 2 + TAU * ph;
        ring(cxR, cy, R, { color: 'violet', width: 1.4, alpha: 0.55 });
        for (i = 0; i < 24; i++) { var q = TAU * i / 24, l = i % 6 ? 5 : 11; fig.line(cxR + R * Math.cos(q), cy + R * Math.sin(q), cxR + (R - l) * Math.cos(q), cy + (R - l) * Math.sin(q), { color: 'violet', width: i % 6 ? 1 : 1.8, alpha: 0.8 }); }
        if (ph > 1e-4) { fig.stroke({ color: 'violet', width: 5 }); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cxR, cy, R, -Math.PI / 2, ca); ctx.stroke(); ctx.lineCap = 'butt'; }
        fig.circle(cxR + R * Math.cos(ca), cy + R * Math.sin(ca), 6.5, { fill: 'violet', ring: 'stage', ringWidth: 2 });
        fig.label('y', cxR - R + 2, cy - R + 4, { anchor: 'nw', color: 'fg', size: 16 });
        fig.legend([{ color: 'gold', width: 2.6, tex: 's' }, ghost > 0.5 && { color: 'teal', dash: [4, 4], tex: 'half' }], { x: both ? w - 92 : w - 88, y: 6, size: narrow ? 11 : 12.5, bg: false });
      }
      // Readouts under the stages.
      var fy = h - foot / 2, sz = narrow ? 11.5 : 12.5;
      var A = [{ tex: 'scale', color: 'gold' }, ' = ' + fmt(Math.exp(-S / 2), 3) + ' per period'];
      var B = ['turned ' + fmt(2 * s / S, 1) + ' × ', { tex: 'turn' }];
      if (both) { fig.mathText(A, cxL, fy, { size: sz, align: 'center' }); fig.mathText(B, cxR, fy, { size: sz, align: 'center' }); }
      else fig.mathText(phys.value ? A : B, cxR, fy, { size: sz, align: 'center' });
    };
  }
});
