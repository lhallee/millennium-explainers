/* The proof as a graph of uses. On a wide stage it has five columns, with the text of the chosen node in the free corner
   below; on a phone it runs downward in four columns. Tapping a node lights all it uses and all that uses it, in the
   order of dependency, and hovering previews that. The result is chosen at the start. */
Kit.register('pc3-proof-graph', {
  tex: {
    R: '\\Rmin', W: '\\cW', V: '\\Vred', kappa: '\\kappa', pi3: '\\pi_3(M) \\cong \\ZZ', pi3s: '\\pi_3 \\cong \\ZZ', A: 'A(t)', M: 'M \\cong S^3'
  },
  init: function (fig) {
    /* c, r: column and row on a wide stage; nc, nr: the same on a phone. name: lines; short: one line. */
    var NODES = [
      { id: 'flow', kind: 'blue', c: 0, r: 2, nc: 1, nr: 0, name: ['Ricci flow'], to: 's-ch-flow', text: 'The metric moves by minus twice its Ricci curvature. Round parts shrink, and thin necks pinch.' },
      { id: 'rmin', kind: 'violet', c: 0, r: 4, nc: 3, nr: 1, name: [[{ tex: 'R' }, ' bound']], to: 's-ch-maximum', text: 'The maximum principle bounds the least scalar curvature from below. The bound sets the clock for extinction.' },
      { id: 'pinch', kind: 'teal', c: 0, r: 1, nc: 0, nr: 1, name: ['Hamilton-Ivey', 'pinching'], short: ['pinching'], to: 's-hp-blow-up', text: 'Where curvature is large, its negative part is small in comparison. So every blow-up limit has nonnegative curvature.' },
      { id: 'compact', kind: 'side', c: 0, r: 0, nc: 0, nr: 2, name: ['Hamilton', 'compactness'], short: ['compactness'], to: 's-hp-blow-up', text: 'Flows with bounded curvature and no collapse have a convergent subsequence, so blow-up limits exist.' },
      { id: 'W', kind: 'violet', c: 1, r: 2, nc: 1, nr: 1, name: [[{ tex: 'W' }, ' monotone']], tag: 'I.3', to: 's-en-monotone', text: 'The entropy never decreases along the flow. This is the first monotone quantity.' },
      { id: 'noc', kind: 'teal', c: 2, r: 2, nc: 1, nr: 2, name: ['No collapse'], tag: 'I.4', to: 's-en-collapse', text: 'A ball with bounded curvature keeps a definite share of volume. This excludes the cigar.' },
      { id: 'V', kind: 'violet', c: 1, r: 1, nc: 2, nr: 1, name: [[{ tex: 'V' }, ' monotone']], tag: 'I.7', to: 's-cn-volume', text: 'The reduced volume is monotone in backward time. It is local enough to survive surgery.' },
      { id: 'kappa', kind: 'teal', c: 2, r: 1, nc: 1, nr: 3, name: [[{ tex: 'kappa' }, '-solutions']], tag: 'I.11', to: 's-cn-kappa', text: 'The possible blow-up limits are few: round quotients, necks, and capped necks.' },
      { id: 'canon', kind: 'teal', c: 2, r: 0, nc: 1, nr: 4, name: ['Canonical', 'neighborhoods'], short: ['canonical'], tag: 'I.12.1', to: 's-cn-canonical', text: 'Every point of high curvature lies in a neck, a cap, or a closed round piece.' },
      { id: 'std', kind: 'side', c: 3, r: 0, nc: 0, nr: 5, name: ['Standard', 'solution'], short: ['standard'], tag: 'II.2', to: 's-su-cap', text: 'The flow that starts from a capped half-cylinder is the model for each cap glued in at a surgery.' },
      { id: 'surg', kind: 'blue', c: 3, r: 1, nc: 1, nr: 5, name: ['Surgery'], tag: 'II.4', to: 's-su-step', text: 'Cut along a thin neck, glue in standard caps, and discard the pieces of known type.' },
      { id: 'all', kind: 'blue', c: 3, r: 3, nc: 2, nr: 6, name: ['Flow for', 'all time'], short: ['all time'], tag: 'II.5', to: 's-su-existence', text: 'The estimates survive each surgery, and surgeries do not accumulate, so the flow continues for all time.' },
      { id: 'pi3', kind: 'side', c: 1, r: 5, nc: 3, nr: 4, name: [[{ tex: 'pi3' }]], short: [[{ tex: 'pi3s' }]], to: 's-fe-why', text: 'A simply connected closed three-manifold has a sweep by loops that cannot be contracted away.' },
      { id: 'A', kind: 'violet', c: 1, r: 4, nc: 3, nr: 3, name: [[{ tex: 'A' }, ' inequality']], short: [[{ tex: 'A' }, ' bound']], tag: 'III.1.2', to: 's-fe-inequality', text: 'The min-max area of the sweep falls at a definite rate. This is the third monotone quantity.' },
      { id: 'ext', kind: 'blue', c: 4, r: 3, nc: 2, nr: 7, name: ['Extinction'], short: ['extinction'], tag: 'III.1.1', to: 's-fe-zero', text: 'The area would become negative in finite time, which is impossible. So nothing is left by then.' },
      { id: 'back', kind: 'blue', c: 4, r: 1, nc: 1, nr: 8, name: ['Backward', 'topology'], short: ['backward'], tag: 'II.3', to: 's-su-topology', text: 'Read backward, each surgery is a connected sum or adds a piece of known type.' },
      { id: 'vk', kind: 'side', c: 4, r: 0, nc: 3, nr: 8, name: ['van Kampen'], to: 's-wd-primes', text: 'The group of a connected sum is a free product, so every piece of a simply connected space is simply connected.' },
      { id: 'res', kind: 'gold', c: 4, r: 2, nc: 2, nr: 8, name: [[{ tex: 'M' }]], to: 's-fe-assembly', text: 'Every piece is a three-sphere, and a connected sum of three-spheres is a three-sphere.' }
    ];
    var EDGES = [['flow', 'pinch'], ['flow', 'rmin'], ['flow', 'V'], ['flow', 'W'], ['flow', 'A'], ['W', 'noc'], ['V', 'kappa'], ['noc', 'kappa'], ['kappa', 'canon'],
      ['pinch', 'canon'], ['compact', 'canon'], ['canon', 'surg'], ['std', 'surg'], ['surg', 'all'], ['V', 'all'], ['pi3', 'A'], ['rmin', 'A'],
      ['A', 'ext'], ['all', 'ext'], ['ext', 'res'], ['back', 'res'], ['vk', 'res']];
    var MODES = {
      cigar: { set: ['flow', 'W', 'V', 'noc', 'kappa'], text: 'Both monotone quantities bound volume from below at every scale. The cigar collapses at large scales, so it is never a limit.' },
      ends: { set: ['flow', 'rmin', 'pi3', 'A', 'all', 'ext'], text: 'A flow that runs for all time carries an area that must reach zero in finite time.' },
      all: { set: NODES.map(function (n) { return n.id; }), text: 'Two monotone quantities control the shapes, and a third one ends the flow.' }
    };
    var HEAD = { all: 'The whole proof', cigar: 'Why no cigar', ends: 'Why it ends' };
    var byId = {}, level = {};
    NODES.forEach(function (n) { byId[n.id] = n; });
    function depth(id) {                                       // the longest chain of uses that leads to the node
      if (level[id] === undefined) level[id] = EDGES.reduce(function (m, e) { return e[1] === id ? Math.max(m, depth(e[0]) + 1) : m; }, 0);
      return level[id];
    }
    NODES.forEach(function (n) { depth(n.id); });
    function reach(id, from, to, set) { set[id] = 1; EDGES.forEach(function (e) { if (e[from] === id && !set[e[to]]) reach(e[to], from, to, set); }); return set; }
    /* Each selection as a map from node to its place in the wave. The sides of a graph of uses: before and after. */
    var lights = {};
    function light(key, node) {
      if (lights[key]) return lights[key];
      var set = {}, ranks;
      if (node) { reach(node.id, 1, 0, set); var after = reach(node.id, 0, 1, {}); Object.keys(after).forEach(function (k) { set[k] = 1; }); }
      else MODES[key].set.forEach(function (k) { set[k] = 1; });
      ranks = Object.keys(set).map(function (k) { return level[k]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
      Object.keys(set).forEach(function (k) { set[k] = ranks.indexOf(level[k]) / Math.max(1, ranks.length - 1); });
      return (lights[key] = set);
    }

    var pinned = byId.res, asked = false, shown = 'n-res', wave = fig.tween(1, { ease: 'linear' }), G = {};
    var mode = fig.select({ label: 'Show', options: [['all', 'all'], ['cigar', 'why no cigar'], ['ends', 'why it ends']], value: 'all', onInput: function (v) { pinned = v === 'all' ? byId.res : null; asked = true; } });
    var go = fig.button({ label: 'Go to section', onClick: function () { if (pinned) fig.goTo(pinned.to); } });
    var P = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    var probe = fig.probe({ plane: P, crosshair: false, marker: false, pick: function (x, y) { var n = hit(P.X(x), P.Y(y)); pinned = n === pinned ? null : n; asked = Boolean(n); } });
    fig.onReset = function () { pinned = byId.res; asked = false; };
    function hit(px, py) {
      return NODES.find(function (n) { var g = G[n.id]; return g && Math.abs(px - g.x) <= g.w / 2 + 4 && Math.abs(py - g.y) <= g.h / 2 + 5; }) || null;
    }

    function box(x, y, w, h, fill, style, r) {
      var ctx = fig.ctx;
      ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, r);
      ctx.fillStyle = fig.color('stage'); ctx.fill();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      fig.stroke(style); ctx.stroke(); ctx.setLineDash([]);
    }
    /* An orthogonal route with rounded corners, a halo of the stage color, and an arrow head. */
    function route(pts, color, width, alpha, dash, head) {
      var ctx = fig.ctx, n = pts.length, a = pts[n - 2], b = pts[n - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
      for (var pass = 0; pass < 2; pass++) {
        fig.stroke(pass ? { color: color, width: width, alpha: alpha, dash: dash } : { color: 'stage', width: width + 5 });
        ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
        for (var i = 1; i < n - 1; i++) {
          var p = pts[i - 1], q = pts[i], s = pts[i + 1], r = Math.min(8, (Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1])) / 2, (Math.abs(s[0] - q[0]) + Math.abs(s[1] - q[1])) / 2);
          ctx.arcTo(q[0], q[1], s[0], s[1], r);
        }
        ctx.lineTo(b[0] - ux * head * 0.8, b[1] - uy * head * 0.8); ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - ux * head - uy * head * 0.5, b[1] - uy * head + ux * head * 0.5); ctx.lineTo(b[0] - ux * head + uy * head * 0.5, b[1] - uy * head - ux * head * 0.5); ctx.closePath();
      ctx.fillStyle = fig.color(color, alpha); ctx.fill();
    }

    var T = function (id) { return G[id].y - G[id].h / 2; }, B = function (id) { return G[id].y + G[id].h / 2; };
    var Lf = function (id) { return G[id].x - G[id].w / 2; }, Rt = function (id) { return G[id].x + G[id].w / 2; };
    function wideLayout(w, h) {
      var m = 10, pitch = (w - 2 * m) / 5, row = (h - 10) / 6, nw = Math.min(150, 0.76 * pitch), X = function (c) { return m + (c + 0.5) * pitch; }, Y = function (r) { return 5 + (r + 0.5) * row; };
      NODES.forEach(function (n) { var hero = n.id === 'res'; G[n.id] = { x: X(n.c), y: Y(n.r), w: nw + (hero ? 6 : 0), h: hero ? 50 : 15 * n.name.length + (n.tag ? 13 : 0) + 15 }; });
      var g = function (c) { return X(c) + pitch / 2; }, k = Math.min(8, 0.05 * pitch);
      return {
        'flow-pinch': [[X(0), T('flow')], [X(0), B('pinch')]], 'flow-rmin': [[X(0), B('flow')], [X(0), T('rmin')]], 'flow-W': [[Rt('flow'), Y(2)], [Lf('W'), Y(2)]],
        'flow-V': [[Rt('flow'), Y(2) - 9], [g(0) + k, Y(2) - 9], [g(0) + k, Y(1)], [Lf('V'), Y(1)]], 'flow-A': [[Rt('flow'), Y(2) + 9], [g(0) + k, Y(2) + 9], [g(0) + k, Y(4) - 9], [Lf('A'), Y(4) - 9]],
        'W-noc': [[Rt('W'), Y(2)], [Lf('noc'), Y(2)]], 'V-kappa': [[Rt('V'), Y(1)], [Lf('kappa'), Y(1)]], 'noc-kappa': [[X(2), T('noc')], [X(2), B('kappa')]], 'kappa-canon': [[X(2), T('kappa')], [X(2), B('canon')]],
        'compact-canon': [[Rt('compact'), Y(0) - 7], [Lf('canon'), Y(0) - 7]], 'pinch-canon': [[Rt('pinch'), Y(1)], [g(0) - k, Y(1)], [g(0) - k, Y(0) + 9], [Lf('canon'), Y(0) + 9]],
        'canon-surg': [[Rt('canon'), Y(0)], [g(2), Y(0)], [g(2), Y(1)], [Lf('surg'), Y(1)]], 'std-surg': [[X(3), B('std')], [X(3), T('surg')]], 'surg-all': [[X(3), B('surg')], [X(3), T('all')]],
        'V-all': [[Rt('V'), Y(1) + 10], [g(1), Y(1) + 10], [g(1), Y(3)], [Lf('all'), Y(3)]], 'pi3-A': [[X(1), T('pi3')], [X(1), B('A')]], 'rmin-A': [[Rt('rmin'), Y(4) + 7], [Lf('A'), Y(4) + 7]],
        'A-ext': [[Rt('A'), Y(4)], [X(4), Y(4)], [X(4), B('ext')]], 'all-ext': [[Rt('all'), Y(3)], [Lf('ext'), Y(3)]], 'ext-res': [[X(4), T('ext')], [X(4), B('res')]], 'back-res': [[X(4), B('back')], [X(4), T('res')]],
        'vk-res': [[Rt('vk'), Y(0)], [w - m - 3, Y(0)], [w - m - 3, Y(2)], [Rt('res'), Y(2)]]
      };
    }
    function phoneLayout(w, h) {
      var m = 13, gap = 13, nw = (w - 2 * m - 3 * gap) / 4, row = (h - 6) / 9, X = function (c) { return m + nw / 2 + c * (nw + gap); }, Y = function (r) { return 3 + (r + 0.5) * row; };
      NODES.forEach(function (n) { G[n.id] = { x: X(n.nc), y: Y(n.nr), w: nw, h: Math.min(22, row - 11) }; });
      var down = function (a, b) { return [[G[a].x, B(a)], [G[b].x, T(b)]]; }, g2 = X(2) + (nw + gap) / 2;
      return {
        'flow-W': down('flow', 'W'), 'flow-pinch': [[Lf('flow'), Y(0)], [X(0), Y(0)], [X(0), T('pinch')]], 'flow-V': [[Rt('flow'), Y(0)], [X(2), Y(0)], [X(2), T('V')]], 'flow-rmin': [[Rt('flow'), Y(0)], [X(3), Y(0)], [X(3), T('rmin')]],
        'flow-A': [[Rt('flow'), Y(0)], [w - 5, Y(0)], [w - 5, Y(3)], [Rt('A'), Y(3)]], 'W-noc': down('W', 'noc'), 'noc-kappa': down('noc', 'kappa'), 'kappa-canon': down('kappa', 'canon'), 'canon-surg': down('canon', 'surg'),
        'V-kappa': [[X(2) - 9, B('V')], [X(2) - 9, Y(3)], [Rt('kappa'), Y(3)]], 'V-all': [[X(2) + 9, B('V')], [X(2) + 9, T('all')]],
        'pinch-canon': [[Lf('pinch'), Y(1)], [5, Y(1)], [5, Y(4) + 4], [Lf('canon'), Y(4) + 4]], 'compact-canon': [[X(0), B('compact')], [X(0), Y(4) - 5], [Lf('canon'), Y(4) - 5]],
        'std-surg': [[Rt('std'), Y(5)], [Lf('surg'), Y(5)]], 'surg-all': [[X(1), B('surg')], [X(1), Y(6)], [Lf('all'), Y(6)]], 'rmin-A': down('rmin', 'A'), 'pi3-A': [[X(3), T('pi3')], [X(3), B('A')]],
        'A-ext': [[Lf('A'), Y(3)], [g2, Y(3)], [g2, Y(7)], [Rt('ext'), Y(7)]], 'all-ext': down('all', 'ext'), 'ext-res': down('ext', 'res'), 'back-res': [[Rt('back'), Y(8)], [Lf('res'), Y(8)]], 'vk-res': [[Lf('vk'), Y(8)], [Rt('res'), Y(8)]]
      };
    }

    return function draw() {
      var w = fig.w, h = fig.h, narrow = w < 640, routes = narrow ? phoneLayout(w, h) : wideLayout(w, h);
      var over = probe.active ? hit(P.X(probe.x), P.Y(probe.y)) : null, sel = over || pinned, key = sel ? 'n-' + sel.id : mode.value;
      if (key !== shown) { shown = key; wave.set(0); wave.to(1, over && over !== pinned ? 350 : 1100); }
      go.enable(Boolean(pinned));
      var set = light(key, sel), front = wave.value * 1.25;
      var glow = function (id) { return set[id] === undefined ? 0 : Kit.clamp((front - set[id]) / 0.25, 0, 1); };
      var color = function (n) { return n.kind === 'side' ? 'muted' : n.kind; };

      /* What the chosen node says. On a phone the text lies over nodes that are faded, or far from the chosen one. */
      var body = sel ? sel.text : MODES[mode.value].text, tint = sel ? color(sel) : 'fg', head = sel ? null : HEAD[mode.value], lines, card = null;
      if (narrow && (asked || over)) {
        var ends = !sel && mode.value === 'ends', cw = ends ? G.V.x - G.V.w / 2 - 14 : w - 14;
        lines = fig.wrap(body, cw - 24, 11.5);
        var bh = 16 + 15 * lines.length + (head ? 16 : 0);
        card = { x: 7, y: ends ? G.compact.y - 12 : sel && sel.nr > 4 ? 5 : h - bh - 5, w: cw, h: bh };
      }

      [0, 1].forEach(function (pass) {                         // the lit routes lie over the others
        EDGES.forEach(function (e) {
          var on = Math.min(glow(e[0]), glow(e[1])), n = byId[e[0]];
          if ((on > 0) !== (pass === 1)) return;
          route(routes[e[0] + '-' + e[1]], color(n), 1.4 + 0.9 * on, 0.25 + 0.75 * on, n.kind === 'side' ? [5, 4] : null, narrow ? 6 : 8);
        });
      });
      NODES.forEach(function (n) {
        var g = G[n.id], on = glow(n.id), a = 0.34 + 0.66 * on, side = n.kind === 'side', col = color(n), hero = n.id === 'res', chosen = n === sel;
        if (chosen) { fig.ctx.beginPath(); fig.ctx.roundRect(g.x - g.w / 2 - 4, g.y - g.h / 2 - 4, g.w + 8, g.h + 8, narrow ? 8 : 12); fig.ctx.fillStyle = fig.color(col, 0.28); fig.ctx.fill(); }
        box(g.x, g.y, g.w, g.h, fig.color(col, (side ? 0.05 : hero ? 0.24 : 0.14) * a), { color: col, width: chosen ? 2.6 : side ? 1.2 : 1.7, alpha: a, dash: side ? [5, 4] : null }, narrow ? 6 : 9);
        var lines = narrow ? n.short || n.name : n.name, size = hero ? (narrow ? 13 : 19) : narrow ? 11 : 12.5, tagged = n.tag && !narrow, y = g.y - (lines.length - 1) * 7.5 - (tagged ? 6.5 : 0);
        lines.forEach(function (l, i) {
          if (typeof l === 'string') fig.text(l, g.x, y + 15 * i, { size: narrow ? 10.5 : 12.5, weight: 600, color: side ? 'muted' : 'fg', align: 'center', baseline: 'middle', alpha: a });
          else if (!card || Math.abs(g.y - card.y - card.h / 2) > (card.h + g.h) / 2 - 3 || g.x - g.w / 2 > card.x + card.w) fig.mathText(l, g.x, y + 15 * i, { size: size, weight: 600, color: side ? 'muted' : 'fg', align: 'center', alpha: a });
        });
        if (tagged) fig.text(n.tag, g.x, y + 15 * lines.length, { size: 10.5, weight: 500, color: 'muted', align: 'center', baseline: 'middle', alpha: a });
      });

      if (narrow) {
        if (!card) return;
        box(card.x + card.w / 2, card.y + card.h / 2, card.w, card.h, null, { color: tint, width: 1.5 }, 8);
        if (head) fig.text(head, card.x + 12, card.y + 16, { size: 11.5, weight: 700, baseline: 'middle' });
        lines.forEach(function (s, i) { fig.text(s, card.x + 12, card.y + 16 + 15 * i + (head ? 16 : 0), { size: 11.5, baseline: 'middle' }); });
      } else {
        var x0 = G.noc.x - G.noc.w / 2, y0 = G.A.y + 34;
        lines = fig.wrap(body, w - x0 - 34, 13);
        fig.line(x0, y0, x0, h - 14, { color: tint, width: 3 });
        var yy = (y0 + h - 14) / 2 - (lines.length - 1) * 9 + (head ? 9 : 0);
        if (head) fig.text(head, x0 + 14, yy - 19, { size: 12.5, weight: 700, baseline: 'middle' });
        lines.forEach(function (s, i) { fig.text(s, x0 + 14, yy + 18 * i, { size: 13, baseline: 'middle' }); });
      }
    };
  }
});
