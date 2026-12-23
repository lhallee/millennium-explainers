/* A connected sum as a chain of blobs. Cutting a tube caps both sides with balls; a three-sphere summand melts away. */
Kit.register('pc3-prime-decomposition', {
  tex: {
    s2s1: 'S^2 \\times S^1', rp3: '\\mathbb{RP}^3', p3: 'P^3', s3: 'S^3',
    z: '\\mathbb{Z}', z2: '\\mathbb{Z}/2', M: 'M =', sum: '\\#', pi: '\\pi_1'
  },
  init: function (fig) {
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
    var TAU = 2 * Math.PI, MOST = 6, START = ['rp3', 's3', 'p3', 's2s1'];
    var KIND = { rp3: { pi: 'z2' }, s3: { text: 'trivial' }, p3: { text: 'order 120' }, s2s1: { pi: 'z' } };
    /* Six slots, reused. live: 0 to 1 as a summand appears or melts; cut: the tube to its right. */
    var pool = [], chain = [];
    for (var i = 0; i < MOST; i++) pool.push({ id: i, type: 's3', live: fig.tween(1), cut: fig.tween(0), melting: false });
    function add(type, fast) {
      if (chain.length >= MOST) return;
      var s = pool.find(function (q) { return chain.indexOf(q) < 0; });
      s.type = type; s.melting = false; s.cut.set(0); s.live.set(fast ? 1 : 0);
      chain.push(s);
      if (!fast) s.live.to(1, 500);
    }
    function start() { chain = []; START.forEach(function (t) { add(t, true); }); chain[2].cut.set(1); }

    var tube = fig.slider({ label: 'Tube', min: 1, max: 5, step: 1, value: 3 });
    var knife = fig.button({ label: 'Cut', onClick: function () { flip(Math.round(tube.value) - 1); } });
    var melt = fig.button({ label: 'Melt S³', onClick: function () { var s = meltable(); if (s) { s.melting = true; s.live.to(0, 900); } } });
    var adders = [['s2s1', '+ S²×S¹'], ['rp3', '+ RP³'], ['p3', '+ P³'], ['s3', '+ S³']].map(function (a) { return fig.button({ label: a[1], onClick: function () { add(a[0]); } }); });
    var simple = fig.toggle({ label: 'simply connected' });
    fig.onReset = start;
    start();
    function flip(k) { if (k >= 0 && k < chain.length - 1) { var c = chain[k].cut; c.to(c.target ? 0 : 1, 900); } }
    /* A three-sphere can melt only into a neighbor it is still joined to. */
    function meltable() {
      return chain.find(function (s, k) { return s.type === 's3' && !s.melting && ((k > 0 && !chain[k - 1].cut.target) || (k < chain.length - 1 && !s.cut.target)); });
    }
    function sweep() {
      for (var k = chain.length - 1; k >= 0; k--) if (chain[k].melting && !chain[k].live.active) {
        if (k > 0 && !chain[k - 1].cut.target) chain[k - 1].cut.set(chain[k].cut.target);
        chain.splice(k, 1);
      }
    }
    var necks = [], V = fig.plane({ x: [0, 1], y: [0, 1], pad: 0, box: function (w, h) { return [0, 0, w, h]; } });
    fig.probe({ plane: V, crosshair: false, marker: false, pick: function (x, y) {
      var px = x * fig.w, py = (1 - y) * fig.h;
      necks.forEach(function (q, k) { if (Math.abs(px - q.x) < q.r && Math.abs(py - q.y) < 1.6 * q.r) { tube.set(k + 1); flip(k); } });
    } });

    return function draw() {
      sweep();
      var w = fig.w, h = fig.h, ctx = fig.ctx, n = chain.length, k, s, narrow = w < 640;
      for (k = 0; k < 4; k++) adders[k].enable(n < MOST);
      melt.enable(Boolean(meltable()));
      if (n > 1) tube.setRange(1, Math.max(2, n - 1));
      var sel = Math.min(Math.round(tube.value), n - 1) - 1;
      knife.enable(n > 1).setLabel(sel >= 0 && chain[sel].cut.target ? 'Join' : 'Cut');

      /* Layout in units of the blob radius, then scaled to the stage. On a phone the chain bends into two rows. */
      var rows = narrow && n > 3 ? 2 : 1, first = Math.ceil(n / rows), size = 0, line = [0, 0], at = [];
      for (k = 0; k < n; k++) {
        s = chain[k];
        var row = k < first ? 0 : 1, l = s.live.value;
        if (row && k === first) line[1] = 0;
        at.push({ u: line[row] + l, row: row });
        line[row] += 2 * l + (k < n - 1 ? (0.5 + 0.75 * s.cut.value) * Math.min(1, l * 2) : 0);
      }
      size = Math.min((rows === 2 ? 0.108 : 0.19) * h, (narrow ? 0.93 : 0.87) * w / Math.max(line[0], line[1], 6));
      for (k = 0; k < n; k++) {
        at[k].x = (narrow ? 0.5 : 0.52) * w + (at[k].u - line[at[k].row] / 2) * size;
        at[k].y = rows === 2 ? (at[k].row ? 0.63 : 0.205) * h : 0.42 * h;
        at[k].r = size * (0.12 + 0.88 * chain[k].live.value) * (chain[k].live.value < 0.02 ? 0 : 1);
      }
      var blue = ramp('blue', 'blue');
      function lost(q) { return simple.value && q.type !== 's3'; }

      /* A tube is two flared halves that pinch and part. */
      necks.length = 0;
      function neck(k) {
        var a = at[k], b = at[k + 1], bend = a.row !== b.row, c = chain[k].cut.value, t = 0.27 * size * Math.min(1, chain[k].live.value * 2, chain[k + 1].live.value * 2);
        var x0 = a.x + 0.9 * a.r, x1 = b.x - 0.9 * b.r;
        if (bend) { x0 = a.x; x1 = b.x; }
        return { a: a, b: b, bend: bend, c: c, t: t, x0: x0, x1: x1, x: bend ? (a.x + b.x) / 2 : (x0 + x1) / 2, y: (a.y + b.y) / 2 };
      }
      for (k = 0; k < n - 1; k++) { var q = neck(k); q.r = Math.max(18, 0.4 * size); necks.push(q); }
      function tubePath(q) {
        ctx.beginPath();
        if (q.c >= 0.5) return;
        var m = q.t * (1 - 2 * q.c), e = 1.5 * q.t;
        if (q.bend) {                           // a slanted tube between the rows
          var dx = q.b.x - q.a.x, dy = q.b.y - q.a.y, L = Math.hypot(dx, dy), ux = -dy / L * m, uy = dx / L * m;
          ctx.moveTo(q.a.x + ux, q.a.y + uy); ctx.lineTo(q.b.x + ux, q.b.y + uy); ctx.lineTo(q.b.x - ux, q.b.y - uy); ctx.lineTo(q.a.x - ux, q.a.y - uy); ctx.closePath();
          return;
        }
        ctx.moveTo(q.x0, q.a.y - e); ctx.quadraticCurveTo(q.x, q.y - m * 0.75, q.x1, q.b.y - e);
        ctx.lineTo(q.x1, q.b.y + e); ctx.quadraticCurveTo(q.x, q.y + m * 0.75, q.x0, q.a.y + e); ctx.closePath();
      }
      function ends(q) {                        // the two capped mouths
        if (q.bend) { var L = Math.hypot(q.b.x - q.a.x, q.b.y - q.a.y), ux = (q.b.x - q.a.x) / L, uy = (q.b.y - q.a.y) / L; return [[q.a.x + ux * q.a.r, q.a.y + uy * q.a.r], [q.b.x - ux * q.b.r, q.b.y - uy * q.b.r]]; }
        return [[q.a.x + q.a.r, q.a.y], [q.b.x - q.b.r, q.b.y]];
      }
      ctx.setLineDash([]); ctx.lineJoin = 'round';
      // one outline around everything, then the fills over it
      ctx.strokeStyle = css(mix(rgb('stage'), rgb('fg'), 0.6)); ctx.lineWidth = 3.6;
      necks.forEach(function (q) { tubePath(q); ctx.stroke(); });
      at.forEach(function (a) { ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, TAU); ctx.stroke(); });
      necks.forEach(function (q) {
        tubePath(q);
        var g = ctx.createLinearGradient(0, q.y - 1.5 * q.t, 0, q.y + 1.5 * q.t);
        g.addColorStop(0, blue[24]); g.addColorStop(1, blue[7]);
        ctx.fillStyle = q.bend ? blue[14] : g; ctx.fill();
      });
      at.forEach(function (a, k) {
        if (a.r < 0.5) return;
        var g = ctx.createRadialGradient(a.x - 0.38 * a.r, a.y - 0.42 * a.r, 0.05 * a.r, a.x - 0.1 * a.r, a.y - 0.1 * a.r, 1.12 * a.r);
        g.addColorStop(0, blue[31]); g.addColorStop(0.5, blue[22]); g.addColorStop(1, blue[5]);
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, TAU); ctx.fillStyle = g; ctx.fill();
        glyph(chain[k].type, a.x, a.y, a.r);
      });
      necks.forEach(function (q) {
        if (q.c < 0.35) return;
        var grow = Math.min(1, (q.c - 0.35) / 0.4), cap = ramp('teal', 'teal');
        ends(q).forEach(function (p) {
          var r = 1.05 * q.t * grow, g = ctx.createRadialGradient(p[0] - 0.4 * r, p[1] - 0.4 * r, 0, p[0], p[1], 1.1 * r);
          g.addColorStop(0, cap[31]); g.addColorStop(1, cap[10]);
          ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fillStyle = g; ctx.fill();
          ctx.lineWidth = 1.7; ctx.strokeStyle = fig.color('fg', 0.6); ctx.stroke();
        });
      });
      if (sel >= 0 && necks[sel]) {
        var q = necks[sel], tilt = q.bend ? Math.atan2(q.b.y - q.a.y, q.b.x - q.a.x) : 0;
        ctx.beginPath(); ctx.ellipse(q.x, q.y, 0.17 * size, 0.45 * size, tilt, 0, TAU);
        ctx.lineWidth = 6; ctx.strokeStyle = fig.color('stage', 0.8); ctx.stroke();
        ctx.lineWidth = 3; ctx.strokeStyle = fig.color('gold'); ctx.stroke();
      }
      /* What makes each summand itself: a handle, a crosscap, a dodecahedron's face. */
      function glyph(type, x, y, r) {
        var ink = fig.color('fg', 0.6), i;
        ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.3, 0.035 * r); ctx.beginPath();
        if (type === 's2s1') {
          ctx.ellipse(x, y - 0.06 * r, 0.5 * r, 0.24 * r, 0, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(x, y + 0.13 * r, 0.36 * r, 0.2 * r, 0, 1.08 * Math.PI, 1.92 * Math.PI);
        } else if (type === 'rp3') {
          var c = 0.34 * r, e = c * Math.SQRT1_2;
          ctx.arc(x, y, c, 0, TAU); ctx.moveTo(x - e, y - e); ctx.lineTo(x + e, y + e); ctx.moveTo(x + e, y - e); ctx.lineTo(x - e, y + e);
        } else if (type === 'p3') {
          for (i = 0; i < 5; i++) ctx[i ? 'lineTo' : 'moveTo'](x + 0.36 * r * Math.sin(TAU * i / 5), y - 0.36 * r * Math.cos(TAU * i / 5));
          ctx.closePath();
          for (i = 0; i < 5; i++) { ctx.moveTo(x + 0.36 * r * Math.sin(TAU * i / 5), y - 0.36 * r * Math.cos(TAU * i / 5)); ctx.lineTo(x + 0.62 * r * Math.sin(TAU * i / 5), y - 0.62 * r * Math.cos(TAU * i / 5)); }
        }
        ctx.stroke();
      }

      // names above, fundamental groups below, and the formula
      var parts = [{ tex: 'M' }, '  '], fs = narrow ? 14 : 19;
      at.forEach(function (a, k) {
        var s = chain[k], info = KIND[s.type], bad = lost(s), fade = Math.max(0, 2 * s.live.value - 1), below = a.y + a.r + (narrow ? 12 : 20);
        fig.label(s.type, a.x, a.y - a.r - (narrow ? 11 : 18), { id: 'name' + s.id + s.type, color: bad ? 'red' : 'blue', size: narrow ? 13 : 17, alpha: fade });
        if (info.pi) fig.label(info.pi, a.x, below, { id: 'pi' + s.id + s.type, color: bad ? 'red' : 'muted', size: narrow ? 13 : 15, alpha: fade });
        else fig.text(info.text, a.x, below, { color: bad ? 'red' : 'muted', size: 12, align: 'center', baseline: 'middle', alpha: fade });
        if (bad) {
          fig.circle(a.x, a.y, a.r, { fill: 'stage', alpha: 0.45 });
          var e = 0.95 * a.r;
          ctx.lineCap = 'round';
          fig.line(a.x - e, a.y + e, a.x + e, a.y - e, { color: 'stage', width: 9 });
          fig.line(a.x - e, a.y + e, a.x + e, a.y - e, { color: 'red', width: 4 });
        }
        if (s.melting) return;
        if (parts.length > 2) parts.push('  ', { tex: 'sum', color: 'muted' }, '  ');
        parts.push({ tex: s.type, color: bad ? 'red' : 'blue', alpha: bad ? 0.55 : 1 });
      });
      if (!narrow && at.length) fig.label('pi', at[0].x - at[0].r - 14, at[0].y + at[0].r + 20, { anchor: 'e', color: 'muted', size: 15 });
      if (n > 4 && narrow) fs = 11.5;
      fig.mathText(parts, w / 2, (narrow ? 0.94 : 0.86) * h, { size: fs, align: 'center' });
    };
  }
});
