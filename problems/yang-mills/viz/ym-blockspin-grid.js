/* One scale at a time. Three periodic lattices (27, 9, 3 sites a side) carry unit quaternions on their edges: a long
   wave plus seeded short noise. A coarse edge is the normalized mean of nine paths, each carried to the block center,
   crossed three edges, and carried back. This is a visual stand-in and not Balaban's averaging. The frame at a site
   shows the edge that leaves it in direction 1: its rotation per fine edge, enlarged by GAIN so that it can be seen.
   A tile is brighter where that rotation is more positive about the vertical axis. */
Kit.register('ym-blockspin-grid', {
  tex: { a: 'a', b: '3a', c: '9a' },
  init: function (fig) {
    var SIZES = [27, 9, 3], GAIN = 8, fields = [], shown = [], seed = 20261030;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    function qexp(v) { var t = Math.hypot(v[0], v[1], v[2]), s = t < 1e-9 ? 1 : Math.sin(t) / t; return [Math.cos(t), v[0] * s, v[1] * s, v[2] * s]; }
    function qlog(q) { var n = Math.hypot(q[1], q[2], q[3]), t = Math.atan2(n, q[0]), s = n < 1e-9 ? 1 : t / n; return [q[1] * s, q[2] * s, q[3] * s]; }
    function mul(p, q) {
      return [p[0] * q[0] - p[1] * q[1] - p[2] * q[2] - p[3] * q[3], p[0] * q[1] + p[1] * q[0] + p[2] * q[3] - p[3] * q[2],
        p[0] * q[2] - p[1] * q[3] + p[2] * q[0] + p[3] * q[1], p[0] * q[3] + p[1] * q[2] - p[2] * q[1] + p[3] * q[0]];
    }
    function inv(q) { return [q[0], -q[1], -q[2], -q[3]]; }
    (function fine() {
      var n = 27, f = [[], []], w = 2 * Math.PI / n;
      for (var d = 0; d < 2; d++) for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
        var c = Math.sin(w * (i + 0.5) + 0.4) + 0.8 * Math.cos(w * (j + 0.5) - 0.7);
        f[d].push(qexp([0.24 * (rnd() - 0.5), 0.24 * (rnd() - 0.5), 0.075 * c * (d ? 0.6 : 1) + 0.42 * (rnd() - 0.5)]));
      }
      fields.push(f);
    })();
    function edge(f, n, d, i, j) { return f[d][((j + n) % n) * n + (i + n) % n]; }
    /* Transport from the block center (ci, cj) to the site at offset (di, dj): first along 1, then along 2. */
    function carry(f, n, ci, cj, di, dj) {
      var q = [1, 0, 0, 0];
      if (di > 0) q = edge(f, n, 0, ci, cj); else if (di < 0) q = inv(edge(f, n, 0, ci - 1, cj));
      if (dj > 0) q = mul(q, edge(f, n, 1, ci + di, cj)); else if (dj < 0) q = mul(q, inv(edge(f, n, 1, ci + di, cj - 1)));
      return q;
    }
    function coarsen(f, n) {
      var m = n / 3, out = [[], []];
      for (var d = 0; d < 2; d++) for (var J = 0; J < m; J++) for (var I = 0; I < m; I++) {
        var ci = 3 * I + 1, cj = 3 * J + 1, s = [0, 0, 0, 0], ei = d ? 0 : 1, ej = d ? 1 : 0, k;
        for (var dj = -1; dj <= 1; dj++) for (var di = -1; di <= 1; di++) {
          var q = carry(f, n, ci, cj, di, dj);
          for (k = 0; k < 3; k++) q = mul(q, edge(f, n, d, ci + di + k * ei, cj + dj + k * ej));
          q = mul(q, inv(carry(f, n, ci + 3 * ei, cj + 3 * ej, di, dj)));
          for (k = 0; k < 4; k++) s[k] += q[k] / 9;
        }
        var r = Math.hypot(s[0], s[1], s[2], s[3]);
        if (r < 0.3) console.error('ym-blockspin-grid: block mean of norm ' + r);
        for (k = 0; k < 4; k++) s[k] /= r;
        if (Math.abs(Math.hypot(s[0], s[1], s[2], s[3]) - 1) > 1e-12) console.error('ym-blockspin-grid: average off the group');
        out[d].push(s);
      }
      return out;
    }
    fields.push(coarsen(fields[0], 27));
    fields.push(coarsen(fields[1], 9));
    // what is drawn: the logarithm per fine edge, enlarged
    fields.forEach(function (f, k) {
      var n = SIZES[k], A = new Float64Array(3 * n * n), g = GAIN / Math.pow(3, k);
      for (var i = 0; i < n * n; i++) { var v = qlog(f[0][i]); for (var c = 0; c < 3; c++) A[3 * i + c] = v[c] * g; }
      shown.push(A);
    });

    /* Play performs one step: the player stops at the next whole number. */
    var P = fig.player({ label: 'Steps', min: 0, max: 2, duration: 3.6, value: 0, autoplay: true, reduced: 0.5,
      format: function (v) { return 'k = ' + v.toFixed(1); } });
    var stop = -1;
    var sel = { i: 13, j: 16 };                      // a fine site; its block and its parents follow from it
    var stage = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 });
    var cam = { S: 1, ox: 0, oy: 0, dx: 0, H: 0.4 };
    var AZ = 35 * Math.PI / 180, EL = 25 * Math.PI / 180;
    var ca = Math.cos(AZ), sa = Math.sin(AZ), se = Math.sin(EL), ce = Math.cos(EL);
    function sx(x, y, k) { return cam.ox + cam.S * ((x - 0.5) * ca - (y - 0.5) * sa + k * cam.dx); }
    function sy(x, y, k, z) { return cam.oy + cam.S * (((x - 0.5) * sa + (y - 0.5) * ca) * se - (k * cam.H + (z || 0)) * ce); }
    fig.probe({ plane: stage, crosshair: false, marker: false, pick: function (wx, wy) {
      var px = stage.X(wx), py = stage.Y(wy);
      for (var k = 2; k >= 0; k--) {
        if (k > Math.ceil(P.mapped + 1e-6)) continue;
        var u = (px - cam.ox) / cam.S - k * cam.dx, v = ((py - cam.oy) / cam.S + k * cam.H * ce) / se;
        var x = u * ca + v * sa + 0.5, y = -u * sa + v * ca + 0.5;
        if (x < 0 || x >= 1 || y < 0 || y >= 1) continue;
        var n = SIZES[k], w = Math.pow(3, k), h = (w - 1) / 2;
        sel.i = Math.floor(x * n) * w + h; sel.j = Math.floor(y * n) * w + h;
        return;
      }
    } });
    fig.onReset = function () { sel.i = 13; sel.j = 16; stop = -1; };

    var LV = 9, tile = [], arm = [0, 0, 0];
    for (var q = 0; q < LV; q++) tile.push([]);
    /* The frame arm e1 or e2 turned by the rotation vector v (Rodrigues), written into arm. */
    function turn(vx, vy, vz, second) {
      var t = Math.hypot(vx, vy, vz), c = Math.cos(t), s = t < 1e-9 ? 1 : Math.sin(t) / t, o = t < 1e-9 ? 0.5 : (1 - c) / (t * t);
      if (second) { arm[0] = -s * vz + o * vx * vy; arm[1] = c + o * vy * vy; arm[2] = s * vx + o * vy * vz; }
      else { arm[0] = c + o * vx * vx; arm[1] = s * vz + o * vx * vy; arm[2] = -s * vy + o * vx * vz; }
    }
    function quad(ctx, x0, y0, x1, y1, k) {
      ctx.moveTo(sx(x0, y0, k), sy(x0, y0, k)); ctx.lineTo(sx(x1, y0, k), sy(x1, y0, k));
      ctx.lineTo(sx(x1, y1, k), sy(x1, y1, k)); ctx.lineTo(sx(x0, y1, k), sy(x0, y1, k)); ctx.closePath();
    }
    /* Sheet k: bright in [0, 1] is its light, avg how far its frames have swung to their block's average. */
    function sheet(k, bright, avg) {
      var ctx = fig.ctx, n = SIZES[k], A = shown[k], B = k < 2 ? shown[k + 1] : null, i, j, c, h = 1 / n, L = 0.44 * h;
      var arm1, arm2, arm3;
      ctx.setLineDash([]);
      ctx.beginPath(); quad(ctx, 0, 0, 1, 1, k);
      ctx.fillStyle = fig.color('stage', 0.86); ctx.fill();
      if (bright > 0) {
        for (c = 0; c < LV; c++) tile[c].length = 0;
        arm1 = new Path2D(); arm2 = new Path2D(); arm3 = new Path2D();
        for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
          var a = 3 * (j * n + i), vx = A[a], vy = A[a + 1], vz = A[a + 2];
          if (B && avg > 0) {
            var b = 3 * (Math.floor(j / 3) * n / 3 + Math.floor(i / 3));
            vx += (B[b] - vx) * avg; vy += (B[b + 1] - vy) * avg; vz += (B[b + 2] - vz) * avg;
          }
          tile[Kit.clamp(Math.floor((0.5 + 0.42 * vz) * LV), 0, LV - 1)].push(i, j);
          var x = (i + 0.5) * h, y = (j + 0.5) * h, X = sx(x, y, k), Y = sy(x, y, k);
          turn(vx, vy, vz, false);
          var fx = arm[0], fy = arm[1], fz = arm[2];
          var x1 = sx(x + L * fx, y + L * fy, k), y1 = sy(x + L * fx, y + L * fy, k, L * fz);
          arm1.moveTo(k ? X : 2 * X - x1, k ? Y : 2 * Y - y1); arm1.lineTo(x1, y1);
          if (k) {
            turn(vx, vy, vz, true);
            var ex = arm[0], ey = arm[1], ez = arm[2];
            arm2.moveTo(X, Y); arm2.lineTo(sx(x + L * ex, y + L * ey, k), sy(x + L * ex, y + L * ey, k, L * ez));
            var zx = fy * ez - fz * ey, zy = fz * ex - fx * ez, zz = fx * ey - fy * ex;
            arm3.moveTo(X, Y); arm3.lineTo(sx(x + L * zx, y + L * zy, k), sy(x + L * zx, y + L * zy, k, L * zz));
          }
        }
        for (c = 0; c < LV; c++) {
          var t = tile[c];
          if (!t.length) continue;
          ctx.beginPath();
          for (i = 0; i < t.length; i += 2) quad(ctx, t[i] * h, t[i + 1] * h, (t[i] + 1) * h, (t[i + 1] + 1) * h, k);
          ctx.fillStyle = fig.color('gold', (0.02 + 0.5 * c / (LV - 1)) * (0.25 + 0.75 * bright));
          ctx.fill();
        }
      }
      ctx.beginPath();
      for (i = 0; i <= n; i++) {
        ctx.moveTo(sx(i * h, 0, k), sy(i * h, 0, k)); ctx.lineTo(sx(i * h, 1, k), sy(i * h, 1, k));
        ctx.moveTo(sx(0, i * h, k), sy(0, i * h, k)); ctx.lineTo(sx(1, i * h, k), sy(1, i * h, k));
      }
      ctx.lineWidth = k ? 0.9 : 0.6; ctx.strokeStyle = fig.color('muted', k ? 0.34 : 0.22); ctx.stroke();
      if (bright > 0) {
        var al = 0.3 + 0.7 * bright;
        ctx.lineCap = 'round';
        if (k) {
          ctx.lineWidth = k === 2 ? 2 : 1.25; ctx.strokeStyle = fig.color('gold', 0.55 * al); ctx.stroke(arm2);
          ctx.strokeStyle = fig.color('gold', 0.35 * al); ctx.stroke(arm3);
        }
        ctx.lineWidth = k === 2 ? 3.4 : k === 1 ? 2.2 : Math.max(1, cam.S / 270); ctx.strokeStyle = fig.color('gold', al); ctx.stroke(arm1);
        ctx.lineCap = 'butt';
      }
      ctx.beginPath(); quad(ctx, 0, 0, 1, 1, k);
      ctx.lineWidth = 1.25; ctx.strokeStyle = fig.color('muted', 0.4 + 0.5 * bright); ctx.stroke();
    }
    /* The frustum from the chosen 3 by 3 block on sheet k to its site on sheet k + 1, grown by g. */
    function frustum(k, g, al) {
      if (g <= 0) return;
      var ctx = fig.ctx, n = SIZES[k + 1], w = Math.pow(3, k + 1), I = Math.floor(sel.i / w), J = Math.floor(sel.j / w), h = 1 / n;
      var cx = (I + 0.5) * h, cy = (J + 0.5) * h, half = 0.5 * h, top = 0.12 * h, c = [[-1, -1], [1, -1], [1, 1], [-1, 1]], base = [], tip = [], i;
      for (i = 0; i < 4; i++) {
        var bx = cx + c[i][0] * half, by = cy + c[i][1] * half, tx = cx + c[i][0] * top, ty = cy + c[i][1] * top;
        base.push([sx(bx, by, k), sy(bx, by, k)]);
        tip.push([base[i][0] + (sx(tx, ty, k + 1) - base[i][0]) * g, base[i][1] + (sy(tx, ty, k + 1) - base[i][1]) * g]);
      }
      for (i = 0; i < 4; i++) {
        var j = (i + 1) % 4;
        ctx.beginPath(); ctx.moveTo(base[i][0], base[i][1]); ctx.lineTo(base[j][0], base[j][1]); ctx.lineTo(tip[j][0], tip[j][1]); ctx.lineTo(tip[i][0], tip[i][1]); ctx.closePath();
        ctx.fillStyle = fig.color('violet', 0.1 * al); ctx.fill();
        fig.line(base[i][0], base[i][1], tip[i][0], tip[i][1], { color: 'violet', width: 1.25, alpha: 0.75 * al });
        fig.line(base[i][0], base[i][1], base[j][0], base[j][1], { color: 'violet', width: 2, alpha: al });
        fig.line(tip[i][0], tip[i][1], tip[j][0], tip[j][1], { color: 'violet', width: 1.5, alpha: al });
      }
    }

    return function draw() {
      var s = P.mapped;
      if (P.playing) {
        if (stop < 0) stop = Math.min(2, Math.floor(s + 1e-6) + 1);
        if (s >= stop - 1e-9) { s = stop; P.pause(); P.set(stop / 2); stop = -1; }
      } else stop = -1;
      var phone = fig.w < 640;
      cam.dx = phone ? 0.13 : 0.44; cam.H = phone ? 0.43 : 0.4;
      var W = ca + sa + 2 * cam.dx, V = (ca + sa) * se + 2 * cam.H * ce;
      cam.S = Math.min((fig.w - (phone ? 44 : 70)) / W, (fig.h - 26) / V);
      cam.ox = fig.w / 2 - cam.dx * cam.S - (phone ? 10 : 16); cam.oy = fig.h - 12 - (ca + sa) / 2 * se * cam.S;
      for (var k = 0; k < 3; k++) {
        var t = Kit.clamp(s - k, 0, 1), born = k ? Kit.clamp((s - k + 1 - 0.55) / 0.45, 0, 1) : 1;
        var left = Kit.clamp((s - k - 0.6) / 0.4, 0, 1);          // the light passes to the next sheet late in the step
        sheet(k, born * (1 - 0.72 * left), Kit.ease.inOutCubic(Kit.clamp(t / 0.7, 0, 1)));
        if (k && born > 0) {                              // the site the block below became
          var w = Math.pow(3, k), h = 1 / SIZES[k], I = Math.floor(sel.i / w), J = Math.floor(sel.j / w), ctx = fig.ctx;
          ctx.beginPath(); quad(ctx, I * h, J * h, (I + 1) * h, (J + 1) * h, k);
          ctx.fillStyle = fig.color('violet', 0.16 * born); ctx.fill();
          ctx.lineWidth = 2; ctx.strokeStyle = fig.color('violet', born); ctx.stroke();
        }
        if (k < 2) frustum(k, Kit.ease.smooth(Kit.clamp((t - 0.15) / 0.5, 0, 1)), s > k + 1.4 ? 0.5 : 1);
        fig.label(['a', 'b', 'c'][k], sx(1, 0, k), sy(1, 0, k), { anchor: 'w', dx: 8, size: phone ? 12 : 14, color: born > 0 && left < 1 ? 'fg' : 'muted', alpha: k && born === 0 ? 0.45 : 1 });
      }
    };
  }
});
