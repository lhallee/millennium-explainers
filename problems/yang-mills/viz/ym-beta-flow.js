/* The one-loop running coupling against log(1/r), with short distance on the right. In both theories 1/g^2 is a straight
   line: 1/g^2(L) = 1/g_ref^2 + c L with L = log(r_ref/r), where c = 2 b0 > 0 for Yang-Mills and c = -1/(6 pi^2) for
   electrodynamics with one Dirac fermion. So g^2 diverges on the left for one sign and on the right for the other. The
   curve is trusted, as a display choice, while g^2 <= 4. Three lenses show a patch of lattice trembling in proportion to g. */
Kit.register('ym-beta-flow', {
  tex: { g2: 'g^2', L: '\\log(1/r)', lam: 'r=1/\\Lambda', inv: '1/g^2', g: 'g', ref: 'r_{\\mathrm{ref}}', su2: '\\SU(2)', su3: '\\SU(3)' },
  init: function (fig) {
    var X0 = -10, X1 = 40, YMAX = 8, TRUST = 4, PI2 = Math.PI * Math.PI;
    var SLOPE = { su2: 11 * 2 / (24 * PI2), su3: 11 * 3 / (24 * PI2), qed: -1 / (6 * PI2) };
    if (Math.abs(SLOPE.su2 - 0.0929) > 5e-5 || Math.abs(SLOPE.su3 - 0.1393) > 5e-5 || Math.abs(SLOPE.qed + 0.0169) > 5e-5) {
      console.error('ym-beta-flow: a one-loop slope does not match the text');
    }
    var slope = fig.tween(SLOPE.su3), pos = 12;
    var theory = fig.select({ label: 'Theory', options: [['su3', 'SU(3)'], ['su2', 'SU(2)'], ['qed', 'Electrodynamics']], value: 'su3',
      onInput: function (v) { slope.to(SLOPE[v], 850, 'inOutCubic'); } });
    var ref = fig.slider({ label: 'Reference coupling', tex: 'g2', min: 1.5, max: 4, step: 0.05, value: 2 });
    fig.onReset = function () { slope.set(SLOPE.su3); pos = 12; };
    fig.animate(true);

    function top() { return fig.w < 620 ? 88 : 146; }
    var P = fig.plane({ x: [X0, X1], y: [0, YMAX], pad: { t: 6, r: 18, b: 40, l: 40 }, box: function (w, h) { return [0, top(), w, h]; } });
    function g2(L, c) { var k = 1 / ref.value + c * L; return k > 1e-9 ? 1 / k : Infinity; }
    function wall(c) { return -1 / (ref.value * c); }
    /* The part of the axis where g^2 stays inside the window. */
    function range(c, cap) {
      var L = (1 / cap - 1 / ref.value) / c;
      return c > 1e-6 ? [Math.max(X0, L), X1] : c < -1e-6 ? [X0, Math.min(X1, L)] : [X0, X1];
    }
    var probe = fig.drag({ plane: P, x: pos, y: 1, r: 9, color: 'fg', constrain: function (x, y) {
      // the nearest point of the curve on the screen, so that the steep part is as easy to hold as the flat one
      var c = slope.value, a = range(c, YMAX * 0.97), qx = P.X(x), qy = P.Y(y), best = Infinity, at = pos;
      for (var i = 0; i <= 500; i++) {
        var u = i / 500;
        var L = c > 0 ? a[0] + (a[1] - a[0]) * u * u : a[1] - (a[1] - a[0]) * u * u;
        var d = Math.hypot(P.X(L) - qx, P.Y(g2(L, c)) - qy);
        if (d < best) { best = d; at = L; }
      }
      pos = at;
      return [at, g2(at, c)];
    } });

    /* A smooth pseudo-random wobble in [-1, 1], a different one for each index. */
    function wob(i, t) { return 0.5 * Math.sin(t * (2.1 + 0.37 * (i % 5)) + i * 2.4) + 0.5 * Math.sin(t * (3.3 + 0.29 * (i % 7)) + i * 4.1 + 1); }

    /* A lens on the lattice: site arrows and edges are displaced in proportion to g, and distrust draws a red haze. */
    function lens(x, y, R, gg, bright) {
      var c = fig.ctx, g = Math.sqrt(Math.min(gg, 9)), t = fig.t + 3, n = 4, s = R * 0.62, i, j, k = 0, lost = gg > TRUST;
      var fade = Kit.clamp((gg - TRUST) / 3, 0, 1), dim = bright ? 1 : 0.6;
      c.save();
      c.beginPath(); c.arc(x, y, R, 0, 2 * Math.PI); c.fillStyle = fig.color('stage'); c.fill(); c.clip();
      c.beginPath(); c.arc(x, y, R, 0, 2 * Math.PI); c.fillStyle = fig.color(lost ? 'red' : 'blue', 0.07 + 0.1 * fade); c.fill();
      var gx = [], gy = [];
      for (j = 0; j < n; j++) for (i = 0; i < n; i++, k++) {
        gx.push(x + (i - 1.5) * s + wob(k + 40, t) * g * R * 0.055);
        gy.push(y + (j - 1.5) * s + wob(k + 80, t) * g * R * 0.055);
      }
      for (var pass = 0; pass < 2; pass++) {
        fig.stroke({ color: 'gold', width: pass ? (bright ? 3 : 2) : 1.1, alpha: pass ? dim : 0.42 * dim });
        c.beginPath();
        for (k = 0; k < n * n; k++) {
          i = k % n; j = (k - i) / n;
          for (var dir = 0; dir < 2; dir++) {
            if (dir ? j === n - 1 : i === n - 1) continue;
            var core = dir ? j === 1 && (i === 1 || i === 2) : i === 1 && (j === 1 || j === 2);
            if (core !== (pass === 1)) continue;
            var m = dir ? k + n : k + 1, b = wob(2 * k + dir, t) * g * R * 0.13;
            c.moveTo(gx[k], gy[k]);
            c.quadraticCurveTo((gx[k] + gx[m]) / 2 + (dir ? b : 0), (gy[k] + gy[m]) / 2 + (dir ? 0 : b), gx[m], gy[m]);
          }
        }
        c.stroke();
      }
      // the arrow carried by each site: aligned when calm, scattered when strong
      fig.stroke({ color: 'fg', width: bright ? 1.8 : 1.3, alpha: 0.85 * dim }); c.beginPath();
      for (k = 0; k < n * n; k++) {
        var a = -Math.PI / 4 + wob(k + 7, t) * g * 0.75, e = R * 0.13, ca = Math.cos(a), sa = Math.sin(a);
        var hx = gx[k] + e * ca, hy = gy[k] + e * sa, q = e * 0.65;
        c.moveTo(gx[k] - e * ca, gy[k] - e * sa); c.lineTo(hx, hy);
        c.moveTo(hx - q * Math.cos(a - 0.5), hy - q * Math.sin(a - 0.5)); c.lineTo(hx, hy); c.lineTo(hx - q * Math.cos(a + 0.5), hy - q * Math.sin(a + 0.5));
      }
      c.stroke();
      if (fade > 0) {
        c.fillStyle = fig.color('stage', 0.55 * fade); c.fillRect(x - R, y - R, 2 * R, 2 * R);
        fig.stroke({ color: 'red', width: 1, alpha: 0.4 * fade }); c.beginPath();
        for (i = -2 * R; i < 2 * R; i += 8) { c.moveTo(x + i, y + R); c.lineTo(x + i + 2 * R, y - R); }
        c.stroke();
      }
      c.restore();
      fig.stroke({ color: lost ? 'red' : 'blue', width: bright ? 2.5 : 1.5, dash: lost ? [6, 4] : null, alpha: bright ? 1 : 0.7 });
      c.beginPath(); c.arc(x, y, R, 0, 2 * Math.PI); c.stroke(); c.setLineDash([]);
    }

    /* The trusted stretch is one solid stroke; past g^2 = 4 the curve is dashed, red, and fading. */
    function flow(c) {
      var full = range(c, YMAX * 1.02), ok = range(c, TRUST), f = function (L) { return g2(L, c); };
      P.fillBetween(f, 0, ok[0], ok[1], { color: 'blue', alpha: 0.12 });
      P.plot(f, { color: 'blue', width: 3.2, from: ok[0], to: ok[1] });
      var a = c > 0 ? full[0] : ok[1], b = c > 0 ? ok[0] : full[1];
      if (b - a < 1e-4) return;
      var ctx = fig.ctx, bx = P.box, grad = ctx.createLinearGradient(0, P.Y(TRUST), 0, bx.t);
      grad.addColorStop(0, fig.color('red', 1)); grad.addColorStop(1, fig.color('red', 0.25));
      ctx.save(); ctx.beginPath(); ctx.rect(bx.l, bx.t, bx.w, bx.h); ctx.clip();
      ctx.lineWidth = 2.8; ctx.strokeStyle = grad; ctx.setLineDash([8, 6]); ctx.beginPath();
      for (var i = 0; i <= 60; i++) {
        // equal steps in g^2 from the edge of trust to the top
        var y = TRUST + (YMAX * 1.02 - TRUST) * i / 60, L = (1 / y - 1 / ref.value) / c;
        if (i) ctx.lineTo(P.X(L), P.Y(y)); else ctx.moveTo(P.X(L), P.Y(y));
      }
      ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    }

    return function draw() {
      var small = fig.w < 620, c = slope.value, ctx = fig.ctx, bx = P.box, qed = theory.value === 'qed', H = top(), i;
      if (Math.abs(c) < 1e-5) c = 1e-5;
      var a = range(c, YMAX * 0.97);
      pos = Kit.clamp(pos, a[0], a[1]);
      var gg = g2(pos, c), px = P.X(pos), py = P.Y(gg);
      probe.x = pos; probe.y = gg;

      // the untrusted height, then axes
      var yT = P.Y(TRUST), grad = ctx.createLinearGradient(0, yT, 0, bx.t);
      grad.addColorStop(0, fig.color('red', 0.02)); grad.addColorStop(1, fig.color('red', 0.13));
      ctx.fillStyle = grad; ctx.fillRect(bx.l, bx.t, bx.w, yT - bx.t);
      P.grid({ xStep: 10, yStep: 2 });
      P.hline(TRUST, { color: 'red', width: 1, dash: [2, 5], alpha: 0.7 });
      P.axes({ edge: true, xStep: 10, yStep: 2 });
      fig.label('g2', bx.l + 7, bx.t + 2, { anchor: 'nw', color: 'fg', size: small ? 13 : 16 });
      var by = bx.b + 31, ts = small ? 11 : 12.5;
      fig.text('← long distance', bx.l, by, { color: qed ? 'blue' : 'red', size: ts, weight: 600 });
      fig.text('short distance →', bx.r, by, { color: qed ? 'red' : 'blue', size: ts, weight: 600, align: 'right' });
      fig.label('L', (bx.l + bx.r) / 2, by - 4, { anchor: 'c', color: 'muted', size: small ? 11.5 : 14 });

      // the theory not chosen, for comparison
      var other = qed ? SLOPE.su3 : SLOPE.qed, or = range(other, YMAX * 1.02);
      P.plot(function (L) { return g2(L, other); }, { color: 'muted', width: 1.6, from: or[0], to: or[1], alpha: 0.75 });
      var ow = wall(other), lw = wall(c);
      if (ow > X0 && ow < X1) P.vline(ow, { color: 'muted', width: 1, dash: [3, 5], alpha: 0.6 });
      if (lw > X0 && lw < X1) P.vline(lw, { color: 'red', width: 1.6, dash: [5, 5] });
      flow(c);

      // names beside the curves and walls
      var sz = small ? 11 : 12.5, qw = wall(SLOPE.qed), yw = qed ? ow : lw;
      if (qw < X1) fig.text('Landau pole', P.X(qw) - 7, P.Y(4.6), { color: qed ? 'red' : 'muted', size: sz, weight: 600, align: 'right' });
      if (yw > X0 && yw < 0) {
        // beside its own wall when there is room to the left, otherwise past the curve
        var ls = small ? 11.5 : 14, left = P.X(yw) - fig.labelSize('lam', ls).w - 7 > bx.l + 3;
        fig.label('lam', P.X(yw) + (left ? -7 : small ? 26 : 34), bx.t + (left ? 30 : small ? 4 : 6), { anchor: left ? 'ne' : 'nw', color: qed ? 'muted' : 'red', size: ls });
      }
      var nx = small ? 20 : 19, qy = P.Y(g2(nx, SLOPE.qed)), yy = P.Y(g2(small ? 33 : 34, qed ? SLOPE.su3 : c));
      fig.text('QED', P.X(nx) - 4, qy - 9, { color: qed ? 'blue' : 'muted', size: sz, weight: 600, align: 'right' });
      if (qed || c > 0) fig.label(theory.value === 'su2' ? 'su2' : 'su3', P.X(small ? 33 : 34), yy - 7, { anchor: 's', color: qed ? 'muted' : 'blue', size: small ? 13 : 16 });
      var ry = P.Y(ref.value);
      fig.circle(P.X(0), ry, 4.5, { fill: 'stage', ring: 'muted', ringWidth: 2 });
      fig.label('ref', P.X(0) + 6, ry - 8, { anchor: 'sw', color: 'muted', size: small ? 11 : 13 });

      // lenses: the two ends of the chosen curve, and the probe's own between them
      var R = small ? 38 : 66, r = small ? 25 : 42, cy = H / 2 + (small ? 1 : 2), lost = gg > TRUST;
      var lx = Kit.clamp(px, bx.l + 2 * r + R + 26, bx.r - 2 * r - R - 26);
      var ang = Math.atan2(py - cy, px - lx), dd = Math.hypot(px - lx, py - cy), half = Math.asin(Math.min(0.98, R / dd));
      var tan = Math.sqrt(Math.max(0, dd * dd - R * R)), col = lost ? 'red' : 'blue';
      ctx.beginPath(); ctx.moveTo(px, py);
      ctx.lineTo(px - tan * Math.cos(ang - half), py - tan * Math.sin(ang - half));
      ctx.lineTo(px - tan * Math.cos(ang + half), py - tan * Math.sin(ang + half));
      ctx.closePath(); ctx.fillStyle = fig.color(col, 0.09); ctx.fill();
      for (i = -1; i <= 1; i += 2) {
        fig.line(px, py, px - tan * Math.cos(ang + i * half), py - tan * Math.sin(ang + i * half), { color: col, width: 1, alpha: 0.5 });
      }
      fig.line(px, py, px, bx.b, { color: 'fg', width: 1, dash: [2, 4], alpha: 0.5 });
      lens(bx.l + r + 2, cy, r, g2(a[0], c), false);
      lens(bx.r - r - 2, cy, r, g2(a[1], c), false);
      lens(lx, cy, R, gg, true);
      fig.occRect(lx - R, cy - R, 2 * R, 2 * R);
      var right = px < bx.r - 120;
      fig.mathText([{ tex: 'g2' }, ' = ' + Kit.fmt(gg, 2)], px + (right ? 15 : -15), py + (qed ? 22 : -15), { size: small ? 12 : 13, weight: 600, color: col, align: right ? 'left' : 'right' });
    };
  }
});
