/* Which result uses which. Light runs from the tools at the top to the results at the bottom. Three theorems (double outline)
   share the tools: the elliptic Riemann hypothesis, finiteness of Sha, and rank equality. No stream leads from Sha to
   either inequality or to the equality; Sha and the equality meet only in the Selmer corank. */
Kit.register('bsd-proof-map', {
  tex: { L: '\\ralg\\le\\ran', G: '\\ran\\le\\ralg', S: '\\#\\Sha<\\infty', E: '\\ralg=\\ran', C: '\\corank\\Sel_{\\ell^\\infty}=\\ran' },
  init: function (fig) {
    var NODES = [
      { id: 'T', name: 'Tensor geometry', col: 'teal', x: 0.115, y: 0, ch: 7, go: 'tg-price' },
      { id: 'A', name: 'Adelic comparison', col: 'teal', x: 0.365, y: 0, ch: 8, go: 'er-synthetic' },
      { id: 'D', name: 'Dedekind RH', col: 'teal', x: 0.625, y: 0, ch: 9, go: 'sf-upper' },
      { id: 'P', name: 'Packing, interpolation', col: 'teal', x: 0.882, y: 0, ch: 9, go: 'sf-upper' },
      { id: 'R', name: 'Elliptic RH', col: 'blue', x: 0.29, y: 1, ch: 8, go: 'er-squeeze', main: true },
      { id: 'L', col: 'gold', x: 0.13, y: 2, ch: 10, go: 're-table' },
      { id: 'G', col: 'gold', x: 0.45, y: 2, ch: 10, go: 're-dimension' },
      { id: 'S', col: 'teal', x: 0.85, y: 2, ch: 9, go: 'sf-collision', main: true },
      { id: 'E', col: 'violet', x: 0.29, y: 3, ch: 10, go: 're-equality', main: true },
      { id: 'C', col: 'blue', x: 0.6, y: 4, ch: 12, go: 'vf-coranks', wide: true }
    ];
    // tail, head, exit offset, entry offset (fractions of the node's half width)
    var EDGES = [['P', 'L', -0.65, 0.75], ['T', 'R', 0.2, -0.55], ['A', 'R', 0, 0.1], ['D', 'R', -0.4, 0.75], ['D', 'S', 0.4, -0.5], ['P', 'S', 0.25, 0.4],
      ['R', 'L', -0.45, 0.1], ['R', 'G', 0.45, -0.3], ['P', 'G', -0.3, 0.5], ['L', 'E', 0.2, -0.5], ['G', 'E', -0.2, 0.5], ['E', 'C', 0.3, -0.45], ['S', 'C', -0.1, 0.55]];
    var by = {}; NODES.forEach(function (n) { by[n.id] = n; n.f = fig.follow(1, { tau: 0.12 }); });
    var sel = 'E', asked = false, picked = false, pulse = fig.tween(1), ask = fig.follow(0, { tau: 0.16 });
    var bq = fig.button({ label: 'Is finiteness of Sha used?', pressed: false, onClick: function () { asked = !asked; picked = true; bq.press(asked); run(); } });
    var bo = fig.button({ label: 'Open chapter 10', onClick: function () { fig.goTo(by[sel].go); } });
    function run() { pulse.set(0); pulse.to(1, 1150, 'linear'); }
    fig.onReset = function () { sel = 'E'; asked = false; picked = false; bq.press(false); bo.setLabel('Open chapter 10'); run(); };
    var P = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    function hit(px, py) { for (var i = 0; i < NODES.length; i++) { var n = NODES[i]; if (Math.abs(px - n.X) < n.w / 2 + 5 && Math.abs(py - n.Y) < n.h / 2 + 5) return n; } return null; }
    fig.probe({ plane: P, crosshair: false, marker: false, pick: function (x, y) {
      var n = hit(P.X(x), P.Y(y)); if (!n) return;
      sel = n.id; asked = false; picked = true; bq.press(false); bo.setLabel('Open chapter ' + n.ch); run();
    } });
    function lit() {
      var set = {}, st = asked ? ['L', 'G'] : [sel];
      while (st.length) { var id = st.pop(); if (set[id]) continue; set[id] = 1; EDGES.forEach(function (e) { if (e[1] === id) st.push(e[0]); }); }
      return set;
    }
    function round(x, y, w, h, r) { var c = fig.ctx; c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
    function emblem(id, x, y, col) {                            // a small drawing of what the node is about
      var c = fig.ctx, i; fig.stroke({ color: col, width: 1.6 }); c.lineJoin = 'round'; c.beginPath();
      if (id === 'T') { c.moveTo(x - 9, y + 7); c.lineTo(x + 9, y + 7); c.lineTo(x - 3, y - 9); c.closePath(); c.stroke(); fig.circle(x - 9, y + 7, 2.6, { fill: col }); fig.circle(x + 9, y + 7, 2.6, { fill: col }); fig.circle(x - 3, y - 9, 2.6, { fill: col }); }
      else if (id === 'A') { for (i = 0; i < 3; i++) { c.moveTo(x - 8 + i * 8 + 3, y); c.arc(x - 8 + i * 8, y, 3.2 + i * 1.7, 0, 6.2832); } c.stroke(); }
      else if (id === 'D' || id === 'R') { c.moveTo(x, y - 12); c.lineTo(x, y + 12); c.stroke(); [-7.5, -1, 7].forEach(function (d) { fig.circle(x, y + d, 3, { fill: col, ring: 'stage', ringWidth: 1.2 }); }); }
      else if (id === 'P') { for (i = 0; i < 6; i++) { var a = i * Math.PI / 3; fig.circle(x + 7.4 * Math.cos(a), y + 7.4 * Math.sin(a), 3.1, { fill: col, alpha: 0.75 }); } fig.circle(x, y, 3.1, { fill: col }); }
    }

    return function draw() {
      var c = fig.ctx, w = fig.w, h = fig.h, sm = w < 620, W = Math.min(w - (sm ? 8 : 32), 1180), ox = (w - W) / 2, nh = sm ? 31 : 46, on = lit(), t = pulse.value, av = ask.to(asked ? 1 : 0).value;
      var y0 = nh / 2 + (sm ? 6 : 16), dy = (h - 2 * y0) / 4;
      NODES.forEach(function (n) {
        n.X = ox + n.x * W; n.Y = y0 + n.y * dy; n.h = nh;
        n.w = n.wide ? (sm ? 142 : 236) : Math.min(sm ? 90 : 186, W * 0.235); n.v = 0.3 + 0.7 * n.f.to(on[n.id] || !picked ? 1 : 0).value;
      });
      // streams
      EDGES.forEach(function (e, i) {
        var a = by[e[0]], b = by[e[1]], x0 = a.X + e[2] * a.w / 2, ya = a.Y + nh / 2, x1 = b.X + e[3] * b.w / 2, yb = b.Y - nh / 2 - 2, k = (yb - ya) * 0.52, live = Math.min(a.v, b.v), l = on[e[0]] && on[e[1]];
        function path(end) {
          c.beginPath(); c.moveTo(x0, ya);
          if (e[0] === 'P' && e[1] === 'L') {                   // passes between the rows, clear of the elliptic node
            var yg = by.R.Y + nh / 2 + (sm ? 7 : 13), xm = by.G.X + by.G.w * 0.3, q = sm ? 7 : 12;
            c.bezierCurveTo(x0 - 4, ya + (yg - ya) * 0.75, x0 - (x0 - xm) * 0.4, yg, xm, yg); c.lineTo(x1 + q, yg); c.quadraticCurveTo(x1, yg, x1, Math.min(end, yg + q)); c.lineTo(x1, end); return;
          }
          c.bezierCurveTo(x0, ya + k, x1, yb - k, x1, end);
        }
        c.lineCap = 'butt';
        path(yb - 7); fig.stroke({ color: 'stage', width: sm ? 9 : 17 }); c.stroke();
        var g = c.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, fig.color(a.col, 0.34 * live)); g.addColorStop(1, fig.color(b.col, 0.34 * live));
        path(yb - 7); c.strokeStyle = g; c.lineWidth = sm ? 6 : 12; c.stroke();
        g = c.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, fig.color(a.col, live)); g.addColorStop(1, fig.color(b.col, live));
        path(yb - 7); c.strokeStyle = g; c.lineWidth = l ? 2.4 : 1.6; c.stroke();
        var hd = sm ? 7 : 10; c.beginPath(); c.moveTo(x1, yb); c.lineTo(x1 - hd * 0.55, yb - hd); c.lineTo(x1 + hd * 0.55, yb - hd); c.closePath(); c.fillStyle = fig.color('stage'); c.fill(); c.fillStyle = fig.color(b.col, live); c.fill();
        if (l && t < 1) {                                       // light travels one row after another
          var len = Math.hypot(x1 - x0, yb - ya) * 1.12, u = Kit.clamp(t * 1.9 - a.y * 0.27, 0, 1);
          if (u > 0 && u < 1) { path(yb - 7); fig.stroke({ color: 'fg', width: sm ? 3 : 4.5, alpha: 0.85 * Math.sin(Math.PI * u) }); c.lineCap = 'round'; c.setLineDash([len * 0.16, len * 3]); c.lineDashOffset = -u * len; c.stroke(); c.setLineDash([]); c.lineDashOffset = 0; c.lineCap = 'butt'; }
        }
      });
      // the arrow that does not exist
      if (av > 0.02) {
        var G = by.G, S = by.S, gx = G.X + G.w / 2 + 6, sx = S.X - S.w / 2 - 6, mid = (gx + sx) / 2, str = sm ? 'no link' : 'no link from Sha', tw = fig.measure(str, 12, 600) + (sm ? 8 : 20), yl = G.Y + (sm ? 0 : 0);
        fig.line(sx, yl, gx, yl, { color: 'red', width: 1.8, dash: [5, 5], alpha: av });
        round(mid - tw / 2, yl - 12, tw, 24, 5); c.fillStyle = fig.color('stage', av); c.fill(); fig.stroke({ color: 'red', width: 1.6, dash: [4, 3], alpha: av }); c.stroke(); c.setLineDash([]);
        fig.text(str, mid, yl + 0.5, { color: 'red', size: 12, weight: 600, align: 'center', baseline: 'middle', alpha: av });
      }
      // nodes
      NODES.forEach(function (n) {
        var x = n.X - n.w / 2, y = n.Y - nh / 2, hot = !asked && n.id === sel, v = n.v, g;
        if (hot) { g = c.createRadialGradient(n.X, n.Y, nh * 0.3, n.X, n.Y, n.w * 0.78); g.addColorStop(0, fig.color(n.col, 0.5)); g.addColorStop(1, fig.color(n.col, 0)); c.fillStyle = g; c.save(); c.translate(0, n.Y * 0.35); c.scale(1, 0.65); c.fillRect(n.X - n.w, n.Y - n.w, 2 * n.w, 2 * n.w); c.restore(); }
        round(x, y + (sm ? 2.5 : 4), n.w, nh, 8); c.fillStyle = fig.color('stage'); c.fill(); c.fillStyle = fig.color(n.col, 0.4 * v); c.fill();
        round(x, y, n.w, nh, 8); c.fillStyle = fig.color('stage'); c.fill();
        g = c.createLinearGradient(0, y, 0, y + nh); g.addColorStop(0, fig.color(n.col, (n.main ? 0.4 : 0.22) * v)); g.addColorStop(1, fig.color(n.col, (n.main ? 0.2 : 0.08) * v)); c.fillStyle = g; c.fill();
        fig.stroke({ color: n.col, width: hot ? 2.8 : n.main ? 2 : 1.4, alpha: v }); c.stroke();
        if (n.main) { round(x + 3.5, y + 3.5, n.w - 7, nh - 7, 5); fig.stroke({ color: n.col, width: 1, alpha: 0.75 * v }); c.stroke(); }
        var al = 0.45 + 0.55 * (v - 0.3) / 0.7;
        if (n.name) {
          var ic = !sm && n.w > 165, lx = ic ? n.X + 13 : n.X, ln = fig.wrap(n.name, n.w - (ic ? 46 : 8), sm ? 11 : 13, 600), lh = sm ? 12.5 : 16;
          if (ic) { c.save(); c.globalAlpha = al; emblem(n.id, x + 23, n.Y, n.col); c.restore(); }
          ln.forEach(function (s, i) { fig.text(s, lx, n.Y + (i - (ln.length - 1) / 2) * lh + 0.5, { size: sm ? 11 : 13, weight: 600, align: 'center', baseline: 'middle', alpha: al }); });
        } else fig.label(n.id, n.X, n.Y, { color: 'fg', size: sm ? 13 : 18, alpha: al });
      });
    };
  }
});
