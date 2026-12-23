/* Model, heights not to scale. Ceiling terms (blue) and floor terms (gold) in two towers that stand on one red sliver, the
   prime error. Twin slabs meet in the middle, brighten, and vanish, and the towers drop. The zoom magnifies the whole
   scene about its base, so the towers leave the stage and the sliver fills it. */
Kit.register('rh2-cancel-ledger', {
  tex: { u0: '\\hmain', u1: '\\text{gains}', u2: 'a\\,c_1', u3: '\\text{excess}', v0: '\\hmain', v1: '\\text{gains}', v2: 'a\\,c_1', v3: 'a\\log\\mathsf N', rem: 'R_q(x)' },
  init: function (fig) {
    var HT = [4.4, 2, 1.3, 2.7], TOT = 10.4, S = fig.plane({ x: [0, 1], y: [0, 1], pad: 0 }), i;
    var play = fig.player({ label: 'Cancel', duration: 8, autoplay: true, value: 0, reduced: 0.62, format: function (u) { return Math.min(4, Math.floor(u * 4 + 1e-6)) + ' of 4'; } });
    var zoom = fig.slider({ label: 'Zoom', min: 1, max: 40, scale: 'log', value: 1, format: function (v) { return Kit.fmt.sig(v) + '×'; } });
    var zf = fig.follow(0, { tau: 0.15 }), man = [], off = [], hold = null;
    for (i = 0; i < 4; i++) man.push(fig.tween(0));
    fig.onReset = function () { for (var k = 0; k < 4; k++) man[k].set(0); };
    // a rough edge for the sliver: (psi(x) - x)/sqrt(x) at 2 <= x <= 200
    var edge = [], M = Kit.math;
    for (i = 0; i <= 260; i++) { var x = 2 + 198 * i / 260; edge.push((M.psi(x) - x) / Math.sqrt(x)); }

    function handle(k, side) {
      var d = fig.drag({ plane: S, x: 0, y: 0, r: 5, color: side < 0 ? 'blue' : 'gold',
        onStart: function (x, y) { if (play.playing) play.pause(); hold = d; back.set(1); d.hx = x; d.hy = y; },
        constrain: function (x, y) {
          if (!fig.activeDrag) { man[k].to(1, 1100, 'inOutSine'); return [d.x, d.y]; }
          return [x, y];
        },
        onEnd: function (x, y) {
          var t = twin[k * 2 + (side < 0 ? 1 : 0)];
          if (t && Math.abs(x - t.x) < 0.75 * t.w && Math.abs(y - t.y) < Math.max(18, 0.75 * t.h)) { hold = null; man[k].set(0.2); man[k].to(1, 800, 'inOutSine'); }
          else { d.ox = x - d.hx; d.oy = y - d.hy; back.to(0, 420, 'outCubic'); }
        } });
      d.k = k; d.side = side; d.ox = 0; d.oy = 0;
      return d;
    }
    var back = fig.tween(0), twin = [];
    for (i = 0; i < 4; i++) { off.push(handle(i, -1)); off.push(handle(i, 1)); }

    function block(x, y, w, h, color, alpha, glow) {                      // x is the center, y the top of the front face
      var ctx = fig.ctx, dx = 0.12 * w, dy = -0.07 * w, l = x - w / 2, r = x + w / 2;
      if (y > fig.h + 10 || y + h < -30) return;
      ctx.beginPath(); ctx.moveTo(l, y); ctx.lineTo(l + dx, y + dy); ctx.lineTo(r + dx, y + dy); ctx.lineTo(r + dx, y + h + dy); ctx.lineTo(r, y + h); ctx.lineTo(l, y + h); ctx.closePath();
      if (glow > 0) { fig.stroke({ color: color, width: 26, alpha: 0.14 * glow * alpha }); ctx.stroke(); fig.stroke({ color: color, width: 12, alpha: 0.22 * glow * alpha }); ctx.stroke(); }
      ctx.fillStyle = fig.color('stage', alpha); ctx.fill();
      ctx.fillStyle = fig.color(color, alpha * (0.2 + 0.6 * glow)); ctx.fill();
      ctx.beginPath(); ctx.moveTo(l, y); ctx.lineTo(l + dx, y + dy); ctx.lineTo(r + dx, y + dy); ctx.lineTo(r, y); ctx.closePath(); ctx.fillStyle = fig.color(color, alpha * 0.4); ctx.fill();
      fig.rect(l, y, w, h, { color: color, width: 1.8, alpha: alpha });
      ctx.beginPath(); ctx.moveTo(l, y); ctx.lineTo(l + dx, y + dy); ctx.lineTo(r + dx, y + dy); ctx.lineTo(r, y); ctx.moveTo(r + dx, y + dy); ctx.lineTo(r + dx, y + h + dy); ctx.lineTo(r, y + h);
      fig.stroke({ color: color, width: 1.2, alpha: 0.7 * alpha }); ctx.stroke();
    }

    return function draw() {
      var ctx = fig.ctx, w = fig.w, h = fig.h, narrow = w < 560, k, s;
      S.view.x1 = w; S.view.y0 = h; S.view.y1 = 0; S.update();
      var z = Math.exp(zf.to(Math.log(zoom.value)).value), cx = 0.5 * w, sw = Math.min(0.26 * w, 250), gap = Math.min(0.2 * w, 230), base = 0.94 * h;
      var unit = 0.84 * h / TOT * z, thin = 4.5 * (h / 500) * z, y = base - thin;

      // the ground and the red sliver, whose height is the prime error
      var half = sw + gap / 2 + 22;
      fig.line(cx - half - 14, base, cx + half + 14, base, { color: 'muted', width: 1.5 });
      ctx.beginPath(); ctx.moveTo(cx - half, base);
      for (k = 0; k <= 260; k++) ctx.lineTo(cx - half + 2 * half * k / 260, y + 0.62 * thin * Math.min(1, (z - 1) / 5) * (0.45 - 0.55 * edge[k]));
      ctx.lineTo(cx + half, base); ctx.closePath();
      fig.stroke({ color: 'red', width: 12, alpha: 0.12 }); ctx.stroke();
      ctx.fillStyle = fig.color('red', Kit.lerp(0.95, 0.28, Math.min(1, (z - 1) / 8))); ctx.fill(); fig.stroke({ color: 'red', width: 2 }); ctx.stroke();

      // positions: slab k stands on the slabs below it that are still there
      var fs = narrow ? 11.5 : 15, moving = [], pos = [];
      for (k = 0; k < 4; k++) {
        var p = Math.max(man[k].value, Kit.clamp(play.value * 4 - k, 0, 1)), meet = Kit.ease.inOutCubic(Math.min(1, p / 0.5)), fade = Kit.clamp((p - 0.72) / 0.28, 0, 1), sh = HT[k] * unit * (1 - Kit.ease.inOutQuad(fade));
        y -= sh; pos.push({ p: p, meet: meet, fade: fade, h: sh, y: y });
      }
      for (var pass = 0; pass < 2; pass++) for (k = 0; k < 4; k++) for (s = -1; s < 2; s += 2) {
        var o = pos[k], d = off[2 * k + (s < 0 ? 0 : 1)], mine = d === hold && (fig.activeDrag === d || back.active), inHand = fig.activeDrag === d;
        if ((pass === 1) !== (mine || (o.p > 0 && o.p < 1))) continue;
        var bx = cx + s * (gap / 2 + sw / 2) - s * o.meet * gap / 2, yy = o.y, g = o.p > 0 ? Kit.clamp((o.p - 0.35) / 0.25, 0, 1) : 0, color = s < 0 ? 'blue' : 'gold';
        twin[2 * k + (s < 0 ? 0 : 1)] = { x: bx, y: yy + o.h / 2, w: sw, h: o.h };
        if (o.fade >= 1) { d.show(false); continue; }
        var hx = bx - s * (sw / 2 - 14), hy = yy + o.h / 2;
        if (inHand) { bx += d.x - d.hx; yy += d.y - d.hy; } else {
          if (mine) { bx += d.ox * back.value; yy += d.oy * back.value; }
          d.x = hx; d.y = hy;
        }
        d.show(o.p === 0 && hy > 8 && z < 6);
        block(bx, yy, sw, o.h, color, 1 - o.fade, Math.max(g, inHand ? 0.35 : 0));
        if (yy + o.h / 2 > 10 && o.h > 14 && o.fade < 0.5) fig.label((s < 0 ? 'u' : 'v') + k, bx - s * 0, yy + o.h / 2, { anchor: 'c', color: g > 0.5 ? 'fg' : color, size: fs, alpha: 1 - 2 * o.fade });
      }
      var left = thin > 40;
      fig.label('rem', left ? cx : cx + half + 6, left ? base - 0.3 * thin : base - 6, { anchor: left ? 'c' : 'sw', color: 'red', size: left ? fs + 3 : fs });
      fig.text('model', 10, 18, { color: 'muted', size: 11 });
    };
  }
});
