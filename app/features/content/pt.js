// pt text of /features. Mirrors content/en.js.
const content = {
 "meta": {
  "title": "Recursos",
  "subtitle": "Tudo dentro do OpenAlgo, um ecossistema de trading completo",
  "intro": "O OpenAlgo é um ecossistema de trading completo, gratuito, de código aberto e auto-hospedado para traders e investidores. Crie gráficos, analise opções, teste ideias, execute estratégias, automatize ordens em 40 plugins de corretoras e consulte um agente de AI, tudo a partir do seu próprio servidor. Os recursos principais vêm primeiro; os recursos menores e para usuários avançados estão listados mais abaixo.",
  "updated": "Cobre o OpenAlgo 2.0.4.2, lançado em 13 de dezembro de 2026",
  "company": "O OpenAlgo faz parte do Openflare Technologies Ecosystem, criado por Rajandran R e desenvolvido e mantido pela Openflare Technologies."
 },
 "stats": [
  {
   "value": "40",
   "label": "Plugins de corretoras"
  },
  {
   "value": "20",
   "label": "Ferramentas de opções e portfólio"
  },
  {
   "value": "113",
   "label": "Indicadores de gráfico integrados"
  },
  {
   "value": "90",
   "label": "Ferramentas de desenho"
  },
  {
   "value": "12+",
   "label": "SDKs e conectores"
  },
  {
   "value": "190+",
   "label": "Recursos nesta página"
  }
 ],
 "ui": {
  "jumpTo": "Ir para",
  "searchLabel": "Buscar recursos",
  "searchPlaceholder": "Buscar recursos, por exemplo straddle, GTT, Telegram",
  "clear": "Limpar busca",
  "resultsOne": "1 recurso corresponde",
  "resultsMany": "{n} recursos correspondem",
  "noResults": "Nenhum recurso corresponde à sua busca. Tente outra palavra ou limpe a busca.",
  "newBadge": "Novo",
  "newNote": "Novo indica recursos adicionados ou substancialmente atualizados entre meados de outubro e 13 de dezembro de 2026.",
  "showAll": "Mostrar todos os recursos"
 },
 "apiList": {
  "title": "Cobertura da API REST",
  "intro": "A API REST /api/v1 cobre ordens, GTT, livros e conta, dados de mercado, símbolos, análises de opções, ferramentas de portfólio, o calendário de mercado, modo Analyzer, notificações e o módulo de estratégia.",
  "head": [
   "Área",
   "Endpoints"
  ],
  "rows": [
   [
    "Ordens",
    "Envio, inteligente, modificação, cancelamento, cancelar todas, fechar posição, cesta, divisão, ordem de opções, multi-ordem de opções, status da ordem"
   ],
   [
    "GTT",
    "Envio, modificação, cancelamento e livro de ordens GTT"
   ],
   [
    "Livros e conta",
    "Livro de ordens, livro de negócios, livro de posições, custódia, fundos, margem, taxas, posição aberta, P&L"
   ],
   [
    "Dados de mercado",
    "Cotações, multi-cotações, profundidade, histórico, ticker, intervalos, instrumentos, gráfico"
   ],
   [
    "Símbolos",
    "Símbolo, busca, vencimento, símbolo de opção, futuro sintético"
   ],
   [
    "Análises de opções",
    "Option chain, gregas de opções, multi-gregas de opções"
   ],
   [
    "Portfólio e ferramentas",
    "Backtests de portfólio e tearsheets, backtests de SIP, rotação setorial"
   ],
   [
    "Calendário",
    "Feriados de mercado e horários de mercado"
   ],
   [
    "Analyzer",
    "Status e alternância do Analyzer, ping"
   ],
   [
    "Notificações",
    "Notificações de Telegram, WhatsApp, Slack e Discord"
   ],
   [
    "Módulo de estratégia",
    "Lista, status, iniciar, parar, fechar tudo, fechar perna, execuções, ordens, eventos"
   ]
  ]
 },
 "closing": {
  "title": "Comece com o OpenAlgo",
  "body": "Baixe o OpenAlgo, conecte sua corretora e explore todos os recursos em seu próprio servidor.",
  "download": "Download",
  "docs": "Documentação",
  "licensing": "Licenciamento"
 },
 "tiers": [
  {
   "id": "major",
   "title": "Principais recursos para traders e investidores",
   "intro": "Os recursos que traders e investidores mais usam, e os que mais mudaram nos últimos dois meses.",
   "groups": [
    {
     "id": "major-all",
     "title": "",
     "items": [
      {
       "id": "charting-terminal",
       "title": "Terminal de Gráficos",
       "desc": "Um terminal de gráficos em tela cheia em /trading construído no OpenAlgo Charts, um motor canvas criado do zero com 19 tipos de gráficos, 113 indicadores integrados e 90 ferramentas de desenho. Leia o gráfico, defina alertas e opere a partir dele, tudo no feed ao vivo da sua corretora."
      },
      {
       "id": "openscript",
       "title": "OpenScript: Indicadores e Estratégias Personalizadas",
       "desc": "Escreva seus próprios estudos e estratégias em OpenScript, a linguagem de trading aberta embutida em /trading. O editor compila a cada salvamento e indica a linha, o erro e a correção. Faça o backtest de uma estratégia no gráfico e depois implante-a no servidor."
      },
      {
       "id": "ai-agent",
       "title": "Agente de Trading com AI Integrado e Bots",
       "desc": "Solicite um gráfico, um indicador, uma option chain ou uma estratégia em linguagem simples em /agent ou no painel lateral de /trading. Cada chat pertence a um bot com suas próprias instruções, modelo, memória, habilidades aprendidas, diário e limites. As respostas podem vir de qualquer modelo LiteLLM, do seu plano ChatGPT, de um modelo local do Ollama, ou do Claude Code, Codex e Grok Build conectados no seu servidor. Todas as ordens aguardam sua aprovação."
      },
      {
       "id": "agent-automations",
       "title": "Automações do Agente, Monitoramentos e Caixa de Entrada",
       "desc": "Um bot executa uma rotina em uma programação ao minuto, em um webhook ou em um evento de ordem, como Código, AI ou Checar e depois AI. Ele monitora um preço ou uma ordem e retorna quando isso acontece. A Caixa de Entrada mantém apenas o que precisa de você, e os resultados das rotinas são relatados no chat do bot e no Telegram, WhatsApp, Slack ou Discord."
      },
      {
       "id": "strategy-builder",
       "title": "Construtor de Estratégias de Opções",
       "desc": "Monte estratégias de opções de várias pernas, veja gregas ao vivo e o resultado no vencimento e no dia de hoje, teste cenários hipotéticos para preço, tempo e volatilidade, e envie a cesta completa para sua corretora em um único clique."
      },
      {
       "id": "option-chain",
       "title": "Option Chain ao Vivo",
       "desc": "Uma option chain ao vivo com gregas, open interest, volume e bid/ask para cada strike. Clique em qualquer strike para operá-lo instantaneamente ou abra-o no gráfico."
      },
      {
       "id": "options-analytics",
       "title": "Suíte de Análise de Opções",
       "desc": "Leia o posicionamento e a volatilidade com OI Tracker, OI Range, Max Pain, Straddle Chart, Straddle PnL Simulator, Volatility Surface, GEX Dashboard, Strike Profile, Gamma Density, IV Smile, OI Profile, Option Greeks e o scanner de Arbitragem de futuros."
      },
      {
       "id": "investor-tools",
       "title": "Ferramentas de Portfólio e para Investidores",
       "desc": "Para investidores: faça backtest de um portfólio ponderado contra um índice com custos reais, meça retornos de SIP com XIRR, avalie as posições em sua custódia e veja quais setores, ações e índices estão liderando ou ficando para trás no mapa de Rotação Setorial."
      },
      {
       "id": "sandbox",
       "title": "Modo Analyzer e Paper Trading Sandbox",
       "desc": "Pratique com Rs. 1 Crore de capital virtual sobre dados de mercado ao vivo: preços reais, margens reais e agora custos reais de corretagem e taxas regulatórias em cada execução, com risco zero para o seu dinheiro. Alterne qualquer fluxo de ordens entre Live e Analyze a partir da barra superior."
      },
      {
       "id": "unified-api",
       "title": "Uma Única API para 40 Plugins de Corretoras",
       "desc": "Uma API REST e um feed WebSocket funcionam em 40 plugins de corretoras, com um formato de símbolo comum. Escreva sua lógica de ordens uma vez e troque de corretora sem reescrever o código."
      },
      {
       "id": "companion-apps",
       "title": "Aplicativos Desktop, Mobile e TV com Login por Dispositivo",
       "desc": "O OpenAlgo Desktop executa o ecossistema no Windows, macOS e Linux sem nada para configurar. O OpenAlgo Mobile e o OpenAlgo TV se conectam com um código curto ou QR code aprovado por você na web, sem nunca ver sua chave de API, e a sua configuração de gráficos em /trading e listas de observação são sincronizadas com eles."
      },
      {
       "id": "strategy-module",
       "title": "Motor de Estratégia com Gestão de Risco",
       "desc": "Execute cestas de opções ou pernas baseadas em sinais em /strategy, implantadas a partir do OpenScript ou acionadas por alertas do TradingView, com stop-loss, alvo e trailing stop integrados por perna, trava de lucro mínimo da cesta e limite de perda diária que resiste a reinicializações."
      },
      {
       "id": "python-host",
       "title": "Hospedeiro de Estratégias Python",
       "desc": "Envie e execute suas estratégias Python dentro do OpenAlgo em /python, cada uma em seu próprio processo isolado, agendadas com horários de início e término em IST e logs ao vivo no navegador. Sem servidor extra, sem tarefas cron."
      },
      {
       "id": "sdk-backtesting",
       "title": "Backtest e Trading ao Vivo com SDK em Python",
       "desc": "O OpenAlgo Python SDK 2.4.1 faz backtest de estratégias com corretagem e impostos indianos, gera um tearsheet completo, executa testes walk-forward e de robustez, e opera ao vivo com bt.live. Inclui 146 indicadores técnicos em openalgo.ta."
      },
      {
       "id": "flow",
       "title": "Flow: Construtor de Estratégias No-Code",
       "desc": "Arraste e solte uma estratégia em uma tela em /flow: conecte dados de mercado, indicadores, condições, ações de ordens e notificações sem escrever código. Acione-a por programação, por webhook ou a partir de atualizações de preços e ordens."
      },
      {
       "id": "webhooks",
       "title": "Automação para TradingView, Chartink, AmiBroker e GoCharting",
       "desc": "Qualquer alerta do TradingView, estratégia Pine Script, scanner do Chartink, sinal AFL do AmiBroker ou alerta do GoCharting pode enviar ordens reais na sua corretora por meio de um webhook do OpenAlgo."
      },
      {
       "id": "mcp",
       "title": "MCP para Assistentes de AI",
       "desc": "Conecte Claude, Cursor, Windsurf ou ChatGPT ao seu OpenAlgo e envie ordens, confira posições e consulte preços ao vivo apenas perguntando. Use o servidor MCP local ou Remote MCP via HTTPS com OAuth 2.1, que agora é seguro por padrão: a aprovação é obrigatória e o envio de ordens fica desativado até você permitir."
      },
      {
       "id": "historify",
       "title": "Historify Data Warehouse",
       "desc": "Baixe o histórico da corretora em seu repositório local em /historify, agende atualizações, exporte para CSV ou Parquet e alimente gráficos, ferramentas de portfólio e backtests a partir dele."
      }
     ]
    }
   ]
  },
  {
   "id": "core",
   "title": "Recursos principais de trading, gráficos, opções e estratégias",
   "intro": "As ferramentas do dia a dia por trás do gráfico, da boleta de ordens, da mesa de opções e das suas estratégias.",
   "groups": [
    {
     "id": "charting",
     "title": "Terminal de Gráficos",
     "items": [
      {
       "id": "chart-types",
       "title": "19 Tipos de Gráficos",
       "desc": "Velas, barras, linha, área e muito mais, além de Heikin Ashi, Renko, Range Bars, Line Break, Point & Figure e Kagi, que se formam em tempo real conforme o preço se move, com suas próprias configurações."
      },
      {
       "id": "indicators",
       "title": "113 Indicadores Integrados",
       "desc": "Estudos de tendência, momentum, volume e volatilidade, incluindo Pivot Points Standard com seis conjuntos de níveis, além de Open Interest, Open Interest Change e Open Interest Buildup."
      },
      {
       "id": "drawing-tools",
       "title": "90 Ferramentas de Desenho",
       "desc": "Linhas de tendência, canais incluindo variações de regressão e pitchfork, leques e arcos de Fibonacci e Gann, contagens de ondas de Elliott com rótulos de grau, formas, texto e ferramentas de medição, com modos magnético e manter ferramenta selecionada."
      },
      {
       "id": "custom-intervals",
       "title": "Intervalos Personalizados",
       "desc": "Adicione qualquer intervalo, como 7 minutos a partir de barras de 1 minuto ou semanas, meses e trimestres a partir de barras diárias, e marque seus favoritos com estrela para acesso rápido."
      },
      {
       "id": "mtf-studies",
       "title": "Estudos de Timeframe Maior",
       "desc": "Exiba um estudo de um timeframe maior em um menor, como uma EMA 200 diária em um gráfico de cinco minutos, calculada independentemente do intervalo do gráfico."
      },
      {
       "id": "session-profiles",
       "title": "Perfis de TPO e Volume de Sessão",
       "desc": "Tipos de gráfico Time Price Opportunity (Market Profile) e Session Volume Profile, com linhas POC, VAH e VAL, níveis em desenvolvimento e períodos diários, semanais ou mensais."
      },
      {
       "id": "market-replay",
       "title": "Market Replay",
       "desc": "Reproduza barras passadas em um gráfico ou em todos os gráficos do layout com um relógio compartilhado, e pratique a leitura do price action barra por barra."
      },
      {
       "id": "chart-alerts",
       "title": "Alertas de Gráfico e Estudo",
       "desc": "Clique com o botão direito em um preço, plotagem de estudo ou desenho para definir um alerta lá, incluindo alertas gerados por alert() e signal() no OpenScript, e acompanhe cada disparo no log de alertas."
      },
      {
       "id": "one-click",
       "title": "Trading no Gráfico com Um Clique",
       "desc": "Compre e venda a partir do painel do gráfico ou do menu do botão direito com linhas a mercado, limite e stop. Com o Um Clique desativado, cada ordem é checada e confirmada primeiro."
      },
      {
       "id": "multi-chart",
       "title": "Layouts Multigráfico e Sincronização",
       "desc": "Até oito painéis de gráfico em predefinições, ou dezesseis em um workspace importado, com sincronização opcional de símbolo, intervalo, intervalo de tempo e retículo."
      },
      {
       "id": "workspaces",
       "title": "Workspaces e Modelos de Indicadores",
       "desc": "Salve grades completas de gráficos como workspaces nomeados e salve conjuntos de estudos como modelos para aplicar em qualquer símbolo."
      },
      {
       "id": "compare",
       "title": "Comparar Símbolos",
       "desc": "Sobreponha vários símbolos como preço, variação percentual, indexados a 100 ou em sua própria escala."
      },
      {
       "id": "bottom-dock",
       "title": "Painel Inferior",
       "desc": "Ordens, posições, trades e ordens GTT em todos os símbolos sob o gráfico, com P&L aberto em execução e contagens de ordens ativas, além de ações para modificar, cancelar ou encerrar."
      },
      {
       "id": "watchlist",
       "title": "Watchlists",
       "desc": "Listas de instrumentos com preços ao vivo, variação e variação % por padrão, colunas personalizáveis, armazenadas no servidor para que acompanhem você entre dispositivos."
      },
      {
       "id": "chart-assistant",
       "title": "Assistente de Gráfico",
       "desc": "Um chat que lê o gráfico que você está olhando, marca níveis, linhas de tendência, zonas e marcadores, e adiciona ou remove indicadores. Seus desenhos permanecem em seus próprios grupos."
      },
      {
       "id": "custom-indicators",
       "title": "Indicadores JavaScript Personalizados",
       "desc": "Escreva seus próprios indicadores de gráfico em JavaScript, junto com estudos em OpenScript."
      },
      {
       "id": "chart-export",
       "title": "Opções de Exibição e Exportação de Gráficos",
       "desc": "Baixe ou copie uma imagem do gráfico como PNG ou SVG, exporte os dados exibidos como CSV, escolha entre 30 fusos horários, alterne entre horários regulares ou estendidos e use tela cheia."
      },
      {
       "id": "openscript-strategies",
       "title": "Backtests e Estratégias no Servidor em OpenScript",
       "desc": "Execute uma estratégia no gráfico para ver suas plotagens e execuções históricas e, em seguida, implante-a no servidor. O OpenScript 0.9.0 lê qualquer timeframe em minutos, e as leituras intraday são contadas a partir da abertura da sessão."
      }
     ]
    },
    {
     "id": "orders",
     "title": "Ordens, Execução e Risco",
     "items": [
      {
       "id": "smart-orders",
       "title": "Ordens Inteligentes",
       "desc": "Diga ao OpenAlgo a posição que deseja e ele calcula a ordem para chegar lá, com proteções que recusam quando a posição não pode ser lida."
      },
      {
       "id": "basket-orders",
       "title": "Ordens em Cesta",
       "desc": "Envie múltiplas ordens em vários símbolos em uma única solicitação, para pares de hedge, spreads ou rebalanceamento."
      },
      {
       "id": "sequential-basket",
       "title": "Ordens em Cesta Sequenciais",
       "desc": "As pernas de compra vão primeiro e as pernas de venda seguem, garantindo que a margem esteja disponível e as pernas não sejam rejeitadas no meio da cesta."
      },
      {
       "id": "split-orders",
       "title": "Divisão Inteligente de Ordens",
       "desc": "Ordens grandes são divididas em partes menores dentro da quantidade de congelamento da bolsa."
      },
      {
       "id": "order-types",
       "title": "Todos os Tipos de Ordens",
       "desc": "Ordens a Mercado, Limite, Stop-Loss e Stop-Loss a Mercado em produtos CNC, MIS e NRML."
      },
      {
       "id": "gtt",
       "title": "Ordens GTT",
       "desc": "Envie, modifique e cancele ordens Good Till Triggered, simples ou OCO, onde sua corretora suportar, e veja-as no livro de ordens GTT."
      },
      {
       "id": "options-orders",
       "title": "Ordens de Opções por Offset",
       "desc": "Envie ordens de opções de perna única ou multi-pernas por offset de strike, como ATM, ITM5 ou OTM10, até ITM50 e OTM50, sem precisar pesquisar símbolos."
      },
      {
       "id": "action-center",
       "title": "Central de Ações (Aprovação Semiautomática)",
       "desc": "No modo Semiautomático, cada sinal aguarda sua revisão, para que você possa aprovar, alterar ou rejeitar antes que chegue à corretora. Ordens nunca ignoram o Semiautomático: se o modo de ordem não puder ser lido, a ordem é recusada."
      },
      {
       "id": "modify-waiting-sl",
       "title": "Modificar Ordens de Stop-Loss Aguardando",
       "desc": "Ordens de stop-loss aguardando disparo podem ser modificadas ou canceladas no Livro de Ordens."
      },
      {
       "id": "lost-reply",
       "title": "Segurança de Resposta Perdida da Ordem",
       "desc": "Se uma resposta da corretora a uma ordem enviada for perdida, o OpenAlgo relata que a ordem pode ter sido enviada, nunca que falhou, para que você não a envie duas vezes."
      },
      {
       "id": "freeze-limits",
       "title": "Quantidades de Congelamento e Proteção de Mercado",
       "desc": "Os limites de congelamento da bolsa são mantidos atualizados, incluindo as alterações de índices da NSE de outubro e novembro de 2026, e podem ser revisados na página Quantidades de Congelamento. A proteção de preço de mercado é aplicada onde as corretoras exigirem."
      },
      {
       "id": "books",
       "title": "Posições, Custódia, Livro de Ordens e Livro de Trades",
       "desc": "Visualização em tempo real de posições abertas, preço médio, P&L não realizado, custódia de longo prazo e todas as ordens e trades do dia."
      },
      {
       "id": "margin",
       "title": "Calculadoras de Margem e Taxas",
       "desc": "Verifique a margem necessária para uma ordem e as taxas de corretagem e encargos regulatórios antes de enviá-la."
      },
      {
       "id": "close-all",
       "title": "Fechar Posição, Cancelar Tudo e Fechar Tudo",
       "desc": "Encerre uma posição, cancele todas as ordens ativas ou saia de tudo em uma única etapa."
      },
      {
       "id": "scalping",
       "title": "Terminal de Scalping",
       "desc": "Um terminal operado por teclado em /scalping para opções, futuros e ações: uma tecla envia uma ordem a mercado, com stop-loss, alvo e trailing automáticos, F6 para fechar tudo e F7 para cancelar tudo, e um gerenciamento de risco que continua funcionando após você sair da página."
      },
      {
       "id": "leverage",
       "title": "Configurações de Alavancagem para Cripto",
       "desc": "Defina a alavancagem para corretoras de criptomoedas, como a Delta Exchange e a CoinDCX, na página Alavancagem."
      }
     ]
    },
    {
     "id": "options",
     "title": "Ferramentas Analíticas de Opções",
     "items": [
      {
       "id": "strategy-portfolio",
       "title": "Portfólio de Estratégias",
       "desc": "Salve estratégias de opções favoritas para acompanhamento ao vivo ou trading em sandbox, e reabra qualquer uma delas em segundos."
      },
      {
       "id": "option-greeks",
       "title": "Gráfico de Gregas de Opções",
       "desc": "Veja como IV, Delta, Theta, Vega e Gamma variaram ao longo do tempo para o strike no dinheiro."
      },
      {
       "id": "oi-tracker",
       "title": "Rastreador de OI",
       "desc": "Open interest de call e put lado a lado, com PCR e um marcador para o spot atual."
      },
      {
       "id": "oi-range",
       "title": "Faixa de OI",
       "desc": "Open interest por strike em uma faixa personalizada, com seletores rápidos no dinheiro e autorrenovação opcional a cada minuto."
      },
      {
       "id": "max-pain",
       "title": "Max Pain",
       "desc": "O strike onde os lançadores de opções perdem menos no vencimento, exibido em todos os strikes."
      },
      {
       "id": "straddle-chart",
       "title": "Gráfico de Straddle",
       "desc": "O preço combinado da call e da put no dinheiro, com rolagem automática de strike conforme o spot se move, além de sobreposições de spot e futuros sintéticos."
      },
      {
       "id": "straddle-pnl",
       "title": "Simulador de PnL de Straddle",
       "desc": "Simule como um straddle teria se comportado no intraday com ajustes automatizados e um registro completo de trades."
      },
      {
       "id": "vol-surface",
       "title": "Superfície de Volatilidade",
       "desc": "Uma visualização 3D em tempo real da volatilidade implícita em cada strike e vencimento, mostrando o skew e a estrutura a termo."
      },
      {
       "id": "gex",
       "title": "Painel de GEX",
       "desc": "Exposição de gamma por strike, com paredes de open interest e os principais strikes de gamma que atuam como suporte e resistência."
      },
      {
       "id": "strike-profile",
       "title": "Perfil de Strike",
       "desc": "Mapa de calor de GEX e DEX por strike e vencimento, com picos por vencimento, a virada de gamma e paredes de call e put."
      },
      {
       "id": "gamma-density",
       "title": "Densidade de Gamma",
       "desc": "Densidade de gamma multiplicada pelo open interest e zonas de convexidade, com visualizações intraday e até o vencimento, IV ATM e bandas de movimento esperado de um e dois sigmas."
      },
      {
       "id": "iv-smile",
       "title": "Sorriso de IV",
       "desc": "Curvas de volatilidade implícita de call e put com o marcador no dinheiro, para que você possa ler o skew instantaneamente."
      },
      {
       "id": "oi-profile",
       "title": "Perfil de OI",
       "desc": "Velas de futuros com borboleta de open interest de call versus put e variação diária de OI."
      },
      {
       "id": "arbitrage",
       "title": "Scanner de Arbitragem",
       "desc": "Um scanner de calendar spread de futuros em tempo real no NFO e MCX, classificado pelo spread executável de compra/venda, com ordens de duas pernas em um clique."
      },
      {
       "id": "options-accuracy",
       "title": "Precificação Precisa de Opções",
       "desc": "GEX, opções do MCX, a grade de opções, o sorriso de IV, a superfície de vol e o gráfico de IV precificam a partir de um forward verificado e contam o open interest uma única vez, e as opções do MCX são precificadas contra o futuro do seu próprio mês de contrato."
      },
      {
       "id": "greeks-api",
       "title": "API de Gregas e Grade de Opções",
       "desc": "Grade de opções, Gregas de opções simples e múltiplas, símbolos de opções por offset e futuros sintéticos estão disponíveis através da API REST."
      }
     ]
    },
    {
     "id": "investing",
     "title": "Ferramentas de Portfólio e Investimento",
     "items": [
      {
       "id": "portfolio-backtester",
       "title": "Backtester de Portfólio",
       "desc": "Faça backtest de um portfólio ponderado contra um índice com custos reais de entrega, regras de rebalanceamento, períodos de crise e uma folha de resultados (tearsheet) completa."
      },
      {
       "id": "sip-backtester",
       "title": "Backtester de SIP",
       "desc": "Retornos de SIP mensais, semanais ou trimestrais com XIRR, custo médio em rúpias, sensibilidade à data de início e comparação com aporte único."
      },
      {
       "id": "portfolio-analyzer",
       "title": "Analisador de Portfólio",
       "desc": "Avalie as posições em custódia que você possui: concentração, comovimento, resiliência a drawdowns e comportamento em crises passadas."
      },
      {
       "id": "sector-rotation",
       "title": "Rotação Setorial",
       "desc": "Veja quais setores da NSE, ações e índices estão liderando, enfraquecendo, atrasando ou melhorando em relação a um benchmark, com rastros diários ou semanais."
      }
     ]
    },
    {
     "id": "strategy",
     "title": "Construção e Hospedagem de Estratégias",
     "items": [
      {
       "id": "python-editor",
       "title": "Editor Python com Controles de Execução",
       "desc": "Um editor CodeMirror com realce de sintaxe Python, links de início, parada e logs diretamente no editor, além de um Guia de Estratégias em Python integrado."
      },
      {
       "id": "python-schedule",
       "title": "Agendamento em IST e Cripto 24/7",
       "desc": "Agende estratégias por horário de início e término e dia da semana, execute estratégias de cripto 24 horas por dia e mantenha o estado entre reinicializações."
      },
      {
       "id": "python-isolation",
       "title": "Isolamento de Processos e Limites de Recursos",
       "desc": "Cada estratégia hospedada roda em seu próprio processo isolado com limites de recursos, para que uma estratégia não derrube outra."
      },
      {
       "id": "python-env",
       "title": "Variáveis de Estratégia Criptografadas",
       "desc": "Variáveis de ambiente para estratégias hospedadas são armazenadas criptografadas com Fernet."
      },
      {
       "id": "strategy-templates",
       "title": "Modelos de Estratégias",
       "desc": "Comece a partir de modelos prontos em vez de um arquivo em branco."
      },
      {
       "id": "flow-nodes",
       "title": "Nós de Fluxo e Depuração",
       "desc": "Nós para dados de mercado, indicadores, condições, ordens e notificações, conexões de condição, interpolação de variáveis e realce de execução para depuração visual."
      },
      {
       "id": "flow-share",
       "title": "Agendamento e Compartilhamento de Fluxos",
       "desc": "Execute fluxos de trabalho com base em um agendamento, acione-os a partir do TradingView ou outros webhooks, e compartilhe-os como importação e exportação em JSON."
      },
      {
       "id": "strategy-rms",
       "title": "Controles de Risco de Estratégia",
       "desc": "Stop-loss, alvo e trailing stop por perna, piso de lucro garantido na cesta, limite de perda diária, agendamentos e um botão de emergência (kill switch), para estratégias em lote e por sinal."
      },
      {
       "id": "strategy-api",
       "title": "API de Estratégias e Webhooks",
       "desc": "Inicie, pare, feche tudo, feche uma perna e leia status, execuções, ordens e eventos através de /api/v1/strategy, e acione estratégias de sinal a partir de um webhook tokenizado."
      },
      {
       "id": "strategy-binding",
       "title": "Execuções de Estratégia Vinculadas à Corretora",
       "desc": "Uma execução de estratégia em tempo real permanece vinculada à conta da corretora em que começou, para que uma saída nunca seja enviada por outra conta."
      },
      {
       "id": "chartink",
       "title": "Estratégias Chartink",
       "desc": "Transforme um scanner do Chartink em uma estratégia com ações de BUY, SELL, SHORT e COVER, encerramento automático intraday ou manutenção posicional, e configuração de símbolos em lote via CSV."
      },
      {
       "id": "openscript-deploy",
       "title": "Implantações OpenScript",
       "desc": "Implante estratégias em OpenScript no servidor, onde elas são executadas em barras em tempo real e verificam o modo da plataforma antes de uma saída."
      }
     ]
    },
    {
     "id": "sandbox-details",
     "title": "Modo Analisador e Detalhes do Sandbox",
     "items": [
      {
       "id": "sandbox-capital",
       "title": "Capital Virtual e Margens",
       "desc": "Capital inicial de Rs. 1 Crore, um sistema de margem realista com alavancagem e um banco de dados separado para que as operações no sandbox nunca se misturem com as reais."
      },
      {
       "id": "sandbox-charges",
       "title": "Corretagem e Encargos Regulatórios",
       "desc": "Cada execução no sandbox paga corretagem, STT ou CTT, taxas da bolsa, taxas da SEBI, imposto de selo e GST, definidos por segmento na página Taxas com um relatório de custos em CSV."
      },
      {
       "id": "sandbox-calculator",
       "title": "Calculadora de Corretagem",
       "desc": "Veja encargos, ponto de equilíbrio e P&L líquido para um trade antes de enviá-lo, um cartão por segmento."
      },
      {
       "id": "charges-api",
       "title": "API de Taxas",
       "desc": "POST /api/v1/charges retorna as taxas de uma ordem, para estratégias e relatórios."
      },
      {
       "id": "sandbox-gtt",
       "title": "GTT e Encerramento em Sandbox",
       "desc": "Ordens GTT funcionam no sandbox, com agendamentos de encerramento configuráveis e limites de sessão, além de instantâneos de P&L nos finais de semana para cripto."
      },
      {
       "id": "sandbox-pnl",
       "title": "Meu P&L e Logs no Sandbox",
       "desc": "Revise o lucro e prejuízo no sandbox após encargos e acompanhe a atividade do sandbox em seus próprios logs."
      },
      {
       "id": "analyzer-api",
       "title": "Modo Analisador via API",
       "desc": "Verifique ou altere o modo Analisador através de /api/v1/analyzer, para que estratégias externas possam ser testadas antes de entrarem em funcionamento. Em uma conta Semiautomática, altere-o na barra superior."
      }
     ]
    },
    {
     "id": "ai",
     "title": "Detalhes do Agente de IA",
     "items": [
      {
       "id": "agent-data",
       "title": "Respostas a partir dos Seus Próprios Dados",
       "desc": "O agente lê cotações, profundidade, histórico, grades de opções e Gregas através dos próprios serviços do OpenAlgo, nunca por um feed de dados de terceiros, e calcula indicadores com openalgo.ta."
      },
      {
       "id": "agent-charts",
       "title": "Gráficos, Cartões e Visualizações em Tempo Real",
       "desc": "Ele desenha velas, análises de opções e diagramas de payoff, faz marcações no seu gráfico /trading e constrói cartões interativos que leem dados reais e atualizam a cada segundo."
      },
      {
       "id": "agent-approval",
       "title": "Aprovação de Ordens e Limites de Risco",
       "desc": "Cada ordem pausa em um cartão de aprovação que mostra os argumentos exatos e expira após cinco minutos, e os limites de risco se aplicam após você aprovar. Ordens duplicadas são verificadas entre chats, e um bot pode operar em simulação (paper)."
      },
      {
       "id": "agent-bots",
       "title": "Bots com Memória e Habilidades",
       "desc": "Cada bot tem seu próprio nome, aparência, instruções, modelo, ferramentas e limites. Ele lembra o que você pede, recorda chats anteriores, aprende a maneira como você realiza uma tarefa como uma habilidade e mantém um diário de seus dias."
      },
      {
       "id": "agent-engines",
       "title": "Motores e Modelos",
       "desc": "Use qualquer provedor suportado pelo LiteLLM, faça login com seu plano do ChatGPT, execute modelos locais via Ollama, ou use Claude Code, Codex e Grok Build instalados no seu servidor, restritos às ferramentas do OpenAlgo e verificados por um teste de segurança. Um modelo de backup responde enquanto um motor estiver indisponível."
      },
      {
       "id": "agent-routines",
       "title": "Página de Rotinas e Automações",
       "desc": "Agendamentos ao minuto em palavras ou cron, em IST, opcionalmente apenas em dias de pregão; gatilhos de webhook do TradingView ou Chartink; gatilhos de eventos de ordem; rotinas de Código, IA ou Checagem seguida de IA; um limite diário de execuções de IA; e um calendário de próximas execuções com Desfazer."
      },
      {
       "id": "agent-watches",
       "title": "Monitoramento de Preços, Ordens e Retornos",
       "desc": "Um bot monitora um preço para você sem um modelo rodando, monitora uma ordem e relata execuções, rejeições ou cancelamentos, ou retorna a um chat em um momento programado para verificar algo."
      },
      {
       "id": "agent-inbox",
       "title": "Caixa de Entrada e Relatórios",
       "desc": "A Caixa de Entrada contém apenas o que aguarda sua ação. Resultados de rotinas reportam no chat do bot e chegam ao Telegram, WhatsApp, Slack ou Discord."
      },
      {
       "id": "agent-chat-apps",
       "title": "Fale com seus Bots a partir do Telegram e WhatsApp",
       "desc": "Converse com seus bots pelo Telegram ou WhatsApp, e aprove ordens pelo aplicativo. O trading via aplicativo de chat permanece desativado até você ativá-lo."
      },
      {
       "id": "agent-connectors",
       "title": "Conectores de Agente",
       "desc": "Os servidores MCP públicos da NSE são integrados, e você pode adicionar até 20 servidores MCP próprios. Cada conector tem uma página com Permitir, Perguntar primeiro ou Bloqueado por ferramenta, login OAuth onde necessário, e imagens e vídeos de um conector aparecem no chat."
      },
      {
       "id": "agent-cost",
       "title": "Limites de Gastos e Registro de Custos",
       "desc": "Um registro detalha o custo de cada resposta, um limite mensal interrompe gastos com API, um modelo rápido lida com perguntas simples e um cão de guarda encerra uma resposta que ficou em silêncio."
      },
      {
       "id": "agent-chat-ux",
       "title": "Anexos, Exportações e Histórico de Chat",
       "desc": "Anexe imagens, texto, arquivos Word, Excel, zip e PDF, salve um gráfico ou cartão como PNG ou PDF, pesquise chats antigos, arquive bots e permita que chats longos mantenham turnos anteriores como um resumo."
      },
      {
       "id": "agent-voice",
       "title": "Conversas por Voz",
       "desc": "Pergunte ao agente em voz alta e veja sua resposta, incluindo gráficos, na tela."
      },
      {
       "id": "agent-web",
       "title": "Pesquisa na Web e Leitura de Páginas",
       "desc": "O agente pode pesquisar na web e ler páginas, com fontes preferenciais para fundamentos, e os motores usam suas próprias ferramentas web sob uma proteção de saída (egress guard)."
      },
      {
       "id": "agent-keys",
       "title": "Chaves de IA Criptografadas",
       "desc": "As chaves de provedores de IA são criptografadas no seu próprio banco de dados e nunca são gravadas em um arquivo de configuração."
      }
     ]
    }
   ]
  },
  {
   "id": "ecosystem",
   "title": "Aplicativos, SDKs, conectores e corretoras do ecossistema",
   "intro": "O OpenAlgo se conecta aos aplicativos, linguagens e plataformas que você já usa.",
   "groups": [
    {
     "id": "apps",
     "title": "Aplicativos Complementares",
     "items": [
      {
       "id": "desktop",
       "title": "OpenAlgo Desktop",
       "desc": "Uma versão desktop para usuário único do OpenAlgo para Windows, macOS e Linux, sem necessidade de configurar servidor, runtime do Python ou arquivo .env, com a mesma API e WebSocket da web, além de atualizações no próprio aplicativo."
      },
      {
       "id": "desktop-ngrok",
       "title": "Túnel ngrok Integrado no Desktop",
       "desc": "O OpenAlgo Desktop inclui um túnel ngrok integrado, permitindo que alertas do TradingView, Chartink e GoCharting o alcancem sem configurações adicionais."
      },
      {
       "id": "mobile",
       "title": "OpenAlgo Mobile",
       "desc": "Um terminal móvel com gráficos, intervalos personalizados, bar replay, listas de observação, profundidade de mercado, trading incluindo GTT, a cadeia de opções e a maioria das páginas de Ferramentas, com login por dispositivo. Disponível no Google Play."
      },
      {
       "id": "tv",
       "title": "OpenAlgo TV",
       "desc": "Um aplicativo para Android TV focado exclusivamente em gráficos, controlado pelo controle remoto da TV, exibindo o layout do seu gráfico web, indicadores, estudos do OpenScript, listas de observação e cadeia de opções."
      },
      {
       "id": "device-signin",
       "title": "Login por Dispositivo",
       "desc": "Os aplicativos móvel e para TV exibem um código curto e um código QR. Você o aprova em /device e escolhe as permissões para dados de mercado, conta, trading e gráficos. O dispositivo nunca vê sua chave API."
      },
      {
       "id": "connected-devices",
       "title": "Dispositivos Conectados",
       "desc": "/devices lista cada dispositivo conectado com suas permissões e último uso, permitindo desconectar um dispositivo específico ou todos eles."
      },
      {
       "id": "chart-sync",
       "title": "Sincronização de Gráficos com Dispositivos",
       "desc": "/trading salva a configuração dos seus gráficos, incluindo estudos, configurações, desenhos, estudos do OpenScript e áreas de trabalho, no servidor, e os dispositivos conectados realizam a leitura."
      },
      {
       "id": "device-watchlists",
       "title": "Listas de Observação Web nos Dispositivos",
       "desc": "Dispositivos conectados podem ler as listas de observação mantidas na versão web do OpenAlgo."
      },
      {
       "id": "fastscalper",
       "title": "FastScalper Desktop",
       "desc": "Um aplicativo desktop rápido para scalping para Windows, macOS e Linux que opera por meio do OpenAlgo."
      },
      {
       "id": "chrome",
       "title": "Extensão para Chrome",
       "desc": "A extensão do OpenAlgo para o Chrome funciona em qualquer site, com preços ao vivo e opções."
      },
      {
       "id": "excel-addin",
       "title": "Suplemento do Excel",
       "desc": "Envie ordens e obtenha dados de mercado a partir do Microsoft Excel usando o suplemento para download."
      },
      {
       "id": "download-page",
       "title": "Página de Downloads",
       "desc": "A página /download lista o OpenAlgo Desktop, o FastScalper, a extensão para Chrome e o suplemento do Excel com uma explicação detalhada para cada um."
      }
     ]
    },
    {
     "id": "sdks",
     "title": "SDKs, Conectores e Plataformas",
     "items": [
      {
       "id": "python-sdk",
       "title": "SDK para Python",
       "desc": "Ordens, dados, streaming, opções, GTT, alertas para Telegram, WhatsApp, Slack e Discord, 146 indicadores técnicos, além de backtesting e trading ao vivo."
      },
      {
       "id": "sdk-backtest-detail",
       "title": "Backtesting no SDK para Python",
       "desc": "Classes de estratégia ou sinais, ordens a mercado, limite, stop e trailing, GTT, contratos futuros com rolagem automática, rebalanceamento de carteira, taxas indianas a partir de 2020, otimização, walk-forward, verificações de robustez e overfitting, além de relatórios visuais HTML."
      },
      {
       "id": "sdk-live",
       "title": "Trading ao Vivo no SDK para Python",
       "desc": "bt.live e bt.record executam estratégias ao vivo, várias estratégias podem compartilhar uma mesma conta, e cada ordem ao vivo é registrada em um histórico de auditoria."
      },
      {
       "id": "other-sdks",
       "title": "SDKs para Node.js, Go, Rust, Java, .NET, R e MATLAB",
       "desc": "Bibliotecas oficiais para cada linguagem se comunicam com a mesma API do OpenAlgo."
      },
      {
       "id": "mt5-nt8",
       "title": "SDKs para MetaTrader 5 e NinjaTrader 8",
       "desc": "Bibliotecas em MQL5 e NinjaScript conectam o MetaTrader 5 e o NinjaTrader 8 ao OpenAlgo."
      },
      {
       "id": "amibroker",
       "title": "Plugin para AmiBroker",
       "desc": "Envie sinais de compra e venda em AFL diretamente para sua corretora através do OpenAlgo."
      },
      {
       "id": "tradingview",
       "title": "Webhooks do TradingView",
       "desc": "Alertas do TradingView e estratégias em Pine Script enviam ordens por meio de um webhook JSON."
      },
      {
       "id": "gocharting",
       "title": "Integração com o GoCharting",
       "desc": "Alertas e indicadores do GoCharting disparam ordens através do OpenAlgo."
      },
      {
       "id": "sheets-n8n",
       "title": "Google Sheets e n8n",
       "desc": "Chame a API REST a partir do Google Sheets ou crie fluxos de trabalho no n8n."
      },
      {
       "id": "cli",
       "title": "OpenAlgo CLI",
       "desc": "Uma ferramenta de linha de comando voltada a agentes para ordens, posições, dados de mercado, opções, estratégias e streaming."
      },
      {
       "id": "charts-lib",
       "title": "Bibliotecas OpenAlgo Charts e OpenScript",
       "desc": "O motor gráfico de código aberto e a linguagem de script por trás de /trading estão disponíveis separadamente sob a licença Apache 2.0."
      },
      {
       "id": "collections",
       "title": "Coleções para Postman e Bruno",
       "desc": "Coleções de API prontas para você testar todos os endpoints."
      }
     ]
    },
    {
     "id": "ai-integrations",
     "title": "Assistentes e Skills de IA",
     "items": [
      {
       "id": "local-mcp",
       "title": "Servidor MCP Local",
       "desc": "Conecte o Claude Desktop, Cursor, Windsurf e outros clientes MCP na sua própria máquina, com ferramentas para cotações, histórico, cadeias de opções, gregas, ordens, fotos instantâneas do mercado e alertas."
      },
      {
       "id": "remote-mcp",
       "title": "MCP Remoto com OAuth 2.1",
       "desc": "Conecte o ChatGPT, Claude.ai e o aplicativo móvel do Claude à sua própria instância do OpenAlgo via HTTPS. O recurso é opcional, e novas instalações exigem aprovação, mantendo o envio de ordens desativado até você autorizar. Admin, Remote MCP lista, aprova e revoga clientes e conta com um botão de desligamento de emergência."
      },
      {
       "id": "ai-skills",
       "title": "Skills de IA para Indicadores, Gráficos e Backtesting",
       "desc": "Skills prontas permitem que um assistente de IA plote qualquer indicador no gráfico, rastreie ações, crie indicadores personalizados, escreva em OpenScript, desenvolva e hospede estratégias em Python e faça backtesting com custos de corretagem e impostos reais."
      },
      {
       "id": "ai-apps",
       "title": "Compatível com Mais de 40 Aplicativos de IA",
       "desc": "Instale as skills do OpenAlgo no Claude Code, Cursor, Codex, Windsurf, Cline, Copilot, Gemini e outros; o instalador seleciona o local correto automaticamente."
      }
     ]
    },
    {
     "id": "alerts",
     "title": "Alertas e Notificações",
     "items": [
      {
       "id": "alerts-page",
       "title": "Uma Única Página de Alertas para Quatro Canais",
       "desc": "/alerts gerencia Telegram, WhatsApp, Slack e Discord, com um interruptor liga/desliga, uma grade por evento e um botão de teste para cada canal."
      },
      {
       "id": "telegram",
       "title": "Bot do Telegram",
       "desc": "Alertas de ordens, trades e P&L no seu celular, comandos como /positions ou /pnl, gráficos intradiários e diários, menu interativo, além de gerenciamento de usuários e análises."
      },
      {
       "id": "whatsapp",
       "title": "Alertas via WhatsApp",
       "desc": "Receba alertas de ordens e estratégias no WhatsApp, com a conexão permanecendo ativa mesmo após reinicializações."
      },
      {
       "id": "slack-discord",
       "title": "Alertas via Slack e Discord",
       "desc": "Envie alertas para o Slack ou Discord a partir da página de Alertas, de nós do Flow, de ferramentas MCP ou por meio de /api/v1/slack/notify e /api/v1/discord/notify."
      },
      {
       "id": "strategy-alerts",
       "title": "Alertas de Estratégias no Seu Celular",
       "desc": "Alertas vindos do TradingView, AmiBroker, Chartink e de estratégias hospedadas podem ser retransmitidos para o Telegram."
      }
     ]
    },
    {
     "id": "brokers",
     "title": "Corretoras",
     "items": [
      {
       "id": "broker-setup",
       "title": "Configuração de Corretoras no Aplicativo",
       "desc": "Escolha sua corretora e insira suas chaves nas páginas Selecionar Corretora e Configuração da Corretora. Salve chaves para várias corretoras, conecte uma por vez e mantenha as chaves criptografadas. Uma instalação recente não exige mais a definição imediata de uma corretora."
      },
      {
       "id": "new-brokers",
       "title": "Corretoras Novas e Atualizadas",
       "desc": "A CoinDCX foi adicionada como corretora de criptomoedas. Rupeezy, Sahi e Nuvama foram adicionadas nos últimos dois meses, a Pocketful foi reformulada com sua nova API, e a INDmoney ganhou suporte a MCX, ordens GTT, atualizações de ordens e cadeia de opções ao vivo."
      },
      {
       "id": "order-updates",
       "title": "Transmissões de Atualizações de Ordens ao Vivo",
       "desc": "As atualizações de ordens são transmitidas ao vivo a partir da corretora para a Tradejini, Groww, Sahi e outras, ficando disponíveis para seus aplicativos no WebSocket de atualização de ordens."
      },
      {
       "id": "broker-plugins",
       "title": "Arquitetura de Plugins",
       "desc": "Cada corretora é um plugin pronto para uso construído diretamente sobre as APIs REST e WebSocket nativas da corretora, sem wrappers de SDKs de terceiros."
      },
      {
       "id": "fyers-plans",
       "title": "Planos de API de Corretoras",
       "desc": "Os planos Fyers Standard e Prime API são respeitados, com limites de streaming e controle de ritmo de requisições definidos de acordo com o plano."
      },
      {
       "id": "crypto-broker",
       "title": "Derivativos de Criptomoedas",
       "desc": "A Delta Exchange e a CoinDCX trazem o mercado spot e os derivativos de criptomoedas para a mesma API, gráficos e estratégias."
      }
     ]
    }
   ]
  },
  {
   "id": "utilities",
   "title": "Recursos secundários, utilitários, de confiabilidade e infraestrutura",
   "intro": "Os recursos menores que mantêm o OpenAlgo, um ecossistema de trading completo, confiável, seguro e fácil de executar.",
   "groups": [
    {
     "id": "data",
     "title": "Dados de Mercado e Símbolos",
     "items": [
      {
       "id": "streaming",
       "title": "Cotações via Streaming",
       "desc": "Atualizações de LTP e cotações em tempo real para todas as corretoras conectadas."
      },
      {
       "id": "depth",
       "title": "Profundidade de Mercado",
       "desc": "Profundidade de Level 5 no aplicativo, e profundidade de 5, 20, 30 ou 50 níveis no WebSocket quando fornecida pela corretora."
      },
      {
       "id": "ws-layer",
       "title": "Camada de WebSocket Unificada",
       "desc": "Um feed em tempo real normalizado para cada corretora, distribuído via ZeroMQ e construído diretamente sobre os WebSockets das corretoras."
      },
      {
       "id": "reconnect",
       "title": "Reconexão Automática",
       "desc": "Se a conexão de uma corretora cair, o OpenAlgo se reconecta e faz as reassinaturas automaticamente; clientes WebSocket se reconectam após alterações nas credenciais da corretora."
      },
      {
       "id": "multiquotes",
       "title": "Cotações de Múltiplos Símbolos",
       "desc": "Obtenha cotações para vários símbolos em uma única requisição."
      },
      {
       "id": "history",
       "title": "Acesso a Dados Históricos",
       "desc": "Candles históricos para qualquer símbolo e tempo gráfico por meio da API REST, com carregamento de gráficos semanais e mensais para todas as corretoras."
      },
      {
       "id": "symbols",
       "title": "Formato de Símbolo Padronizado e Busca",
       "desc": "O mesmo nome de símbolo funciona em todas as corretoras, e uma única busca encontra qualquer ação, contrato F&O ou índice."
      },
      {
       "id": "master-contract",
       "title": "Contratos Master",
       "desc": "A lista completa de instrumentos é atualizada diariamente, com uma página de status do contrato master, e o login durante o horário de mercado não dispara mais o download completo novamente."
      },
      {
       "id": "instruments-api",
       "title": "API de Instrumentos Mais Rápida",
       "desc": "/api/v1/instruments é servido diretamente a partir do cache de símbolos."
      },
      {
       "id": "calendar",
       "title": "Horários do Mercado e Feriados",
       "desc": "Horários de funcionamento do mercado e feriados pela API e páginas de administração, incluindo sessões especiais como o Diwali Muhurat e o fechamento do F&O às 15:45 a partir de 7 de dezembro de 2026."
      },
      {
       "id": "feed-quality",
       "title": "Feeds de Corretoras Confiáveis",
       "desc": "Correções de dados em tempo real em quinze feeds de corretoras, horários de negociação da bolsa nas cotações da Zerodha e valores corretos para fechamento anterior, open interest e índices."
      }
     ]
    },
    {
     "id": "monitoring",
     "title": "Monitoramento e Logs",
     "items": [
      {
       "id": "pnl-tracker",
       "title": "Rastreador de PnL em Tempo Real",
       "desc": "Curva de P&L em tempo real, drawdown, taxa de acerto (win rate) e detalhamento por estratégia."
      },
      {
       "id": "latency",
       "title": "Monitor de Latência",
       "desc": "Tempo de ida e volta (round-trip) das ordens, dividido entre chamadas de ordens e chamadas de dados, com uma tabela Por Endpoint."
      },
      {
       "id": "traffic",
       "title": "Logs de Tráfego",
       "desc": "Cada chamada de API é registrada em log, com filtros por origem, status ou endpoint, além de exportação em CSV."
      },
      {
       "id": "audit",
       "title": "Trilha de Auditoria",
       "desc": "Um log armazenado em banco de dados contendo cada ordem, login e alteração de configuração."
      },
      {
       "id": "live-logs",
       "title": "Logs do Ambiente Real, Sandbox e Segurança",
       "desc": "Visualizações ao vivo separadas para logs da aplicação, sandbox e segurança."
      },
      {
       "id": "health",
       "title": "Monitor de Saúde",
       "desc": "Endpoints de saúde e uma página de status com gráficos, permitindo que ferramentas de monitoramento saibam quando o servidor está ativo."
      },
      {
       "id": "diagnostics",
       "title": "Diagnósticos",
       "desc": "Os diagnósticos do administrador exibem eventos de login de dispositivos e detalhes de conexão."
      },
      {
       "id": "playground",
       "title": "API Playground e Testadores de WebSocket",
       "desc": "Experimente chamadas de API no Playground e teste o streaming nas páginas de teste de WebSocket."
      }
     ]
    },
    {
     "id": "security",
     "title": "Segurança e Privacidade",
     "items": [
      {
       "id": "two-factor",
       "title": "Autenticação de Dois Fatores",
       "desc": "Proteja cada acesso com um código baseado em tempo (TOTP) de qualquer aplicativo autenticador."
      },
      {
       "id": "password-reset",
       "title": "Redefinição de Senha",
       "desc": "Redefina sua senha usando o aplicativo autenticador ou, opcionalmente, por e-mail via seu próprio servidor SMTP. Os links de redefinição são de uso único e expiram rapidamente."
      },
      {
       "id": "passwords",
       "title": "Armazenamento Seguro de Senhas e Tokens",
       "desc": "As senhas são criptografadas com hash Argon2 e os tokens são criptografados com Fernet."
      },
      {
       "id": "api-keys",
       "title": "Autenticação por Chave API",
       "desc": "Autenticação simples via chave API para todos os endpoints, fácil de alternar e revogar. Um login expirado não pode mais ler sua chave API, e os logs de ordens nunca a armazenam."
      },
      {
       "id": "browser-security",
       "title": "Segurança no Nível do Navegador",
       "desc": "Cabeçalhos CSP, regras CORS, proteção contra CSRF, sessões seguras e prevenção de injeção de SQL."
      },
      {
       "id": "rate-limit",
       "title": "Limite de Requisições e Bloqueio de IP",
       "desc": "Limites de taxa por endpoint e um painel de segurança para bloquear endereços IP suspeitos."
      },
      {
       "id": "login-security",
       "title": "Login de Corretora e Sessões Seguras",
       "desc": "Logins em corretoras só podem ser iniciados pelo OpenAlgo, contas são validadas no momento do acesso, o encerramento da sessão desconecta todas as instâncias e o novo login diário segue as regras das bolsas."
      },
      {
       "id": "channel-security",
       "title": "Canais ao Vivo e Postbacks Protegidos",
       "desc": "O canal ao vivo Socket.IO exige uma sessão autenticada, o /link do Telegram valida a chave API desta instância e os postbacks da corretora exigem verificação do remetente."
      },
      {
       "id": "no-secrets-logs",
       "title": "Credenciais Protegidas Fora dos Logs",
       "desc": "Chaves API, tokens e segredos são mantidos estritamente fora dos logs."
      },
      {
       "id": "compliance",
       "title": "Conformidade com as Bolsas",
       "desc": "Os tokens de autenticação expiram no limite de horário diário, garantindo que sua conta permaneça em conformidade automaticamente."
      },
      {
       "id": "privacy",
       "title": "Sem Coleta de Dados",
       "desc": "Zero telemetria e zero rastreamento. Tudo roda no seu próprio servidor e seus dados de trading nunca saem dele."
      }
     ]
    },
    {
     "id": "infra",
     "title": "Instalação, Implantação e Infraestrutura",
     "items": [
      {
       "id": "install",
       "title": "Instalação Fácil",
       "desc": "Instaladores com comando único para Windows, macOS e Linux, além de uma inicialização rápida com uv."
      },
      {
       "id": "docker",
       "title": "Docker e Implantação de Múltiplas Instâncias",
       "desc": "Imagens Docker, Docker com SSL, instalador para múltiplas instâncias e configurações para nginx e Caddy."
      },
      {
       "id": "web-server",
       "title": "Escolha do Servidor Web",
       "desc": "Escolha entre os servidores web gthread ou eventlet e alterne facilmente com o switch-worker.sh."
      },
      {
       "id": "upgrades",
       "title": "Atualizações e Migrações",
       "desc": "O upgrade/migrate_all.py executa as migrações do banco de dados, e as atualizações preservam os feriados que você editou."
      },
      {
       "id": "pooling",
       "title": "Pooling de Conexões",
       "desc": "Conexões com corretoras são reutilizadas entre requisições para garantir menor latência."
      },
      {
       "id": "sqlite",
       "title": "Bancos de Dados Embutidos com Cache",
       "desc": "Bancos de dados SQLite com sistema de cache, sem a necessidade de configurar um banco de dados externo."
      },
      {
       "id": "standardized",
       "title": "Requisições e Respostas Padronizadas",
       "desc": "Todas as corretoras utilizam a mesma estrutura de requisição e resposta."
      },
      {
       "id": "evals",
       "title": "Avaliações e Benchmarks",
       "desc": "Estrutura de avaliações da plataforma com suítes de avaliação matemática e benchmarks para desenvolvedores."
      }
     ]
    },
    {
     "id": "ui",
     "title": "Interface e Qualidade de Vida",
     "items": [
      {
       "id": "themes",
       "title": "Temas",
       "desc": "Temas claro e escuro com 8 cores de destaque, além do estilo em modo Analyzer."
      },
      {
       "id": "indian-formats",
       "title": "Formatos Indianos de Números e Datas",
       "desc": "Quantidades, preços e valores monetários utilizam o agrupamento indiano em lakh e crore, e as datas são exibidas com o dia primeiro."
      },
      {
       "id": "responsive",
       "title": "Interface Moderna e Responsiva",
       "desc": "Interface em React 19 com atualizações em tempo real, layouts adaptados para dispositivos móveis e estados de carregamento acessíveis."
      },
      {
       "id": "guides",
       "title": "Perguntas Frequentes e Guias no Aplicativo",
       "desc": "Página de perguntas frequentes e guias como o Guia de Estratégia em Python disponíveis diretamente dentro do aplicativo."
      },
      {
       "id": "token-search",
       "title": "Busca de Tokens",
       "desc": "Consulte o token da corretora para qualquer símbolo."
      }
     ]
    },
    {
     "id": "community",
     "title": "Comunidade e Código Aberto",
     "items": [
      {
       "id": "discord",
       "title": "Comunidade no Discord",
       "desc": "Canais ativos para desenvolvedores, traders e suporte específico por corretora."
      },
      {
       "id": "gpt",
       "title": "OpenAlgo GPT",
       "desc": "Um GPT dedicado treinado na documentação do OpenAlgo para dúvidas sobre configuração, integração e estratégias."
      },
      {
       "id": "meetups",
       "title": "Encontros Virtuais",
       "desc": "Sessões online regulares sobre o roadmap de desenvolvimento, novos recursos e perguntas e respostas ao vivo."
      },
      {
       "id": "open-dev",
       "title": "Desenvolvimento Aberto",
       "desc": "Cada linha de código, pull request e issue é pública no GitHub."
      },
      {
       "id": "license",
       "title": "Código Aberto sob licença AGPL 3.0",
       "desc": "Os aplicativos principais são licenciados sob a AGPL 3.0, enquanto estratégias e trabalhos baseados no SDK continuam sendo seus. Consulte a página de Licenciamento para mais detalhes."
      },
      {
       "id": "single-user",
       "title": "Desenvolvido para Usuário Único",
       "desc": "Cada instalação atende a um único trader com uma conta de corretora conectada por vez, mantendo a configuração simples."
      }
     ]
    }
   ]
  }
 ],
 "brokerList": {
  "title": "Os 40 plugins de corretoras",
  "items": [
   "5paisa",
   "5paisa XTS",
   "AliceBlue",
   "Angel One",
   "Arrow",
      "CoinDCX",
"Compositedge",
   "Definedge",
   "Delta Exchange",
   "Dhan",
   "Dhan Sandbox",
   "Firstock",
   "Flattrade",
   "Fyers",
   "Groww",
   "HDFC Securities",
   "HDFC Sky",
   "IBulls",
   "IIFL",
   "IIFL Capital",
   "INDmoney",
   "JainamXTS",
   "Kotak Neo",
   "Motilal Oswal",
   "mStock",
   "Nubra",
   "Nuvama",
   "Paytm Money",
   "Pocketful",
   "RMoney",
   "Rupeezy",
   "Sahi",
   "Samco",
   "Shoonya",
   "Tradejini",
   "TradeSmart",
   "Upstox",
   "Wisdom Capital",
   "Zebu",
   "Zerodha"
  ]
 }
}

export default content
