# Portfólio do Douglas Caldeira Silva

Rota planejada: `zuperdata.com.br/douglas-portifolio` (estudo de caso em `/douglas-portifolio/churn-igaming`).
Site estático (HTML, CSS e JS, sem build), com o sistema visual da Zuper Data. **Ainda não publicado.**

## Ver no computador

Os caminhos começam em `/douglas-portifolio/`, como no ar. Para testar, sirva uma pasta que tenha esta pasta com o nome `douglas-portifolio` dentro:

```powershell
# uma vez: cria a pasta de teste com um atalho para esta pasta
New-Item -ItemType Directory -Force C:\temp\raiz
New-Item -ItemType Junction -Path C:\temp\raiz\douglas-portifolio -Target "C:\Users\Douglas\Documents\SITES\zuperdata-douglas-portifolio"
# sempre que quiser ver
cd C:\temp\raiz; python -m http.server 8765
```

Abra `http://127.0.0.1:8765/douglas-portifolio/`.

## Onde fica cada coisa

| Arquivo | Para quê |
|---|---|
| `index.html` | Página principal (capa, experiência, competências, sobre, contato) |
| `churn-igaming/index.html` | Página do estudo de caso (o conteúdo vem do cadastro) |
| `assets/js/dados.js` | **Cadastro**: perfil, categorias, projetos e estudo de caso. É o único arquivo a editar para adicionar projeto |
| `assets/js/portfolio.js` | Cards, filtros, gaveta "Sobre o projeto", janela do Power BI, cabeçalho, menu |
| `assets/js/estudo.js` | Monta o estudo de caso a partir do cadastro |
| `assets/css/portfolio.css` | Estilo (tokens da Zuper) |
| `assets/js/constelacao.js`, `efeitos/glass-effect/` | Copiados do site da Zuper: partículas do topo e vidro do cabeçalho |
| `docs/` | PDFs públicos: currículo e **cópia pública** do TCC (sem endereço residencial) |
| `tcc/` | **Originais do TCC. Não publicar.** Ficam fora do git (`.gitignore`) |

## Adicionar um projeto

1. Abra `assets/js/dados.js`, copie o bloco MODELO do fim da lista e preencha.
2. Imagens em `assets/img/projetos/` com 480, 800 e 1216 px de largura (`nome-480.webp` etc.).
3. `status: 'publicado'` para aparecer. O filtro da categoria nasce sozinho.
4. Projeto de ciência de dados com página própria: copie a pasta `churn-igaming/`, troque o nome da pasta, o `data-projeto` do `<body>` e o título. Preencha `caseStudy` no cadastro.
5. Campo sem informação confirmada fica `null` ou `[]` e não aparece.

## Publicar (quando o Douglas pedir)

1. Copie esta pasta para `zuperdata_site/douglas-portifolio/`, **sem** a pasta `tcc/` e sem este LEIA-ME.
2. Se quiser que o Google indexe, tire `<meta name="robots" content="noindex">` das duas páginas.
3. Teste em 390, 768 e 1440 px e publique pelo fluxo normal do site da Zuper.

## Pendências de conteúdo

- "Minha contribuição" dos quatro painéis está vazia. Preencha `contribution` quando confirmar.
- A Tabela 6 do TCC (matrizes de confusão) soma 196.525 (Regressão Logística) e 196.843 (Random Forest), e não 197.232 e 196.979 como os conjuntos de teste. Por isso ela ficou fora da página. Se a diferença for explicada, dá para incluir.
