/* estudo.js: monta a página de estudo de caso a partir de dados.js (campo caseStudy do projeto).
   A página só precisa de <body data-projeto="id-do-projeto"> e de <main id="estudo">.
   Cada parte só aparece se o campo existir no cadastro; figuras e código entram sozinhos quando forem cadastrados. */
(function () {
  'use strict';
  window.renderEstudo = function (U) {
    var main = document.getElementById('estudo');
    var id = document.body.getAttribute('data-projeto');
    var p = U.porId[id];
    if (!main || !p || !p.caseStudy) return;
    var c = p.caseStudy, esc = U.esc, num = U.numBR;
    var h = '';
    var tcc = (p.documents || [])[0];

    function lista(a, cls) { return '<ul class="' + (cls || '') + '">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
    function detalhes(titulo, itens) {
      if (!itens || !itens.length) return '';
      return '<details class="mais detalhes"><summary><span class="mais__txt-abrir">' + esc(titulo) + '</span><span class="mais__txt-fechar">Esconder detalhes</span></summary>' +
        '<div class="detalhes__corpo">' + itens.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div></details>';
    }
    function secao(clima, fundo, idSec, rotulo, titulo, resumo, corpo, largo) {
      return '<section class="secao secao--' + clima + '" id="' + idSec + '" data-fundo="' + fundo + '" aria-labelledby="' + idSec + '-t">' +
        '<div class="largura bloco' + (largo ? ' bloco--largo' : '') + '">' +
        '<div class="bloco__cab revelar"><p class="rotulo">' + esc(rotulo) + '</p><h2 id="' + idSec + '-t">' + esc(titulo) + '</h2>' +
        (resumo ? '<p class="bloco__resumo">' + esc(resumo) + '</p>' : '') + '</div>' +
        '<div class="bloco__corpo revelar">' + corpo + '</div></div></section>';
    }

    // ------------------------------------------------ abertura
    h += '<section class="estudo-hero" id="inicio" data-fundo="escuro" aria-labelledby="estudo-titulo">' +
      '<canvas class="hero__constelacao" data-constelacao="curva" role="img" aria-label="Pontos de luz verdes formando uma curva, como uma série de dados."></canvas>' +
      '<div class="largura">' +
      '<nav aria-label="Você está em"><ol class="trilha"><li><a href="/douglas-portifolio">Portfólio</a></li><li><a href="/douglas-portifolio#projetos">Projetos</a></li><li aria-current="page">' + esc(p.title) + '</li></ol></nav>' +
      '<div class="estudo-hero__corpo">' +
      '<p class="projeto__meta"><span class="rotulo">' + esc(p.categoryLabel) + '</span>' + (p.badge ? '<span class="etiqueta etiqueta--escura">' + esc(p.badge) + '</span>' : '') + '</p>' +
      '<h1 id="estudo-titulo">' + esc(p.title) + '</h1>' +
      '<p class="estudo-hero__sub">' + esc(p.subtitle || p.summary) + '</p>' +
      '<p class="estudo-hero__id">' + esc(p.identification || '') + (c.orientacao ? ' ' + esc(c.orientacao) : '') + '</p>' +
      '<ul class="tecnologias" aria-label="Tecnologias">' + p.technologies.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="acoes">' +
      (tcc ? '<a class="btn" href="' + esc(tcc.url) + '" target="_blank" rel="noopener noreferrer">' + esc(tcc.label) + '<span class="sr"> (' + esc(tcc.tamanho) + ', abre em nova aba)</span></a>' : '') +
      (p.code || []).map(function (k) { return '<a class="btn btn--contorno" href="' + esc(k.url) + '" target="_blank" rel="noopener noreferrer">' + esc(k.label) + '<span class="sr"> (abre em nova aba)</span></a>'; }).join('') +
      '<a class="link" href="#resultados">Ir para os resultados</a></div></div>' +
      (c.fluxo ? '<ol class="fluxo" aria-label="Etapas do estudo">' + c.fluxo.map(function (f) { return '<li><strong>' + esc(f.titulo) + '</strong><span>' + esc(f.texto) + '</span></li>'; }).join('') + '</ol>' : '') +
      '</div></section>';

    // ------------------------------------------------ 1. problema
    if (c.problema) {
      h += secao('branco', 'claro', 'problema', '1. Problema de negócio', 'Quando o cliente some sem avisar', c.problema.resumo,
        (p.businessQuestion ? '<div class="pergunta"><p class="pergunta__rotulo">Pergunta de negócio</p><p>' + esc(p.businessQuestion) + '</p></div>' : '') +
        c.problema.texto.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''));
    }

    // ------------------------------------------------ 2. dados
    if (c.dados) {
      var d = c.dados;
      h += secao('papel', 'claro', 'dados', '2. Dados e preparação', 'De registros diários a uma base para prever', d.empresa,
        '<dl class="numeros">' + d.numeros.map(function (n) { return '<div><dt>' + esc(n.rotulo) + '</dt><dd>' + esc(n.valor) + '</dd></div>'; }).join('') + '</dl>' +
        '<p class="nota">' + esc(d.nota) + '</p>' +
        '<ol class="etapas" aria-label="Etapas de preparação">' + d.etapas.map(function (e) { return '<li><strong>' + esc(e.titulo) + '</strong><span>' + esc(e.texto) + '</span></li>'; }).join('') + '</ol>' +
        detalhes('Detalhes técnicos da preparação', d.detalhes));
    }

    // ------------------------------------------------ 3. definição de churn
    if (c.definicao) {
      var dias = function (n) { var s = ''; for (var i = 0; i < 30; i++) s += '<i' + (i < n ? ' class="on"' : '') + '></i>'; return s; };
      h += secao('grafite', 'escuro', 'definicao', '3. Definição de churn', 'O que conta como churn', c.definicao.resumo,
        '<div class="janelas">' + c.definicao.janelas.map(function (j) {
          var n = parseInt(j.rotulo, 10) || 0;
          return '<div class="janela' + (j.principal ? ' janela--principal' : '') + '">' +
            '<p class="projeto__meta"><span class="rotulo">Janela de inatividade</span>' + (j.principal ? '<span class="etiqueta etiqueta--escura">Cenário principal</span>' : '') + '</p>' +
            '<p class="janela__n">' + esc(j.rotulo) + '</p><div class="janela__dias" aria-hidden="true">' + dias(n) + '</div><p>' + esc(j.texto) + '</p></div>';
        }).join('') + '</div><p>' + esc(c.definicao.texto) + '</p>');
    }

    // ------------------------------------------------ 4. modelagem e validação
    if (c.modelagem) {
      var m = c.modelagem, m0 = m.modelos[0];
      var tr = parseInt(m0.treino.replace(/\D/g, ''), 10), te = parseInt(m0.teste.replace(/\D/g, ''), 10);
      var pct = (tr / (tr + te) * 100).toFixed(1);
      h += secao('branco', 'claro', 'modelagem', '4. Modelagem e validação', 'Dois modelos, testados no futuro', m.resumo,
        '<div class="corte"><p class="pergunta__rotulo">Separação no tempo (' + esc(m0.nome) + ')</p>' +
        '<div class="corte__barra" role="img" aria-label="' + esc('Treino com ' + m0.treino + ' observações até o corte e teste com ' + m0.teste + ' observações depois de 25 de setembro de 2025') + '">' +
        '<span class="corte__treino" style="width:' + pct + '%">Treino</span><span class="corte__teste" style="width:' + (100 - pct).toFixed(1) + '%">Teste</span></div>' +
        '<p class="corte__legenda"><span>Até o corte</span><span>Corte: 25/09/2025</span><span>Depois do corte</span></p></div>' +
        '<p>' + esc(m.corte) + '</p>' +
        '<div class="tabela-wrap"><table class="tabela"><caption>Observações em cada conjunto</caption><thead><tr><th scope="col">Modelo</th><th scope="col">Treino</th><th scope="col">Teste</th></tr></thead><tbody>' +
        m.modelos.map(function (x) { return '<tr><th scope="row">' + esc(x.nome) + '</th><td>' + esc(x.treino) + '</td><td>' + esc(x.teste) + '</td></tr>'; }).join('') +
        '</tbody></table></div><p class="nota">' + esc(m.notaTamanhos) + '</p>' +
        '<p>' + esc(m.conservadora) + '</p>' +
        detalhes('Ambiente e bibliotecas', m.detalhes));
    }

    // ------------------------------------------------ 5. resultados
    if (c.results) {
      var r = c.results;
      var linhas = r.metricas.map(function (x) {
        var a = x.valores[0], b = x.valores[1];
        return '<tr><th scope="row">' + esc(x.nome) + '</th><td' + (a > b ? ' class="maior"' : '') + '>' + num(a) + '</td><td' + (b > a ? ' class="maior"' : '') + '>' + num(b) + '</td></tr>';
      }).join('');
      var imp = c.importancia, maxImp = imp ? Math.max.apply(null, imp.itens.map(function (i) { return i.valor; })) : 1;
      h += '<section class="secao secao--papel" id="resultados" data-fundo="claro" aria-labelledby="resultados-t"><div class="largura">' +
        '<div class="bloco"><div class="bloco__cab revelar"><p class="rotulo">5. Resultados</p><h2 id="resultados-t">' + esc(r.titulo) + '</h2></div>' +
        '<div class="bloco__corpo revelar"><dl class="destaques">' + r.destaques.map(function (x) { return '<div><dt>' + esc(x.rotulo) + '</dt><dd>' + esc(x.valor) + '</dd></div>'; }).join('') + '</dl></div></div>' +
        '<div class="resultados revelar">' +
        '<figure class="resultados__grafico">' + U.graficoMetricas(p, true) + '<figcaption class="sr">Comparação das seis métricas entre os dois modelos. Os valores estão na tabela ao lado.</figcaption></figure>' +
        '<div class="resultados__tabela"><div class="tabela-wrap"><table class="tabela"><caption>Métricas no cenário de churn em 30 dias</caption><thead><tr><th scope="col">Métrica</th><th scope="col">' + esc(r.modelos[0]) + '</th><th scope="col">' + esc(r.modelos[1]) + '</th></tr></thead><tbody>' + linhas + '</tbody></table></div>' +
        '<p class="tabela__fonte">Fonte: ' + esc(r.fonte) + ' O triângulo marca o maior valor de cada linha.</p></div></div>' +
        '<div class="leitura revelar"><p>' + esc(r.leitura) + '</p><p class="nota">' + esc(r.cuidado) + '</p></div>' +
        (imp ? '<div class="bloco revelar" style="margin-top:72px"><div class="bloco__cab"><h3>' + esc(imp.titulo) + '</h3><p class="bloco__resumo" style="font-size:1rem;font-weight:400;color:var(--texto-2)">' + esc(imp.nota) + '</p></div>' +
          '<div class="bloco__corpo"><ol class="barras" role="list" aria-label="' + esc(imp.titulo) + '">' + imp.itens.map(function (i) {
            return '<li><code>' + esc(i.nome) + '</code><span class="barras__trilho" aria-hidden="true"><i style="width:' + (i.valor / maxImp * 100).toFixed(1) + '%"></i></span><b>' + num(i.valor) + '</b></li>';
          }).join('') + '</ol><p class="tabela__fonte">Fonte: ' + esc(imp.fonte) + ' Barras proporcionais à maior importância.</p></div></div>' : '') +
        '</div></section>';
    }

    // ------------------------------------------------ figuras verificadas (quando cadastradas)
    if ((p.figures || []).length) {
      h += secao('branco', 'claro', 'figuras', 'Figuras do estudo', 'Figuras do trabalho', null,
        p.figures.map(function (f) { return '<figure><img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" loading="lazy" decoding="async"><figcaption class="tabela__fonte">Fonte: ' + esc(f.fonte) + '</figcaption></figure>'; }).join(''), true);
    }

    // ------------------------------------------------ 6. negócio
    if (c.negocio) {
      h += '<section class="secao secao--grafite" id="negocio" data-fundo="escuro" aria-labelledby="negocio-t"><div class="largura">' +
        '<div class="cabeca revelar"><p class="rotulo" style="color:var(--menta)">6. Leitura para o negócio</p><h2 id="negocio-t">Qual modelo usar depende da ação</h2><p class="cabeca__lead">' + esc(c.negocio.resumo) + '</p></div>' +
        '<ul class="eixos revelar" role="list">' + c.negocio.eixos.map(function (e) { return '<li><h3>' + esc(e.titulo) + '</h3><p>' + esc(e.texto) + '</p></li>'; }).join('') + '</ul>' +
        '<p class="nota revelar" style="margin-top:48px;max-width:72ch">' + esc(c.negocio.aviso) + '</p></div></section>';
    }

    // ------------------------------------------------ 7. limitações e evolução
    if (c.limitacoes) {
      h += '<section class="secao secao--branco" id="limitacoes" data-fundo="claro" aria-labelledby="limitacoes-t"><div class="largura">' +
        '<div class="cabeca revelar"><p class="rotulo">7. Limitações e evolução</p><h2 id="limitacoes-t">O que o estudo não mostra, ainda</h2></div>' +
        '<div class="listas revelar"><div><h3>Limitações</h3>' + lista(c.limitacoes) + '</div>' +
        '<div class="futuro"><h3>Próximos passos <span class="etiqueta">Futuro, não executado</span></h3>' + lista(c.proximosPassos || []) + '</div></div></div></section>';
    }

    // ------------------------------------------------ fechamento
    h += '<section class="secao secao--verde" id="contato" data-fundo="verde" aria-labelledby="fim-t"><div class="largura grade">' +
      '<div class="contato__titulo revelar"><h2 id="fim-t">Quer ver o trabalho completo?</h2><p>O TCC traz a metodologia, as tabelas e as referências. Para conversar sobre o projeto, escreva.</p>' +
      '<div class="acoes contato__acoes">' +
      (tcc ? '<a class="btn btn--preto" href="' + esc(tcc.url) + '" target="_blank" rel="noopener noreferrer">' + esc(tcc.label) + '<span class="sr"> (' + esc(tcc.tamanho) + ', abre em nova aba)</span></a>' : '') +
      '<a class="btn btn--contorno" href="/douglas-portifolio#projetos">Voltar aos projetos</a></div></div>' +
      '<dl class="contato__lista revelar"><div><dt>E-mail</dt><dd><a href="mailto:douglascaldeirasilva@hotmail.com">douglascaldeirasilva@hotmail.com</a></dd></div>' +
      '<div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/douglas-caldeira-silva-b2754a156" target="_blank" rel="noopener noreferrer">douglas-caldeira-silva<span class="sr"> (abre em nova aba)</span></a></dd></div></dl>' +
      '</div></section>';

    main.innerHTML = h;
  };
})();
