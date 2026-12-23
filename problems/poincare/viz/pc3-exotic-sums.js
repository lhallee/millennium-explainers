/* Exotic four-spheres under connected sum. Top: the Yamabe invariant, with one point for the round sphere, one for X, and
   an interval for the infinite list. Below: a chain of k copies of X, or two sums of members of a second family that the
   reader fills from a tray. Every chip has one outline, because all of these spaces are homeomorphic to the four-sphere. */
Kit.register('pc3-exotic-sums', {
  tex: {
    S4: 'S^4', X: 'X', k: 'k', yam: '\\Yam', v0: '8\\sqrt6\\,\\pi', v1: '-8\\sqrt2\\,\\pi', zero: '0', ne: '\\ne', un: '?',
    Y1: 'Y_1', Y2: 'Y_2', Y3: 'Y_3', Y4: 'Y_4', Y5: 'Y_5', k2: '2X', k3: '3X', k4: '4X', k5: '5X', k6: '6X', k7: '7X', k8: '8X'
  },
  init: function (fig) {
    var PI = Math.PI, TAU = 2 * PI, KMAX = 8, SIDE = 5, YS = 8 * Math.sqrt(6) * PI, YX = -8 * Math.sqrt(2) * PI;
    var fam = fig.select({ label: 'Family', options: [['x', 'copies of X'], ['y', 'second family']], value: 'x' });
    var K = fig.slider({ label: 'Copies', tex: 'k', min: 0, max: KMAX, step: 1, value: 3 });
    var member = fig.slider({ label: 'Member', min: 1, max: 5, step: 1, value: 4 });
    var sums = [[], []], grown = fig.follow(3, { tau: 0.16 });
    function add(side, i) { if (sums[side].length < SIDE) { var t = fig.tween(0); t.to(1, 450); sums[side].push({ i: i, live: t }); } }
    var addL = fig.button({ label: 'Add left', onClick: function () { add(0, member.value); } });
    var addR = fig.button({ label: 'Add right', onClick: function () { add(1, member.value); } });
    var clear = fig.button({ label: 'Clear', onClick: function () { sums = [[], []]; } });
    function start() { sums = [[1, 2], [3]].map(function (s) { return s.map(function (i) { return { i: i, live: fig.tween(1) }; }); }); }
    fig.onReset = start; start();
    var V = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), spots = [];
    function hit(px, py) { return spots.find(function (s) { return Math.abs(px - s.x) < s.r && Math.abs(py - s.y) < s.r; }); }
    var probe = fig.probe({ plane: V, crosshair: false, marker: false, pick: function (x, y) {
      var px = V.X(x), s = hit(px, V.Y(y));
      if (!s) return;
      if (s.k !== undefined) K.set(s.k);
      else if (s.tray) { member.set(s.tray); add(px < s.x ? 0 : 1, s.tray); }
      else sums[s.side].splice(s.at, 1);
    } });

    /* A chain of round chips as one outline: discs, and necks that flare into them. */
    function trace(chips, y) {
      var ctx = fig.ctx;
      ctx.beginPath();
      chips.forEach(function (c, i) {
        ctx.moveTo(c.x + c.r, y); ctx.arc(c.x, y, c.r, 0, TAU);
        var d = chips[i + 1];
        if (!d) return;
        var a = 0.62, m = 0.2 * Math.min(c.r, d.r), xa = c.x + c.r * Math.cos(a), xb = d.x - d.r * Math.cos(a), ya = c.r * Math.sin(a), yb = d.r * Math.sin(a), mx = (c.x + c.r + d.x - d.r) / 2;
        ctx.moveTo(xa, y - ya); ctx.quadraticCurveTo(mx, y - m, xb, y - yb); ctx.lineTo(xb, y + yb); ctx.quadraticCurveTo(mx, y + m, xa, y + ya); ctx.closePath();
      });
    }
    function chain(chips, y, color, alpha) {
      if (!chips.length) return;
      var ctx = fig.ctx, R = Math.max.apply(null, chips.map(function (c) { return c.r; })), hex = fig.c.stage.trim(), dark = hex[0] === '#' && parseInt(hex.slice(1, 3), 16) < 128;
      ctx.save(); ctx.globalAlpha = alpha === undefined ? 1 : alpha;
      trace(chips, y); ctx.lineJoin = 'round'; fig.stroke({ color: color, width: 4.4 }); ctx.stroke();
      ctx.fillStyle = fig.color('stage'); ctx.fill();
      var g = ctx.createLinearGradient(0, y - R, 0, y + R);
      g.addColorStop(0, fig.color(color, dark ? 0.62 : 0.1)); g.addColorStop(0.5, fig.color(color, dark ? 0.34 : 0.26)); g.addColorStop(1, fig.color(color, dark ? 0.14 : 0.55));
      ctx.fillStyle = g; ctx.fill();
      chips.forEach(function (c) {                             // one parallel each, the far half faint
        for (var s = 0; s < 2; s++) { fig.stroke({ color: color, width: 1.2, alpha: s ? 0.75 : 0.3 }); ctx.beginPath(); ctx.ellipse(c.x, y, c.r, 0.3 * c.r, 0, s ? 0 : PI, s ? PI : TAU); ctx.stroke(); }
      });
      ctx.restore();
    }
    function name(key, id, x, y, r, alpha) {
      if (r < 7) return;
      fig.label(key, x, y, { id: id, anchor: 'c', color: 'fg', size: Kit.clamp(0.62 * r, 11, 21), alpha: alpha });
    }
    /* Chips with a presence p in [0, 1], centered on x. */
    function place(ps, x, room, rmax) {
      var units = ps.reduce(function (s, p) { return s + p * 2.5; }, 0) - 0.5, r = Math.min(rmax, room / Math.max(units, 2)), u = x - units * r / 2, out = [];
      ps.forEach(function (p, i) { if (p > 0.02) out.push({ x: u + p * r, r: r * p, p: p, i: i }); u += 2.5 * p * r; });
      return out;
    }

    function yamabe(w, narrow) {
      var a = narrow ? 22 : 0.07 * w, b = w - a, y = narrow ? 36 : 62, X = function (v) { return Kit.lerp(a, b, (v + 78) / 156); }, s = narrow ? 13 : 17, ctx = fig.ctx;
      var g = ctx.createLinearGradient(a, 0, X(YX), 0);
      g.addColorStop(0, fig.color('red', 0)); g.addColorStop(0.35, fig.color('red', 0.3)); g.addColorStop(1, fig.color('red', 0.42));
      ctx.fillStyle = g; ctx.fillRect(a, y - 8, X(YX) - a, 16);
      fig.arrow(a, y, b, y, { color: 'muted', width: 1.5, head: 8 });
      fig.line(X(YX), y - 10, X(YX), y + 10, { color: 'red', width: 2 });
      fig.line(X(0), y - 5, X(0), y + 5, { color: 'muted', width: 1.4 });
      fig.label('zero', X(0), y + 8, { anchor: 'n', color: 'muted', size: s - 2 });
      fig.circle(X(YX), y, narrow ? 5.5 : 7, { fill: 'red', ring: 'stage', ringWidth: 2 });
      fig.circle(X(YS), y, narrow ? 5.5 : 7, { fill: 'teal', ring: 'stage', ringWidth: 2 });
      fig.label('X', X(YX), y - 12, { id: 'yx', anchor: 's', color: 'red', size: s + 2 });
      fig.label('S4', X(YS), y - 12, { id: 'ys', anchor: 's', color: 'teal', size: s + 2 });
      fig.mathText([{ tex: 'v1' }, narrow ? '' : ' ≈ −35.54'], X(YX), y + (narrow ? 19 : 25), { size: s - 1, color: 'red', align: 'center' });
      fig.mathText([{ tex: 'v0' }, narrow ? '' : ' ≈ 61.56'], X(YS), y + (narrow ? 19 : 25), { size: s - 1, color: 'teal', align: 'center' });
      fig.text(narrow ? 'list: at most' : 'infinite list: at most', (a + X(YX)) / 2 - (narrow ? 2 : 8), y - (narrow ? 17 : 20), { size: narrow ? 11 : 13, weight: 600, color: 'red', align: 'center', baseline: 'middle' });
      fig.label('yam', b + (narrow ? 2 : 6), y - 9, { anchor: 'se', color: 'muted', size: s });
    }

    function first(w, h, narrow) {
      var k = K.value, v = grown.to(k).value, y = narrow ? 0.49 * h : 0.52 * h, ps = [], i;
      for (i = 0; i < KMAX; i++) ps.push(Kit.clamp(v - i, 0, 1));
      var none = Kit.clamp(1 - v, 0, 1), rmax = narrow ? 34 : 58, chips = place(ps, w / 2, (narrow ? 0.93 : 0.86) * w, rmax);
      if (none > 0.02) { chain([{ x: w / 2, r: rmax * none }], y, 'teal', none); name('S4', 'solo', w / 2, y, rmax * none, none); }
      chain(chips, y, 'blue');
      chips.forEach(function (c) { name('X', 'x' + c.i, c.x, y, c.r, c.p); });

      /* The list of spheres so far. No two of its entries are the same. */
      var yy = narrow ? 0.83 * h : 0.85 * h, pitch = Math.min(98, (w - (narrow ? 12 : 60)) / (KMAX + 1)), tile = pitch * (narrow ? 0.66 : 0.6), th = narrow ? 27 : 42, ctx = fig.ctx;
      for (i = 0; i <= KMAX; i++) {
        var x = w / 2 + (i - KMAX / 2) * pitch, on = Kit.clamp(v - i + 1, 0, 1), col = i ? 'blue' : 'teal';
        ctx.beginPath(); ctx.roundRect(x - tile / 2, yy - th / 2, tile, th, 7);
        ctx.fillStyle = fig.color(col, 0.2 * on); ctx.fill();
        fig.stroke(i === k ? { color: 'gold', width: 2.6 } : { color: on > 0.5 ? col : 'muted', width: 1.3, alpha: on > 0.5 ? 0.9 : 0.45, dash: on > 0.5 ? null : [3, 3] }); ctx.stroke(); ctx.setLineDash([]);
        fig.label(i ? (i === 1 ? 'X' : 'k' + i) : 'S4', x, yy, { id: 't' + i, anchor: 'c', color: on > 0.5 ? 'fg' : 'muted', size: narrow ? 11.5 : 17, alpha: 0.4 + 0.6 * on });
        if (i) fig.label('ne', x - pitch / 2, yy, { id: 'ne' + i, anchor: 'c', color: 'red', size: narrow ? 11 : 17, alpha: on });
        spots.push({ x: x, y: yy, r: pitch / 2, k: i });
      }
    }

    function second(w, h, narrow) {
      var has = sums.map(function (s) { var m = {}; s.forEach(function (c) { m[c.i] = 1; }); return m; });
      var shared = {}, any = false;
      Object.keys(has[0]).forEach(function (i) { if (has[1][i]) shared[i] = any = true; });
      var known = !any && sums[0].length + sums[1].length > 0, rmax = narrow ? 21 : 40, ctx = fig.ctx;
      var at = narrow ? [[w / 2, 0.36 * h], [w / 2, 0.64 * h]] : [[0.245 * w, 0.46 * h], [0.755 * w, 0.46 * h]], room = narrow ? 0.9 * w : 0.4 * w;
      sums.forEach(function (s, side) {
        var x = at[side][0], y = at[side][1];
        if (!s.length) { chain([{ x: x, r: rmax }], y, 'teal'); name('S4', 'e' + side, x, y, rmax, 1); return; }
        var chips = place(s.map(function (c) { return Math.max(0.03, c.live.value); }), x, room, rmax);
        chain(chips, y, 'blue');
        chips.forEach(function (c) {
          var i = s[c.i].i;
          if (shared[i]) { fig.stroke({ color: 'gold', width: 3 }); ctx.beginPath(); ctx.arc(c.x, y, c.r + 1, 0, TAU); ctx.stroke(); }
          name('Y' + i, 's' + side + c.i + 'y' + i, c.x, y, c.r, c.p);
          spots.push({ x: c.x, y: y, r: Math.max(c.r, 14), side: side, at: c.i });
        });
      });
      var vx = w / 2, vy = narrow ? 0.5 * h : 0.46 * h, col = known ? 'teal' : 'muted', word = known ? 'distinguished' : 'not covered';
      fig.label(known ? 'ne' : 'un', narrow ? vx - 48 : vx, vy, { id: known ? 'known' : 'unknown', anchor: 'c', color: col, size: narrow ? 20 : 40 });
      fig.text(word, narrow ? vx - 34 : vx, narrow ? vy + 1 : vy + 0.17 * h, { size: narrow ? 12.5 : 13, weight: 600, color: col, align: narrow ? 'left' : 'center', baseline: 'middle' });

      /* The tray: a tap on the left or right half sends a copy to that side. */
      var ty = narrow ? 0.88 * h : 0.84 * h, r = narrow ? 17 : 27, pitch = Math.min(130, (w - 20) / 5);
      ctx.beginPath(); ctx.roundRect(w / 2 - 2.5 * pitch + 4, ty - r - (narrow ? 8 : 14), 5 * pitch - 8, 2 * r + (narrow ? 16 : 28), 12); ctx.fillStyle = fig.color('muted', 0.09); ctx.fill();
      for (var i = 1; i <= 5; i++) {
        var x = w / 2 + (i - 3) * pitch, held = i === member.value, e = narrow ? 5 : 6;
        chain([{ x: x, r: r }], ty, held ? 'gold' : 'blue');
        name('Y' + i, 'tray' + i, x, ty, r, 1);
        [-1, 1].forEach(function (d) {
          var px = x + d * (r + (narrow ? 5 : 9)), full = sums[d < 0 ? 0 : 1].length >= SIDE;
          ctx.beginPath(); ctx.moveTo(px + d * e, ty); ctx.lineTo(px, ty - e); ctx.lineTo(px, ty + e); ctx.closePath(); ctx.fillStyle = fig.color(held ? 'gold' : 'muted', full ? 0.2 : 0.85); ctx.fill();
        });
        spots.push({ x: x, y: ty, r: Math.min(pitch / 2, r + 18), tray: i });
      }
      addL.enable(sums[0].length < SIDE); addR.enable(sums[1].length < SIDE); clear.enable(sums[0].length + sums[1].length > 0);
    }

    return function draw() {
      var w = fig.w, h = fig.h, narrow = w < 640, one = fam.value === 'x';
      K.show(one); [member, addL, addR, clear].forEach(function (c) { c.show(!one); });
      spots.length = 0;
      yamabe(w, narrow);
      (one ? first : second)(w, h, narrow);
      var s = probe.active ? hit(V.X(probe.x), V.Y(probe.y)) : null;
      if (s) { fig.stroke({ color: 'gold', width: 1.6, alpha: 0.8 }); fig.ctx.beginPath(); fig.ctx.arc(s.x, s.y, (s.tray ? (narrow ? 17 : 27) : s.k === undefined ? s.r : Math.min(s.r, narrow ? 19 : 36)) + 3, 0, TAU); fig.ctx.stroke(); }
    };
  }
});
