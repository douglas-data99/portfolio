/* constelacao.js: as "constelações" das páginas internas (o motor do hero em modo forma, simplificado).
   Uso: <canvas class="constelacao" data-constelacao="janela|balao|cadeia|celular|barras|grade|curva|dispersa" [data-estatica]>
   Os pontos chegam em 1,6 s ao carregar e respiram (±1,5 px) por alguns segundos; depois só respiram enquanto o
   ponteiro está sobre a área. Fora da tela, nada é desenhado. Com movimento reduzido ou data-estatica, já nasce formada.
   Mesmas cores e sprites do hero.js (verde da marca, tom intermediário e faíscas menta). */
(function () {
  'use strict';
  var VERDE = '0,141,79', MEIO = '38,196,124', MENTA = '81,255,179';
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  var SPR;

  function sprite(cor, nucleo) {
    var c = document.createElement('canvas'), g = c.getContext('2d'), r;
    c.width = c.height = 64;
    r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(' + nucleo + ',1)'); r.addColorStop(.08, 'rgba(' + nucleo + ',.92)');
    r.addColorStop(.16, 'rgba(' + cor + ',.78)'); r.addColorStop(.3, 'rgba(' + cor + ',.26)');
    r.addColorStop(.6, 'rgba(' + cor + ',.06)'); r.addColorStop(1, 'rgba(' + cor + ',0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    return c;
  }
  function rng(s) { s = s >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  // ---------- formas, numa caixa de desenho 1,6 x 1 ----------
  function linha(P, x0, y0, x1, y1, passo, peso) {
    var d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / passo));
    for (var i = 0; i <= n; i++) P.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, peso || 1]);
  }
  function caixa(P, x0, y0, x1, y1, passo, raio) {
    raio = raio || 0;
    linha(P, x0 + raio, y0, x1 - raio, y0, passo); linha(P, x1, y0 + raio, x1, y1 - raio, passo);
    linha(P, x1 - raio, y1, x0 + raio, y1, passo); linha(P, x0, y1 - raio, x0, y0 + raio, passo);
    if (raio) [[x0 + raio, y0 + raio, Math.PI], [x1 - raio, y0 + raio, -Math.PI / 2], [x1 - raio, y1 - raio, 0], [x0 + raio, y1 - raio, Math.PI / 2]].forEach(function (c) {
      for (var k = 1; k < 3; k++) { var a = c[2] + k * Math.PI / 6; P.push([c[0] + Math.cos(a) * raio, c[1] + Math.sin(a) * raio, 1]); }
    });
  }
  function anel(P, cx, cy, r, n) { for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1]); } }

  var FORMAS = {
    janela: function (P, R) {
      caixa(P, .14, .1, 1.46, .9, .055, .03);
      linha(P, .14, .24, 1.46, .24, .06);
      P.push([.22, .17, 2], [.28, .17, 2], [.34, .17, 2]);
      linha(P, .24, .36, .78, .36, .045, 1.4);
      [.48, .56, .64].forEach(function (y, i) { linha(P, .24, y, .66 + R() * .2 - i * .04, y, .05, .8); });
      linha(P, .24, .78, .5, .78, .05, 1.4);
      for (var gx = 0; gx < 5; gx++) for (var gy = 0; gy < 5; gy++) if (R() < .6) P.push([.98 + gx * .09, .36 + gy * .1, .8]);
    },
    balao: function (P, R) {
      caixa(P, .2, .1, 1.4, .7, .055, .09);
      linha(P, .44, .7, .36, .92, .05); linha(P, .36, .92, .6, .7, .05);
      [[.3, .26, 1.18], [.4, .3, 1.02], [.52, .3, .86]].forEach(function (l) { linha(P, l[1], l[0], l[2], l[0], .045, 1.2); });
    },
    cadeia: function (P) {
      var nos = [[.22, .34], [.6, .66], [1.0, .34], [1.38, .66]];
      nos.forEach(function (n, i) {
        anel(P, n[0], n[1], .1, 16); anel(P, n[0], n[1], .045, 6); P.push([n[0], n[1], i === 3 ? 3 : 2.2]);
        if (i < 3) { var m = nos[i + 1], dx = m[0] - n[0], dy = m[1] - n[1], d = Math.hypot(dx, dy); linha(P, n[0] + dx / d * .14, n[1] + dy / d * .14, m[0] - dx / d * .14, m[1] - dy / d * .14, .05, .8); }
      });
    },
    celular: function (P, R) {
      caixa(P, .52, .03, 1.08, .97, .05, .07);
      linha(P, .72, .09, .88, .09, .04, 1.3);
      [.22, .36, .5, .64].forEach(function (y) { P.push([.62, y, 1.6]); linha(P, .7, y - .02, .98, y - .02, .05, .9); linha(P, .7, y + .025, .9 - R() * .1, y + .025, .05, .7); });
      linha(P, .62, .84, .98, .84, .045, 1.3);
    },
    barras: function (P, R) {
      var hs = [.24, .32, .3, .44, .4, .56, .66, .78], n = hs.length;
      for (var i = 0; i < n; i++) {
        var x = .22 + i * (1.16 / (n - 1)), h = hs[i];
        for (var c = 0; c < 2; c++) for (var y = .88; y >= .88 - h; y -= .055) P.push([x + c * .045, y, y < .88 - h + .06 ? 1.6 : 1]);
      }
      linha(P, .12, .94, 1.48, .94, .06, .8);
      P.push([1.48, .2, 3], [1.4, .12, 1.4]);
    },
    grade: function (P, R) {
      for (var i = 0; i < 46; i++) P.push([.08 + R() * .66, .1 + R() * .8, .6 + R() * .8]);
      for (var gx = 0; gx < 7; gx++) for (var gy = 0; gy < 8; gy++) P.push([.9 + gx * .09, .12 + gy * .108, (gy === 0 || gx === 0) ? 1.4 : 1]);
    },
    curva: function (P) {
      for (var i = 0; i <= 44; i++) {
        var t = i / 44, x = .1 + t * 1.38;
        var y = .62 - t * .34 - Math.sin(t * Math.PI * 3.2) * .13;
        P.push([x, y, i === 44 ? 3 : 1.1]);
        if (i % 3 === 0) for (var yy = y + .08; yy < .9; yy += .1) P.push([x, yy, .55]);
      }
      linha(P, .1, .92, 1.5, .92, .06, .8);
    },
    dispersa: function (P, R) {
      var cs = [[.3, .3], [.7, .2], [1.15, .32], [1.38, .7], [.85, .66], [.35, .75]];
      cs.forEach(function (c) { for (var i = 0; i < 22; i++) { var a = R() * 6.283, r = Math.sqrt(R()) * .13; P.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r * .9, .6 + R() * 1.2]); } });
      for (var i = 0; i < 30; i++) P.push([R() * 1.6, R(), .5]);
    }
  };

  function montar(cv) {
    if (cv._const) return;
    var nome = cv.getAttribute('data-constelacao');
    if (!FORMAS[nome]) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    if (!SPR) SPR = [sprite(VERDE, '96,214,152'), sprite(MEIO, '178,255,214'), sprite(MENTA, '232,255,244')];
    var estatica = cv.hasAttribute('data-estatica');
    var W = 0, H = 0, dpr = 1, P = [], L = [], t0 = 0, raf = 0, visivel = true, sobre = false, fimRespiro = 0, ult = 0;
    var area = cv.parentElement;

    function cena() {
      var r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      if (W < 20 || H < 20) return false;
      dpr = Math.min(window.devicePixelRatio || 1, W < 600 ? 1.5 : 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      var R = rng(11), base = [];
      FORMAS[nome](base, R);
      var esc = Math.min(W * .84 / 1.6, H * .84), ox = (W - 1.6 * esc) / 2, oy = (H - esc) / 2;
      var tam = Math.max(5, Math.min(11, esc / 30));
      P = base.map(function (b, i) {
        var q = R(), cor = q < .03 || b[2] >= 3 ? 2 : q < .15 ? 1 : 0;
        return {
          tx: ox + b[0] * esc, ty: oy + b[1] * esc, sx: R() * W, sy: R() * H,
          d: (b[0] / 1.6) * 420 + R() * 260, s: tam * (.7 + Math.min(b[2], 3) * .35) * (.85 + R() * .3),
          a: .55 + R() * .4, c: cor, f: R() * 6.283, w: .0009 + R() * .0009
        };
      });
      // ligações curtas: até 2 vizinhos por ponto (feito uma vez, poucos pontos)
      L = [];
      var lim = esc * .085, cont = new Array(P.length).fill(0);
      for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) {
        if (cont[i] > 1 || cont[j] > 1) continue;
        var dx = P[i].tx - P[j].tx, dy = P[i].ty - P[j].ty;
        if (dx * dx + dy * dy < lim * lim) { L.push([i, j]); cont[i]++; cont[j]++; }
      }
      return true;
    }

    function desenhar(tempo) {
      var chegada = estatica || reduz.matches ? 1 : -1, respira = !(estatica || reduz.matches);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var xs = new Float32Array(P.length), ys = new Float32Array(P.length), al = new Float32Array(P.length);
      for (var i = 0; i < P.length; i++) {
        var p = P[i], k = chegada === 1 ? 1 : ease(Math.min(1, Math.max(0, (tempo - p.d) / 1000)));
        var bx = respira ? Math.sin(tempo * p.w + p.f) * 1.5 : 0, by = respira ? Math.cos(tempo * p.w * 1.3 + p.f) * 1.5 : 0;
        xs[i] = p.sx + (p.tx - p.sx) * k + bx; ys[i] = p.sy + (p.ty - p.sy) * k + by; al[i] = k;
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = .7;
      ctx.strokeStyle = 'rgba(' + VERDE + ',.32)';
      ctx.beginPath();
      for (var l = 0; l < L.length; l++) {
        var a = L[l][0], b = L[l][1];
        if (al[a] < .95 || al[b] < .95) continue;
        ctx.moveTo(xs[a], ys[a]); ctx.lineTo(xs[b], ys[b]);
      }
      ctx.stroke();
      ctx.globalCompositeOperation = 'lighter';
      for (var m = 0; m < P.length; m++) {
        var q = P[m];
        ctx.globalAlpha = q.a * (.25 + .75 * al[m]);
        ctx.drawImage(SPR[q.c], xs[m] - q.s / 2, ys[m] - q.s / 2, q.s, q.s);
      }
      ctx.globalAlpha = 1;
    }

    function laco(agora) {
      raf = 0;
      var tempo = agora - t0;
      if (agora - ult < 32 && tempo > 1700) { pedir(); return; }   // ~30 fps depois da chegada
      ult = agora;
      desenhar(tempo);
      if (tempo < 1700 || sobre || agora < fimRespiro) pedir();
    }
    function pedir() { if (!raf && visivel) raf = requestAnimationFrame(laco); }

    function iniciar() {
      if (!cena()) return;
      if (estatica || reduz.matches) { desenhar(99999); return; }
      t0 = performance.now(); fimRespiro = t0 + 6000; pedir();
    }

    if (!estatica && area) {
      area.addEventListener('pointerenter', function () { sobre = true; pedir(); });
      area.addEventListener('pointerleave', function () { sobre = false; fimRespiro = performance.now() + 1500; });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      visivel = es[es.length - 1].isIntersecting;
      if (visivel && (sobre || performance.now() < fimRespiro || performance.now() - t0 < 1700)) pedir();
    }).observe(cv);
    var largAnt = 0, tm = 0;
    var aoMudar = function () {
      clearTimeout(tm);
      tm = setTimeout(function () {
        var w = cv.getBoundingClientRect().width;
        if (Math.abs(w - largAnt) < 2) return;
        largAnt = w;
        if (cena()) desenhar(99999);
      }, 150);
    };
    if (window.ResizeObserver) new ResizeObserver(aoMudar).observe(cv); else window.addEventListener('resize', aoMudar);
    largAnt = cv.getBoundingClientRect().width;
    cv._const = true;
    iniciar();
  }

  function auto() { Array.prototype.forEach.call(document.querySelectorAll('canvas[data-constelacao]'), montar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();
