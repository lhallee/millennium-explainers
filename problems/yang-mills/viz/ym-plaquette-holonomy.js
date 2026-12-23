/* A frame carried once around a square. Each edge holds a group element; the product U1 U2 U3^-1 U4^-1, read left to
   right, is the turn the frame comes home with. SU(2) elements are unit quaternions, and U(1) elements are turns about
   one fixed axis, so one piece of arithmetic serves both modes. Swapping U1 and U2 changes the round trip only in SU(2). */
Kit.register('ym-plaquette-holonomy', {
  tex: { U1: 'U_1', U2: 'U_2', U3: 'U_3', U4: 'U_4', plaq: 'U_{\\plaq}', h: 'h', prod: 'U_1U_2U_3^{-1}U_4^{-1}',
    sum: '\\theta_1+\\theta_2-\\theta_3-\\theta_4' },
  init: function (fig) {
    var RAD = Math.PI / 180, SIGN = [1, 1, -1, -1], X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
    var AZ = 35 * RAD, EL = 25 * RAD;
    var RIGHT = [-Math.sin(AZ), Math.cos(AZ), 0];
    var UP = [-Math.sin(EL) * Math.cos(AZ), -Math.sin(EL) * Math.sin(AZ), Math.cos(EL)];
    var EYE = [Math.cos(EL) * Math.cos(AZ), Math.cos(EL) * Math.sin(AZ), Math.sin(EL)];
    var G = { l: 0, t: 0, L: 1, r: 20, off: 40, dial: [[0, 0], [0, 0], [0, 0], [0, 0]] };
    var nonabelian = true, state, from, before = null;

    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function mul(a, b) {
      return [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
        a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
    }
    function inv(q) { return [q[0], -q[1], -q[2], -q[3]]; }
    function turn(axis, angle) { var s = Math.sin(angle / 2); return [Math.cos(angle / 2), s * axis[0], s * axis[1], s * axis[2]]; }
    /* The short way round: axis and angle in [0, pi] of the rotation that q makes in space. */
    function axisAngle(q) {
      var k = q[0] < 0 ? -1 : 1, n = Math.hypot(q[1], q[2], q[3]);
      return n < 1e-9 ? { axis: Z, angle: 0 } : { axis: [k * q[1] / n, k * q[2] / n, k * q[3] / n], angle: 2 * Math.atan2(n, k * q[0]) };
    }
    function part(q, f) { var a = axisAngle(q); return turn(a.axis, f * a.angle); }
    function blend(a, b, f) { return f >= 1 ? b : mul(a, part(mul(inv(a), b), f)); }
    function rotate(q, v) { var p = mul(mul(q, [0, v[0], v[1], v[2]]), inv(q)); return [p[1], p[2], p[3]]; }
    function wrap(a) { return a - 2 * Math.PI * Math.round(a / (2 * Math.PI)); }
    function fresh() {
      return { su2: { ang: [90 * RAD, 90 * RAD, 90 * RAD, 90 * RAD], axis: [X, Y, X, Y] },
        u1: { ang: [80 * RAD, 35 * RAD, -20 * RAD, 45 * RAD], axis: [Z, Z, Z, Z] } };
    }
    function now() { return nonabelian ? state.su2 : state.u1; }
    function elements(s) { return s.ang.map(function (a, i) { return turn(s.axis[i], a); }); }
    function gauged(q, angle) { var k = turn(nonabelian ? [0.6, 0, 0.8] : Z, angle); return [mul(q[0], inv(k)), mul(k, q[1]), q[2], q[3]]; }
    function holonomy(q) { return mul(mul(q[0], q[1]), mul(inv(q[2]), inv(q[3]))); }
    /* The product so far, with s in [0, 4] and the current edge used in part. */
    function carried(q, s) {
      var p = [1, 0, 0, 0];
      for (var i = 0; i < 4 && s > i; i++) p = mul(p, part(SIGN[i] > 0 ? q[i] : inv(q[i]), Math.min(1, s - i)));
      return p;
    }
    function degrees(q, h) {
      if (nonabelian) return axisAngle(q).angle / RAD;
      var a = now().ang;
      return wrap(a[0] - h + a[1] + h - a[2] - a[3]) / RAD;
    }
    function check() {
      var ok = true;
      [false, true].forEach(function (m) {
        nonabelian = m;
        var q = elements(now()), a = now().ang, base = holonomy(q);
        if (!m && Math.abs(Math.cos((a[0] + a[1] - a[2] - a[3]) / 2) - base[0]) > 1e-12) ok = false;
        for (var k = 0; k <= 6; k++) if (Math.abs(holonomy(gauged(q, k * 30 * RAD))[0] - base[0]) > 1e-12) ok = false;
      });
      if (Math.abs(axisAngle(holonomy(elements(state.su2))).angle / RAD - 120) > 1e-9) ok = false;
      if (!ok) console.error('ym-plaquette-holonomy: startup check failed');
    }
    state = fresh(); check(); from = elements(now());

    var modeU = fig.button({ label: 'U(1)', pressed: false, onClick: function () { setMode(false); } });
    var modeS = fig.button({ label: 'SU(2)', pressed: true, onClick: function () { setMode(true); } });
    fig.button({ label: 'Swap U₁ and U₂', onClick: swap });
    var trip = fig.player({ label: 'Round trip', duration: 5, autoplay: false, value: 1, reduced: 1, format: function (u) { return Math.round(100 * u) + '%'; } });
    var frame = fig.slider({ label: 'Turn the axes at one corner', tex: 'h', min: 0, max: 180, step: 1, value: 0, format: function (v) { return v + '°'; } });
    var mix = fig.tween(1);

    function setMode(m) {
      nonabelian = m; before = null;
      modeU.press(!m); modeS.press(m);
      from = elements(now()); mix.set(1); fig.redraw();
    }
    function swap() {
      var s = now(), a = s.ang, x = s.axis;
      from = elements(s);
      before = { q: holonomy(from), deg: degrees(holonomy(from), 0) };
      s.ang = [a[1], a[0], a[2], a[3]]; s.axis = [x[1], x[0], x[2], x[3]];
      mix.set(0); mix.to(1, 900, 'inOutCubic'); trip.pause(); trip.set(1);
    }
    fig.onReset = function () { state = fresh(); setMode(true); };

    var S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    var traveler = fig.drag({ plane: S, x: 0, y: 0, r: 7, color: 'fg', constrain: function (x, y) {
      var u = Kit.clamp((x * fig.w - G.l) / G.L, 0, 1), v = Kit.clamp((G.t + G.L - (1 - y) * fig.h) / G.L, 0, 1);
      var d = [v, 1 - u, 1 - v, u], i = d.indexOf(Math.min(d[0], d[1], d[2], d[3])), old = 4 * trip.value;
      var s = [u, 1 + v, 3 - u, 4 - v][i];
      if (old > 3 && s < 1) s = 4;
      if (old < 1 && s > 3) s = 0;
      trip.pause(); trip.set(s / 4);
      return at(s);
    } });
    var knobs = [0, 1, 2, 3].map(function (i) {
      return fig.drag({ plane: S, x: 0, y: 0, r: 5.5, color: 'gold', constrain: function (x, y) {
        var a = Math.atan2(G.dial[i][1] - (1 - y) * fig.h, x * fig.w - G.dial[i][0]), h = nonabelian ? 0 : frame.value * RAD;
        a = Math.round(a / RAD) * RAD;
        before = null; mix.set(1);
        now().ang[i] = wrap(i === 0 ? a + h : i === 1 ? a - h : a);
        return knobAt(i, a);
      } });
    });
    function knobAt(i, a) { return [(G.dial[i][0] + G.r * Math.cos(a)) / fig.w, 1 - (G.dial[i][1] - G.r * Math.sin(a)) / fig.h]; }
    function px(s) {
      var u = s <= 1 ? s : s <= 2 ? 1 : s <= 3 ? 3 - s : 0, v = s <= 1 ? 0 : s <= 2 ? s - 1 : s <= 3 ? 1 : 4 - s;
      return [G.l + u * G.L, G.t + (1 - v) * G.L];
    }
    function at(s) { var p = px(s); return [p[0] / fig.w, 1 - p[1] / fig.h]; }
    function flat(v) { return nonabelian ? [dot(v, RIGHT), dot(v, UP)] : [v[0], v[1]]; }

    /* A carried frame: the bright gold arrow is its first leg, and the thinner ink legs are the others. */
    function triad(q, x, y, len, alpha, bright) {
      var legs = nonabelian ? [Z, Y, X] : [Y, X];
      for (var i = 0; i < legs.length; i++) {
        var main = legs[i] === X, p = flat(rotate(q, legs[i])), k = main ? len : len * 0.62;
        if (Math.hypot(p[0], p[1]) * k < 3) continue;
        fig.arrow(x, y, x + k * p[0], y - k * p[1], { color: main ? 'gold' : 'fg', width: main ? (bright ? 4.5 : 1.8) : (bright ? 2 : 1),
          head: main ? (bright ? 13 : 6) : 4, alpha: main ? alpha : alpha * 0.65 });
      }
    }
    function arcPath(q, from0, x, y, R) {
      var a = axisAngle(q), n = 40, pts = [];
      for (var i = 0; i <= n; i++) { var p = flat(rotate(turn(a.axis, a.angle * i / n), from0)); pts.push(x + R * p[0], y - R * p[1]); }
      return pts;
    }
    function strokePts(pts, x, y, style, fill) {
      var c = fig.ctx, i;
      if (fill) {
        c.beginPath(); c.moveTo(x, y);
        for (i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
        c.closePath(); c.fillStyle = fig.color('gold', fill); c.fill();
      }
      fig.stroke(style); c.beginPath(); c.moveTo(pts[0], pts[1]);
      for (i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
      c.stroke(); c.setLineDash([]);
    }

    return function draw() {
      var w = fig.w, H = fig.h, small = w < 620, c = fig.ctx, i, k, p;
      var m = small ? 34 : 64, side = Math.min(H - 2 * m, w * (small ? 0.58 : 0.5));
      var R = Math.min((w - side) * (small ? 0.2 : 0.23), H * 0.25, 112), gap = small ? 22 : Math.min(90, w * 0.08);
      var total = side + gap + 2 * R + 20;
      G.L = side; G.l = Math.max(m, (w - total) / 2); G.t = (H - side) / 2; G.r = small ? 15 : 25;
      var len = small ? 21 : 40, big = small ? 33 : 62;
      G.off = small ? 38 : 70;
      G.dial = [[G.l + side / 2, G.t + side - G.off], [G.l + side - G.off, G.t + side / 2], [G.l + side / 2, G.t + G.off], [G.l + G.off, G.t + side / 2]];
      var h = frame.value * RAD, f = mix.value, to = elements(now());
      var base = to.map(function (q, j) { return blend(from[j], q, f); }), q = gauged(base, h), hol = holonomy(q), s = 4 * trip.value;

      // the square: gold edges with arrowheads in the lattice direction, over muted sites
      var ends = [[0, 1], [1, 2], [3, 2], [4, 3]], corner = [0, 1, 2, 3].map(px);
      c.fillStyle = fig.color('gold', 0.05); c.fillRect(G.l, G.t, side, side);
      for (i = 0; i < 4; i++) {
        var a = px(ends[i][0]), b = px(ends[i][1]), live = s > i && s < i + 1;
        fig.line(a[0], a[1], b[0], b[1], { color: 'gold', width: live ? 4 : 2.5, alpha: live ? 1 : 0.65 });
        fig.arrow(Kit.lerp(a[0], b[0], 0.55), Kit.lerp(a[1], b[1], 0.55), Kit.lerp(a[0], b[0], 0.66), Kit.lerp(a[1], b[1], 0.66), { color: 'gold', width: 2.5, head: small ? 8 : 11 });
      }
      for (i = 0; i < 4; i++) fig.circle(corner[i][0], corner[i][1], small ? 3.5 : 5, { fill: 'muted', ring: 'stage', ringWidth: 2 });
      var lab = small ? 13 : 16, out = small ? 9 : 14;
      fig.label('U1', G.l + side * 0.5, G.t + side + out, { anchor: 'n', color: 'gold', size: lab });
      fig.label('U2', G.l + side + out - 3, G.t + side / 2, { anchor: 'w', color: 'gold', size: lab });
      fig.label('U3', G.l + side * 0.5, G.t - out, { anchor: 's', color: 'gold', size: lab });
      fig.label('U4', G.l - out + 3, G.t + side / 2, { anchor: 'e', color: 'gold', size: lab });
      if (side > 230) {
        fig.label('plaq', G.l + side / 2, G.t + side / 2, { anchor: 'c', color: 'gold', size: 19 });
        fig.stroke({ color: 'gold', width: 1.5, alpha: 0.5 }); c.beginPath(); c.arc(G.l + side / 2, G.t + side / 2, 30, 2.5, 7.3 - 1.0, true); c.stroke();
        var ta = 7.3 - 1.0, tx = G.l + side / 2 + 30 * Math.cos(ta), ty = G.t + side / 2 + 30 * Math.sin(ta);
        fig.arrow(tx + 2 * Math.sin(ta), ty - 2 * Math.cos(ta) + 3, tx + 1, ty - 5, { color: 'gold', width: 1.5, head: 7, alpha: 0.7 });
      }

      // the axes at the corner x1, turned by h: two neighboring elements answer, the round trip does not
      if (h > 0) {
        p = corner[1];
        fig.stroke({ color: 'fg', width: 2.5 }); c.beginPath(); c.arc(p[0], p[1], small ? 11 : 17, 0, -h, true); c.stroke();
        fig.circle(p[0] + (small ? 11 : 17) * Math.cos(h), p[1] - (small ? 11 : 17) * Math.sin(h), 3, { fill: 'fg' });
        fig.label('h', p[0] + (small ? 13 : 20), p[1] + (small ? 6 : 10), { anchor: 'nw', color: 'fg', size: lab });
      }

      // dials: the element that lives on each edge
      for (i = 0; i < 4; i++) {
        var d = G.dial[i], touched = h > 0 && i < 2, ang = nonabelian ? now().ang[i] : wrap(now().ang[i] + (i === 0 ? -h : i === 1 ? h : 0));
        fig.circle(d[0], d[1], G.r, { fill: 'stage', alpha: 0.92, ring: touched ? 'fg' : 'muted', ringWidth: 1.2 });
        c.beginPath(); c.moveTo(d[0], d[1]); c.arc(d[0], d[1], G.r, 0, -ang, ang > 0); c.closePath();
        c.fillStyle = fig.color('gold', 0.16); c.fill();
        fig.stroke({ color: 'gold', width: 2.5 }); c.beginPath(); c.arc(d[0], d[1], G.r, 0, -ang, ang > 0); c.stroke();
        triad(q[i], d[0], d[1], G.r * (nonabelian ? 0.95 : 0.74), 0.95, false);
        p = knobAt(i, ang); knobs[i].x = p[0]; knobs[i].y = p[1];
      }
      if (f < 1) {
        var d0 = G.dial[0], d1 = G.dial[1], bend = Math.sin(Math.PI * f);
        [[d0, d1], [d1, d0]].forEach(function (e, j) {
          var o = (j ? -1 : 1) * 16 * bend;
          fig.circle(Kit.lerp(e[0][0], e[1][0], f) + o, Kit.lerp(e[0][1], e[1][1], f) + o, 6, { fill: 'gold', ring: 'stage' });
        });
      }

      // frames left behind on the way, the starting copy, and the traveler
      for (k = 1; k < 8; k++) if (k / 2 < s - 0.12) { p = px(k / 2); triad(carried(q, k / 2), p[0], p[1], len * 0.72, 0.42, false); }
      p = corner[0];
      var home = flat(X);
      fig.line(p[0], p[1], p[0] + big * home[0], p[1] - big * home[1], { color: 'muted', width: 2, dash: [4, 3] });
      if (s >= 4 - 1e-9) strokePts(arcPath(hol, X, p[0], p[1], big * 0.8), p[0], p[1], { color: 'gold', width: 2 }, 0.2);
      var pos = px(s); p = at(s); traveler.x = p[0]; traveler.y = p[1];
      triad(carried(q, s), pos[0], pos[1], big, 1, true);

      // the round trip on its own: start (dashed), end (gold), and the turn between them
      var cx = G.l + side + gap + R + (small ? 6 : 14), cy = H * (small ? 0.42 : 0.46), aa = axisAngle(hol), v;
      c.beginPath(); c.arc(cx, cy, R, 0, 2 * Math.PI); c.fillStyle = fig.color('muted', 0.07); c.fill();
      fig.circle(cx, cy, R, { fill: false, ring: 'muted', ringWidth: 1.2 });
      if (nonabelian) {
        fig.stroke({ color: 'muted', width: 1, alpha: 0.45 }); c.beginPath(); c.ellipse(cx, cy, R, R * Math.sin(EL), 0, 0, 2 * Math.PI); c.stroke();
        if (aa.angle > 1e-6) {
          v = flat(aa.axis);
          var front = dot(aa.axis, EYE) > 0 ? 1 : -1;
          fig.line(cx, cy, cx - front * R * 1.12 * v[0], cy + front * R * 1.12 * v[1], { color: 'muted', width: 1.5, dash: [3, 4], alpha: 0.7 });
          fig.line(cx, cy, cx + front * R * 1.12 * v[0], cy - front * R * 1.12 * v[1], { color: 'muted', width: 2.5 });
          fig.circle(cx + front * R * 1.12 * v[0], cy - front * R * 1.12 * v[1], 3.5, { fill: 'muted' });
        }
      }
      strokePts(arcPath(hol, X, cx, cy, R * 0.94), cx, cy, { color: 'gold', width: 2.5 }, 0.17);
      fig.line(cx, cy, cx + R * 0.94 * home[0], cy - R * 0.94 * home[1], { color: 'muted', width: 2.2, dash: [5, 4] });
      if (before) {
        v = flat(rotate(before.q, X));
        fig.line(cx, cy, cx + R * 0.94 * v[0], cy - R * 0.94 * v[1], { color: 'gold', width: 2, dash: [3, 4], alpha: 0.7 });
        fig.circle(cx + R * 0.94 * v[0], cy - R * 0.94 * v[1], 4.5, { fill: 'stage', ring: 'gold', ringWidth: 1.6 });
      }
      v = flat(rotate(hol, X));
      fig.arrow(cx, cy, cx + R * 0.94 * v[0], cy - R * 0.94 * v[1], { color: 'gold', width: 3.5, head: small ? 9 : 13 });
      if (s < 4 - 1e-9) { v = flat(rotate(carried(q, s), X)); fig.arrow(cx, cy, cx + R * 0.8 * v[0], cy - R * 0.8 * v[1], { color: 'fg', width: 1.6, head: 7 }); }

      var deg = Kit.fmt(degrees(hol, h), 0) + '°', ty0 = cy + R + (small ? 22 : 36);
      fig.label(nonabelian ? 'prod' : 'sum', cx, cy - R - (small ? 12 : 22), { anchor: 's', color: 'gold', size: small ? 11 : 15 });
      if (before) deg = Kit.fmt(before.deg, 0) + '° → ' + deg;
      fig.text(deg, cx, ty0, { color: 'gold', size: small ? 13 : 22, weight: 600, align: 'center', baseline: 'middle' });
    };
  }
});
