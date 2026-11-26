/* =====================================================================================================
   CADASTRO DO PORTFÓLIO: o único arquivo que precisa mudar para adicionar ou editar projetos.
   A página lê este arquivo e monta cards, filtros, painel de detalhes e estudos de caso sozinha.

   COMO ADICIONAR UM PROJETO
   1. Copie um bloco de PROJETOS (de { até },) e cole na posição em que ele deve aparecer.
   2. Troque id e slug (sem espaço nem acento), textos e imagens. Coloque as imagens em assets/img/projetos/.
   3. Use status: 'publicado' para aparecer; 'rascunho' esconde sem apagar.
   4. O filtro da categoria aparece sozinho quando existe pelo menos um projeto publicado nela.

   REGRAS DE HONESTIDADE (valem para todo projeto)
   - Campo sem informação confirmada fica null ou [] e simplesmente não aparece na página.
   - outcomes / results: só números medidos de verdade, com a fonte em "fonte".
   - Nada de cliente, volume, ganho financeiro, repositório, API ou iframe que não exista.

   TIPOS (type) e o que a página faz com cada um
   - 'dashboard'          : botão "Explorar dashboard". embedUrl abre na janela (computador) ou em nova aba (celular).
   - 'ciencia-de-dados'   : botão "Explorar estudo de caso" (caseStudyUrl). Sem iframe.
   - 'automacao' | 'engenharia-de-dados' | 'aplicacao' : botão com actionLabel levando a externalUrl, quando houver.

   O CAMPO visual
   - Com thumbnail (print real), a imagem aparece no card.
   - Sem print, visual: 'metricas' desenha no card a comparação de métricas do próprio caseStudy.results.
   ===================================================================================================== */

window.PORTFOLIO = {

  perfil: {
    nome: 'Douglas Caldeira Silva',
    // Arquivos públicos. Se um PDF sair da pasta docs/, troque por null e o botão some.
    curriculo: { url: '/douglas-portifolio/docs/curriculo-douglas-caldeira-silva.pdf', tamanho: 'PDF, 350 KB' },
    email: 'douglascaldeirasilva@hotmail.com',
    linkedin: 'https://www.linkedin.com/in/douglas-caldeira-silva-b2754a156',
    whatsapp: 'https://wa.me/5531989395424?text=' + encodeURIComponent('Olá, Douglas! Vi seu portfólio e gostaria de conversar.'),
    whatsappTexto: '(31) 98939-5424',
    cidade: 'Belo Horizonte, MG'
  },

  // Rótulos dos filtros, na ordem em que aparecem. Categoria sem projeto publicado não vira filtro.
  categorias: [
    { id: 'financeiro', rotulo: 'Financeiro' },
    { id: 'comercial', rotulo: 'Comercial' },
    { id: 'ciencia-de-dados', rotulo: 'Ciência de Dados' },
    { id: 'imobiliario', rotulo: 'Imobiliário' },
    { id: 'automacao', rotulo: 'Automação' },
    { id: 'engenharia-de-dados', rotulo: 'Engenharia de dados' },
    { id: 'aplicacao', rotulo: 'Aplicações' }
  ],

  projetos: [
    {
      id: 'zuper-fraud-intelligence', slug: 'zuper-fraud-intelligence', status: 'publicado', featured: true,
      type: 'ciencia-de-dados', category: 'ciencia-de-dados', categoryLabel: 'Ciência de Dados · Fraude · MLOps',
      badge: 'Projeto de estudo com dados públicos',
      title: 'Zuper Fraud Intelligence: detecção de fraude e decisão de risco em tempo real',
      subtitle: 'Do dado bruto à decisão: features de comportamento, modelo calibrado, decisão por custo e operação monitorada.',
      summary: 'Plataforma antifraude de ponta a ponta com dados sintéticos públicos (Sparkov). Calcula o histórico do cartão no BigQuery, decide entre aprovar, verificar ou reter pelo custo esperado e serve tudo numa API com Redis, Streams e MLflow, com monitoramento mês a mês do modelo congelado. No teste, 99,3% do valor fraudado foi sinalizado com 99,18% das compras aprovadas sem atrito (custos são premissas editáveis).',
      businessQuestion: 'Como barrar a fraude sem barrar o cliente bom, sabendo que cada decisão tem um custo?',
      identification: 'Projeto de estudo com dados públicos sintéticos. Sem ligação com banco real.',
      technologies: ['BigQuery', 'SQL', 'Python', 'XGBoost', 'Optuna', 'MLflow', 'FastAPI', 'Redis Streams', 'Docker', 'Next.js'],
      outcomes: [],
      illustrativeData: false,
      externalUrl: 'https://fraude-analytics.zuperdata.com.br',
      actionLabel: 'Abrir a aplicação',
      thumbnail: { base: '/douglas-portifolio/assets/img/projetos/zfi-como-funciona', larguras: [480, 800, 1216], w: 1216, h: 760,
                   alt: 'Tela inicial do Zuper Fraud Intelligence: arquitetura em três faixas (operação em tempo real, dados e MLOps, decisão e impacto) com a etapa do motor de decisão em destaque' },
      documents: [],
      code: [{ label: 'Ver código no GitHub', url: 'https://github.com/douglas-data99/zuper-fraud-intelligence' }],
      figures: []
    },

    /* ------------------------------------------------------------------ DRE */
    {
      id: 'dre', slug: 'dre', status: 'publicado', featured: true,
      type: 'dashboard', category: 'financeiro', categoryLabel: 'Inteligência financeira',
      title: 'DRE com orçado e realizado',
      summary: 'Painel de demonstração do resultado com receitas, custos e lucro, comparando orçado e realizado conta a conta.',
      businessQuestion: 'Quanto a empresa faturou, gastou e lucrou no mês, e em quais contas o realizado se afastou do orçado?',
      context: 'Painel de demonstração publicado no portfólio da Zuper Data para mostrar como uma DRE gerencial pode ser explorada em Power BI.',
      questions: [
        'Qual foi a receita bruta e a receita líquida do período?',
        'Quanto custos, despesas e impostos consumiram do resultado?',
        'Em quais contas o realizado ficou acima ou abaixo do orçado, e em quanto?'
      ],
      features: [
        'Indicadores de lucro líquido, receita bruta e custos de venda, com linha de tendência',
        'Matriz da DRE por conta gerencial com realizado, orçado e desvio percentual',
        'Sinalização visual do desvio em cada conta',
        'Leitura por mês'
      ],
      contribution: null,           // preencher quando confirmado
      technologies: ['Power BI'],
      outcomes: [],
      illustrativeData: false,
      thumbnail: { base: '/douglas-portifolio/assets/img/projetos/pbi-dre', larguras: [480, 800, 1216], w: 1216, h: 760,
        alt: 'Prévia do painel de DRE: indicadores de lucro líquido, receita bruta e custos de venda e a tabela da DRE com realizado, orçado e desvio por conta.' },
      embedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMTcxN2M0ZTEtNzRhOC00MjZjLWJiZDMtZWJjNjI2N2E5MDBiIiwidCI6ImQ0MTkzMGRmLTEyMzItNDk5ZC1hZDE1LTA5ZTBjZDBhNDQyYiJ9',
      externalUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMTcxN2M0ZTEtNzRhOC00MjZjLWJiZDMtZWJjNjI2N2E5MDBiIiwidCI6ImQ0MTkzMGRmLTEyMzItNDk5ZC1hZDE1LTA5ZTBjZDBhNDQyYiJ9',
      embedTitle: 'Painel de DRE com orçado e realizado, em Power BI'
    },

    /* ------------------------------------------------------------------ Vendas */
    {
      id: 'vendas', slug: 'vendas', status: 'publicado', featured: true,
      type: 'dashboard', category: 'comercial', categoryLabel: 'Inteligência comercial',
      title: 'Vendas de uma rede de varejo',
      summary: 'Faturamento, margem, produtos e lojas de uma rede de varejo numa tela só, com comparação contra o ano anterior.',
      businessQuestion: 'Quais lojas, produtos e gerentes puxam o faturamento e a margem, e como o ano se compara ao anterior?',
      context: 'Painel de demonstração publicado no portfólio da Zuper Data para acompanhamento comercial de uma rede de lojas.',
      questions: [
        'Quanto a rede faturou, com qual margem e qual ticket médio?',
        'Quais produtos e subcategorias mais vendem e mais faturam?',
        'Como cada mês se compara ao mesmo mês do ano anterior?',
        'Quais lojas e gerentes se destacam, nas vendas físicas e online?'
      ],
      features: [
        'Indicadores de faturamento, margem, ticket médio, SKUs vendidas e quantidade de vendas',
        'Ranking de produtos e faturamento por subcategoria',
        'Evolução mensal do faturamento contra o ano anterior',
        'Tabela por canal e gerente com variação sobre o ano anterior',
        'Quantidade vendida por loja'
      ],
      contribution: null,
      technologies: ['Power BI'],
      outcomes: [],
      illustrativeData: false,
      thumbnail: { base: '/douglas-portifolio/assets/img/projetos/pbi-vendas', larguras: [480, 800, 1216], w: 1216, h: 760,
        alt: 'Prévia do painel de vendas: indicadores de faturamento e margem, produtos mais vendidos, evolução mensal contra o ano anterior e vendas por loja.' },
      embedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiNThkY2YwYjEtMzMwYi00YmVkLTk0YTctZTgwMThiMjVmNDJkIiwidCI6ImQ0MTkzMGRmLTEyMzItNDk5ZC1hZDE1LTA5ZTBjZDBhNDQyYiJ9&pageName=ReportSection',
      externalUrl: 'https://app.powerbi.com/view?r=eyJrIjoiNThkY2YwYjEtMzMwYi00YmVkLTk0YTctZTgwMThiMjVmNDJkIiwidCI6ImQ0MTkzMGRmLTEyMzItNDk5ZC1hZDE1LTA5ZTBjZDBhNDQyYiJ9&pageName=ReportSection',
      embedTitle: 'Painel de vendas de uma rede de varejo, em Power BI'
    },

    /* ------------------------------------------------------------------ Churn (TCC) */
    {
      id: 'churn-igaming', slug: 'churn-igaming', status: 'publicado', featured: true,
      type: 'ciencia-de-dados', category: 'ciencia-de-dados', categoryLabel: 'Ciência de Dados · Modelagem Estatística',
      badge: 'Projeto acadêmico aplicado',
      title: 'Predição de churn em iGaming',
      subtitle: 'Dados comportamentais e transacionais para identificar risco de inatividade e apoiar decisões de relacionamento.',
      summary: 'Desenvolvimento e avaliação de modelos de classificação para estimar risco de churn em uma plataforma de iGaming, com engenharia de atributos, processamento em PySpark e validação temporal.',
      businessQuestion: 'Sem contrato de permanência, como saber quais usuários estão perto de ficar inativos antes que isso aconteça?',
      identification: 'Projeto acadêmico aplicado. MBA em Data Science e Analytics, USP/ESALQ.',
      technologies: ['Databricks', 'SQL', 'Python', 'PySpark', 'Spark ML', 'scikit-learn (métricas complementares)'],
      outcomes: [],                  // impacto de negócio não foi medido: fica vazio de propósito
      illustrativeData: false,
      visual: 'metricas',            // sem print: o card desenha a comparação de métricas abaixo
      caseStudyUrl: '/douglas-portifolio/churn-igaming',
      documents: [
        { label: 'Ler o TCC', url: '/douglas-portifolio/docs/tcc-douglas-caldeira-silva-churn-igaming.pdf', tamanho: 'PDF, 470 KB' }
      ],
      code: [],                      // futuro: { label: 'Notebook', url: '...' } quando houver código público
      figures: [],                   // futuro: figuras verificadas do TCC { src, alt, fonte }

      caseStudy: {
        orientacao: 'Orientação: Prof. Nuno Manoel Martins Dias Fouto (FEA USP).',

        problema: {
          resumo: 'Em plataformas sem contrato de permanência, o abandono não aparece como cancelamento. O usuário simplesmente para de movimentar a conta.',
          texto: [
            'O estudo investigou como sinais comportamentais e transacionais podem ajudar a estimar a probabilidade de inatividade de cada usuário.',
            'A utilidade potencial está na segmentação e na priorização de ações de relacionamento: saber com quem falar primeiro. O trabalho não mediu redução de churn, aumento de receita ou retorno financeiro, porque não houve experimento operacional.'
          ]
        },

        dados: {
          numeros: [
            { valor: '97.928', rotulo: 'usuários' },
            { valor: '4.109.208', rotulo: 'observações' },
            { valor: 'Jan/2025', rotulo: 'coorte do primeiro depósito, acompanhada ao longo de 2025' }
          ],
          nota: 'Números da extração inicial, antes da preparação. Não são o tamanho do conjunto de teste.',
          empresa: 'Dados secundários de uma empresa do setor de iGaming, cuja identidade foi preservada por confidencialidade.',
          etapas: [
            { titulo: 'Extração', texto: 'Consultas SQL sobre a base diária de indicadores por usuário.' },
            { titulo: 'Tratamento', texto: 'Tipos padronizados, duplicidades e datas inconsistentes verificadas; registros anteriores ao primeiro depósito excluídos.' },
            { titulo: 'Painel diário', texto: 'Uma linha por usuário e por dia, incluindo os dias sem movimentação, para a inatividade aparecer na base.' },
            { titulo: 'Atributos', texto: 'Recência, frequência, intensidade financeira e tempo de relacionamento, em janelas de 15 e 30 dias.' },
            { titulo: 'Rótulos', texto: 'O alvo olha para o futuro; os preditores usam só o histórico disponível até a data de referência.' }
          ],
          detalhes: [
            'Foram excluídas 97.835 observações em que a data do primeiro depósito era posterior à data de referência.',
            'Instâncias sem janela futura suficiente para o rótulo também saíram, para evitar vazamento temporal: 122.095 no cenário de 15 dias e 231.706 no de 30 dias.',
            'Com o painel diário completo, o número de instâncias cresceu bastante, porque os dias sem movimentação passaram a ser linhas da base.',
            'Variáveis de partida: valor do primeiro depósito, valor e quantidade de depósitos e saques, cashback, turnover e prêmio de cassino e GGR.'
          ]
        },

        definicao: {
          resumo: 'Churn, aqui, é uma definição operacional de inatividade, e não abandono permanente.',
          janelas: [
            { rotulo: '15 dias', texto: 'consecutivos sem depósito ou saque', principal: false },
            { rotulo: '30 dias', texto: 'consecutivos sem depósito ou saque', principal: true }
          ],
          texto: 'As duas janelas foram avaliadas. A de 30 dias virou o cenário principal por ser menos sensível a pausas curtas, típicas de uso intermitente. O usuário pode voltar a movimentar a conta depois: o rótulo descreve um estado de inatividade, e não um desligamento definitivo.'
        },

        // Fluxo compacto mostrado no topo do estudo de caso
        fluxo: [
          { titulo: 'Dados', texto: 'SQL no Databricks' },
          { titulo: 'Preparação', texto: 'Painel diário em PySpark' },
          { titulo: 'Atributos', texto: 'Recência, frequência, valor, tempo' },
          { titulo: 'Modelos', texto: 'Regressão Logística e Random Forest' },
          { titulo: 'Avaliação', texto: 'Holdout temporal' }
        ],

        modelagem: {
          resumo: 'Dois classificadores, na especificação conservadora, avaliados com separação no tempo.',
          conservadora: 'A especificação conservadora excluiu variáveis próximas demais da própria definição de churn, para o resultado não depender de marcadores quase imediatos do evento.',
          corte: 'Holdout temporal com corte em 25 de setembro de 2025: só observações posteriores entram no teste.',
          modelos: [
            { nome: 'Regressão Logística conservadora', treino: '739.349', teste: '197.232' },
            { nome: 'Random Forest conservador', treino: '738.995', teste: '196.979' }
          ],
          notaTamanhos: 'Os dois modelos foram avaliados em conjuntos de tamanhos ligeiramente diferentes, conforme a configuração analítica de cada um descrita no trabalho.',
          detalhes: [
            'Ambiente: Databricks. Extração em SQL; preparação, atributos, painel diário e rótulos em PySpark.',
            'Bibliotecas: pyspark.sql, pyspark.sql.functions, pyspark.sql.window, pyspark.ml.feature, pyspark.ml.classification e pyspark.ml.evaluation, com sklearn.metrics para o cálculo complementar das métricas.',
            'Regressão Logística como modelo principal e linha de base, pela interpretabilidade; Random Forest como comparação, por capturar relações não lineares e interações entre variáveis.'
          ]
        },

        // Tabela 5 do TCC. Ao acrescentar resultados novos, mantenha a fonte.
        results: {
          titulo: 'Resultados reportados no estudo acadêmico',
          fonte: 'Tabela 5 do TCC, cenário de churn em 30 dias.',
          modelos: ['Regressão Logística', 'Random Forest'],
          metricas: [
            { nome: 'Acurácia', valores: [0.8980, 0.8976] },
            { nome: 'AUC-ROC', valores: [0.9212, 0.9044] },
            { nome: 'AUC-PR', valores: [0.9743, 0.9641] },
            { nome: 'Precisão', valores: [0.9232, 0.9127] },
            { nome: 'Recall', valores: [0.9540, 0.9664] },
            { nome: 'F1-score', valores: [0.9384, 0.9388] }
          ],
          destaques: [
            { valor: '0,9212', rotulo: 'AUC-ROC da Regressão Logística' },
            { valor: '0,9664', rotulo: 'Recall do Random Forest' },
            { valor: 'Temporal', rotulo: 'Treino e teste separados no tempo' }
          ],
          leitura: 'A Regressão Logística foi escolhida como alternativa principal pelo equilíbrio entre desempenho e interpretabilidade. O Random Forest teve recall ligeiramente superior e F1-score praticamente equivalente.',
          cuidado: 'A classe positiva (churn) representava 73,90% do painel rotulado no cenário de 30 dias. Por isso, acurácia e AUC-PR precisam ser lidas considerando essa distribuição: um modelo que sempre respondesse “churn” já acertaria muito. Essa proporção se refere ao painel rotulado, e não necessariamente a cada conjunto de teste. AUC-PR também não é acurácia.'
        },

        // Tabela 7 do TCC: importância relativa no Random Forest (não é relação causal)
        importancia: {
          titulo: 'Variáveis com maior importância no Random Forest',
          fonte: 'Tabela 7 do TCC.',
          nota: 'Importância relativa para separar as classes neste conjunto. Não demonstra causa.',
          itens: [
            { nome: 'dias_ativos_15d', valor: 0.1636 },
            { nome: 'qtd_deposito_15d', valor: 0.1022 },
            { nome: 'qtd_deposito_30d', valor: 0.0867 },
            { nome: 'deposito_15d', valor: 0.0827 },
            { nome: 'proporcao_dias_ativos_30d', valor: 0.0674 },
            { nome: 'deposito_30d', valor: 0.0585 }
          ]
        },

        negocio: {
          resumo: 'Escolher entre os modelos é escolher um equilíbrio, e não um vencedor absoluto.',
          eixos: [
            { titulo: 'Encontrar mais casos', texto: 'Recall maior identifica mais usuários que de fato ficam inativos. O Random Forest foi um pouco mais longe aqui.' },
            { titulo: 'Acionar menos à toa', texto: 'Precisão maior reduz contatos e incentivos enviados a quem não ia parar. A Regressão Logística foi melhor aqui.' },
            { titulo: 'Explicar o resultado', texto: 'Um modelo mais simples é mais fácil de interpretar, auditar e comunicar para as áreas de negócio.' }
          ],
          aviso: 'Desempenho estatístico não é garantia de eficácia de campanha: isso só se mede com teste em operação.'
        },

        limitacoes: [
          'Estudo em uma única empresa e num recorte de tempo específico.',
          'Os resultados dependem da definição operacional de churn adotada.',
          'Variáveis muito recentes podem favorecer a identificação de inatividade próxima.',
          'É preciso validar em outros períodos e outras bases.',
          'Não há comprovação de impacto financeiro nem implantação contínua em produção.'
        ],
        proximosPassos: [
          'Validação temporal adicional',
          'Calibração dos escores',
          'Avaliação de limiares de decisão',
          'Integração com métricas de valor do cliente e retorno das ações de relacionamento'
        ]
      }
    },

    /* ------------------------------------------------------------------ Veículos */
    {
      id: 'fraude-abertura-de-contas', slug: 'fraude-abertura-de-contas', status: 'publicado', featured: false,
      type: 'ciencia-de-dados', category: 'ciencia-de-dados', categoryLabel: 'Ciência de Dados · Fraude',
      badge: 'Projeto de estudo com dados públicos',
      title: 'Fraude em abertura de contas: comparação de modelos',
      subtitle: 'Bank Account Fraud (Feedzai, NeurIPS 2022): 1 milhão de pedidos sintéticos.',
      summary: 'Comparação de Regressão Logística, Random Forest, XGBoost, LightGBM e Isolation Forest com divisão no tempo. O XGBoost pegou 52,6% das fraudes com 5% de falso positivo no teste. Inclui calibração, corte por custo, SHAP e uma conferência de viés por idade.',
      businessQuestion: 'Qual modelo separa melhor pedidos de conta fraudulentos e em que ponto de corte ele deve operar?',
      identification: 'Projeto de estudo com dados públicos sintéticos.',
      technologies: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'SHAP'],
      outcomes: [],
      illustrativeData: false,
      externalUrl: 'https://github.com/douglas-data99/deteccao-fraude-abertura-de-contas',
      actionLabel: 'Ver estudo no GitHub',
      thumbnail: { base: '/douglas-portifolio/assets/img/projetos/baf-curvas', larguras: [480, 800, 1216], w: 1216, h: 760,
                   alt: 'Curvas de precisão e recall e trecho inicial da ROC dos modelos no período de teste' },
      documents: [],
      code: [],
      figures: []
    },
    {
      id: 'veiculos', slug: 'veiculos', status: 'publicado', featured: false,
      type: 'dashboard', category: 'comercial', categoryLabel: 'Inteligência comercial',
      title: 'Vendas de veículos',
      summary: 'Vendas por modelo, metas e desempenho de cada vendedor de uma revenda, com filtros por ano, mês e vendedor.',
      businessQuestion: 'Quais modelos e vendedores estão batendo a meta, e como o faturamento evolui ao longo do ano?',
      context: 'Painel de demonstração publicado no portfólio da Zuper Data. Os números são ilustrativos.',
      questions: [
        'Quanto a revenda faturou e vendeu, e quanto isso representa da meta?',
        'Quais modelos mais vendem?',
        'Quais vendedores estão acima da meta?'
      ],
      features: [
        'Indicadores de faturamento, total de vendas e quantidade vendida contra a meta',
        'Vendas por modelo de carro',
        'Faturamento mensal contra o ano anterior',
        'Ranking de vendedores com percentual da meta',
        'Filtros por ano, mês e vendedor'
      ],
      contribution: null,
      technologies: ['Power BI'],
      outcomes: [],
      illustrativeData: true,
      thumbnail: { base: '/douglas-portifolio/assets/img/projetos/pbi-carros', larguras: [480, 800, 1216], w: 1216, h: 760,
        alt: 'Prévia do painel de veículos: faturamento e vendas contra a meta, vendas por modelo, faturamento mensal e ranking de vendedores.' },
      embedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMmQ2ZTFmYjYtZjI3Yi00YWFhLTllODgtMTNjMDNiMDNhMjhkIiwidCI6ImQ0MTkzMGRmLTEyMzItNDk5ZC1hZDE1LTA5ZTBjZDBhNDQyYiJ9&pageName=ReportSection',
      externalUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMmQ2ZTFmYjYtZjI3Yi00YWFhLTllODgtMTNjMDNiMDNhMjhkIiwidCI6ImQ0MTkzMGRmLTEyMzItNDk5ZC1hZDE1LTA5ZTBjZDBhNDQyYiJ9&pageName=ReportSection',
      embedTitle: 'Painel de vendas de veículos com metas e vendedores, em Power BI (dados ilustrativos)'
    },

    /* ------------------------------------------------------------------ Imóveis da Caixa */
    {
      id: 'imoveis-caixa', slug: 'imoveis-caixa', status: 'publicado', featured: false,
      type: 'dashboard', category: 'imobiliario', categoryLabel: 'Mercado imobiliário',
      title: 'Imóveis da Caixa por estado',
      summary: 'Comparação de preço, valor de avaliação e desconto dos imóveis anunciados pela Caixa, com mapa e filtros por estado, região, cidade e modalidade de venda.',
      businessQuestion: 'Em quais estados os imóveis anunciados pela Caixa têm preço mais alto, e qual é o desconto médio sobre a avaliação?',
      context: 'Estudo do portfólio da Zuper Data. Não há vínculo com a Caixa Econômica Federal. O próprio painel informa atualização em 20/10/2023.',
      questions: [
        'Quantos imóveis há em cada estado?',
        'Qual é a média de preço e de valor de avaliação por estado?',
        'Qual é o desconto médio?'
      ],
      features: [
        'Indicadores de quantidade de imóveis, média de preço, média de avaliação e média de desconto',
        'Mapa com a distribuição dos imóveis por estado',
        'Média de preço por estado',
        'Tabela por unidade federativa',
        'Filtros por estado, região, cidade e modalidade de venda'
      ],
      contribution: null,
      technologies: ['Power BI'],
      outcomes: [],
      illustrativeData: false,
      thumbnail: { base: '/douglas-portifolio/assets/img/projetos/pbi-caixa', larguras: [480, 800, 1216], w: 1216, h: 760,
        alt: 'Prévia do painel de imóveis da Caixa: mapa do Brasil com imóveis por estado, média de preço por estado e tabela com preço, avaliação e desconto.' },
      embedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiODhmZDJhNWEtMGNjNS00YzVkLTk4ZjEtZTlmNGRiNTQxN2RiIiwidCI6ImQ0MTkzMGRmLTEyMzItNDk5ZC1hZDE1LTA5ZTBjZDBhNDQyYiJ9&pageName=ReportSectiona8847981ba5ff6e97041',
      externalUrl: 'https://app.powerbi.com/view?r=eyJrIjoiODhmZDJhNWEtMGNjNS00YzVkLTk4ZjEtZTlmNGRiNTQxN2RiIiwidCI6ImQ0MTkzMGRmLTEyMzItNDk5ZC1hZDE1LTA5ZTBjZDBhNDQyYiJ9&pageName=ReportSectiona8847981ba5ff6e97041',
      embedTitle: 'Painel de imóveis da Caixa por estado, em Power BI'
    }

    /* ------------------------------------------------------------------ MODELO (copie, descomente e preencha)
    ,{
      id: 'novo-projeto', slug: 'novo-projeto', status: 'rascunho', featured: false,
      type: 'ciencia-de-dados',            // dashboard | ciencia-de-dados | automacao | engenharia-de-dados | aplicacao
      category: 'ciencia-de-dados', categoryLabel: 'Ciência de Dados',
      badge: null,                         // ex.: 'Projeto acadêmico aplicado'
      title: '', summary: '', businessQuestion: '',
      context: '', questions: [], features: [], contribution: null,
      technologies: [], outcomes: [],      // outcomes: [{ valor: '', rotulo: '', fonte: '' }] só se medido
      illustrativeData: false,
      thumbnail: null,                     // { base: '/douglas-portifolio/assets/img/projetos/nome', larguras: [480, 800, 1216], w: 1216, h: 760, alt: '' }
      visual: null,                        // 'metricas' quando há caseStudy.results e não há print
      embedUrl: null, externalUrl: null, actionLabel: null,
      caseStudyUrl: null,                  // página própria, ex.: '/douglas-portifolio/novo-projeto'
      documents: [], code: [], figures: []
    }
    */
  ]
};
