/* portfolio.js: comportamento do portfólio (página principal e estudos de caso).
   - Cabeçalho com vidro adaptativo (a tinta acompanha a seção que está por baixo) e seção atual no menu
   - Menu do celular
   - Projetos montados a partir de dados.js, filtros, gaveta "Sobre o projeto"
   - Janela do Power BI: o iframe só nasce ao escolher um painel e é removido ao fechar
   - Entrada suave das seções (desligada com movimento reduzido; sem JS tudo aparece normalmente)
   Sem dependências. */
(function () {
  'use strict';

  var D = window.PORTFOLIO || { projetos: [], categorias: [], perfil: {} };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqLargo = window.matchMedia('(min-width: 700px)');
  var publicados = D.projetos.filter(function (p) { return p.status === 'publicado'; });
  var porId = {};
  publicados.forEach(function (p) { porId[p.id] = p; });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function aoMudar(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
  var ICONE_ABRIR = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7 9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  var ICONE_SETA = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  function srcset(t) { return t.larguras.map(function (w) { return t.base + '-' + w + '.webp ' + w + 'w'; }).join(', '); }
  function numBR(v) { return v.toFixed(4).replace('.', ','); }

  // ---------------------------------------------------------------- comparação de métricas (pontos numa escala)
  // Desenha só os valores cadastrados em caseStudy.results. Escala explícita (0,85 a 1,00), escrita no próprio gráfico.
  function graficoMetricas(p, grande) {
    var r = p.caseStudy && p.caseStudy.results;
    if (!r) return '';
    var min = 0.85, max = 1;
    var pos = function (v) { return ((Math.min(max, Math.max(min, v)) - min) / (max - min) * 100).toFixed(2) + '%'; };
    var linhas = r.metricas.map(function (m) {
      return '<div class="pontos__linha"><span class="pontos__nome">' + esc(m.nome) + '</span><span class="pontos__trilho">' +
        '<span class="ponto ponto--b" style="left:' + pos(m.valores[1]) + '"></span>' +
        '<span class="ponto ponto--a" style="left:' + pos(m.valores[0]) + '"></span></span></div>';
    }).join('');
    var marcas = [0.85, 0.9, 0.95, 1].map(function (v) { return '<span style="left:' + pos(v) + '">' + v.toFixed(2).replace('.', ',') + '</span>'; }).join('');
    return '<div class="metricas-visual' + (grande ? ' metricas-visual--grande' : '') + '">' +
      '<div class="metricas-visual__topo"><p class="metricas-visual__titulo">' + esc(r.titulo) + '</p>' +
      '<ul class="legenda"><li><span class="ponto ponto--a"></span>' + esc(r.modelos[0]) + '</li><li><span class="ponto ponto--b"></span>' + esc(r.modelos[1]) + '</li></ul></div>' +
      '<div class="pontos" aria-hidden="true">' + linhas + '<div class="pontos__eixo"><span></span><div class="pontos__marcas">' + marcas + '</div></div></div>' +
      '<p class="metricas-visual__fonte">' + esc(r.fonte) + ' Escala de 0,85 a 1,00.</p></div>';
  }

  // ---------------------------------------------------------------- card de projeto
  function visual(p) {
    if (p.type === 'dashboard' && p.thumbnail) {
      return '<a class="tela" href="' + esc(p.externalUrl) + '" target="_blank" rel="noopener noreferrer" data-pbi="' + esc(p.id) + '" tabindex="-1" aria-hidden="true">' +
        '<img src="' + esc(p.thumbnail.base) + '-800.webp" srcset="' + esc(srcset(p.thumbnail)) + '" sizes="(min-width: 1300px) 700px, (min-width: 900px) 56vw, 92vw" width="' + p.thumbnail.w + '" height="' + p.thumbnail.h + '" alt="' + esc(p.thumbnail.alt) + '" loading="lazy" decoding="async">' +
        '<span class="tela__acao">' + ICONE_ABRIR + 'Explorar dashboard</span></a>';
    }
    if (p.caseStudyUrl && p.visual === 'metricas') {
      return '<a class="tela" href="' + esc(p.caseStudyUrl) + '" tabindex="-1" aria-hidden="true">' + graficoMetricas(p) +
        '<span class="tela__acao">' + ICONE_SETA + 'Explorar estudo de caso</span></a>';
    }
    if (p.thumbnail) {
      return '<div class="tela"><img src="' + esc(p.thumbnail.base) + '-800.webp" srcset="' + esc(srcset(p.thumbnail)) + '" sizes="(min-width: 900px) 56vw, 92vw" width="' + p.thumbnail.w + '" height="' + p.thumbnail.h + '" alt="' + esc(p.thumbnail.alt) + '" loading="lazy" decoding="async"></div>';
    }
    return '';
  }

  function acoes(p) {
    var h = '';
    if (p.type === 'dashboard' && p.externalUrl) {
      h += '<a class="btn" href="' + esc(p.externalUrl) + '" target="_blank" rel="noopener noreferrer" data-pbi="' + esc(p.id) + '">Explorar dashboard<span class="sr" data-sr-modo> (abre em nova aba)</span></a>';
      h += '<button class="link" type="button" data-detalhes="' + esc(p.id) + '" aria-haspopup="dialog">Sobre o projeto<span class="sr">: ' + esc(p.title) + '</span></button>';
    } else if (p.caseStudyUrl) {
      h += '<a class="btn" href="' + esc(p.caseStudyUrl) + '">Explorar estudo de caso<span class="sr">: ' + esc(p.title) + '</span></a>';
    } else if (p.externalUrl) {
      h += '<a class="btn" href="' + esc(p.externalUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(p.actionLabel || 'Ver projeto') + '<span class="sr"> (abre em nova aba)</span></a>';
    }
    (p.documents || []).forEach(function (d) {
      h += '<a class="link" href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer">' + esc(d.label) + '<span class="sr"> (' + esc(d.tamanho || 'documento') + ', abre em nova aba)</span></a>';
    });
    (p.code || []).forEach(function (c) {
      h += '<a class="link" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' + esc(c.label) + '<span class="sr"> (abre em nova aba)</span></a>';
    });
    var dica = '';
    if (p.type === 'dashboard') dica = '<p class="projeto__dica"><span class="dica--larga">O painel abre aqui mesmo, sem sair da página.</span><span class="dica--estreita">O painel abre no Power BI, em nova aba.</span></p>';
    return '<div class="acoes projeto__acoes">' + h + '</div>' + dica;
  }

  function card(p, tipo, inverso) {
    var meta = '<p class="projeto__meta"><span class="rotulo">' + esc(p.categoryLabel) + '</span>' +
      (p.badge ? '<span class="etiqueta">' + esc(p.badge) + '</span>' : '') +
      (p.illustrativeData ? '<span class="etiqueta etiqueta--aviso">Dados ilustrativos</span>' : '') + '</p>';
    var tec = (p.technologies || []).length ? '<ul class="tecnologias" aria-label="Tecnologias">' + p.technologies.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '';
    var Hn = tipo === 'destaque' ? 'h3' : 'h3';
    return '<article class="projeto projeto--' + tipo + (inverso ? ' projeto--inverso' : '') + '" id="projeto-' + esc(p.slug) + '" aria-labelledby="pt-' + esc(p.id) + '">' +
      '<div class="projeto__visual">' + visual(p) + '</div>' +
      '<div class="projeto__texto">' + meta +
      '<' + Hn + ' class="projeto__titulo" id="pt-' + esc(p.id) + '">' + esc(p.title) + '</' + Hn + '>' +
      (p.businessQuestion ? '<div class="pergunta"><p class="pergunta__rotulo">Pergunta de negócio</p><p>' + esc(p.businessQuestion) + '</p></div>' : '') +
      '<p class="projeto__resumo">' + esc(p.summary) + '</p>' + tec + acoes(p) + '</div></article>';
  }

  // ---------------------------------------------------------------- lista + filtros
  function projetos() {
    var lista = $('#projetos-lista'), caixa = $('#filtros'), contagem = $('#contagem');
    if (!lista || !caixa) return;
    var cats = D.categorias.filter(function (c) { return publicados.some(function (p) { return p.category === c.id; }); });
    var filtro = 'todos';
    try {
      var pedida = new URLSearchParams(location.search).get('area');
      if (pedida && cats.some(function (c) { return c.id === pedida; })) filtro = pedida;
    } catch (e) { /* navegador antigo */ }

    var botoes = [{ id: 'todos', rotulo: 'Todos', n: publicados.length }].concat(cats.map(function (c) {
      return { id: c.id, rotulo: c.rotulo, n: publicados.filter(function (p) { return p.category === c.id; }).length };
    }));
    caixa.innerHTML = botoes.map(function (b) {
      return '<button class="filtro" type="button" data-filtro="' + esc(b.id) + '" aria-pressed="' + (b.id === filtro) + '">' + esc(b.rotulo) + '<span class="filtro__n" aria-hidden="true">' + b.n + '</span></button>';
    }).join('');

    function desenhar() {
      var vis = publicados.filter(function (p) { return filtro === 'todos' || p.category === filtro; });
      var dest = vis.filter(function (p) { return p.featured; }), resto = vis.filter(function (p) { return !p.featured; });
      var h = dest.map(function (p, i) { return card(p, 'destaque', i % 2 === 1); }).join('');
      if (resto.length) h += '<div class="projetos__grade">' + resto.map(function (p) { return card(p, 'compacto', false); }).join('') + '</div>';
      lista.innerHTML = h;
      textoModo();
      var nome = filtro === 'todos' ? '' : ' em ' + botoes.filter(function (b) { return b.id === filtro; })[0].rotulo;
      contagem.textContent = vis.length === publicados.length
        ? 'Mostrando todos os ' + vis.length + ' projetos.'
        : 'Mostrando ' + vis.length + ' de ' + publicados.length + ' projetos' + nome + '.';
    }
    caixa.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filtro]');
      if (!b || b.getAttribute('data-filtro') === filtro) return;
      filtro = b.getAttribute('data-filtro');
      $$('[data-filtro]', caixa).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      try {
        var u = new URL(location.href);
        if (filtro === 'todos') u.searchParams.delete('area'); else u.searchParams.set('area', filtro);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e2) { /* sem URL API */ }
      if (reduz.matches) { desenhar(); return; }
      lista.classList.add('trocando');
      setTimeout(function () { desenhar(); requestAnimationFrame(function () { lista.classList.remove('trocando'); }); }, 170);
    });
    desenhar();
  }

  // texto para leitor de tela: o painel abre aqui (computador) ou em nova aba (celular)
  function textoModo() {
    $$('[data-sr-modo]').forEach(function (s) { s.textContent = mqLargo.matches ? ' (abre o painel nesta página)' : ' (abre no Power BI, em nova aba)'; });
  }
  aoMudar(mqLargo, textoModo);

  // ---------------------------------------------------------------- travar rolagem com janela aberta (posição preservada)
  var travas = 0;
  function travar(sim) {
    travas = Math.max(0, travas + (sim ? 1 : -1));
    document.documentElement.classList.toggle('travado', travas > 0);
  }

  // ---------------------------------------------------------------- gaveta "Sobre o projeto"
  function gaveta() {
    var dlg = $('#gaveta');
    if (!dlg || typeof dlg.showModal !== 'function') return null;
    var corpo = $('#gaveta-corpo', dlg), cat = $('#gaveta-categoria', dlg), origem = null;
    function bloco(titulo, conteudo) { return conteudo ? '<section class="gaveta__bloco"><h3>' + esc(titulo) + '</h3>' + conteudo + '</section>' : ''; }
    function lista(a) { return a && a.length ? '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
    function abrir(p, de) {
      origem = de;
      cat.textContent = p.categoryLabel;
      var res = (p.outcomes || []).map(function (o) { return o.valor + ' ' + o.rotulo + (o.fonte ? ' (' + o.fonte + ')' : ''); });
      corpo.innerHTML = '<h2 id="gaveta-titulo">' + esc(p.title) + '</h2>' +
        (p.thumbnail ? '<img class="gaveta__img" src="' + esc(p.thumbnail.base) + '-800.webp" width="800" height="500" alt="' + esc(p.thumbnail.alt) + '" decoding="async">' : '') +
        (p.illustrativeData ? '<p class="nota">Os números deste painel são ilustrativos.</p>' : '') +
        bloco('Contexto', p.context ? '<p>' + esc(p.context) + '</p>' : '') +
        bloco('Perguntas respondidas', lista(p.questions)) +
        bloco('Funcionalidades demonstradas', lista(p.features)) +
        bloco('Minha contribuição', p.contribution ? '<p>' + esc(p.contribution) + '</p>' : '') +
        bloco('Tecnologias verificadas', (p.technologies || []).length ? '<ul class="tecnologias">' + p.technologies.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        bloco('Resultado mensurado', lista(res)) +
        '<div class="acoes">' + (p.type === 'dashboard' ? '<a class="btn" href="' + esc(p.externalUrl) + '" target="_blank" rel="noopener noreferrer" data-pbi="' + esc(p.id) + '" data-da-gaveta>Explorar dashboard<span class="sr" data-sr-modo> (abre em nova aba)</span></a>' : '') + '</div>';
      textoModo();
      travar(true);
      dlg.showModal();
      $('[data-fechar]', dlg).focus();
    }
    dlg.addEventListener('close', function () {
      travar(false);
      if (origem && !dlg._semVolta) origem.focus();
      dlg._semVolta = false;
    });
    $('[data-fechar]', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    return { abrir: abrir, dlg: dlg, origem: function () { return origem; } };
  }

  // ---------------------------------------------------------------- janela do Power BI
  function janelaPbi() {
    var dlg = $('#modal-pbi');
    if (!dlg || typeof dlg.showModal !== 'function') return null;
    var titulo = $('#pbi-titulo', dlg), externo = $('#pbi-externo', dlg), corpo = $('#pbi-corpo', dlg), fundo = $('#pbi-fundo', dlg), status = $('#pbi-status', dlg);
    var frame = null, origem = null, tMostra = 0, tDemora = 0, carregou = false;

    function linkExterno(url, texto) {
      return '<a class="btn btn--pequeno" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(texto) + '<span class="sr"> (abre em nova aba)</span></a>';
    }
    function pronto() { clearTimeout(tMostra); dlg.classList.add('pronto'); if (carregou) status.innerHTML = ''; }
    function abrir(p, de) {
      origem = de; carregou = false;
      titulo.textContent = p.title + (p.illustrativeData ? ' (dados ilustrativos)' : '');
      externo.href = p.externalUrl;
      if (p.thumbnail) { fundo.src = p.thumbnail.base + '-1216.webp'; fundo.hidden = false; } else fundo.hidden = true;
      dlg.classList.remove('pronto');
      status.innerHTML = '<span class="carregando" aria-hidden="true"></span><p>Carregando o painel do Power BI…</p>';
      frame = document.createElement('iframe');
      frame.className = 'modal-pbi__frame';
      frame.title = p.embedTitle || p.title;
      frame.setAttribute('allowfullscreen', '');
      frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      // O "load" só diz que a moldura carregou, não que o relatório funciona: por isso o link externo fica sempre na barra.
      frame.addEventListener('load', function () { carregou = true; pronto(); });
      frame.src = p.embedUrl;
      corpo.appendChild(frame);
      tMostra = setTimeout(pronto, 4500);
      tDemora = setTimeout(function () {
        if (carregou) return;
        status.innerHTML = '<p>O painel está demorando para responder.</p>' + linkExterno(p.externalUrl, 'Abrir no Power BI');
      }, 12000);
      travar(true);
      dlg.showModal();
      $('[data-fechar]', dlg).focus();
    }
    // limpar roda na hora em que a janela fecha (o evento "close" pode atrasar enquanto o Power BI carrega)
    function limpar() {
      if (!frame && !origem && !dlg.classList.contains('pronto') && !status.innerHTML) return;   // já limpo
      clearTimeout(tMostra); clearTimeout(tDemora);
      if (frame) { frame.src = 'about:blank'; if (frame.parentNode) frame.parentNode.removeChild(frame); frame = null; }
      status.innerHTML = ''; fundo.hidden = true; fundo.removeAttribute('src');
      dlg.classList.remove('pronto');
      travar(false);
      if (origem && document.contains(origem)) origem.focus();
      origem = null;
    }
    function fechar() { if (dlg.open) dlg.close(); limpar(); }
    dlg.addEventListener('close', limpar);
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); fechar(); });   // Esc
    $('[data-fechar]', dlg).addEventListener('click', fechar);
    dlg.addEventListener('click', function (e) {
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) fechar();
    });
    return { abrir: abrir };
  }

  // ---------------------------------------------------------------- cliques (delegação)
  function cliques(g, pbi) {
    document.addEventListener('click', function (e) {
      var d = e.target.closest('[data-detalhes]');
      if (d && g && porId[d.getAttribute('data-detalhes')]) { g.abrir(porId[d.getAttribute('data-detalhes')], d); return; }
      var a = e.target.closest('[data-pbi]');
      if (!a || !pbi) return;
      var p = porId[a.getAttribute('data-pbi')];
      if (!p || !p.embedUrl) return;
      // celular, ou clique com Ctrl/Shift/botão do meio: segue o link normal (nova aba)
      if (!mqLargo.matches || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var origem = a;
      if (a.hasAttribute('data-da-gaveta') && g) {
        // veio da gaveta: fecha a gaveta e, ao fechar o painel, volta para o "Sobre o projeto" do card
        origem = g.origem() || a;
        g.dlg._semVolta = true;
        g.dlg.close();
      } else if (a.classList.contains('tela')) {
        // a imagem não recebe foco: o foco volta ao botão "Explorar dashboard" do mesmo card
        var art = a.closest('.projeto');
        origem = (art && $('.btn[data-pbi]', art)) || a;
      }
      pbi.abrir(p, origem);
    });
  }

  // ---------------------------------------------------------------- cabeçalho: vidro adaptativo + seção atual
  function cabecalho() {
    var topo = $('#topo');
    if (!topo) return;
    var fundos = $$('[data-fundo]'), pendente = false, atual = topo.getAttribute('data-sobre');
    function medir() {
      pendente = false;
      var y = topo.getBoundingClientRect().height / 2, tom = 'escuro';
      for (var i = 0; i < fundos.length; i++) {
        var r = fundos[i].getBoundingClientRect();
        if (r.top <= y && r.bottom > y) { tom = fundos[i].getAttribute('data-fundo'); break; }
      }
      if (tom !== atual) { atual = tom; topo.setAttribute('data-sobre', tom); }
    }
    function pedir() { if (!pendente) { pendente = true; requestAnimationFrame(medir); } }
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    medir();

    // seção atual no menu (só na página principal)
    var links = $$('.nav__link[href^="#"], .menu-movel__link[href^="#"]');
    var secoes = links.map(function (l) { return document.getElementById(l.getAttribute('href').slice(1)); }).filter(Boolean)
      .filter(function (s, i, a) { return a.indexOf(s) === i; });
    if (!secoes.length || !('IntersectionObserver' in window)) return;
    var vis = {};
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis[e.target.id] = e.isIntersecting; });
      var ativo = null;
      secoes.forEach(function (s) { if (vis[s.id] && !ativo) ativo = s.id; });
      links.forEach(function (l) {
        if (ativo && l.getAttribute('href') === '#' + ativo) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(function (s) { io.observe(s); });
  }

  // ---------------------------------------------------------------- menu do celular
  function menuMovel() {
    var btn = $('.menu-btn'), menu = $('#menu-movel'), topo = $('#topo');
    if (!btn || !menu) return;
    function fechar(volta) {
      if (menu.hidden) return;
      menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Abrir menu');
      topo.classList.remove('menu-aberto'); travar(false);
      if (volta) btn.focus();
    }
    btn.addEventListener('click', function () {
      if (!menu.hidden) { fechar(false); return; }
      menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-label', 'Fechar menu');
      topo.classList.add('menu-aberto'); travar(true);
      var primeiro = $('a', menu); if (primeiro) primeiro.focus();
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) fechar(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(true); });
    // foco preso entre o botão e o menu enquanto aberto
    document.addEventListener('focusin', function (e) {
      if (menu.hidden) return;
      if (!menu.contains(e.target) && e.target !== btn) btn.focus();
    });
    aoMudar(window.matchMedia('(min-width: 1000px)'), function (mq) { if (mq.matches) fechar(false); });
  }

  // ---------------------------------------------------------------- currículo: botão só existe se o PDF estiver cadastrado
  function curriculo() {
    if (D.perfil && D.perfil.curriculo) return;
    $$('[data-curriculo]').forEach(function (a) { a.parentNode.removeChild(a); });
  }

  // ---------------------------------------------------------------- entrada das seções
  function revelar() {
    var alvos = $$('.revelar');
    if (!alvos.length || reduz.matches || !('IntersectionObserver' in window)) { alvos.forEach(function (a) { a.classList.add('visto'); }); return; }
    document.documentElement.classList.add('anima');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    alvos.forEach(function (a) { io.observe(a); });
    window.addEventListener('beforeprint', function () { alvos.forEach(function (a) { a.classList.add('visto'); }); });
  }

  // ---------------------------------------------------------------- início
  window.PortfolioUI = { esc: esc, graficoMetricas: graficoMetricas, numBR: numBR, porId: porId };
  if (typeof window.renderEstudo === 'function') {
    try { window.renderEstudo(window.PortfolioUI); } catch (e) { if (window.console) console.error(e); }
  }
  curriculo();
  projetos();
  var g = gaveta(), pbi = janelaPbi();
  cliques(g, pbi);
  cabecalho();
  menuMovel();
  textoModo();
  revelar();
})();
