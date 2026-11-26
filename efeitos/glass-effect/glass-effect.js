/* Glass Effect, versão web do expo-glass-effect. Ver glass-effect.css para o uso.
   Este arquivo faz duas coisas:
   1. Refração nas bordas (só Chrome/Edge): gera um mapa de deslocamento do
      tamanho de cada elemento e aplica como filtro SVG no backdrop-filter.
   2. isInteractive: o reflexo acompanha o ponteiro. */
(function () {
  'use strict';

  var elementos = document.querySelectorAll('[data-glass]');
  if (!elementos.length) return;

  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- isInteractive ---------- */
  document.querySelectorAll('[data-glass-interactive]').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--glass-x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      el.style.setProperty('--glass-y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
    el.addEventListener('pointerleave', function () {
      el.style.removeProperty('--glass-x');
      el.style.removeProperty('--glass-y');
    });
  });

  /* ---------- Refração ---------- */
  // Só navegadores Chromium aplicam filtro SVG dentro do backdrop-filter.
  // No Safari e no Firefox isso apagaria o desfoque inteiro, então fica desligado.
  var chromium = !!(navigator.userAgentData && navigator.userAgentData.brands &&
    navigator.userAgentData.brands.some(function (b) { return /Chromium/.test(b.brand); }));
  var poucaTransparencia = window.matchMedia && matchMedia('(prefers-reduced-transparency: reduce)').matches;
  if (!chromium || poucaTransparencia || !window.ResizeObserver) return;

  document.documentElement.classList.add('glass-refracao');

  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  var defs = document.createElementNS(NS, 'defs');
  svg.appendChild(defs);
  document.body.appendChild(svg);

  var contador = 0;

  // Mapa de deslocamento de um retângulo arredondado:
  // vermelho = deslocamento em x, verde = em y, 128 = parado.
  // Perto da borda o fundo é puxado para dentro, como numa lente.
  function gerarMapa(w, h, raio, faixa) {
    var canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    var ctx = canvas.getContext('2d');
    var img = ctx.createImageData(w, h);
    var d = img.data;
    var mx = w / 2, my = h / 2;
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var px = x + .5 - mx, py = y + .5 - my;
        var qx = Math.abs(px) - (mx - raio), qy = Math.abs(py) - (my - raio);
        var ox = Math.max(qx, 0), oy = Math.max(qy, 0);
        var fora = Math.sqrt(ox * ox + oy * oy);
        var dist = raio - fora - Math.min(Math.max(qx, qy), 0); // distância até a borda
        var nx = 0, ny = 0;
        if (qx > 0 && qy > 0 && fora > 0) { nx = ox / fora; ny = oy / fora; }
        else if (qx > qy) nx = 1;
        else ny = 1;
        nx *= px < 0 ? -1 : 1;
        ny *= py < 0 ? -1 : 1;
        var forca = dist < faixa ? Math.pow(1 - Math.max(dist, 0) / faixa, 2) : 0;
        var i = (y * w + x) * 4;
        d[i] = 128 - nx * forca * 127;
        d[i + 1] = 128 - ny * forca * 127;
        d[i + 2] = 128;
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL();
  }

  function aplicar(el) {
    var escala = parseFloat(el.getAttribute('data-glass-refracao'));
    if (isNaN(escala)) escala = 20;
    var w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);

    var antigo = el.getAttribute('data-glass-ref');
    if (antigo) {
      var f = document.getElementById(antigo);
      if (f) f.remove();
    }
    if (escala <= 0 || w < 2 || h < 2) {
      el.removeAttribute('data-glass-ref');
      el.style.removeProperty('--glass-filtro');
      return;
    }

    var raio = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
    var faixa = Math.max(6, Math.min(h * .4, w * .4, 22));
    var id = 'glass-ref-' + (++contador); // id novo a cada mudança força o navegador a redesenhar

    var filtro = document.createElementNS(NS, 'filter');
    filtro.setAttribute('id', id);
    filtro.setAttribute('filterUnits', 'userSpaceOnUse');
    filtro.setAttribute('x', '0');
    filtro.setAttribute('y', '0');
    filtro.setAttribute('width', w);
    filtro.setAttribute('height', h);
    filtro.setAttribute('color-interpolation-filters', 'sRGB');

    var imagem = document.createElementNS(NS, 'feImage');
    imagem.setAttribute('href', gerarMapa(w, h, raio, faixa));
    imagem.setAttribute('x', '0');
    imagem.setAttribute('y', '0');
    imagem.setAttribute('width', w);
    imagem.setAttribute('height', h);
    imagem.setAttribute('preserveAspectRatio', 'none');
    imagem.setAttribute('result', 'mapa');

    var desloca = document.createElementNS(NS, 'feDisplacementMap');
    desloca.setAttribute('in', 'SourceGraphic');
    desloca.setAttribute('in2', 'mapa');
    desloca.setAttribute('scale', escala);
    desloca.setAttribute('xChannelSelector', 'R');
    desloca.setAttribute('yChannelSelector', 'G');

    filtro.appendChild(imagem);
    filtro.appendChild(desloca);
    defs.appendChild(filtro);

    el.setAttribute('data-glass-ref', id);
    el.style.setProperty('--glass-filtro', 'url(#' + id + ')');
  }

  var pendentes = new Set();
  var agendado = false;
  var observador = new ResizeObserver(function (entradas) {
    entradas.forEach(function (e) { pendentes.add(e.target); });
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(function () {
      agendado = false;
      pendentes.forEach(aplicar);
      pendentes.clear();
    });
  });

  elementos.forEach(function (el) { observador.observe(el); });
})();
