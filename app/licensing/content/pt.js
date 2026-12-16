// Portuguese (Brazilian) text of /licensing, translated from content/en.js (16 December 2026).
const content = {
 "meta": {
  "title": "Licenciamento",
  "subtitle": "O que você pode e o que não pode fazer com o OpenAlgo, em linguagem simples",
  "updated": "Última atualização: 16 de dezembro de 2026",
  "company": "O OpenAlgo faz parte do Openflare Technologies Ecosystem, criado por Rajandran R e desenvolvido e mantido pela Openflare Technologies."
 },
 "disclaimer": {
  "title": "Orientação, não aconselhamento jurídico",
  "body": "Esta página explica como as licenças do OpenAlgo funcionam em situações do dia a dia. Trata-se de orientação, não de aconselhamento jurídico, e não altera nenhuma licença. O que realmente se aplica é o arquivo LICENSE de cada repositório e o [texto completo da GNU AGPL 3.0](https://www.gnu.org/licenses/agpl-3.0.html). Se esta página e uma licença divergirem, prevalece a licença. Para uma decisão que envolva dinheiro real ou risco jurídico, consulte um advogado."
 },
 "tocTitle": "Nesta página",
 "summary": {
  "title": "A versão resumida",
  "items": [
   "**Usar o OpenAlgo é gratuito, inclusive para negociação comercial.** Baixe, instale, hospede por conta própria e opere com ele, para você ou para sua empresa, sem custo e sem obrigação de compartilhar nada.",
   "**Os aplicativos principais são AGPL 3.0.** OpenAlgo (web), OpenAlgo Desktop, OpenAlgo Mobile e OpenAlgo TV são licenciados sob a GNU Affero General Public License 3.0. Você pode modificá-los, mas, se entregar uma versão modificada a terceiros, ou permitir que outras pessoas a usem por meio de uma rede, deverá oferecer a elas o código-fonte dessa versão sob a AGPL 3.0.",
   "**Suas estratégias são suas.** Estratégias, scanners, indicadores, scripts OpenScript e programas criados com os SDKs do OpenAlgo que se comunicam com o OpenAlgo por meio de sua API REST ou WebSocket são obras separadas. A AGPL 3.0 não as alcança. Mantenha-as privadas, venda-as ou licencie-as como preferir.",
   "**Os SDKs, o OpenScript e o OpenAlgo Charts são permissivos.** Os SDKs e conectores são MIT. O OpenScript, o OpenAlgo Charts e o OpenAlgo CLI são Apache 2.0. Podem ser usados em produtos de código fechado e comerciais, desde que você mantenha seus avisos de licença.",
   "**Modificar o núcleo é onde as regras passam a valer.** Alterações privadas para uso próprio, ou para uso interno dentro da sua empresa, não exigem nada. Alterações que chegam a outras pessoas, seja como cópia, seja como serviço hospedado, devem ser compartilhadas com essas pessoas sob a AGPL 3.0. Um fork de código fechado, ou um plugin de código fechado incorporado ao núcleo, não é permitido sob a AGPL 3.0; uma empresa que precise manter as alterações privadas pode consultar sobre uma licença comercial.",
   "**Ganhar dinheiro é permitido.** Vender configuração, hospedagem, suporte, treinamento, consultoria e desenvolvimento sob medida é permitido, assim como cobrar por cópias, desde que o próprio código continue sob a AGPL 3.0. Veja as [regras de monetização](https://docs.openalgo.in/monetization)."
  ]
 },
 "why": {
  "title": "Por que o OpenAlgo usa a AGPL 3.0",
  "intro": "Rajandran R, criador do OpenAlgo, explica a escolha em [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html). Os motivos, em resumo:",
  "items": [
   [
    "Proteger as contribuições da comunidade",
    "Conectores de corretoras, melhorias de desempenho e ferramentas de risco vêm de desenvolvedores do mundo todo. A AGPL 3.0 mantém essas contribuições disponíveis para todos, em vez de trancadas em forks proprietários."
   ],
   [
    "Fechar a brecha do SaaS",
    "A GPL comum protege o software distribuído, mas permite que empresas executem versões modificadas como serviços em nuvem sem compartilhar suas alterações. A AGPL 3.0 fecha essa lacuna: quem executa uma versão modificada do OpenAlgo como serviço hospedado deve disponibilizar essas modificações aos usuários desse serviço. Isso evita a fragmentação e mantém o ecossistema unificado."
   ],
   [
    "Modelos de negócio justos",
    "Corretoras e empresas de fintech podem adotar o OpenAlgo livremente e obter receita com serviços. Uma empresa que precise manter alterações proprietárias privadas pode consultar sobre uma licença comercial (veja o FAQ). Isso mantém o projeto sustentável e incentiva a inovação justa."
   ],
   [
    "Transparência na negociação",
    "Na negociação, a transparência importa. A AGPL 3.0 mantém o OpenAlgo neutro em relação a fornecedores, auditável e acessível, de modo que os traders possam sempre ver como suas ordens são tratadas."
   ],
   [
    "Sua infraestrutura, seu código",
    "O OpenAlgo não possui rastreadores de código e não envia nada de volta aos servidores do OpenAlgo. Tudo o que você constrói permanece na sua própria máquina ou no seu próprio servidor."
   ]
  ]
 },
 "map": {
  "title": "Mapa de licenças",
  "intro": "O OpenAlgo não tem uma única licença. É um ecossistema de repositórios, e cada um possui seu próprio arquivo LICENSE. Esta tabela os agrupa de acordo com o que a licença significa para você.",
  "head": [
   "Componente",
   "Licença",
   "O que significa para você"
  ],
  "rows": [
   [
    "OpenAlgo (aplicativo web), OpenAlgo Desktop, OpenAlgo Mobile, OpenAlgo TV",
    "AGPL 3.0",
    "Copyleft forte com cláusula de rede. Uso e modificação livres. As cópias que você distribuir, e as versões modificadas que outras pessoas usarem por meio de uma rede, devem vir acompanhadas do código-fonte sob a AGPL 3.0."
   ],
   [
    "AlgoMirror, OpenQuest, OpenBull",
    "AGPL 3.0",
    "Mesmas regras dos aplicativos principais."
   ],
   [
    "OpenScript (a linguagem), OpenAlgo Charts, OpenAlgo CLI, OpenStatz, TickPipe",
    "Apache 2.0",
    "Permissiva. Use, modifique e distribua em produtos fechados ou comerciais. Mantenha a licença e qualquer arquivo NOTICE, indique os arquivos que você alterou e observe que ela inclui uma licença de patente expressa e não concede direitos de marca."
   ],
   [
    "SDKs e conectores: Python, Node.js, Go, Rust, Java, .NET, R, MATLAB, MetaTrader 5, NinjaTrader 8, Excel, AmiBroker",
    "MIT",
    "Permissiva. Use-os em qualquer projeto, aberto ou fechado, gratuito ou pago. A única condição é manter o aviso de direitos autorais e de permissão nas cópias do próprio SDK."
   ],
   [
    "Extensão do Chrome, FastScalper, OpenAlgo Heatmap, OpenGreeks, Marginism, TradingAgent",
    "MIT",
    "Permissiva, como acima."
   ],
   [
    "OpenAlgo Indicator Skills, VectorBT Backtesting Skills, o site openalgo.in",
    "MIT*",
    "*O README diz MIT, mas o repositório ainda não tem um arquivo LICENSE. Trate-o como MIT, conforme o README, e verifique no repositório se um arquivo LICENSE foi adicionado."
   ],
   [
    "Estratégias, scanners, indicadores, scripts OpenScript e programas com SDK que você escrever",
    "À sua escolha",
    "Seu próprio trabalho. A AGPL 3.0 não se aplica a código que apenas se comunica com o OpenAlgo por meio de sua API."
   ]
  ],
  "repoTitle": "Cada repositório, conforme indica seu arquivo LICENSE",
  "repoIntro": "Verificado em cada repositório no GitHub em 16 de dezembro de 2026.",
  "repoHead": [
   "Repositório",
   "Licença",
   "Arquivo LICENSE"
  ],
  "noFile": "Ainda não há (o README diz MIT)",
  "note": "O OpenAlgo Charts (Apache 2.0) também é usado dentro dos aplicativos principais sob AGPL 3.0. Isso é permitido: código Apache 2.0 pode ser combinado em um programa AGPL 3.0, e a biblioteca de gráficos continua sob Apache 2.0 quando você a usa isoladamente."
 },
 "agpl": {
  "title": "O que a AGPL 3.0 significa para os aplicativos principais",
  "intro": "A GNU Affero General Public License 3.0 é uma licença de software livre. Ela dá a todos a liberdade de usar, estudar, alterar e compartilhar o software, e garante que essas liberdades acompanhem cada cópia e cada versão hospedada. Veja abaixo o que cada parte significa na prática. Os números das seções referem-se ao [texto da AGPL 3.0](https://www.gnu.org/licenses/agpl-3.0.html).",
  "items": [
   [
    "Uso e execução (Seção 2)",
    "Você pode executar o OpenAlgo para qualquer finalidade, pessoal ou comercial, sem pagar e sem pedir autorização. Executar o software nunca obriga você a publicar nada."
   ],
   [
    "Hospedagem própria",
    "Você pode instalá-lo no seu próprio computador, em uma VPS, em um servidor na nuvem ou nos servidores da sua empresa. Hospedá-lo para uso próprio é simplesmente executá-lo."
   ],
   [
    "Modificação privada (Seção 2)",
    "Você pode alterar o código-fonte para uso próprio, ou para uso interno da sua organização, e manter as alterações apenas para você. As obrigações só começam quando a versão modificada chega a outra pessoa."
   ],
   [
    "A cláusula de rede (Seção 13)",
    "Se você modificar o OpenAlgo e outras pessoas usarem a sua versão modificada remotamente, por meio de uma rede (fazendo login nela em um navegador, conectando o aplicativo móvel ou de TV a ela, ou chamando a sua API), você deve oferecer de forma destacada a esses usuários o Código-Fonte Correspondente da sua versão, sem custo, sob a AGPL 3.0. É isso que diferencia a AGPL da GPL comum: a hospedagem conta, e não apenas a entrega de cópias."
   ],
   [
    "Distribuição (Seções 4 a 6)",
    "Se você entregar a alguém uma cópia (um instalador, uma imagem Docker, um APK, um zip, um fork), deve licenciá-la a essa pessoa sob a AGPL 3.0 e fornecer o Código-Fonte Correspondente: tudo o que é necessário para compilar, instalar e executar essa versão. Você pode cobrar qualquer preço pelas cópias, bem como por suporte ou garantia (Seção 4)."
   ],
   [
    "Mantenha os avisos (Seções 4, 5 e 7)",
    "Mantenha os avisos de direitos autorais, o texto da licença e as declarações de ausência de garantia. Uma versão modificada deve conter avisos destacados informando que você a alterou, com a data relevante (Seção 5(a)), e qualquer interface de usuário interativa deve continuar exibindo os avisos legais apropriados (Seção 5(d))."
   ],
   [
    "Nenhuma restrição adicional (Seção 10)",
    "Você não pode acrescentar termos que retirem os direitos que a AGPL concede aos destinatários, como a proibição de compartilhar, modificar ou fazer engenharia reversa da cópia que receberam."
   ],
   [
    "Seus próprios programas permanecem separados (Seção 5)",
    "Programas separados e independentes, que não sejam extensões do OpenAlgo e não sejam combinados com ele em um programa maior, não são abrangidos, mesmo quando estão no mesmo servidor ou no mesmo meio de armazenamento. Uma estratégia que chama a API do OpenAlgo é um programa separado."
   ],
   [
    "Patentes (Seção 11)",
    "Os contribuidores concedem uma licença de patente para suas contribuições, e você não pode usar reivindicações de patente para atacar outros usuários do software."
   ],
   [
    "Perda e recuperação da licença (Seção 8)",
    "Se você violar a licença, seus direitos terminam. Eles são restabelecidos se você cessar a violação e, de forma definitiva, se for a primeira notificação do titular dos direitos autorais e você corrigir a violação em até 30 dias após essa notificação."
   ],
   [
    "Sem garantia (Seções 15 e 16)",
    "O OpenAlgo é fornecido no estado em que se encontra, sem garantia. Os autores não são responsáveis por perdas, incluindo perdas em operações. Você é responsável pelas suas ordens, pela sua conexão com a corretora e pelo cumprimento das regras da bolsa e da regulamentação."
   ]
  ]
 },
 "aud": {
  "title": "Quem pode fazer o quê",
  "intro": "As mesmas regras da AGPL 3.0 se aplicam a todos. O que muda de um público para outro é a frequência com que o código chega a outras pessoas. Cada tabela lista situações comuns, se são permitidas e o que você deve fazer.",
  "head": [
   "Situação",
   "Permitido?",
   "O que você deve fazer"
  ],
  "verdict": {
   "yes": "Sim",
   "cond": "Sim, com condições",
   "no": "Não",
   "ask": "Consulte antes"
  },
  "groups": [
   {
    "id": "individual-traders",
    "title": "Traders individuais",
    "intro": "Você executa o OpenAlgo para as suas próprias operações, na sua própria máquina ou em um servidor sob seu controle.",
    "rows": [
     [
      "Baixar, instalar e usar o OpenAlgo Web, Desktop, Mobile ou TV para as suas próprias operações",
      "yes",
      "Nada. É gratuito, e executá-lo não cria nenhuma obrigação."
     ],
     [
      "Hospedar por conta própria no seu PC, em uma VPS ou em um servidor na nuvem, para você mesmo",
      "yes",
      "Nada."
     ],
     [
      "Modificar o núcleo de forma privada para uso próprio",
      "yes",
      "Nada, desde que somente você use a versão modificada. Você pode manter as alterações em sigilo."
     ],
     [
      "Escrever estratégias, scanners, indicadores, scripts OpenScript ou código SDK",
      "yes",
      "Nada. Eles são seus, sob a licença que você escolher."
     ],
     [
      "Teste estratégias no Analyze Mode (o API Analyzer) antes de operar em ambiente real",
      "yes",
      "Nada. Testar não cria nenhuma obrigação, e a sua lógica permanece privada."
     ],
     [
      "Vender ou alugar suas estratégias, sinais ou indicadores que se conectam por meio da API",
      "yes",
      "Nada nos termos das licenças do OpenAlgo. A venda de recomendações de investimento, pesquisa ou algoritmos pode ser regulada separadamente (na Índia, pela SEBI e pelas bolsas); isso é de sua responsabilidade."
     ],
     [
      "Permitir que amigos, familiares ou outras pessoas façam login no seu OpenAlgo modificado por meio de uma rede",
      "cond",
      "Ofereça a esses usuários o código-fonte completo da sua versão modificada sob a AGPL 3.0 (Seção 13), por exemplo com um link para um repositório público ou privado ao qual tenham acesso."
     ],
     [
      "Entregar a alguém uma cópia do seu OpenAlgo modificado (fork, instalador, zip, APK)",
      "cond",
      "Licencie-a sob a AGPL 3.0, inclua ou ofereça o Código-Fonte Correspondente, mantenha os avisos e indique as suas alterações."
     ],
     [
      "Vender uma versão modificada de código fechado, ou um plugin fechado incorporado ao núcleo",
      "no",
      "Não é permitido sob a AGPL 3.0. As versões modificadas que você compartilhar ou hospedar para terceiros devem estar sob a AGPL 3.0, com o código-fonte."
     ],
     [
      "Remover avisos de direitos autorais, de licença ou de créditos",
      "no",
      "Não permitido."
     ]
    ]
   },
   {
    "id": "prop-desks",
    "title": "Prop traders e mesas de proprietary trading",
    "intro": "A questão central para uma mesa é quem usa o software: as suas próprias pessoas dentro da empresa, ou usuários externos, como clientes, investidores, subtraders externos ou qualquer pessoa de fora da organização.",
    "rows": [
     [
      "Executar o OpenAlgo sem modificações nos servidores da mesa para os seus próprios traders",
      "yes",
      "Nada."
     ],
     [
      "Modificar o núcleo para uso interno pelos seus próprios traders e funcionários",
      "yes",
      "Nada a divulgar. O uso interno dentro da sua empresa não exige que você compartilhe modificações; as obrigações da AGPL 3.0 se aplicam quando você distribui o software ou o oferece como serviço de rede a pessoas de fora da empresa."
     ],
     [
      "Manter estratégias proprietárias, modelos de risco e lógica de execução em programas que se comunicam com o OpenAlgo por meio da API ou de SDKs",
      "yes",
      "Nada. Eles permanecem confidenciais e continuam sendo propriedade intelectual da sua empresa."
     ],
     [
      "Colocar a lógica de estratégia ou de risco diretamente nos arquivos de código-fonte do núcleo",
      "cond",
      "Tudo bem para uso interno, mas esse código passa a fazer parte de uma versão modificada sob a AGPL 3.0. Se usuários externos tiverem acesso a ele ou a uma cópia dele, eles receberão também esse código. Mantenha a lógica secreta fora do núcleo e chame a API."
     ],
     [
      "Dar a traders externos, clientes ou investidores acesso ao seu OpenAlgo modificado por meio de uma rede",
      "cond",
      "Ofereça a cada um desses usuários o Código-Fonte Correspondente da sua versão modificada sob a AGPL 3.0 (Seção 13)."
     ],
     [
      "Dar a usuários externos acesso ao OpenAlgo sem modificações",
      "yes",
      "Nenhuma obrigação de código-fonte além de indicar o código-fonte do próprio OpenAlgo, pois nada foi modificado. Mantenha os avisos de licença visíveis."
     ],
     [
      "Instalar uma build modificada nas máquinas de traders externos",
      "cond",
      "Isso é distribuição: licença AGPL 3.0, Código-Fonte Correspondente e avisos para cada destinatário."
     ],
     [
      "Cobrar de traders externos por uma plataforma construída sobre um núcleo modificado, mantendo as alterações fechadas",
      "no",
      "Não é permitido sob a AGPL 3.0. Uma empresa que precise manter as alterações privadas pode consultar sobre uma licença comercial."
     ]
    ]
   },
   {
    "id": "brokers",
    "title": "Corretoras",
    "intro": "As corretoras geralmente querem oferecer o OpenAlgo aos clientes, integrá-lo às suas APIs ou distribuí-lo sob a sua própria marca. Tudo isso é possível, desde que o código que chega aos clientes permaneça aberto.",
    "rows": [
     [
      "Recomendar o OpenAlgo aos clientes, ou contribuir com uma integração de corretora para o projeto original (upstream)",
      "yes",
      "Nada. Contribuições ao projeto original são bem-vindas pelo GitHub."
     ],
     [
      "Conecte as APIs das suas corretoras para que os traders executem suas estratégias por meio do OpenAlgo na sua plataforma",
      "yes",
      "Nada. A integração por meio da camada de API do OpenAlgo não cria nenhuma obrigação para os seus próprios sistemas."
     ],
     [
      "Implante o OpenAlgo internamente para execução, monitoramento de risco ou conformidade",
      "yes",
      "Nada a divulgar enquanto ele permanecer dentro da sua organização, mesmo que você o tenha modificado."
     ],
     [
      "Ofereça recursos de negociação algorítmica aos clientes como serviço de valor agregado",
      "cond",
      "Permitido, gratuito ou pago. Se a versão usada pelos clientes for modificada, ofereça a eles o Código-Fonte Correspondente sob a AGPL 3.0."
     ],
     [
      "Escrever ou modificar uma integração de corretora dentro do núcleo",
      "cond",
      "Permitido. É uma versão modificada do núcleo: se você a distribuir ou a executar como serviço para clientes, a AGPL 3.0 se aplica e o código-fonte deve estar disponível para eles."
     ],
     [
      "Hospedar o OpenAlgo para clientes como serviço gerenciado, gratuito ou pago",
      "cond",
      "Permitido, e você pode cobrar pela hospedagem. Se a sua versão hospedada for modificada, ofereça a cada cliente o Código-Fonte Correspondente (Seção 13)."
     ],
     [
      "Usar o OpenAlgo em white-label, sob a sua própria marca",
      "cond",
      "Permitido: você pode personalizar e rebrandizar a interface. Uma versão rebrandizada continua sendo uma versão modificada do núcleo sob a AGPL 3.0; portanto, se você a hospedar para clientes ou a distribuir, ofereça a eles o código-fonte completo da sua versão sob a AGPL 3.0; mantenha os avisos de direitos autorais e de licença e os avisos legais na interface, e informe que ela é baseada no OpenAlgo e modificada. A licença não concede nenhum direito de usar o nome ou o logotipo do OpenAlgo no seu produto."
     ],
     [
      "Incluir o OpenAlgo no seu próprio aplicativo de trading ou distribuí-lo aos clientes",
      "cond",
      "A parte do OpenAlgo deve ser distribuída sob a AGPL 3.0, com o código-fonte. O seu próprio aplicativo pode continuar proprietário se for um programa separado que se comunica com o OpenAlgo por meio da API, e não um código incorporado a ele."
     ],
     [
      "Incorporar o OpenAlgo Charts (Apache 2.0) ou os SDKs (MIT) em aplicativos proprietários de corretoras",
      "yes",
      "Mantenha os avisos de licença deles (e o arquivo NOTICE da Apache, se houver). Não é necessário divulgar o código-fonte."
     ],
     [
      "Oferecer aos clientes um fork de código fechado do OpenAlgo",
      "no",
      "Não é permitido sob a AGPL 3.0. Você não pode fechar o OpenAlgo como produto proprietário; se precisar manter as alterações privadas, consulte sobre uma licença comercial."
     ],
     [
      "Fazer os clientes concordarem em não compartilhar, modificar ou inspecionar o código AGPL",
      "no",
      "Não permitido (Seção 10)."
     ]
    ]
   },
   {
    "id": "fintech",
    "title": "Empresas de fintech, fornecedores e construtores de SaaS",
    "intro": "Empresas de software criam produtos com base no OpenAlgo ou ao redor dele. O que importa é saber se o seu produto modifica o OpenAlgo ou funciona ao lado dele.",
    "rows": [
     [
      "Operar um serviço de hospedagem pago para o OpenAlgo sem modificações",
      "yes",
      "Permitido; as regras de monetização listam a hospedagem gerenciada como uma forma de gerar receita. Mantenha os avisos e indique aos usuários o código-fonte."
     ],
     [
      "Operar um SaaS sobre um OpenAlgo modificado",
      "cond",
      "Ofereça a todos os usuários do serviço o Código-Fonte Correspondente da sua versão modificada sob a AGPL 3.0 (Seção 13)."
     ],
     [
      "Criar um produto separado (análises, sinais, painéis, ferramentas de risco) que se comunica com o OpenAlgo por REST ou WebSocket",
      "yes",
      "Nada. É uma obra separada, sob a licença que você escolher, inclusive de código fechado."
     ],
     [
      "Vender plugins ou extensões",
      "cond",
      "Você pode cobrar por eles. Um plugin que modifica o núcleo ou é incorporado a ele é abrangido pela AGPL 3.0: os compradores, e os usuários de qualquer serviço hospedado que o execute, devem poder obter o código-fonte dele."
     ],
     [
      "Cobrar por configuração, instalação, consultoria, desenvolvimento sob medida, treinamento ou suporte",
      "yes",
      "Permitido. O código personalizado que modifica o núcleo está sob a AGPL 3.0 para o cliente que o recebe."
     ],
     [
      "Vender uma versão proprietária e de código fechado do OpenAlgo ou um plugin fechado incorporado a ele",
      "no",
      "Não é permitido sob a AGPL 3.0. Uma empresa que precise de alterações proprietárias pode consultar sobre uma licença comercial."
     ],
     [
      "Usar o nome ou o logotipo do OpenAlgo como nome ou marca do seu produto",
      "ask",
      "Nenhuma das licenças concede direitos de marca. Descrever o seu produto como baseado no OpenAlgo ou compatível com ele é permitido; usar o nome ou o logotipo como sua marca exige autorização."
     ]
    ]
   }
  ]
 },
 "ip": {
  "title": "Sua propriedade intelectual continua sua",
  "paras": [
   "O OpenAlgo foi projetado para que o diferencial de um trader nunca precise ser entregue a terceiros. O núcleo é AGPL 3.0, mas as ferramentas que você usa para se comunicar com ele são permissivas: os SDKs são MIT e o OpenScript é Apache 2.0. O código que você escreve com eles pertence a você.",
   "**A regra é simples: chamar a API mantém o seu código separado; alterar o núcleo cria uma versão modificada.** Um programa que envia ordens, lê cotações ou transmite dados por meio da API REST, do feed WebSocket ou dos webhooks do OpenAlgo é um programa separado, que se comunica de forma independente. Um código que é incorporado à árvore de código-fonte do OpenAlgo, edita seus arquivos ou é compilado ou carregado como parte do próprio OpenAlgo faz parte de uma versão modificada, e a AGPL 3.0 se aplica quando essa versão chega a outras pessoas."
  ],
  "head": [
   "O que você desenvolve",
   "Situação"
  ],
  "rows": [
   [
    "Uma estratégia em Python, Node.js, Go, Rust, Java, .NET, R ou MATLAB que usa o SDK do OpenAlgo",
    "É sua. Obra separada, sob qualquer licença."
   ],
   [
    "Um estudo, estratégia, scanner ou indicador em OpenScript",
    "É seu. O OpenScript é uma linguagem Apache 2.0; os scripts que você escreve nela são obra sua."
   ],
   [
    "Alertas enviados ao OpenAlgo por webhook a partir de uma plataforma de gráficos",
    "São seus. Enviar dados ao OpenAlgo não faz do seu código parte dele."
   ],
   [
    "Uma planilha Excel, um AFL do AmiBroker, um EA do MetaTrader 5 ou um script do NinjaTrader 8 que usa os conectores do OpenAlgo",
    "É seu. Os conectores são MIT."
   ],
   [
    "Seu próprio aplicativo, painel ou bot que usa a API do OpenAlgo",
    "É seu, inclusive em código fechado e pago."
   ],
   [
    "Estratégias em Python que você executa pela hospedagem de estratégias integrada do OpenAlgo ou testa no Analyze Mode",
    "Suas. Executar ou testar o seu script no OpenAlgo não o torna parte do OpenAlgo."
   ],
   [
    "Fluxos de trabalho personalizados construídos sobre os webhooks, o feed WebSocket e as APIs do OpenAlgo (por exemplo, com plataformas de gráficos, scanners ou N8N)",
    "Seus. As integrações externas continuam sendo de sua propriedade; a AGPL 3.0 se aplica apenas a modificações do núcleo."
   ],
   [
    "Código adicionado ao código-fonte do OpenAlgo: novas páginas, serviços alterados, adaptadores de corretoras corrigidos, troca de marca",
    "Uma versão modificada do OpenAlgo, sob a AGPL 3.0 a partir do momento em que for compartilhada ou hospedada para terceiros."
   ],
   [
    "Código que importa os módulos internos do OpenAlgo e é executado dentro do processo do OpenAlgo",
    "Trate-o como parte de uma versão modificada (AGPL 3.0). Se quiser mantê-lo privado, tire-o do processo e chame a API."
   ]
  ],
  "note": "Ao redistribuir um SDK em si (por exemplo, incluindo a biblioteca Python no seu instalador), mantenha o aviso MIT dele. Com componentes Apache 2.0, mantenha a licença e o arquivo NOTICE e indique os arquivos que você alterou. Seu próprio código ao redor deles pode ter qualquer licença."
 },
 "mon": {
  "title": "Regras de monetização",
  "intro": "A documentação do OpenAlgo define como os desenvolvedores podem ganhar dinheiro com o OpenAlgo respeitando a AGPL 3.0. Este é um resumo fiel; leia a [página de Monetização](https://docs.openalgo.in/monetization) completa para ver o texto original. A documentação afirma o seguinte: se você modificar o núcleo do OpenAlgo e o hospedar como um serviço web em que os usuários fazem login e operam na sua versão modificada, você deve compartilhar o código-fonte dessa versão com seus usuários e garantir que eles possam ver as alterações exatas que você fez.",
  "canTitle": "Formas de ganhar dinheiro que a documentação incentiva",
  "can": [
   [
    "1. Uma base de código aberto com conformidade com a AGPL",
    "Crie novos recursos e extensões, desde que os derivados, e os serviços que expõem o OpenAlgo por meio de uma rede, disponibilizem seu código-fonte aos usuários."
   ],
   [
    "2. Plugins e extensões pagos, com divulgação do código-fonte",
    "Você pode criar e vender plugins ou extensões. Se eles forem usados como parte de um serviço em rede, como um SaaS, o código-fonte deles deve estar disponível aos usuários desse serviço. Você ainda pode cobrar pelo plugin em si, pela empacotamento, pela instalação ou por suporte aprimorado."
   ],
   [
    "3. Soluções personalizadas e consultoria",
    "Cobre por sua experiência na criação de soluções sob medida para necessidades ou estratégias de trading específicas. O código continua aberto; o que você vende é seu conhecimento e o trabalho de implementação."
   ],
   [
    "4. Serviços hospedados e recursos premium",
    "Ofereça hospedagem gerenciada, suporte premium ou integrações de dados separados do núcleo, em regime de assinatura, disponibilizando qualquer código-fonte exigido."
   ],
   [
    "5. Suporte, treinamento e documentação",
    "Planos de suporte pagos, sessões de treinamento, webinars, mentoria individual e guias premium. Isso são serviços, não software, portanto não exigem divulgação de código-fonte."
   ]
  ],
  "avoidTitle": "O que a documentação diz para evitar",
  "avoid": [
   [
    "1. Modificações ou plugins de código fechado",
    "Não venda versões de código fechado do framework, nem plugins que mantenham modificações proprietárias em violação da AGPL 3.0."
   ],
   [
    "2. Violar a cláusula de rede",
    "Não execute serviços pagos que usem um OpenAlgo modificado por meio de uma rede sem divulgar o código-fonte correspondente."
   ],
   [
    "3. Não divulgar derivados",
    "Não monetize derivados do OpenAlgo sem disponibilizar o código-fonte deles. A documentação pede que as modificações, especialmente as que alimentam serviços ou plataformas online, sejam divulgadas sob os mesmos termos da AGPL, e descreve isso como tornar o código-fonte publicamente disponível."
   ]
  ],
  "note": "Em resumo: você pode cobrar por quase tudo em torno do OpenAlgo (hospedagem, suporte, treinamento, consultoria, integração, cópias), mas não pode cobrar por sigilo. O código que chega aos seus usuários permanece aberto. Leitura complementar: [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html)."
 },
 "tm": {
  "title": "Marcas registradas e identidade visual",
  "paras": [
   "O OpenAlgo não publicou uma política de marcas separada. O que as próprias licenças dizem é o seguinte: a Apache 2.0 (Seção 6) expressamente não concede permissão para usar nomes comerciais, marcas registradas ou nomes de produtos, exceto para descrever a origem da obra; a licença MIT e a AGPL 3.0 também não concedem direitos sobre marcas.",
   "A AGPL 3.0 exige, sim, que uma versão modificada traga avisos proeminentes de que foi modificada, com data; portanto, um fork ou uma versão em marca própria (white-label) não deve se apresentar como o OpenAlgo original. Dizer que seu produto é \"baseado no OpenAlgo\" ou \"funciona com o OpenAlgo\" é uma descrição precisa. Se quiser usar o nome ou o logotipo do OpenAlgo como parte do nome ou da marca do seu próprio produto, consulte-nos antes, usando os dados de contato abaixo."
  ]
 },
 "about": {
  "title": "Sobre o OpenAlgo",
  "body": "O OpenAlgo é um ecossistema de negociação completo, construído de forma aberta. Faz parte do **Openflare Technologies Ecosystem**, criado por **Rajandran R** e desenvolvido e mantido pela **Openflare Technologies**."
 },
 "faq": {
  "title": "Perguntas frequentes",
  "items": [
   [
    "O OpenAlgo é gratuito, inclusive para operações comerciais?",
    "Sim. Você pode usar o OpenAlgo para operar de forma pessoal ou comercial, em qualquer escala, sem nenhuma taxa. A AGPL 3.0 não impõe condições para simplesmente executar o software."
   ],
   [
    "Preciso abrir o código das minhas estratégias de trading?",
    "Não. Uma estratégia que se comunica com o OpenAlgo por meio de sua API REST, do feed WebSocket, de webhooks ou de um SDK é um programa separado. A AGPL 3.0 não se aplica a ela. Mantenha-a privada."
   ],
   [
    "Posso vender minhas estratégias, scanners ou indicadores?",
    "Sim. Eles são trabalho seu, e você escolhe a licença e o preço. As licenças do OpenAlgo não restringem isso. A venda de recomendações de investimento, pesquisas ou algoritmos ao público pode ser regulada separadamente (na Índia, pela SEBI e pelas bolsas), portanto verifique as regras aplicáveis a você."
   ],
   [
    "O código OpenScript que eu escrevo é meu? Posso usá-lo comercialmente?",
    "Sim. O OpenScript é licenciado sob a Apache 2.0, e os scripts que você escreve nele são de sua autoria. Você pode vendê-los, licenciá-los ou mantê-los privados. As condições da Apache 2.0 só se aplicam se você redistribuir o próprio OpenScript (a linguagem e suas ferramentas)."
   ],
   [
    "Eu uso apenas o SDK Python (ou Node.js, Go, Rust, Java, .NET, R ou MATLAB). Tenho alguma obrigação?",
    "Na prática, nenhuma. Os SDKs são MIT. Seu programa é seu, sob qualquer licença. Se você distribuir uma cópia do próprio SDK dentro do seu produto, mantenha o aviso de direitos autorais e de permissão da licença MIT."
   ],
   [
    "Modifiquei o núcleo do OpenAlgo para uso próprio. Preciso publicar minhas alterações?",
    "Não. A modificação privada para uso próprio é permitida sem compartilhar nada (Seção 2). As obrigações começam apenas quando outra pessoa recebe uma cópia ou usa sua versão modificada por meio de uma rede."
   ],
   [
    "E se eu fizer alterações que nunca compartilho com ninguém?",
    "Então não há nada a publicar. Apenas certifique-se de que isso é realmente verdade: se qualquer outra pessoa fizer login no seu servidor modificado, conectar um aplicativo a ele ou receber uma cópia, as obrigações da AGPL se aplicam a ela."
   ],
   [
    "Meus amigos fazem login no meu servidor OpenAlgo modificado. O que devo fazer?",
    "De acordo com a Seção 13, você deve oferecer a eles o Código-Fonte Correspondente da sua versão modificada, gratuitamente, sob a AGPL 3.0. Um link para um repositório ao qual eles tenham acesso, exibido de forma destacada no aplicativo, é a maneira mais simples."
   ],
   [
    "Nossa mesa proprietária modificou o núcleo apenas para uso interno. Precisamos divulgá-lo?",
    "Não. O uso interno dentro da sua empresa não exige que você compartilhe modificações, conforme explicado em [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html). As obrigações da AGPL 3.0 se aplicam à distribuição e aos serviços de rede oferecidos a terceiros; assim, o cenário muda assim que alguém de fora da empresa usa a versão modificada ou recebe uma cópia."
   ],
   [
    "Nossa mesa dá acesso a subtraders externos, traders financiados ou clientes. O que muda?",
    "Eles são usuários fora da sua organização. Se a versão que usam for modificada, você deve oferecer a cada um deles o Código-Fonte Correspondente sob a AGPL 3.0. Se for o OpenAlgo sem modificações, não há nada adicional a divulgar. Se você não tem certeza se alguém conta como interno ou externo, trate-o como externo."
   ],
   [
    "Nossa empresa pode manter confidenciais seus algoritmos de execução?",
    "Sim, se eles estiverem fora do núcleo: em seus próprios programas que chamam a API do OpenAlgo ou usam os SDKs. A lógica escrita nos próprios arquivos-fonte do OpenAlgo passa a fazer parte de uma versão modificada sob a AGPL 3.0 e deve ser compartilhada com qualquer pessoa externa que use essa versão."
   ],
   [
    "Somos uma corretora. Podemos hospedar o OpenAlgo para nossos clientes?",
    "Sim, de forma gratuita ou paga. Se você o executar sem modificações, mantenha os avisos e indique aos clientes o código-fonte do OpenAlgo. Se você o modificou (inclusive adicionando sua própria integração ou alterando a marca), deve oferecer a todos os clientes o Código-Fonte Correspondente da sua versão sob a AGPL 3.0."
   ],
   [
    "Podemos usar o OpenAlgo em white label, com nosso próprio nome e logotipo?",
    "Sim, você pode personalizar e rebrandizar a interface para os seus clientes. Uma versão rebrandizada continua sendo uma versão modificada do núcleo sob a AGPL 3.0: se você a hospedar para clientes ou a distribuir, deve disponibilizar suas modificações a eles sob a AGPL 3.0, manter os avisos de direitos autorais, de licença e os avisos legais da interface, e informar que ela é modificada e baseada no OpenAlgo. As licenças não lhe dão o direito de usar o nome ou o logotipo do OpenAlgo como sua marca; portanto, consulte-nos antes se quiser fazê-lo."
   ],
   [
    "Posso cobrar por configuração, instalação, configuração de VPS ou suporte?",
    "Sim. Esses são serviços, e as regras de monetização os permitem expressamente. Cobrar pelo seu tempo nunca exige a divulgação de código. Quaisquer alterações no núcleo que você entregar a um cliente estarão sob a AGPL 3.0 para esse cliente."
   ],
   [
    "Posso criar um SaaS pago sobre o OpenAlgo?",
    "Sim. Se o seu SaaS for um produto separado que se comunica com o OpenAlgo por meio de sua API, ele pode ter código fechado. Se o seu serviço executar um OpenAlgo modificado com o qual os usuários interagem, você deve oferecer a esses usuários o Código-Fonte Correspondente sob a AGPL 3.0. Cobrar uma assinatura é permitido em ambos os casos."
   ],
   [
    "Posso vender um plugin pago para o OpenAlgo?",
    "Sim, você pode cobrar por ele. Se o plugin modifica o núcleo ou é incorporado a ele, ele é coberto pela AGPL 3.0: as pessoas que o recebem, e os usuários de qualquer serviço hospedado que o execute, devem poder obter seu código-fonte, e você não pode impedi-las de compartilhá-lo. Se for uma ferramenta separada que se comunica com a API, ele pode ser fechado."
   ],
   [
    "Posso fazer um fork do OpenAlgo?",
    "Sim. Fazer um fork é uma liberdade básica sob a AGPL 3.0. Seu fork continua sob a AGPL 3.0, mantém os avisos originais, identifica suas alterações, e seu código-fonte deve ser fornecido a quem o receber ou o usar por meio de uma rede."
   ],
   [
    "Posso vender cópias do OpenAlgo ou da minha versão modificada?",
    "Sim, a Seção 4 permite que você cobre qualquer preço pelas cópias. Mas cada comprador recebe todos os direitos da AGPL 3.0, incluindo o código-fonte e o direito de compartilhá-lo com outros, de forma gratuita ou paga."
   ],
   [
    "Os aplicativos Mobile e TV seguem as mesmas regras?",
    "Sim. O OpenAlgo Mobile e o OpenAlgo TV são AGPL 3.0. O aplicativo Mobile reutiliza o código do frontend web do OpenAlgo, portanto qualquer build que você distribuir, inclusive por meio de uma loja de aplicativos, deve permanecer sob a AGPL 3.0 com o código-fonte disponível. Usar os aplicativos oficiais com o seu próprio servidor OpenAlgo não cria nenhuma obrigação."
   ],
   [
    "O OpenAlgo Desktop é diferente?",
    "Não. O OpenAlgo Desktop é AGPL 3.0 e construído sobre o OpenAlgo Web. Usá-lo é gratuito; distribuir um build modificado exige a AGPL 3.0 e o código-fonte, assim como no aplicativo web."
   ],
   [
    "Posso incorporar o OpenAlgo Charts em um aplicativo de código fechado?",
    "Sim. O OpenAlgo Charts é Apache 2.0, uma licença permissiva. Mantenha a licença e qualquer arquivo NOTICE, indique os arquivos que você alterou e não use as marcas do projeto como se fossem suas. Não é necessária a divulgação do código-fonte."
   ],
   [
    "Executar o OpenAlgo no Docker ou em um servidor na nuvem conta como distribuição?",
    "Executá-lo por conta própria, não. Entregar a imagem a outra pessoa, ou permitir que outras pessoas usem uma versão modificada nesse servidor, sim."
   ],
   [
    "Conectar o OpenAlgo a uma plataforma de gráficos, Excel, AmiBroker, MetaTrader, NinjaTrader, clientes WebSocket ou webhooks personalizados muda alguma coisa?",
    "Não. Essas conexões enviam ordens e dados por meio da API, do feed WebSocket, dos webhooks ou dos conectores MIT do OpenAlgo. Suas integrações externas, scripts, AFLs, EAs e planilhas continuam sendo de sua propriedade. A AGPL 3.0 se aplica apenas a modificações do núcleo."
   ],
   [
    "Dois repositórios indicam MIT no README, mas não têm arquivo LICENSE. Posso confiar nisso?",
    "O OpenAlgo Indicator Skills e o VectorBT Backtesting Skills indicam MIT em seus README, mas ainda não têm arquivo LICENSE. O README é a licença declarada do projeto; verifique no repositório se um arquivo LICENSE foi adicionado e pergunte se precisar de confirmação por escrito."
   ],
   [
    "Existe uma licença comercial para empresas que não podem aceitar a AGPL 3.0?",
    "Sim. Conforme explicado em [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html), há licenciamento comercial disponível para empresas que precisam manter determinadas modificações privadas. Os termos não são publicados; entre em contato conosco pelo Discord, pelo GitHub ou pelo endereço de e-mail abaixo."
   ],
   [
    "O que acontece se eu violar a AGPL por engano?",
    "De acordo com a Seção 8, sua licença é encerrada, mas é restabelecida se você cessar a violação. Se esta for a primeira notificação que você recebe do titular dos direitos autorais e você corrigir a violação em até 30 dias após essa notificação, seus direitos são restabelecidos de forma permanente. Na prática: disponibilize o código-fonte aos usuários que deveriam tê-lo recebido."
   ],
   [
    "Posso usar o Analyze Mode para testes proprietários?",
    "Sim. O Analyze Mode (o API Analyzer) permite testar estratégias sem risco de execução, e a sua lógica permanece privada."
   ],
   [
    "O OpenAlgo GPT afeta o licenciamento?",
    "Não. O OpenAlgo GPT é um recurso da comunidade que ajuda com configuração, integração com corretoras e estratégias. Ele não altera nenhum termo de licenciamento."
   ],
   [
    "O OpenAlgo rastreia minhas estratégias ou envia meu código para algum lugar?",
    "Não. Não há rastreadores de código dentro do OpenAlgo, e nada é enviado de volta aos servidores do OpenAlgo. Tudo o que você constrói permanece na sua própria máquina ou no seu próprio servidor."
   ],
   [
    "Esta página é aconselhamento jurídico?",
    "Não. É uma orientação para ajudar você a entender as licenças. Os arquivos LICENSE e o texto completo da AGPL 3.0 prevalecem. Para uma decisão comercial importante, consulte um advogado."
   ]
  ]
 },
 "contact": {
  "title": "Dúvidas sobre licenciamento e uso comercial",
  "intro": "Para dúvidas sobre licenciamento, identidade visual ou uso comercial do OpenAlgo:",
  "company": "Empresa:",
  "email": "E-mail:",
  "discord": "Participe da nossa comunidade"
 },
 "closing": {
  "title": "Código aberto, vantagem privada",
  "body": "Suas estratégias continuam sendo suas. Seus serviços continuam sendo proprietários. A infraestrutura permanece aberta."
 }
}

export default content
