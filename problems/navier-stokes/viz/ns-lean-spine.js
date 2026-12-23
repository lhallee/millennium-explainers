/* Where each formal chain ends. Left: the forced theorems (C) and (D), joined without a gap to three standard axioms.
   Right: the unforced theorems, whose hypothesis ends at an empty dashed socket where the certificate data belong.
   Rounded shapes are ideas of the paper, square ones are Lean declarations. Names and files are as read in the two
   repositories; neither was rebuilt. A phone shows one chain at a time. */
Kit.register('ns-lean-spine', {
  init: function (fig) {
    var clamp = Kit.clamp, lerp = Kit.lerp;
    // side 0 = forced, 1 = unforced, 2 = both; x is a fraction of the chain's column, y of the stage; dom = domain
    var NODES = [
      { id: 'c3', side: 0, x: 0.245, y: 0.15, wd: 0.47, kind: 'lean', dom: 3, lines: ['navier_stokes_', 'breakdown_R3'], file: 'ComparatorSolution.lean', text: 'Alternative (C): for every ν > 0, some smooth data on R³ with a smooth force have no smooth global solution. No further hypothesis.' },
      { id: 'cT', side: 0, x: 0.755, y: 0.15, wd: 0.47, kind: 'lean', dom: 1, lines: ['navier_stokes_', 'breakdown_periodic'], file: 'ComparatorSolution.lean', text: 'Alternative (D): the same statement on the torus T³. No further hypothesis.' },
      { id: 'force', side: 0, x: 0.5, y: 0.355, wd: 0.44, kind: 'idea', lines: ['smooth force'], file: 'Chapter 9', text: 'What the corrections leave over is flat at the blow-up time, so it can be handed to the fluid as a smooth force.' },
      { id: 'field', side: 0, x: 0.5, y: 0.525, wd: 0.44, kind: 'idea', lines: ['local field'], file: 'Chapter 8', text: 'The collapsing core, an explicit field whose velocity grows without bound near one point.' },
      { id: 'cone', side: 0, x: 0.5, y: 0.695, wd: 0.44, kind: 'idea', lines: ['stress cone'], file: 'Chapter 9', text: 'The residual stresses that fast pulses can cancel form a cone, and the pulses are chosen inside it.' },
      { id: 'b3', side: 1, x: 0.245, y: 0.15, wd: 0.47, kind: 'lean', dom: 3, lines: ['breakdown_', 'on_space'], file: 'Solution.lean', text: 'Unforced breakdown on R³, proved under the hypothesis PeriodicSimilarityProfileExists.' },
      { id: 'bT', side: 1, x: 0.755, y: 0.15, wd: 0.47, kind: 'lean', dom: 1, lines: ['breakdown_', 'on_torus'], file: 'Solution.lean', text: 'Unforced breakdown on T³, proved under the same hypothesis.' },
      { id: 'orbit', side: 1, x: 0.5, y: 0.355, wd: 0.56, kind: 'lean', lines: ['extended_', 'certificate_orbit'], file: 'Solution.lean', text: 'Proved: a certificate that meets every condition gives a weak self-similar profile.' },
      { id: 'cell', side: 1, x: 0.5, y: 0.525, wd: 0.56, kind: 'cond', lines: ['CellSystemCondition'], file: 'CellLayerChallenge.lean', text: 'A definition, not a theorem: fifteen conditions that seven kinds of certificate data must satisfy. Solution.lean proves that they imply breakdown.' },
      { id: 'data', side: 1, x: 0.36, y: 0.755, wd: 0.36, kind: 'gap', lines: ['data'], file: 'Not public', text: 'The certificate data. Only their SHA-256 hash is printed, and the file was not in the repository we read.' },
      { id: 'check', side: 1, x: 0.81, y: 0.755, wd: 0.28, kind: 'gap', lines: ['checker'], file: 'Not found', text: 'The 128-bit interval program that would test the data. It was not in the repository we read.' },
      { id: 'a1', side: 2, kind: 'axiom', lines: ['propext'], file: 'Lean core', text: 'Two propositions that imply each other are equal.' },
      { id: 'a2', side: 2, kind: 'axiom', lines: ['Classical.choice'], file: 'Lean core', text: 'The axiom of choice: an element can be picked from any nonempty type.' },
      { id: 'a3', side: 2, kind: 'axiom', lines: ['Quot.sound'], file: 'Lean core', text: 'Related elements become equal in the quotient.' }
    ];
    var AX = [[0.12, 0.2], [0.5, 0.42], [0.87, 0.26]];
    var COLOR = { lean: 'gold', idea: 'gold', cond: 'muted', gap: 'red', axiom: 'muted' };
    var CHAIN = [['a2', 'cone'], ['cone', 'field'], ['field', 'force'], ['force', 'c3'], ['force', 'cT'], ['cell', 'orbit'], ['orbit', 'b3'], ['orbit', 'bT']];
    var LEVEL = [0, 1, 2, 3, 3];                               // height of the first five links, for the pulse
    var byId = {}; NODES.forEach(function (n) { byId[n.id] = n; });

    var tab = 0, dom = 0, pinned = null, G = {}, narrow = false;
    var pulse = fig.tween(0);
    function climb() { pulse.set(0); pulse.to(1, 3000, 'linear'); }   // reduced motion jumps to the end, where no pulse shows
    function pick(d) { dom = dom === d ? 0 : d; r3.press(dom === 3); t3.press(dom === 1); climb(); }
    function turn(k) { tab = k; pinned = null; left.press(k === 0); right.press(k === 1); climb(); }
    var left = fig.button({ label: 'Forced', pressed: true, onClick: function () { turn(0); } });
    var right = fig.button({ label: 'Unforced', pressed: false, onClick: function () { turn(1); } });
    var r3 = fig.button({ label: 'R³', pressed: false, onClick: function () { pick(3); } });
    var t3 = fig.button({ label: 'T³', pressed: false, onClick: function () { pick(1); } });
    var bare = fig.toggle({ label: 'Remove Lean', value: false });
    var lean = fig.follow(1);
    fig.onReset = function () { dom = 0; tab = 0; pinned = null; left.press(true); right.press(false); r3.press(false); t3.press(false); pulse.set(1); };
    climb();

    var P = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    var probe = fig.probe({ plane: P, crosshair: false, marker: false, pick: function (x, y) { var n = hit(P.X(x), P.Y(y)); pinned = n === pinned ? null : n; } });

    function shown(n) { return !narrow || n.side === 2 || n.side === tab; }
    function hit(px, py) {
      for (var i = 0; i < NODES.length; i++) { var g = G[NODES[i].id]; if (g && shown(NODES[i]) && Math.abs(px - g.x) <= g.w / 2 + 3 && Math.abs(py - g.y) <= g.h / 2 + 3) return NODES[i]; }
      return null;
    }
    function layout(w, h) {
      var cw = narrow ? w - 16 : Math.min(340, 0.35 * w), x0 = [narrow ? 8 : 12, narrow ? 8 : w - 12 - cw], nh = narrow ? 34 : 42;
      NODES.forEach(function (n) {
        if (n.side === 2) return;
        G[n.id] = { x: x0[n.side] + n.x * cw, y: n.y * h, w: n.wd * cw, h: n.lines.length > 1 ? nh : nh - 8 };
      });
      AX.forEach(function (a, i) { G['a' + (i + 1)] = { x: x0[0] + a[0] * cw, y: h - (narrow ? 19 : 28), w: a[1] * cw, h: narrow ? 22 : 26 }; });
    }
    function shape(g, r) {
      var ctx = fig.ctx;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(g.x - g.w / 2, g.y - g.h / 2, g.w, g.h, r); else ctx.rect(g.x - g.w / 2, g.y - g.h / 2, g.w, g.h);
    }
    function box(g, r, fill, alpha, style) {
      var ctx = fig.ctx;
      shape(g, r); ctx.fillStyle = fig.color('stage', 0.96); ctx.fill();
      if (fill) { ctx.fillStyle = fig.color(fill, alpha); ctx.fill(); }
      fig.stroke(style); ctx.stroke(); ctx.setLineDash([]);
    }
    /* A link as a polyline from the top of the lower node to the bottom of the upper one, with a step if they are not aligned. */
    function link(e) {
      var a = G[e[0]], b = G[e[1]], y0 = a.y - a.h / 2 - (e[0] === 'a2' ? railUp() : 0), y1 = b.y + b.h / 2, m = (y0 + y1) / 2;
      return Math.abs(a.x - b.x) < 1 ? [[a.x, y0], [b.x, y1]] : [[a.x, y0], [a.x, m], [b.x, m], [b.x, y1]];
    }
    function railUp() { return narrow ? 7 : 11; }              // the bar over the axiom chips on which both chains stand
    function trace(p, style, arrow) {
      var ctx = fig.ctx, n = p.length, i;
      fig.stroke(style); ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]);
      for (i = 1; i < n - (arrow ? 1 : 0); i++) ctx.lineTo(p[i][0], p[i][1]);
      ctx.stroke(); ctx.setLineDash([]);
      if (arrow) fig.arrow(p[n - 2][0], p[n - 2][1], p[n - 1][0], p[n - 1][1], { color: style.color, width: style.width, alpha: style.alpha, head: narrow ? 6 : 8 });
    }
    function along(p, t) {
      var L = 0, i, d = [];
      for (i = 1; i < p.length; i++) { d[i] = Math.abs(p[i][0] - p[i - 1][0]) + Math.abs(p[i][1] - p[i - 1][1]); L += d[i]; }
      t *= L;
      for (i = 1; i < p.length - 1 && t > d[i]; i++) t -= d[i];
      var k = d[i] ? t / d[i] : 0;
      return [lerp(p[i - 1][0], p[i][0], k), lerp(p[i - 1][1], p[i][1], k)];
    }
    function glow(x, y, color, a) {
      var ctx = fig.ctx, g = ctx.createRadialGradient(x, y, 0, x, y, 18);
      g.addColorStop(0, fig.color(color, 0.75 * a)); g.addColorStop(1, fig.color(color, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 18, 0, 2 * Math.PI); ctx.fill();
      fig.circle(x, y, 3.6, { fill: color, alpha: a, ring: 'stage', ringWidth: 1.2 });
    }

    return function draw() {
      var w = fig.w, h = fig.h, i, ctx = fig.ctx;
      narrow = w < 640;
      left.show(narrow); right.show(narrow);
      layout(w, h);
      var L = lean.to(bare.value ? 0 : 1).value, t = pulse.value, sel = probe.active ? hit(P.X(probe.x), P.Y(probe.y)) : null;
      sel = sel || pinned;
      if (sel && !shown(sel)) sel = null;
      var off = function (n) { return dom && n.dom && n.dom !== dom ? 0.22 : 1; };
      var formal = function (n) { return n.kind === 'idea' || n.kind === 'gap' ? 1 : lerp(0.14, 1, L); };

      // the proved links: a halo in gold under a solid line, brighter when a domain is chosen
      for (i = 0; i < CHAIN.length; i++) {
        var e = CHAIN[i], A = byId[e[0]], B = byId[e[1]];
        if (narrow && B.side !== tab) continue;
        var al = Math.min(formal(A), formal(B)) * off(B), p = link(e), hot = dom && off(B) === 1;
        trace(p, { color: 'gold', width: hot ? 9 : 7, alpha: (hot ? 0.2 : 0.09) * al });
        trace(p, { color: 'gold', width: hot ? 3 : 2.2, alpha: al }, true);
      }

      // one bar joins the three axioms, and it carries the Lean part of the right chain too
      var a1 = G.a1, a3 = G.a3, or = G.orbit, yr = a3.y - a3.h / 2 - railUp(), ra = lerp(0.14, 1, L);
      trace([[a1.x, yr + railUp()], [a1.x, yr], [a3.x, yr], [a3.x, yr + railUp()]], { color: 'gold', width: 2.2, alpha: ra });
      trace([[G.a2.x, yr], [G.a2.x, yr + railUp()]], { color: 'gold', width: 2.2, alpha: ra });
      if (!narrow || tab === 1) {
        var xr = or.x - or.w / 2 - 26, rail = narrow
          ? [[a1.x, yr], [a1.x, or.y], [or.x - or.w / 2, or.y]]
          : [[a3.x, yr], [xr, yr], [xr, or.y], [or.x - or.w / 2, or.y]];
        trace(rail, { color: 'gold', width: 1.6, alpha: 0.85 * ra }, true);
      }

      // the gap: a stub from each side, an open space, and a cross where the link should be
      if (!narrow || tab === 1) {
        var c = G.cell, d = G.data, k = G.check, yTop = c.y + c.h / 2, yBot = d.y - d.h / 2, gx = d.x, ym = (yTop + yBot) / 2, s = narrow ? 4.5 : 6;
        var blink = t > 0.12 && t < 0.62 ? Math.pow(Math.sin(Math.PI * (t - 0.12) / 0.5), 2) : 0;
        fig.line(gx, yTop, gx, ym - s - 5, { color: 'red', width: 1.8, dash: [4, 4] });
        fig.line(gx, ym + s + 5, gx, yBot, { color: 'red', width: 1.8, dash: [4, 4] });
        fig.line(gx - s, ym - s, gx + s, ym + s, { color: 'red', width: 2.4 });
        fig.line(gx - s, ym + s, gx + s, ym - s, { color: 'red', width: 2.4 });
        fig.text('missing', gx + s + 9, ym + 0.5, { color: 'red', size: narrow ? 11 : 12, weight: 600, baseline: 'middle' });
        // the socket is an empty cup with a notch that would take the plug's prongs
        if (blink > 0) { shape({ x: d.x, y: d.y, w: d.w + 14, h: d.h + 14 }, 8); ctx.fillStyle = fig.color('red', 0.3 * blink); ctx.fill(); }
        var px = k.x - k.w / 2, sx = d.x + d.w / 2, q = narrow ? 5 : 7, pl = Math.min(narrow ? 9 : 12, 0.45 * (px - sx));
        fig.line(px, d.y - q, px - pl, d.y - q, { color: 'red', width: 2 });
        fig.line(px, d.y + q, px - pl, d.y + q, { color: 'red', width: 2 });
      }

      for (i = 0; i < NODES.length; i++) {
        var n = NODES[i], g = G[n.id];
        if (!shown(n)) continue;
        var a = formal(n) * off(n), col = COLOR[n.kind], gap = n.kind === 'gap', cond = n.kind === 'cond', ax = n.kind === 'axiom', on = sel === n;
        box(g, n.kind === 'idea' ? g.h / 2 : ax ? 4 : gap ? 6 : 1.5, gap || cond ? null : col, (ax ? 0.08 : on ? 0.2 : 0.1) * a,
          { color: col, width: on ? 2.8 : ax ? 1.2 : 1.8, alpha: a, dash: gap && n.id === 'data' ? [5, 4] : cond ? [2, 3] : null });
        var mono = n.kind !== 'idea' && !gap, size = mono ? 11 : narrow ? 11 : 12, lh = narrow ? 13 : 14;
        for (var r = 0; r < n.lines.length; r++) fig.text(n.lines[r], g.x, g.y + 0.5 + (r - (n.lines.length - 1) / 2) * lh,
          { color: gap ? 'red' : ax ? 'muted' : 'fg', size: size, weight: mono ? 500 : 600, mono: mono, align: 'center', baseline: 'middle', alpha: a });
      }
      if (!narrow) {
        fig.text('forced', G.force.x, 16, { color: 'gold', size: 12, weight: 700, align: 'center', baseline: 'middle' });
        fig.text('unforced', G.orbit.x, 16, { color: 'red', size: 12, weight: 700, align: 'center', baseline: 'middle' });
      }

      // the pulse: up the whole left chain, and only as far as the empty socket on the right
      if (t > 0 && t < 1) {
        var f = clamp(t / 0.92, 0, 1) * 4, fade = t > 0.92 ? (1 - t) / 0.08 : 1;
        if (!narrow || tab === 0) for (i = 0; i < 5; i++) {
          if (LEVEL[i] !== Math.min(3, Math.floor(f)) || off(byId[CHAIN[i][1]]) < 1) continue;
          var at = along(link(CHAIN[i]), clamp(f - LEVEL[i], 0, 1));
          glow(at[0], at[1], 'gold', fade * lerp(0.2, 1, L));
        }
        if ((!narrow || tab === 1) && t < 0.62) glow(gx, yBot, 'red', t < 0.12 ? t / 0.12 : (0.62 - t) / 0.5);
      }

      // what the selected node says
      var x0, bw, ls, y;
      if (narrow) {
        if (!sel) return;
        bw = w - 16; ls = fig.wrap(sel.text, bw - 22, 11.5, 500);
        var bh = 46 + 15 * ls.length;
        y = G[sel.id].y < h / 2 ? h - bh - 6 : 6;
        box({ x: w / 2, y: y + bh / 2, w: bw, h: bh }, 6, null, 0, { color: COLOR[sel.kind], width: 1.4 });
        x0 = 19;
      } else {
        x0 = G.c3.x - G.c3.w / 2 + Math.min(340, 0.35 * w) + 34;
        bw = G.orbit.x - G.orbit.w / 2 - 26 - 20 - x0; y = 0.27 * h;
        if (bw > 230) { x0 += (bw - 230) / 2; bw = 230; }
        ls = fig.wrap(sel ? sel.text : 'Hover or tap a node', bw, 12.5, 500);
        if (sel) fig.line(x0 - 10, y + 6, x0 - 10, y + 44 + 17 * ls.length, { color: COLOR[sel.kind], width: 2 });
      }
      if (sel) {
        fig.text(sel.lines.join(''), x0, y + 15, { color: COLOR[sel.kind] === 'muted' ? 'fg' : COLOR[sel.kind], size: 11, weight: 500, mono: true, baseline: 'middle' });
        fig.text(sel.file, x0, y + 31, { color: 'muted', size: 11, weight: 500, mono: true, baseline: 'middle' });
        y += 33;
      }
      for (i = 0; i < ls.length; i++) fig.text(ls[i], x0, y + 16 + (narrow ? 15 : 17) * i, { color: sel ? 'fg' : 'muted', size: narrow ? 11.5 : 12.5, weight: 500, baseline: 'middle' });
    };
  }
});
