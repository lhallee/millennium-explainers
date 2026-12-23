/* Two crossing disks in dimension n. In dimensions 3 and 4 a small push slides their meeting along; from dimension 5
   on there is a direction outside both disks, and a push along it separates them. */
Kit.register('pc3-room-to-move', {
  tex: { n: 'n', dim: '4 - n', x4: 'x_4', x5: 'x_5', x6: 'x_6', x7: 'x_7', x8: 'x_8' },
  init: function (fig) {
    var TAU = 2 * Math.PI, SEG = 64;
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
    var dim = fig.slider({ label: 'Dimension', tex: 'n', min: 3, max: 8, step: 1, value: 3 });
    var push = fig.slider({ label: 'Push', min: 0, max: 1, step: 0.01, value: 0.5 });
    var sep = fig.follow(0, { tau: 0.1 });      // the separation shown from dimension 5 on
    function big() { return fig.w >= 640; }
    pane(function (w, h) { return [0, 0, w, h - 78]; });
    var strip = fig.plane({ x: [0, 1], y: [0, 1], pad: 0, box: function (w, h) { return [0, h - 74, w, h]; } });
    function columns() { var w = fig.w, left = big() ? 0.2 * w : 58, right = big() ? 0.9 * w : w - 8; return { left: left, step: (right - left) / 6 }; }
    fig.probe({ plane: strip, crosshair: false, marker: false, pick: function (x) {
      var c = columns(), k = Math.floor((x * fig.w - c.left) / c.step);
      if (k >= 0 && k < 6) dim.set(3 + k);
    } });

    /* The gold disk spans the vertical and the horizontal direction U; pushes run along ACROSS. */
    var TURN = 14 * RAD, U = [Math.cos(TURN), Math.sin(TURN), 0], ACROSS = [Math.sin(TURN), -Math.cos(TURN), 0];

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, ctx = fig.ctx, n = Math.round(dim.value), t = push.value, wide = big(), high = h - 78;
      sep.to(n >= 5 ? t : 0);
      var d = n >= 5 ? 0 : 0.8 * t, cx = wide ? (n > 3 ? 0.42 : 0.5) * w : (n > 3 ? 0.42 : 0.5) * w, cy = 0.52 * high, s = Math.min(0.42 * high, wide ? 0.25 * w : 0.34 * w);
      function X(x, y, z) { return cx + s * right(x, y, z); }
      function Y(x, y, z) { return cy - s * up(x, y, z); }
      /* A point of the gold disk: a along U, b up. */
      function gx(a, b) { return X(d * ACROSS[0] + a * U[0], d * ACROSS[1] + a * U[1], b); }
      function gy(a, b) { return Y(d * ACROSS[0] + a * U[0], d * ACROSS[1] + a * U[1], b); }

      function blueDisk() {
        ctx.beginPath();
        for (var i = 0; i <= SEG; i++) ctx[i ? 'lineTo' : 'moveTo'](X(Math.cos(TAU * i / SEG), Math.sin(TAU * i / SEG), 0), Y(Math.cos(TAU * i / SEG), Math.sin(TAU * i / SEG), 0));
        ctx.fillStyle = fig.color('stage', 0.55); ctx.fill();
        var g = ctx.createLinearGradient(cx - s, cy - 0.4 * s, cx + s, cy + 0.4 * s);
        g.addColorStop(0, fig.color('blue', 0.3)); g.addColorStop(1, fig.color('blue', 0.6));
        ctx.fillStyle = g; ctx.fill();
        ctx.lineWidth = 2.2; ctx.strokeStyle = fig.color('blue'); ctx.stroke();
        ctx.beginPath();
        for (var k = -3; k <= 3; k++) {
          var c = k / 4, e = Math.sqrt(1 - c * c);
          ctx.moveTo(X(c, -e, 0), Y(c, -e, 0)); ctx.lineTo(X(c, e, 0), Y(c, e, 0));
          ctx.moveTo(X(-e, c, 0), Y(-e, c, 0)); ctx.lineTo(X(e, c, 0), Y(e, c, 0));
        }
        ctx.lineWidth = 1; ctx.strokeStyle = fig.color('fg', 0.13); ctx.stroke();
      }
      /* Half of the gold disk, above (1) or below (-1) the blue plane. From dimension 4 on, the horizontal direction
         of this disk stands for the coordinate outside the picture, and its shade follows that coordinate. */
      function goldHalf(side) {
        var i, a;
        ctx.beginPath();
        for (i = 0; i <= SEG / 2; i++) { a = TAU * i / SEG; ctx[i ? 'lineTo' : 'moveTo'](gx(Math.cos(a), side * Math.sin(a)), gy(Math.cos(a), side * Math.sin(a))); }
        ctx.save();
        ctx.fillStyle = fig.color('stage', 0.35); ctx.fill();
        var g = ctx.createLinearGradient(gx(-1, 0), gy(-1, 0), gx(1, 0), gy(1, 0));
        g.addColorStop(0, fig.color('gold', n === 3 ? 0.42 : 0.12)); g.addColorStop(1, fig.color('gold', n === 3 ? 0.56 : 0.85));
        ctx.fillStyle = g; ctx.fill();
        ctx.restore();
        ctx.lineWidth = 2.2; ctx.strokeStyle = fig.color('gold'); ctx.stroke();
        ctx.beginPath();
        for (var k = -3; k <= 3; k++) {
          var c = k / 4, e = Math.sqrt(1 - c * c);
          ctx.moveTo(gx(c, 0), gy(c, 0)); ctx.lineTo(gx(c, side * e), gy(c, side * e));
          if (k > 0) { ctx.moveTo(gx(-e, side * c), gy(-e, side * c)); ctx.lineTo(gx(e, side * c), gy(e, side * c)); }
        }
        ctx.lineWidth = 1; ctx.strokeStyle = fig.color('fg', 0.13); ctx.stroke();
      }
      var above = cam[8] >= 0;
      goldHalf(above ? -1 : 1);
      blueDisk();
      goldHalf(above ? 1 : -1);

      // where the disks meet
      var arc = Math.sqrt(1 - d * d), px = gx(0, 0), py = gy(0, 0), gap = sep.value;
      if (n === 3) {
        fig.line(gx(-arc, 0), gy(-arc, 0), gx(arc, 0), gy(arc, 0), { color: 'stage', width: 9 });
        fig.line(gx(-arc, 0), gy(-arc, 0), gx(arc, 0), gy(arc, 0), { color: 'red', width: 5 });
      } else {
        fig.line(gx(-arc, 0), gy(-arc, 0), gx(arc, 0), gy(arc, 0), { color: 'fg', width: 1.5, dash: [3, 5], alpha: 0.6 });
        if (n === 4 || gap < 0.004) fig.circle(px, py, 7.5, { fill: 'red', ring: 'stage', ringWidth: 2.5 });
        else {
          fig.circle(px, py, 8, { fill: false, ring: 'stage', ringWidth: 5 });
          fig.circle(px, py, 8, { fill: false, ring: 'muted', ringWidth: 2 });
        }
        // the height of each disk in the next coordinate, over that point
        var ax = wide ? 0.8 * w : 0.88 * w, y0 = 0.76 * high, y1 = 0.2 * high, yb = y0, yg = y0 - gap * (y0 - y1);
        fig.line(px + 12, py, ax - 26, (yb + yg) / 2, { color: 'muted', width: 1, dash: [2, 5], alpha: 0.7 });
        fig.arrow(ax, y0 + 16, ax, y1 - 22, { color: 'muted', width: 1.5, head: 8 });
        fig.label('x' + n, ax, y1 - 26, { anchor: 's', color: 'muted', size: 15 });
        if (gap > 0.004) {
          fig.line(ax - 17, yb, ax + 17, yb, { color: 'blue', width: 5 });
          fig.line(ax - 17, yg, ax + 17, yg, { color: 'gold', width: 5 });
          if (yb - yg > 24) {
            fig.arrow(ax + 9, (yb + yg) / 2, ax + 9, yg + 5, { color: 'teal', width: 1.8, head: 7 });
            fig.arrow(ax + 9, (yb + yg) / 2, ax + 9, yb - 5, { color: 'teal', width: 1.8, head: 7 });
          }
        } else {
          fig.line(ax - 17, yb - 2, ax + 17, yb - 2, { color: 'gold', width: 4 });
          fig.line(ax - 17, yb + 2, ax + 17, yb + 2, { color: 'blue', width: 4 });
          fig.circle(ax, yb, 6, { fill: 'red', ring: 'stage', ringWidth: 2 });
        }
      }

      // expected dimension of the meeting, for each n
      var c = columns(), ya = h - 50, yd = h - 26;
      fig.line(0.04 * w, h - 74, 0.96 * w, h - 74, { color: 'muted', width: 1, alpha: 0.35 });
      fig.label('n', c.left - 16, ya, { anchor: 'e', color: 'fg', size: 14 });
      fig.label('dim', c.left - 16, yd, { anchor: 'e', color: 'fg', size: 14 });
      for (var k = 3; k <= 8; k++) {
        var x = c.left + (k - 2.5) * c.step, on = k === n, tone = k < 5 ? 'red' : 'teal';
        if (on) { ctx.beginPath(); ctx.roundRect(x - Math.min(26, 0.46 * c.step), h - 66, Math.min(52, 0.92 * c.step), 62, 8); ctx.fillStyle = fig.color(tone, 0.16); ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = fig.color(tone); ctx.stroke(); }
        fig.text(String(k), x, ya, { color: 'fg', size: 13, weight: on ? 600 : 500, align: 'center', baseline: 'middle', alpha: on ? 1 : 0.7 });
        fig.text(k > 4 ? '−' + (k - 4) : String(4 - k), x, k > 4 ? yd - 4 : yd, { color: tone, size: 13, weight: 600, align: 'center', baseline: 'middle' });
        if (k > 4) fig.text('empty', x, yd + 11, { color: tone, size: 10.5, align: 'center', baseline: 'middle' });
      }
    };
  }
});
