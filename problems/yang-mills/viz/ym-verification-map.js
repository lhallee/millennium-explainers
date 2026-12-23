/* The construction as a path of objects (lattice, box with a field, larger box, light cone), with the eight formal checks
   as lenses over the parts they examine and the three Comparator runs as seals. A chosen lens glides onto its object and
   magnifies it. The two hollow red shapes past the cone have no lens in any state. */
Kit.register('ym-verification-map', {
  tex: {},
  init: function (fig) {
    var LENS = [                              // id, home (fraction of the width), formal name, its stated scope or limit
      { id: 'A1', x: 0.53, name: 'PhaseAndOS', say: 'axioms, for the stress-trace family only' },
      { id: 'A2', x: 0.75, name: 'OperatorContent', say: 'operators, with no independent space to compare' },
      { id: 'A3', x: 0.2, name: 'LatticeAndScale', say: 'lattice, fine mesh, and large volume in one family' },
      { id: 'A4', x: 0.42, name: 'LeadingTrace', say: 'leading short-distance law only' },
      { id: 'A5', x: 0.31, name: 'TwoPointScale.MassLimit', say: 'scale of two points, no nonzero reference mass' },
      { id: 'A6', x: 0.64, name: 'TranslationWard', say: 'translations, for every central field and phase' },
      { id: 'A7', x: 0.1, name: 'SourceConclusions', say: 'the bundle, which does not validate every definition' },
      { id: 'A8', x: 0.785, name: 'OPE.constructed', say: 'separate endpoint, not joined to the bundle' }
    ];
    var SEAL = [{ day: '30 Oct', tag: '', x: 0.2 }, { day: '3 Nov', tag: 'A7', x: 0.45 }, { day: '5 Nov', tag: 'A8', x: 0.7 }];
    if (LENS.length !== 8 || SEAL.length !== 3) console.error('ym-verification-map: count check failed');

    var who = fig.select({ label: 'Judged by', options: [['kernel', 'Kernel'], ['people', 'People']], value: 'kernel', onInput: function (v) { k.to(v === 'people' ? 1 : 0, 600); } });
    var pick = fig.select({ label: 'Lens', options: [['', 'None']].concat(LENS.map(function (l) { return [l.id, l.id]; })), value: '', onInput: choose });
    var k = fig.tween(0), go = fig.tween(0), shown = '', G = null;
    fig.onReset = function () { k.set(0); go.set(0); shown = ''; };
    function choose(id) { shown = id; go.set(0); if (id) go.to(1, 900); }

    var stage = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    var hover = fig.probe({ plane: stage, crosshair: false, marker: false, pick: function (x, y) { var id = hit(x * fig.w, (1 - y) * fig.h), v = id === pick.value ? '' : id; pick.set(v); choose(v); } });
    function hit(px, py) {
      if (!G) return '';
      var best = '', bd = Math.max(20, G.r + 7);
      G.lens.forEach(function (l) { var d = Math.hypot(px - l.x, py - l.y); if (d < bd) { bd = d; best = l.id; } });
      return best;
    }

    function layout() {
      var w = fig.w, h = fig.h, narrow = w < 640, info = narrow ? 42 : 40, s = Math.min(w * 0.066, h * 0.105), y = h * (narrow ? 0.43 : 0.42);
      var g = { narrow: narrow, s: s, y: y, r: narrow ? 11.5 : 18, yl: narrow ? 21 : 38, info: h - info, ys: h - info - (narrow ? 22 : 36), yn: y + s * (narrow ? 2.35 : 2.3),
        lat: 0.085 * w, box: 0.265 * w, big: 0.46 * w, cone: 0.68 * w, red: 0.905 * w, crv: 0.588 * w };
      g.end = narrow ? 0.66 * w : 0.68 * w;
      g.target = { A1: [g.cone, y + 0.35 * s], A2: [g.cone, y - 0.5 * s], A3: [g.box, y], A4: [g.crv, y - 0.95 * s], A5: [g.big, y - 1.62 * s], A6: [g.cone, y - 1.6 * s], A7: null, A8: [g.end, g.yn] };
      g.lens = LENS.map(function (l) { return { id: l.id, x: l.x * w, y: l.id === 'A8' ? g.yn : g.yl }; });
      return g;
    }
    function ell(x, y, a, b, st) {
      var ctx = fig.ctx;
      ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 2 * Math.PI);
      if (st.fill) { ctx.fillStyle = fig.color(st.fill, st.fillAlpha); ctx.fill(); }
      if (st.color) { fig.stroke(st); ctx.stroke(); ctx.setLineDash([]); }
    }
    /* A shallow box seen from the front, with an optional smooth field in it. */
    function box(x, y, s, st, waves) {
      var d = s * 0.3, ctx = fig.ctx;
      fig.rect(x - s, y - s + d, 2 * s - d, 2 * s - d, { fill: st.fill || 'stage', alpha: st.fillAlpha == null ? 0.9 : st.fillAlpha });
      if (waves) for (var j = 0; j < waves; j++) {
        fig.stroke({ color: 'gold', width: 1.8, alpha: 0.9 * st.alpha });
        ctx.beginPath();
        for (var i = 0; i <= 18; i++) {
          var u = i / 18, px = x - s + 3 + (2 * s - d - 6) * u, py = y - s + d + (2 * s - d) * (j + 0.5) / waves + s * 0.13 * Math.sin(6.3 * u * s / fig.w * 16 + 1.3 * j);
          if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
        }
        ctx.stroke();
      }
      fig.stroke(st);
      ctx.beginPath();
      ctx.rect(x - s, y - s + d, 2 * s - d, 2 * s - d);
      ctx.moveTo(x - s, y - s + d); ctx.lineTo(x - s + d, y - s); ctx.lineTo(x + s, y - s); ctx.lineTo(x + s, y + s - d); ctx.lineTo(x + s - d, y + s);
      ctx.moveTo(x + s, y - s); ctx.lineTo(x + s - d, y - s + d);
      ctx.stroke(); ctx.setLineDash([]);
    }

    /* Everything a lens can magnify. lit(id) is the strength of the part that lens id examines. */
    function scene(g, lit, people) {
      var s = g.s, y = g.y, ctx = fig.ctx, i, j, a, path = 1 - 0.78 * people;
      // the main path, step by step, and the branch to the operator product expansion
      [[g.lat + s * 1.05, g.box - s * 1.05], [g.box + s * 1.05, g.big - s * 1.4], [g.big + s * 1.4, g.cone - s * 0.75]].forEach(function (p) {
        fig.line(p[0], y, p[1] - 5, y, { color: 'teal', width: 9, alpha: 0.13 * path });
        fig.arrow(p[0], y, p[1], y, { color: 'teal', width: 2.8, head: g.narrow ? 7 : 10, alpha: path });
      });
      fig.arrow(g.end, y + s * 1.12, g.end, g.yn - s * 0.42, { color: 'teal', width: 1.8, head: 7, alpha: path });
      // November: a second, thinner path to a reference that is still under review
      fig.stroke({ color: 'muted', width: 1.5, alpha: 0.8 });
      ctx.beginPath(); ctx.moveTo(g.lat, y + s * 1.05); ctx.lineTo(g.lat, g.yn - 10); ctx.quadraticCurveTo(g.lat, g.yn, g.lat + 10, g.yn); ctx.lineTo(g.big - s * 0.5, g.yn); ctx.stroke();
      ctx.fillStyle = fig.color('muted', 0.8);
      ctx.beginPath(); ctx.arc(g.big, g.yn, s * 0.34, Math.PI / 2, 1.5 * Math.PI); ctx.fill();
      ell(g.big, g.yn, s * 0.34, s * 0.34, { color: 'muted', width: 1.8 });

      // the lattice
      a = lit('A3');
      for (i = 0; i < 5; i++) {
        var q = -0.84 + 0.42 * i;
        fig.line(g.lat + q * s, y - 0.84 * s, g.lat + q * s, y + 0.84 * s, { color: 'gold', width: 1.8, alpha: a });
        fig.line(g.lat - 0.84 * s, y + q * s, g.lat + 0.84 * s, y + q * s, { color: 'gold', width: 1.8, alpha: a });
      }
      for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) fig.circle(g.lat + (-0.84 + 0.42 * i) * s, y + (-0.84 + 0.42 * j) * s, g.narrow ? 1.5 : 2.6, { fill: 'gold', alpha: a });
      box(g.box, y, s * 0.95, { color: 'fg', width: 1.7, alpha: a }, 3);
      box(g.big, y, s * 1.3, { color: 'fg', width: 1.7, alpha: a }, 4);
      // the ruler over the larger box
      a = lit('A5');
      var ry = y - 1.62 * s;
      fig.line(g.big - s, ry, g.big + s, ry, { color: 'fg', width: 1.8, alpha: a });
      for (i = 0; i <= 8; i++) fig.line(g.big + s * (i / 4 - 1), ry, g.big + s * (i / 4 - 1), ry - s * (i % 4 ? 0.12 : 0.24), { color: 'fg', width: 1.5, alpha: a });
      // the short-distance curve
      a = lit('A4');
      var cx = g.crv, cy = y - 0.95 * s, c = 0.36 * s;
      fig.stroke({ color: 'muted', width: 1.4, alpha: a });
      ctx.beginPath(); ctx.moveTo(cx - c, cy - c); ctx.lineTo(cx - c, cy + c); ctx.lineTo(cx + c, cy + c); ctx.stroke();
      fig.stroke({ color: 'blue', width: 2.5, alpha: a });
      ctx.beginPath();
      for (i = 0; i <= 12; i++) { var u = i / 12, qx = cx - c * 0.8 + 1.8 * c * u, qy = cy + c * 0.75 - 1.7 * c * 0.2 / (0.2 + u); if (i) ctx.lineTo(qx, qy); else ctx.moveTo(qx, qy); }
      ctx.stroke();
      // the light cone, with smeared fields inside
      a = lit('A1');
      ctx.beginPath(); ctx.moveTo(g.cone - 0.8 * s, y - 0.8 * s); ctx.lineTo(g.cone, y + s); ctx.lineTo(g.cone + 0.8 * s, y - 0.8 * s); ctx.closePath();
      ctx.fillStyle = fig.color('violet', 0.17 * a); ctx.fill();
      fig.stroke({ color: 'violet', width: 2.3, alpha: a });
      ctx.beginPath(); ctx.moveTo(g.cone - 0.8 * s, y - 0.8 * s); ctx.lineTo(g.cone, y + s); ctx.lineTo(g.cone + 0.8 * s, y - 0.8 * s); ctx.stroke();
      ell(g.cone, y - 0.8 * s, 0.8 * s, 0.2 * s, { fill: 'stage', fillAlpha: 0.6, color: 'violet', width: 2, alpha: a });
      a = lit('A2');
      [[-0.32, -0.32], [0.26, -0.42], [0.02, 0.05]].forEach(function (p) {
        fig.circle(g.cone + p[0] * s, y + p[1] * s, s * 0.2, { fill: 'gold', alpha: 0.22 * a });
        fig.circle(g.cone + p[0] * s, y + p[1] * s, s * 0.085, { fill: 'gold', alpha: a });
      });
      // a translation
      a = lit('A6');
      fig.circle(g.cone - 0.5 * s, y - 1.6 * s, s * 0.1, { fill: 'gold', alpha: 0.4 * a });
      fig.arrow(g.cone - 0.32 * s, y - 1.6 * s, g.cone + 0.36 * s, y - 1.6 * s, { color: 'fg', width: 1.8, head: g.narrow ? 5 : 8, alpha: a });
      fig.circle(g.cone + 0.52 * s, y - 1.6 * s, s * 0.1, { fill: 'gold', alpha: a });
      // two fields that approach each other and become one
      a = lit('A8');
      fig.line(g.end - 0.42 * s, g.yn - 0.2 * s, g.end + 0.2 * s, g.yn, { color: 'gold', width: 1.8, alpha: a });
      fig.line(g.end - 0.42 * s, g.yn + 0.2 * s, g.end + 0.2 * s, g.yn, { color: 'gold', width: 1.8, alpha: a });
      fig.circle(g.end - 0.42 * s, g.yn - 0.2 * s, s * 0.1, { fill: 'gold', alpha: a });
      fig.circle(g.end - 0.42 * s, g.yn + 0.2 * s, s * 0.1, { fill: 'gold', alpha: a });
      fig.circle(g.end + 0.26 * s, g.yn, s * 0.17, { fill: 'gold', alpha: a });
    }

    return function draw() {
      G = layout();
      var g = G, s = g.s, ctx = fig.ctx, people = k.value, over = hover.active ? hit(hover.x * fig.w, (1 - hover.y) * fig.h) : '', sel = shown, t = go.value, i;
      var focus = sel || over;
      function lit(id) { return !focus || focus === 'A7' || focus === id ? 1 : 0.3; }
      // what people must judge: the definitions behind the drawn objects
      if (people > 0.01) [[g.lat, s * 1.25], [g.box, s * 1.3], [g.big, s * 1.6], [g.cone, s * 1.3]].forEach(function (o) {
        var gr = ctx.createRadialGradient(o[0], g.y, o[1] * 0.3, o[0], g.y, o[1]);
        gr.addColorStop(0, fig.color('gold', 0.34 * people)); gr.addColorStop(1, fig.color('gold', 0));
        ctx.fillStyle = gr; ctx.fillRect(o[0] - o[1], g.y - o[1], 2 * o[1], 2 * o[1]);
      });
      scene(g, lit, people);

      // names of the objects
      var ty = g.y + s * (g.narrow ? 1.32 : 1.3) + 14, ts = g.narrow ? 10.5 : 12;
      [['lattice', g.lat], ['box', g.box], ['large box', g.big]].forEach(function (o) {
        fig.text(o[0], o[1] + (o[0] === 'lattice' ? 6 : 0), ty, { color: 'muted', size: ts, weight: 600, align: o[0] === 'lattice' ? 'left' : 'center' });
      });
      fig.text('cone', g.cone + 10, ty - s * 0.3, { color: 'muted', size: ts, weight: 600 });
      fig.text(g.narrow ? 'Nov.' : 'November', (g.lat + g.box) / 2, g.yn + (g.narrow ? 14 : -7), { color: 'muted', size: ts, weight: 600, align: 'center' });
      if (!g.narrow) fig.text('reference', g.big + s * 0.34 + 8, g.yn, { color: 'muted', size: ts, weight: 600, baseline: 'middle' });

      // not proved, and no lens: a gapped spectrum and a single merged box
      var rx = g.red, r1 = g.y - s * 1.0, r2 = g.y + s * (g.narrow ? 1.5 : 1.35), rd = { color: 'red', width: 2, dash: [5, 4] };
      fig.line(rx - 0.55 * s, r1 + 0.75 * s, rx + 0.55 * s, r1 + 0.75 * s, { color: 'red', width: 1.4, dash: [3, 3] });
      fig.circle(rx, r1 + 0.75 * s, g.narrow ? 3 : 5, { fill: 'stage', ring: 'red', ringWidth: 2 });
      fig.rect(rx - 0.55 * s, r1 - 0.75 * s, 1.1 * s, 0.8 * s, rd);
      fig.arrow(rx, r1 + 0.42 * s, rx, r1 + 0.1 * s, { color: 'red', width: 1.4, head: 5 });
      box(rx, r2 + 0.1 * s, s * 0.68, { color: 'red', width: 2, dash: [5, 4], alpha: 1, fillAlpha: 0 }, 0);
      fig.text('mass gap', rx, r1 + 0.75 * s + (g.narrow ? 15 : 22), { color: 'red', size: ts, weight: 600, align: 'center' });
      fig.text('one limit', rx, r2 + 0.78 * s + (g.narrow ? 12 : 18), { color: 'red', size: ts, weight: 600, align: 'center' });

      // the bundle A7 as a ring around the other lenses
      var L0 = LENS[6].x * fig.w, ringR = 0.81 * fig.w, hh = g.r + (g.narrow ? 5 : 9), la = 0.45 + 0.55 * Math.max(people, focus ? 1 : 0), on7 = focus === 'A7';
      ctx.beginPath(); ctx.roundRect(L0, g.yl - hh, ringR - L0, 2 * hh, hh);
      ctx.fillStyle = fig.color('teal', on7 ? 0.16 : 0.06); ctx.fill();
      fig.stroke({ color: 'teal', width: on7 ? 2.8 : 1.5, alpha: on7 ? 1 : 0.8 * la }); ctx.stroke();

      // the light that runs along the path to the chosen object
      var target = sel && g.target[sel];
      if (target && t < 1) {
        var x0 = g.lat, d1 = Math.abs(target[0] - x0), d2 = Math.abs(target[1] - g.y), far = Math.min(1, t * 1.7) * (d1 + d2);
        var px = x0 + Math.min(far, d1), py = g.y + Kit.clamp(far - d1, 0, d2) * (target[1] > g.y ? 1 : -1);
        fig.circle(px, py, 15, { fill: 'teal', alpha: 0.18 }); fig.circle(px, py, 9, { fill: 'teal', alpha: 0.3 }); fig.circle(px, py, 4.5, { fill: 'teal', ring: 'stage', ringWidth: 1.5 });
      }
      // the lenses
      g.lens.forEach(function (l) {
        var to = g.target[l.id], active = l.id === sel, hot = active || l.id === over, e = active && to ? Kit.ease.inOutCubic(Kit.clamp(1.6 * t - 0.6, 0, 1)) : 0;
        var al = hot ? 1 : focus ? 0.4 : Math.min(1, la + 0.4), x = l.x, y = l.y;
        if (to) {
          var ang = Math.atan2(to[1] - y, to[0] - x);
          fig.line(x + g.r * Math.cos(ang), y + g.r * Math.sin(ang), to[0], to[1], { color: 'teal', width: hot ? 1.8 : 1, dash: [2, 4], alpha: hot ? 0.9 : focus ? 0.2 : 0.9 * la });
        }
        if (e > 0) {
          fig.circle(x, y, g.r, { fill: 'stage', ring: 'teal', ringWidth: 1 });
          var cx = Kit.lerp(x, to[0], e), cy = Kit.lerp(y, to[1], e), rad = Kit.lerp(g.r, s * 0.98, e), z = 1 + 0.65 * e;
          ctx.save();
          ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 2 * Math.PI); ctx.fillStyle = fig.color('stage'); ctx.fill(); ctx.clip();
          ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
          scene(g, function () { return 1; }, people);
          ctx.restore();
          fig.circle(cx, cy, rad, { fill: 'teal', alpha: 0.07, ring: 'teal', ringWidth: 3.5 });
          var hx = Math.SQRT1_2 * rad;
          fig.line(cx + hx, cy + hx, cx + hx + s * 0.3, cy + hx + s * 0.3, { color: 'teal', width: 5 });
        } else {
          fig.circle(x, y, g.r, { fill: 'stage' });
          fig.circle(x, y, g.r, { fill: 'teal', alpha: hot ? 0.3 : 0.1 * la });
          fig.stroke({ color: 'teal', width: hot ? 3 : 2, alpha: al }); ctx.beginPath(); ctx.arc(x, y, g.r, 0, 2 * Math.PI); ctx.stroke();
        }
        fig.text(l.id, x, y + 0.5, { color: 'fg', size: g.narrow ? 10.5 : 12.5, weight: g.narrow ? 600 : 700, align: 'center', baseline: 'middle', alpha: al });
      });

      // the seals: what the kernel accepted, and when
      SEAL.forEach(function (q) {
        var x = q.x * fig.w, y = g.ys, r = g.narrow ? 11 : 17, mine = q.tag && (q.tag === focus || (q.tag === 'A7' && focus && focus !== 'A8'));
        var al = mine ? 1 : focus && q.tag ? 0.35 : 1 - 0.68 * people;
        ctx.beginPath();
        for (i = 0; i <= 48; i++) { var th = i * Math.PI / 24, rr = r * (1 + 0.09 * Math.cos(12 * th)); if (i) ctx.lineTo(x + rr * Math.cos(th), y + rr * Math.sin(th)); else ctx.moveTo(x + rr, y); }
        ctx.fillStyle = fig.color('teal', al); ctx.fill();
        fig.stroke({ color: 'stage', width: g.narrow ? 2 : 3 });
        ctx.beginPath(); ctx.moveTo(x - r * 0.42, y + r * 0.02); ctx.lineTo(x - r * 0.1, y + r * 0.34); ctx.lineTo(x + r * 0.44, y - r * 0.32); ctx.stroke();
        fig.text(q.day + (g.narrow ? '' : ' 2026'), x + r + 7, y - (q.tag ? (g.narrow ? 6 : 8) : 0), { color: 'fg', size: g.narrow ? 10.5 : 12, weight: 600, baseline: 'middle', alpha: al });
        if (q.tag) fig.text(q.tag, x + r + 7, y + (g.narrow ? 6 : 8), { color: 'teal', size: g.narrow ? 10.5 : 12, weight: 600, baseline: 'middle', alpha: al });
      });

      // the scope of the chosen lens
      fig.line(12, g.info, fig.w - 12, g.info, { color: 'grid', width: 1 });
      var it = null;
      LENS.forEach(function (l) { if (l.id === focus) it = l; });
      if (!it) fig.text('Choose a lens', fig.w / 2, g.info + 22, { color: 'muted', size: 12, align: 'center', baseline: 'middle' });
      else if (g.narrow) {
        fig.text(it.id + '  ' + it.name, fig.w / 2, g.info + 13, { color: 'teal', size: 11.5, weight: 600, align: 'center', baseline: 'middle' });
        fig.text(it.say, fig.w / 2, g.info + 30, { color: 'fg', size: 11.5, align: 'center', baseline: 'middle' });
      } else {
        var head = it.id + '  ' + it.name, w1 = fig.measure(head, 12.5, 600), w2 = fig.measure(it.say, 12.5, 500), xx = (fig.w - w1 - w2 - 20) / 2;
        fig.text(head, xx, g.info + 21, { color: 'teal', size: 12.5, weight: 600, baseline: 'middle' });
        fig.text(it.say, xx + w1 + 20, g.info + 21, { color: 'fg', size: 12.5, baseline: 'middle' });
      }
    };
  }
});
