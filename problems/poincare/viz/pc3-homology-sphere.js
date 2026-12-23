/* A solid dodecahedron with opposite faces glued after a twist of 1, 3, or 5 tenths of a turn. The corner and edge
   classes are computed from the gluing and checked against the known cell counts. */
Kit.register('pc3-homology-sphere', {
  tex: {
    P3: 'P^3', RP3: '\\mathbb{RP}^3', H0: 'H_1 = 0', H5: 'H_1 = (\\mathbb{Z}/5)^3', H2: 'H_1 = \\mathbb{Z}/2',
    p120: '|\\pi_1| = 120', pinf: '|\\pi_1| = \\infty', p2: '|\\pi_1| = 2'
  },
  init: function (fig) {
    var TAU = 2 * Math.PI, PHI = (1 + Math.sqrt(5)) / 2;
    /* ---- Camera: azimuth and elevation in degrees. The handle sits off the stage; its x and y are the angles, so
       the arrow keys turn the view and Reset restores it. pane() makes a stage region whose drag turns the view. ---- */
    var RAD = Math.PI / 180, cam = new Float64Array(9);
    var orbit = fig.drag({
      plane: { X: function () { return -999; }, Y: function () { return -999; }, toWorld: function (x, y) { return [x, y]; }, v: { x0: 0, x1: 400, y0: 0, y1: 300 }, box: { w: 1, h: 1 } },
      x: 24, y: 25, constrain: function (x, y) { return [x, Kit.clamp(y, -60, 60)]; }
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
    var play = fig.player({ label: 'Glue', duration: 5, autoplay: false, value: 0.3, reduced: 0.3 });
    var twist = fig.select({ label: 'Twist', options: [['1', '1/10 turn'], ['3', '3/10 turn'], ['5', '5/10 turn']], value: '1' });
    var pairAt = fig.slider({ label: 'Face pair', min: 1, max: 6, step: 1, value: 1 });
    var edgeAt = fig.slider({ label: 'Edge class', min: 1, max: 10, step: 1, value: 1 });
    function wide() { return fig.w >= 640; }
    var V3 = pane(function (w, h) { return wide() ? [0, 0, 0.68 * w, h] : [0.1 * w, 0, 0.9 * w, 0.7 * h]; });

    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function turn(v, n, t) {                    // rotate v about the unit vector n
      var c = Math.cos(t), s = Math.sin(t), k = dot(v, n) * (1 - c), x = cross(n, v);
      return [0, 1, 2].map(function (i) { return v[i] * c + x[i] * s + n[i] * k; });
    }
    /* Corners and face normals, tipped so that one face pair is horizontal. */
    var P = [], NRM = [], tip = Math.atan(PHI), l = Math.sqrt(1 + PHI * PHI);
    [1, -1].forEach(function (a) {
      [1, -1].forEach(function (b) {
        [1, -1].forEach(function (c) { P.push([a, b, c]); });
        P.push([0, a / PHI, b * PHI], [a / PHI, b * PHI, 0], [b * PHI, 0, a / PHI]);
      });
    });
    [[0, PHI, 1], [0, -PHI, 1], [1, 0, PHI], [-1, 0, PHI], [PHI, 1, 0], [PHI, -1, 0]].forEach(function (n) { NRM.push(n, n.map(function (x) { return -x; })); });
    P = P.map(function (p) { return turn(p, [1, 0, 0], tip).map(function (x) { return x / Math.sqrt(3); }); });
    NRM = NRM.map(function (n) { return turn(n, [1, 0, 0], tip).map(function (x) { return x / l; }); });
    var DEEP = Math.max.apply(null, P.map(function (p) { return dot(p, NRM[0]); }));
    /* Face f is glued to face f ^ 1. Corners run counterclockwise seen from outside. */
    var FACES = NRM.map(function (n) {
      var on = [];
      P.forEach(function (p, i) { if (dot(p, n) > DEEP - 1e-6) on.push(i); });
      var a = P[on[0]], u = a.map(function (x, i) { return x - DEEP * n[i]; }), v = cross(n, u);
      return on.sort(function (i, j) { return angle(P[i], u, v) - angle(P[j], u, v); });
    });
    function angle(p, u, v) { var t = Math.atan2(dot(p, v), dot(p, u)); return t < -1e-6 ? t + TAU : t; }
    var EDGES = [], edgeId = {};
    FACES.forEach(function (F, f) {
      F.forEach(function (a, i) {
        var b = F[(i + 1) % 5], key = Math.min(a, b) + '_' + Math.max(a, b);
        if (edgeId[key] == null) { edgeId[key] = EDGES.length; EDGES.push([a, b, f, -1]); } else EDGES[edgeId[key]][3] = f;
      });
    });
    var KNOWN = {
      1: { V: 5, E: 10, each: 3, name: 'P3', H: 'H0', pi: 'p120', geo: 'spherical' },
      3: { V: 1, E: 6, each: 5, name: null, H: 'H5', pi: 'pinf', geo: 'hyperbolic' },
      5: { V: 10, E: 15, each: 2, name: 'RP3', H: 'H2', pi: 'p2', geo: 'spherical' }
    };
    function glue(k) {
      var to = NRM.map(function (n, f) {        // corner of face f -> corner of the opposite face
        var m = {};
        FACES[f].forEach(function (i) {
          var q = turn(P[i], n, TAU * k / 10).map(function (x, c) { return x - 2 * DEEP * n[c]; });
          m[i] = FACES[f ^ 1].find(function (j) { return Math.hypot(P[j][0] - q[0], P[j][1] - q[1], P[j][2] - q[2]) < 1e-6; });
          if (m[i] == null) throw new Error('the twist does not carry corners to corners');
        });
        return m;
      });
      var classOf = [], classes = [];
      EDGES.forEach(function (e, i) {
        if (classOf[i] != null) return;
        var list = [], queue = [[e[0], e[1]]];
        while (queue.length) {
          var d = queue.pop(), id = edgeId[Math.min(d[0], d[1]) + '_' + Math.max(d[0], d[1])];
          if (classOf[id] != null) continue;
          classOf[id] = classes.length; list.push(d);
          [EDGES[id][2], EDGES[id][3]].forEach(function (f) { queue.push([to[f][d[0]], to[f][d[1]]]); });
        }
        classes.push(list);
      });
      var root = P.map(function (p, i) { return i; }), V = 0;
      function find(i) { while (root[i] !== i) i = root[i]; return i; }
      to.forEach(function (m) { for (var i in m) root[find(Number(i))] = find(m[i]); });
      root.forEach(function (r, i) { if (r === i) V++; });
      var want = KNOWN[k];
      if (V !== want.V || classes.length !== want.E || classes.some(function (c) { return c.length !== want.each; })) throw new Error('unexpected cell counts for twist ' + k);
      return { to: to, classOf: classOf, classes: classes };
    }
    var GLUED = { 1: glue(1), 3: glue(3), 5: glue(5) };

    var sx = new Float64Array(20), sy = new Float64Array(20);
    fig.probe({ plane: V3, crosshair: false, marker: false, pick: function (x, y) {
      var px = V3.X(x), py = V3.Y(y), best = 18, hit = -1;
      EDGES.forEach(function (e, i) {
        var ax = sx[e[0]], ay = sy[e[0]], dx = sx[e[1]] - ax, dy = sy[e[1]] - ay, t = Kit.clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1);
        var d = Math.hypot(ax + t * dx - px, ay + t * dy - py) + (facing(e[2]) || facing(e[3]) ? 0 : 8);
        if (d < best) { best = d; hit = i; }
      });
      if (hit >= 0) edgeAt.set(GLUED[twist.value].classOf[hit] + 1);
    } });
    function facing(f) { var n = NRM[f]; return near(n[0], n[1], n[2]) > 0; }

    return function draw() {
      aim();
      var w = fig.w, h = fig.h, ctx = fig.ctx, big = wide(), k = Number(twist.value), G = GLUED[k], info = KNOWN[k];
      edgeAt.setRange(1, info.E);
      var cx = big ? 0.35 * w : w / 2, cy = big ? 0.53 * h : 0.38 * h, s = big ? Math.min(0.27 * w, 0.37 * h) : Math.min(0.36 * w, 0.265 * h);
      var top = 2 * (pairAt.value - 1), n = NRM[top], p = play.value, ease = Kit.ease.inOutCubic;
      var lift = ease(Kit.clamp(p / 0.2, 0, 1)), spin = ease(Kit.clamp((p - 0.2) / 0.3, 0, 1)), go = ease(Kit.clamp((p - 0.5) / 0.5, 0, 1));
      var off = 0.42 * lift * (1 - go) - 2 * DEEP * go, ang = TAU * k / 10 * spin, i;
      function X(q) { return cx + s * right(q[0], q[1], q[2]); }
      function Y(q) { return cy - s * up(q[0], q[1], q[2]); }
      function moved(q) { return turn(q, n, ang).map(function (x, c) { return x + off * n[c]; }); }
      function outline(pts) { ctx.beginPath(); pts.forEach(function (q, j) { if (j) ctx.lineTo(X(q), Y(q)); else ctx.moveTo(X(q), Y(q)); }); ctx.closePath(); }
      for (i = 0; i < 20; i++) { sx[i] = X(P[i]); sy[i] = Y(P[i]); }

      /* An edge of the solid; the chosen class is thick and carries its direction. */
      var chosen = G.classes[edgeAt.value - 1];
      function edges(front) {
        ctx.setLineDash([]); ctx.beginPath();
        EDGES.forEach(function (e) { if ((facing(e[2]) || facing(e[3])) === front) { ctx.moveTo(sx[e[0]], sy[e[0]]); ctx.lineTo(sx[e[1]], sy[e[1]]); } });
        ctx.lineWidth = front ? 1.8 : 1.3; ctx.strokeStyle = fig.color('blue', front ? 1 : 0.35); ctx.stroke();
        chosen.forEach(function (d) {
          var e = EDGES[edgeId[Math.min(d[0], d[1]) + '_' + Math.max(d[0], d[1])]];
          if ((facing(e[2]) || facing(e[3])) !== front) return;
          var x0 = sx[d[0]], y0 = sy[d[0]], x1 = sx[d[1]], y1 = sy[d[1]], a = front ? 1 : 0.4;
          if (front) fig.line(x0, y0, x1, y1, { color: 'stage', width: 8 });
          fig.line(x0, y0, x1, y1, { color: 'fg', width: 4, alpha: a });
          var len = Math.hypot(x1 - x0, y1 - y0), t = 0.5 + 8 / Math.max(len, 24);
          fig.arrow(x0 + (t - 0.05) * (x1 - x0), y0 + (t - 0.05) * (y1 - y0), x0 + t * (x1 - x0), y0 + t * (y1 - y0), { color: 'fg', width: 4, head: 15, alpha: a });
        });
      }
      /* A marked face: its arrow runs from the center to the corner that the gluing matches. */
      function marked(pts, mid, tipAt, name) {
        outline(pts);
        ctx.fillStyle = fig.color(name, 0.5); ctx.fill();
        ctx.lineWidth = 2.6; ctx.strokeStyle = fig.color(name); ctx.stroke();
        var q = mid.map(function (x, c) { return x + 0.86 * (tipAt[c] - x); });
        fig.arrow(X(mid), Y(mid), X(q), Y(q), { color: 'stage', width: 6, head: 16 });
        fig.arrow(X(mid), Y(mid), X(q), Y(q), { color: name, width: 3, head: 12 });
        fig.circle(X(mid), Y(mid), 3.5, { fill: name });
      }
      function gold() {
        var c = FACES[top], mid = n.map(function (x) { return x * (DEEP + off); });
        marked(c.map(function (j) { return moved(P[j]); }), mid, moved(P[c[0]]), 'gold');
      }
      function teal() {
        marked(FACES[top ^ 1].map(function (j) { return P[j]; }), n.map(function (x) { return -x * DEEP; }), P[G.to[top][FACES[top][0]]], 'teal');
      }
      function shell(front) {
        FACES.forEach(function (F, f) {
          if (f >> 1 === top >> 1 || facing(f) !== front) return;
          var m = NRM[f], lit = -0.5 * right(m[0], m[1], m[2]) + 0.62 * up(m[0], m[1], m[2]) + 0.6 * near(m[0], m[1], m[2]);
          outline(F.map(function (j) { return P[j]; }));
          ctx.fillStyle = fig.color('blue', front ? 0.13 + 0.13 * Math.max(0, 1 - lit) : 0.07); ctx.fill();
        });
      }
      /* Back to front: the shell is convex, and the gold face is outside it only while it is lifted. */
      var goldFront = facing(top), outside = off > 0;
      if (!goldFront && outside) gold();
      shell(false);
      if (goldFront) teal();
      edges(false);
      if (!outside) gold();
      if (p > 0) {
        outline(FACES[top].map(function (j) { return P[j]; }));
        ctx.setLineDash([4, 5]); ctx.lineWidth = 1.4; ctx.strokeStyle = fig.color('muted', 0.9); ctx.stroke(); ctx.setLineDash([]);
      }
      shell(true);
      if (!goldFront) teal();
      edges(true);
      if (goldFront && outside) gold();

      // the quotient: its name, cell counts, and invariants
      var x = big ? 0.71 * w : 0.06 * w, y = big ? h / 2 - 108 : 0.77 * h, counts = [[info.V, info.V === 1 ? 'corner' : 'corners'], [info.E, 'edges'], [6, 'faces'], [1, 'solid']];
      if (info.name) fig.label(info.name, x, y, { anchor: 'w', color: 'blue', size: big ? 24 : 18 });
      else fig.text('Seifert-Weber', x, y, { color: 'blue', size: 13, weight: 600, baseline: 'middle' });
      counts.forEach(function (c, j) {
        var qx = big ? x + 16 : x + 8 + (j % 2) * 72, qy = big ? y + 38 + 22 * j : y + 25 + 20 * (j >> 1);
        fig.text(String(c[0]), qx, qy, { color: 'fg', size: 13, weight: 600, align: 'right', baseline: 'middle' });
        fig.text(c[1], qx + 7, qy, { color: 'muted', size: 12, baseline: 'middle' });
      });
      var x2 = big ? x : 0.55 * w, y2 = big ? y + 140 : y;
      fig.label(info.H, x2, y2, { anchor: 'w', color: info.H === 'H0' ? 'teal' : 'fg', size: 15 });
      fig.label(info.pi, x2, y2 + (big ? 32 : 25), { anchor: 'w', color: 'fg', size: 15 });
      fig.text(info.geo, x2, y2 + (big ? 62 : 47), { color: info.geo === 'spherical' ? 'teal' : 'red', size: 13, weight: 600, baseline: 'middle' });
    };
  }
});
