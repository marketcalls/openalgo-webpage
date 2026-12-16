// Spanish text of /licensing, translated from content/en.js (16 December 2026).
const content = {
 "meta": {
  "title": "Licencias",
  "subtitle": "Lo que puede y no puede hacer con OpenAlgo, explicado en lenguaje sencillo",
  "updated": "Última actualización: 16 de diciembre de 2026",
  "company": "OpenAlgo forma parte del Openflare Technologies Ecosystem, fue creado por Rajandran R y es desarrollado y mantenido por Openflare Technologies."
 },
 "disclaimer": {
  "title": "Orientación, no asesoramiento jurídico",
  "body": "Esta página explica cómo funcionan las licencias de OpenAlgo en situaciones cotidianas. Es una orientación, no asesoramiento jurídico, y no modifica ninguna licencia. Lo que realmente se aplica es el archivo LICENSE de cada repositorio y el [texto completo de la GNU AGPL 3.0](https://www.gnu.org/licenses/agpl-3.0.html). Si esta página y una licencia llegaran a discrepar, prevalece la licencia. Para cualquier decisión en la que haya dinero real o riesgo legal de por medio, consulte a un abogado."
 },
 "tocTitle": "En esta página",
 "summary": {
  "title": "La versión breve",
  "items": [
   "**Usar OpenAlgo es gratuito, incluso para operar con fines comerciales.** Puede descargarlo, instalarlo, alojarlo usted mismo y operar con él, para usted o para su empresa, sin pagar ninguna tarifa y sin obligación de compartir nada.",
   "**Las aplicaciones principales están bajo AGPL 3.0.** OpenAlgo (web), OpenAlgo Desktop, OpenAlgo Mobile y OpenAlgo TV están licenciados bajo la GNU Affero General Public License 3.0. Puede modificarlos, pero si entrega una versión modificada a otras personas, o permite que otras personas la usen a través de una red, debe ofrecerles su código fuente bajo AGPL 3.0.",
   "**Sus estrategias son suyas.** Las estrategias, los escáneres, los indicadores, los scripts de OpenScript y los programas creados con los SDK de OpenAlgo que se comunican con OpenAlgo a través de su API REST o WebSocket son obras independientes. La AGPL 3.0 no se extiende a ellos. Manténgalos privados, véndalos o licéncielos como prefiera.",
   "**Los SDK, OpenScript y OpenAlgo Charts tienen licencias permisivas.** Los SDK y los conectores usan MIT. OpenScript, OpenAlgo Charts y OpenAlgo CLI usan Apache 2.0. Pueden utilizarse en productos de código cerrado y comerciales siempre que conserve sus avisos de licencia.",
   "**Modificar el núcleo es donde las reglas se aplican con rigor.** Los cambios privados para su propio uso, o para uso interno dentro de su empresa, no requieren nada. Los cambios que lleguen a otras personas, ya sea como una copia o como un servicio alojado, deben compartirse con esas personas bajo AGPL 3.0. Un fork de código cerrado, o un plugin cerrado integrado en el núcleo, no está permitido bajo AGPL 3.0; una empresa que necesite mantener sus cambios en privado puede consultar sobre una licencia comercial.",
   "**Ganar dinero está permitido.** Vender instalación, alojamiento, soporte, formación, consultoría y desarrollo a medida es válido, y también lo es cobrar por copias, siempre que el propio código siga bajo AGPL 3.0. Consulte las [reglas de monetización](https://docs.openalgo.in/monetization)."
  ]
 },
 "why": {
  "title": "Por qué OpenAlgo utiliza AGPL 3.0",
  "intro": "Rajandran R, creador de OpenAlgo, explica esta elección en [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html). Los motivos, en resumen:",
  "items": [
   [
    "Proteger las contribuciones de la comunidad",
    "Los conectores de brokers, las mejoras de rendimiento y las herramientas de riesgo provienen de desarrolladores de todo el mundo. AGPL 3.0 mantiene esas contribuciones disponibles para todos en lugar de quedar encerradas en forks propietarios."
   ],
   [
    "Cerrar la laguna del SaaS",
    "La GPL ordinaria protege el software distribuido, pero permite que las empresas ejecuten versiones modificadas como servicios en la nube sin compartir sus cambios. AGPL 3.0 cierra esa brecha: cualquiera que ejecute una versión modificada de OpenAlgo como servicio alojado debe poner esas modificaciones a disposición de sus usuarios. Esto evita la fragmentación y mantiene unido al ecosistema."
   ],
   [
    "Modelos de negocio justos",
    "Los brokers y las empresas fintech pueden adoptar OpenAlgo libremente y obtener ingresos mediante servicios. Una empresa que necesite mantener en privado cambios propietarios puede consultar sobre una licencia comercial (véanse las preguntas frecuentes). Esto mantiene la sostenibilidad del proyecto y fomenta una innovación justa."
   ],
   [
    "Transparencia en el trading",
    "En el trading, la transparencia importa. AGPL 3.0 mantiene a OpenAlgo neutral respecto a los proveedores, auditable y accesible, de modo que los traders siempre puedan ver cómo se gestionan sus órdenes."
   ],
   [
    "Su infraestructura, su código",
    "OpenAlgo no incluye rastreadores de código y no envía nada de vuelta a los servidores de OpenAlgo. Todo lo que usted construye permanece en su propia máquina o en su propio servidor."
   ]
  ]
 },
 "map": {
  "title": "Mapa de licencias",
  "intro": "OpenAlgo no tiene una sola licencia. Es un ecosistema de repositorios, y cada uno incluye su propio archivo LICENSE. Esta tabla los agrupa según lo que la licencia significa para usted.",
  "head": [
   "Componente",
   "Licencia",
   "Qué significa para usted"
  ],
  "rows": [
   [
    "OpenAlgo (aplicación web), OpenAlgo Desktop, OpenAlgo Mobile, OpenAlgo TV",
    "AGPL 3.0",
    "Copyleft fuerte con cláusula de red. Uso y modificación gratuitos. Las copias que entregue, y las versiones modificadas que otros usen a través de una red, deben ir acompañadas de su código fuente bajo AGPL 3.0."
   ],
   [
    "AlgoMirror, OpenQuest, OpenBull",
    "AGPL 3.0",
    "Las mismas reglas que las aplicaciones principales."
   ],
   [
    "OpenScript (el lenguaje), OpenAlgo Charts, OpenAlgo CLI, OpenStatz, TickPipe",
    "Apache 2.0",
    "Permisiva. Puede usarlos, modificarlos y distribuirlos en productos cerrados o comerciales. Conserve la licencia y cualquier archivo NOTICE, indique los archivos que haya modificado y tenga en cuenta que incluye una licencia de patentes expresa y no otorga derechos sobre marcas."
   ],
   [
    "SDK y conectores: Python, Node.js, Go, Rust, Java, .NET, R, MATLAB, MetaTrader 5, NinjaTrader 8, Excel, AmiBroker",
    "MIT",
    "Permisiva. Úselos en cualquier proyecto, abierto o cerrado, gratuito o de pago. La única condición es conservar el aviso de derechos de autor y de permiso en las copias del propio SDK."
   ],
   [
    "Extensión de Chrome, FastScalper, OpenAlgo Heatmap, OpenGreeks, Marginism, TradingAgent",
    "MIT",
    "Permisiva, igual que lo anterior."
   ],
   [
    "OpenAlgo Indicator Skills, VectorBT Backtesting Skills, el sitio web openalgo.in",
    "MIT*",
    "*El README indica MIT, pero el repositorio aún no tiene un archivo LICENSE. Trátelo como MIT, tal como indica el README, y compruebe en el repositorio si se ha añadido un archivo LICENSE."
   ],
   [
    "Estrategias, escáneres, indicadores, scripts de OpenScript y programas con SDK que usted escriba",
    "A su elección",
    "Es su propia obra. La AGPL 3.0 no se aplica al código que solo se comunica con OpenAlgo a través de su API."
   ]
  ],
  "repoTitle": "Todos los repositorios, según indica su archivo LICENSE",
  "repoIntro": "Verificado en cada repositorio de GitHub el 16 de diciembre de 2026.",
  "repoHead": [
   "Repositorio",
   "Licencia",
   "Archivo LICENSE"
  ],
  "noFile": "Aún no existe (el README indica MIT)",
  "note": "OpenAlgo Charts (Apache 2.0) también se utiliza dentro de las aplicaciones principales bajo AGPL 3.0. Esto está permitido: el código Apache 2.0 puede combinarse en un programa AGPL 3.0, y la biblioteca de gráficos sigue siendo Apache 2.0 cuando se usa por separado."
 },
 "agpl": {
  "title": "Qué significa AGPL 3.0 para las aplicaciones principales",
  "intro": "La GNU Affero General Public License 3.0 es una licencia de software libre. Otorga a todos la libertad de usar, estudiar, modificar y compartir el software, y garantiza que esas libertades acompañen a cada copia y a cada versión alojada. A continuación se explica qué significa cada parte en la práctica. Los números de sección se refieren al [texto de AGPL 3.0](https://www.gnu.org/licenses/agpl-3.0.html).",
  "items": [
   [
    "Uso y ejecución (Sección 2)",
    "Puede ejecutar OpenAlgo con cualquier fin, personal o comercial, sin pagar y sin pedir permiso. Ejecutar el software nunca le obliga a publicar nada."
   ],
   [
    "Autoalojamiento",
    "Puede instalarlo en su propio ordenador, en un VPS, en un servidor en la nube o en los servidores de su empresa. Alojarlo para su propio uso equivale simplemente a ejecutarlo."
   ],
   [
    "Modificación privada (Sección 2)",
    "Puede modificar el código fuente para su propio uso, o para el uso interno de su organización, y mantener los cambios en privado. Las obligaciones solo comienzan cuando la versión modificada llega a otra persona."
   ],
   [
    "La cláusula de red (Sección 13)",
    "Si modifica OpenAlgo y otras personas usan su versión modificada de forma remota a través de una red (inician sesión en ella desde un navegador, conectan la aplicación móvil o de TV, o llaman a su API), debe ofrecer de forma destacada a esos usuarios la Fuente Correspondiente de su versión, sin coste alguno, bajo AGPL 3.0. Esto es lo que distingue a AGPL de la GPL ordinaria: cuenta el alojamiento, no solo la entrega de copias."
   ],
   [
    "Distribución (Secciones 4 a 6)",
    "Si entrega a alguien una copia (un instalador, una imagen de Docker, un APK, un zip, un fork), debe licenciársela bajo AGPL 3.0 y entregarle la Fuente Correspondiente: todo lo necesario para compilar, instalar y ejecutar esa versión. Puede cobrar cualquier precio por las copias, así como por el soporte o una garantía (Sección 4)."
   ],
   [
    "Conserve los avisos (Secciones 4, 5 y 7)",
    "Conserve los avisos de derechos de autor, el texto de la licencia y las declaraciones de ausencia de garantía. Una versión modificada debe incluir avisos destacados que indiquen que usted la modificó, con una fecha pertinente (Sección 5(a)), y toda interfaz de usuario interactiva debe seguir mostrando los avisos legales apropiados (Sección 5(d))."
   ],
   [
    "Sin restricciones adicionales (Sección 10)",
    "No puede añadir condiciones que supriman los derechos que AGPL concede a los destinatarios, como la prohibición de compartir, modificar o aplicar ingeniería inversa a su copia."
   ],
   [
    "Sus propios programas siguen siendo independientes (Sección 5)",
    "Los programas separados e independientes que no sean extensiones de OpenAlgo y que no se combinen con él para formar un programa mayor no quedan cubiertos, aunque residan en el mismo servidor o en el mismo medio de almacenamiento. Una estrategia que llama a la API de OpenAlgo es un programa independiente."
   ],
   [
    "Patentes (Sección 11)",
    "Los contribuyentes conceden una licencia de patente sobre sus contribuciones, y usted no puede usar reclamaciones de patentes para atacar a otros usuarios del software."
   ],
   [
    "Pérdida y recuperación de la licencia (Sección 8)",
    "Si incumple la licencia, sus derechos terminan. Se restablecen si cesa la infracción y, de forma permanente, si es la primera notificación que recibe del titular de los derechos de autor y la corrige en un plazo de 30 días desde dicha notificación."
   ],
   [
    "Sin garantía (Secciones 15 y 16)",
    "OpenAlgo se ofrece tal cual, sin garantía. Los autores no son responsables de las pérdidas, incluidas las pérdidas de trading. Usted es responsable de sus órdenes, de su conexión con el bróker y del cumplimiento de las normas de las bolsas y de los reguladores."
   ]
  ]
 },
 "aud": {
  "title": "Quién puede hacer qué",
  "intro": "Las mismas reglas de AGPL 3.0 se aplican a todos. Lo que cambia de un público a otro es la frecuencia con la que el código llega a otras personas. Cada tabla enumera situaciones habituales, si están permitidas y qué debe hacer usted.",
  "head": [
   "Situación",
   "¿Permitido?",
   "Qué debe hacer"
  ],
  "verdict": {
   "yes": "Sí",
   "cond": "Sí, con condiciones",
   "no": "No",
   "ask": "Consultar antes"
  },
  "groups": [
   {
    "id": "individual-traders",
    "title": "Traders individuales",
    "intro": "Usted ejecuta OpenAlgo para su propio trading, en su propia máquina o en un servidor que usted controla.",
    "rows": [
     [
      "Descargar, instalar y usar OpenAlgo Web, Desktop, Mobile o TV para su propio trading",
      "yes",
      "Nada. Es gratuito, y ejecutarlo no genera ninguna obligación."
     ],
     [
      "Autoalojarlo en su PC, en un VPS o en un servidor en la nube para usted mismo",
      "yes",
      "Nada."
     ],
     [
      "Modificar el núcleo de forma privada para su propio uso",
      "yes",
      "Nada, siempre que solo usted use la versión modificada. Puede mantener los cambios en privado."
     ],
     [
      "Escribir estrategias, escáneres, indicadores, scripts de OpenScript o código con SDK",
      "yes",
      "Nada. Son suyos, bajo la licencia que usted elija."
     ],
     [
      "Probar estrategias en Analyze Mode (el API Analyzer) antes de operar en real",
      "yes",
      "Nada. Las pruebas no generan ninguna obligación y su lógica permanece privada."
     ],
     [
      "Vender o alquilar sus estrategias, señales o indicadores que se conectan mediante la API",
      "yes",
      "Nada bajo las licencias de OpenAlgo. La venta de asesoramiento de trading, investigación o algoritmos puede estar regulada por separado (en India, por SEBI y las bolsas); eso es responsabilidad suya."
     ],
     [
      "Permitir que amigos, familiares u otras personas inicien sesión en su OpenAlgo modificado a través de una red",
      "cond",
      "Ofrezca a esos usuarios el código fuente completo de su versión modificada bajo AGPL 3.0 (Sección 13), por ejemplo con un enlace a un repositorio público o privado al que puedan acceder."
     ],
     [
      "Entregar a alguien una copia de su OpenAlgo modificado (fork, instalador, zip, APK)",
      "cond",
      "Licénciela bajo AGPL 3.0, incluya u ofrezca la Fuente Correspondiente, conserve los avisos y señale sus cambios."
     ],
     [
      "Vender una versión modificada de código cerrado, o un complemento cerrado integrado en el núcleo",
      "no",
      "No está permitido bajo AGPL 3.0. Las versiones modificadas que usted comparta o aloje para otros deben ser AGPL 3.0 con su código fuente."
     ],
     [
      "Eliminar los avisos de derechos de autor, de licencia o de atribución",
      "no",
      "No permitido."
     ]
    ]
   },
   {
    "id": "prop-desks",
    "title": "Prop traders y mesas de prop trading",
    "intro": "La cuestión clave para una mesa es quién usa el software: su propio personal dentro de la empresa, o usuarios externos como clientes, inversores, subtraders externos o cualquier persona ajena a la organización.",
    "rows": [
     [
      "Ejecutar OpenAlgo sin modificar en los servidores de la mesa para sus propios traders",
      "yes",
      "Nada."
     ],
     [
      "Modificar el núcleo para uso interno de sus propios traders y personal",
      "yes",
      "Nada que publicar. El uso interno dentro de su empresa no le obliga a compartir las modificaciones; las obligaciones de AGPL 3.0 se aplican cuando usted lo distribuye o lo ofrece como servicio de red a personas ajenas a la empresa."
     ],
     [
      "Mantener estrategias propietarias, modelos de riesgo y lógica de ejecución en programas que se comunican con OpenAlgo mediante la API o los SDK",
      "yes",
      "Nada. Siguen siendo confidenciales y continúan siendo propiedad intelectual de su empresa."
     ],
     [
      "Colocar lógica de estrategia o de riesgo directamente dentro de los archivos fuente del núcleo",
      "cond",
      "Es aceptable para uso interno, pero ese código pasa a formar parte de una versión modificada bajo AGPL 3.0. Si algún día usuarios externos obtienen acceso a ella o a una copia, también obtendrán ese código. Mantenga la lógica secreta fuera del núcleo y llame a la API."
     ],
     [
      "Dar a traders externos, clientes o inversores acceso a su OpenAlgo modificado a través de una red",
      "cond",
      "Ofrezca a cada uno de esos usuarios la Fuente Correspondiente de su versión modificada bajo AGPL 3.0 (Sección 13)."
     ],
     [
      "Dar a usuarios externos acceso a OpenAlgo sin modificar",
      "yes",
      "No hay obligación de entregar código fuente más allá de indicar el código fuente del propio OpenAlgo, porque no se modificó nada. Mantenga visibles los avisos de licencia."
     ],
     [
      "Instalar una compilación modificada en las máquinas de traders externos",
      "cond",
      "Eso es distribución: licencia AGPL 3.0, Fuente Correspondiente y avisos para cada destinatario."
     ],
     [
      "Cobrar a traders externos por una plataforma basada en un núcleo modificado manteniendo los cambios cerrados",
      "no",
      "No está permitido bajo AGPL 3.0. Una empresa que necesite mantener sus cambios en privado puede consultar sobre una licencia comercial."
     ]
    ]
   },
   {
    "id": "brokers",
    "title": "Brókeres",
    "intro": "Los brókeres suelen querer ofrecer OpenAlgo a sus clientes, integrarlo con sus API o distribuirlo con su propia marca. Todo ello es posible, siempre que el código que llega a los clientes permanezca abierto.",
    "rows": [
     [
      "Recomendar OpenAlgo a los clientes, o contribuir con una integración de bróker al proyecto original",
      "yes",
      "Nada. Las contribuciones al proyecto original son bienvenidas a través de GitHub."
     ],
     [
      "Conectar las API de sus brokers para que los traders puedan ejecutar sus estrategias a través de OpenAlgo en su plataforma",
      "yes",
      "Nada. La integración a través de la capa de API de OpenAlgo no genera ninguna obligación para sus propios sistemas."
     ],
     [
      "Desplegar OpenAlgo internamente para ejecución, supervisión de riesgos o cumplimiento normativo",
      "yes",
      "Nada que publicar mientras permanezca dentro de su organización, incluso si usted lo modificó."
     ],
     [
      "Ofrecer capacidades de trading algorítmico a los clientes como servicio de valor añadido",
      "cond",
      "Permitido, gratuito o de pago. Si la versión que usan los clientes está modificada, debe ofrecerles su Código Fuente Correspondiente bajo AGPL 3.0."
     ],
     [
      "Escribir o modificar una integración de bróker dentro del núcleo",
      "cond",
      "Permitido. Es una versión modificada del núcleo: si la distribuye o la ejecuta como servicio para clientes, se aplica AGPL 3.0 y el código fuente debe estar disponible para ellos."
     ],
     [
      "Alojar OpenAlgo para clientes como servicio gestionado, gratuito o de pago",
      "cond",
      "Permitido, y puede cobrar por el alojamiento. Si su versión alojada está modificada, ofrezca a cada cliente la Fuente Correspondiente (Sección 13)."
     ],
     [
      "Ofrecer OpenAlgo en marca blanca bajo su propia marca",
      "cond",
      "Permitido: usted puede personalizar y cambiar la marca de la interfaz. Una compilación con otra marca sigue siendo una versión modificada del núcleo AGPL 3.0, por lo que, si la aloja para clientes o la distribuye, debe ofrecerles el código fuente completo de su versión bajo AGPL 3.0; mantenga los avisos de derechos de autor y de licencia, así como los avisos legales en la interfaz, e indique que está basada en OpenAlgo y modificada. La licencia no concede ningún derecho a usar el nombre ni el logotipo de OpenAlgo para su producto."
     ],
     [
      "Incluir OpenAlgo junto con su propia aplicación de trading o distribuirlo a los clientes",
      "cond",
      "La parte de OpenAlgo debe distribuirse bajo AGPL 3.0 con su código fuente. Su propia aplicación puede seguir siendo propietaria si es un programa independiente que se comunica con OpenAlgo mediante la API, y no código fusionado con él."
     ],
     [
      "Integrar OpenAlgo Charts (Apache 2.0) o los SDK (MIT) en aplicaciones propietarias de brókeres",
      "yes",
      "Conserve sus avisos de licencia (y el archivo NOTICE de Apache, si lo hay). No es necesario divulgar el código fuente."
     ],
     [
      "Ofrecer a los clientes un fork de código cerrado de OpenAlgo",
      "no",
      "No está permitido bajo AGPL 3.0. No puede cerrar OpenAlgo como producto propietario; si necesita mantener sus cambios en privado, consulte sobre una licencia comercial."
     ],
     [
      "Hacer que los clientes acepten no compartir, modificar ni inspeccionar el código AGPL",
      "no",
      "No permitido (Sección 10)."
     ]
    ]
   },
   {
    "id": "fintech",
    "title": "Empresas fintech, proveedores y creadores de SaaS",
    "intro": "Las empresas de software crean productos sobre OpenAlgo o a su alrededor. La línea que importa es si su producto modifica OpenAlgo o se sitúa junto a él.",
    "rows": [
     [
      "Ofrecer un servicio de alojamiento de pago para OpenAlgo sin modificar",
      "yes",
      "Permitido; las reglas de monetización incluyen el alojamiento gestionado como una forma de obtener ingresos. Conserve los avisos e indique a los usuarios dónde está el código fuente."
     ],
     [
      "Ofrecer un SaaS sobre un OpenAlgo modificado",
      "cond",
      "Ofrezca a todos los usuarios del servicio la Fuente Correspondiente de su versión modificada bajo AGPL 3.0 (Sección 13)."
     ],
     [
      "Crear un producto independiente (analítica, señales, paneles, herramientas de riesgo) que se comunique con OpenAlgo mediante REST o WebSocket",
      "yes",
      "Nada. Es una obra independiente bajo la licencia que usted elija, incluido el código cerrado."
     ],
     [
      "Vender complementos o extensiones",
      "cond",
      "Puede cobrar por ellos. Un complemento que modifica el núcleo o está integrado en él queda cubierto por AGPL 3.0: los compradores, y los usuarios de cualquier servicio alojado que lo ejecute, deben poder obtener su código fuente."
     ],
     [
      "Cobrar por configuración, instalación, consultoría, desarrollo a medida, formación o soporte",
      "yes",
      "Permitido. El código a medida que modifica el núcleo es AGPL 3.0 para el cliente que lo recibe."
     ],
     [
      "Vender una versión propietaria y de código cerrado de OpenAlgo o un complemento cerrado integrado en él",
      "no",
      "No está permitido bajo AGPL 3.0. Una empresa que necesite cambios propietarios puede consultar sobre una licencia comercial."
     ],
     [
      "Usar el nombre o el logotipo de OpenAlgo como nombre o marca de su producto",
      "ask",
      "Ninguna de las licencias concede derechos de marca. Describir su producto como basado en OpenAlgo o compatible con él es aceptable; usar el nombre o el logotipo como su marca requiere permiso."
     ]
    ]
   }
  ]
 },
 "ip": {
  "title": "Tu propiedad intelectual sigue siendo tuya",
  "paras": [
   "OpenAlgo se diseñó para que la ventaja de un trader nunca tenga que cederse. El núcleo es AGPL 3.0, pero las herramientas que usted utiliza para comunicarse con él son permisivas: los SDK son MIT y OpenScript es Apache 2.0. El código que usted escriba con ellos le pertenece.",
   "**La línea divisoria es simple: llamar a la API mantiene tu código separado; modificar el núcleo da lugar a una versión modificada.** Un programa que envía órdenes, lee cotizaciones o recibe datos en streaming a través de la API REST, el feed WebSocket o los webhooks de OpenAlgo es un programa independiente, que se comunica a distancia. El código que se integra en el árbol de código fuente de OpenAlgo, edita sus archivos o se compila o carga como parte del propio OpenAlgo forma parte de una versión modificada, y AGPL 3.0 se aplica cuando esa versión llega a otras personas."
  ],
  "head": [
   "Lo que construyes",
   "Estado"
  ],
  "rows": [
   [
    "Una estrategia en Python, Node.js, Go, Rust, Java, .NET, R o MATLAB que usa el SDK de OpenAlgo",
    "Tuya. Obra independiente, con cualquier licencia."
   ],
   [
    "Un estudio, estrategia, escáner o indicador de OpenScript",
    "Tuyo. OpenScript es un lenguaje Apache 2.0; los scripts que escribas en él son obra tuya."
   ],
   [
    "Alertas enviadas a OpenAlgo mediante webhook desde una plataforma de gráficos",
    "Tuyas. Enviar datos a OpenAlgo no hace que tu código pase a formar parte de él."
   ],
   [
    "Una hoja de Excel, un AFL de AmiBroker, un EA de MetaTrader 5 o un script de NinjaTrader 8 que usa los conectores de OpenAlgo",
    "Tuyo. Los conectores son MIT."
   ],
   [
    "Tu propia aplicación, panel o bot que usa la API de OpenAlgo",
    "Tuyo, incluso si es de código cerrado y de pago."
   ],
   [
    "Estrategias en Python que usted ejecuta mediante el alojamiento de estrategias integrado de OpenAlgo, o que prueba en Analyze Mode",
    "Suyas. Ejecutar o probar su script en OpenAlgo no lo convierte en parte de OpenAlgo."
   ],
   [
    "Flujos de trabajo personalizados creados sobre los webhooks, el feed WebSocket y las API de OpenAlgo (por ejemplo, con plataformas de gráficos, escáneres o N8N)",
    "Suyos. Las integraciones externas siguen siendo de su propiedad; AGPL 3.0 se aplica únicamente a las modificaciones del núcleo."
   ],
   [
    "Código añadido al código fuente de OpenAlgo: páginas nuevas, servicios modificados, adaptadores de brokers parcheados, cambio de marca",
    "Una versión modificada de OpenAlgo, sujeta a AGPL 3.0 una vez que se comparta o se aloje para otros."
   ],
   [
    "Código que importa los módulos internos de OpenAlgo y se ejecuta dentro del proceso de OpenAlgo",
    "Considéralo parte de una versión modificada (AGPL 3.0). Si quieres mantenerlo privado, sácalo del proceso y llama a la API en su lugar."
   ]
  ],
  "note": "Cuando redistribuyas un SDK en sí (por ejemplo, incluyendo la biblioteca de Python en tu instalador), conserva su aviso MIT. Con los componentes Apache 2.0, conserva la licencia y el archivo NOTICE y señala los archivos que hayas modificado. Tu propio código que los rodea puede llevar cualquier licencia."
 },
 "mon": {
  "title": "Reglas de monetización",
  "intro": "La documentación de OpenAlgo explica cómo los desarrolladores pueden obtener ingresos con OpenAlgo respetando AGPL 3.0. Este es un resumen fiel; lee la [página de monetización](https://docs.openalgo.in/monetization) completa para ver el texto original. La documentación lo plantea así: si modificas el núcleo de OpenAlgo y lo alojas como un servicio web en el que los usuarios inician sesión y operan sobre tu versión modificada, debes compartir el código fuente de esa versión con tus usuarios y asegurarte de que puedan ver los cambios exactos que realizaste.",
  "canTitle": "Formas de generar ingresos que la documentación fomenta",
  "can": [
   [
    "1. Una base de código abierto con cumplimiento de AGPL",
    "Crea nuevas funciones y extensiones, siempre que los derivados y los servicios que exponen OpenAlgo a través de una red pongan su código fuente a disposición de los usuarios."
   ],
   [
    "2. Plugins y extensiones de pago, con divulgación del código fuente",
    "Puedes crear y vender plugins o extensiones. Si se usan como parte de un servicio en red, como un SaaS, su código fuente debe estar disponible para los usuarios de ese servicio. Aun así, puedes cobrar por el plugin en sí, el empaquetado, la instalación o un soporte mejorado."
   ],
   [
    "3. Soluciones a medida y consultoría",
    "Cobra por tu experiencia en la creación de soluciones personalizadas para necesidades o estrategias de trading específicas. El código sigue siendo abierto; lo que vendes es tu conocimiento y tu trabajo de implementación."
   ],
   [
    "4. Servicios alojados y funciones premium",
    "Ofrece alojamiento gestionado, soporte premium o integraciones de datos independientes del núcleo, mediante suscripción, poniendo a disposición el código fuente que sea necesario."
   ],
   [
    "5. Soporte, formación y documentación",
    "Planes de soporte de pago, sesiones de formación, webinars, mentoría individual y guías premium. Son servicios, no software, por lo que no requieren divulgar código fuente."
   ]
  ],
  "avoidTitle": "Lo que la documentación indica que se debe evitar",
  "avoid": [
   [
    "1. Modificaciones o plugins de código cerrado",
    "No vendas versiones de código cerrado del framework, ni plugins que mantengan las modificaciones como propietarias incumpliendo AGPL 3.0."
   ],
   [
    "2. Infringir la cláusula de red",
    "No ofrezcas servicios de pago que usen una versión modificada de OpenAlgo a través de una red sin publicar el código fuente asociado."
   ],
   [
    "3. No divulgar los derivados",
    "No monetices derivados de OpenAlgo sin poner su código fuente a disposición. La documentación pide que las modificaciones, especialmente las que impulsan servicios o plataformas en línea, se divulguen bajo los mismos términos de AGPL, y lo describe como poner el código fuente a disposición del público."
   ]
  ],
  "note": "En resumen: usted puede cobrar por casi cualquier cosa en torno a OpenAlgo (alojamiento, soporte, formación, consultoría, integración, copias), pero no puede cobrar por el secreto. El código que llega a sus usuarios permanece abierto. Lectura adicional: [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html)."
 },
 "tm": {
  "title": "Marcas y branding",
  "paras": [
   "OpenAlgo no ha publicado una política de marcas independiente. Lo que dicen las propias licencias es lo siguiente: Apache 2.0 (Sección 6) no concede expresamente ningún permiso para usar nombres comerciales, marcas ni nombres de producto, salvo para describir el origen de la obra; la licencia MIT y AGPL 3.0 tampoco conceden derechos de marca.",
   "AGPL 3.0 sí exige que una versión modificada incluya avisos destacados de que ha sido modificada, con fecha, por lo que un fork o una compilación de marca blanca no debe presentarse como el OpenAlgo original. Decir que tu producto está \"basado en OpenAlgo\" o \"funciona con OpenAlgo\" es una descripción exacta. Si quieres usar el nombre o el logotipo de OpenAlgo como parte del nombre o la marca de tu propio producto, consulta primero a través de los datos de contacto que figuran a continuación."
  ]
 },
 "about": {
  "title": "Acerca de OpenAlgo",
  "body": "OpenAlgo es un ecosistema de trading completo, construido de forma abierta. Forma parte del **Openflare Technologies Ecosystem**, creado por **Rajandran R** y desarrollado y mantenido por **Openflare Technologies**."
 },
 "faq": {
  "title": "Preguntas frecuentes",
  "items": [
   [
    "¿Es OpenAlgo gratuito, incluso para el trading comercial?",
    "Sí. Puede usar OpenAlgo para trading personal o comercial, a cualquier escala, sin ninguna tarifa. AGPL 3.0 no impone condiciones por el mero hecho de ejecutar el software."
   ],
   [
    "¿Tengo que publicar como código abierto mis estrategias de trading?",
    "No. Una estrategia que se comunica con OpenAlgo mediante su API REST, su flujo WebSocket, webhooks o un SDK es un programa independiente. AGPL 3.0 no se aplica a ella. Puede mantenerla en privado."
   ],
   [
    "¿Puedo vender mis estrategias, escáneres o indicadores?",
    "Sí. Son obra suya, y usted elige la licencia y el precio. Las licencias de OpenAlgo no restringen esto. La venta al público de asesoramiento de inversión, investigación o algoritmos puede estar regulada por separado (en la India, por SEBI y las bolsas), así que verifique las normas que le sean aplicables."
   ],
   [
    "¿El código de OpenScript que escribo es mío? ¿Puedo usarlo comercialmente?",
    "Sí. OpenScript está licenciado bajo Apache 2.0, y los scripts que usted escriba en él son obra suya. Puede venderlos, licenciarlos o mantenerlos en privado. Las condiciones de Apache 2.0 solo se aplican si usted redistribuye OpenScript en sí (el lenguaje y sus herramientas)."
   ],
   [
    "Solo uso el SDK de Python (o Node.js, Go, Rust, Java, .NET, R o MATLAB). ¿Tengo alguna obligación?",
    "En la práctica, ninguna. Los SDK son MIT. Su programa es suyo, bajo cualquier licencia. Si distribuye una copia del propio SDK dentro de su producto, conserve su aviso de copyright y de permiso de MIT."
   ],
   [
    "Modifiqué el núcleo de OpenAlgo para uso propio. ¿Tengo que publicar mis cambios?",
    "No. La modificación privada para uso propio está permitida sin compartir nada (Sección 2). Las obligaciones comienzan solo cuando otra persona recibe una copia o usa su versión modificada a través de una red."
   ],
   [
    "¿Qué pasa si hago cambios que nunca comparto con nadie?",
    "Entonces no tiene nada que publicar. Solo asegúrese de que eso sea realmente cierto: si cualquier otra persona inicia sesión en su servidor modificado, le conecta una aplicación o recibe una copia, las obligaciones de AGPL se aplican respecto de ella."
   ],
   [
    "Mis amigos inician sesión en mi servidor OpenAlgo modificado. ¿Qué debo hacer?",
    "Conforme a la Sección 13, debe ofrecerles el Código Fuente Correspondiente de su versión modificada, de forma gratuita, bajo AGPL 3.0. Un enlace a un repositorio al que puedan acceder, mostrado de forma destacada en la aplicación, es la forma más sencilla."
   ],
   [
    "Nuestra mesa propietaria (prop desk) modificó el núcleo solo para uso interno. ¿Tenemos que publicarlo?",
    "No. El uso interno dentro de su empresa no le obliga a compartir las modificaciones, como se explica en [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html). Las obligaciones de AGPL 3.0 se aplican a la distribución y a los servicios de red ofrecidos a terceros, por lo que la situación cambia en cuanto alguien ajeno a la empresa usa la versión modificada o recibe una copia."
   ],
   [
    "Nuestra mesa da acceso a subtraders externos, traders financiados o clientes. ¿Qué cambia?",
    "Son usuarios ajenos a su organización. Si la versión que usan está modificada, debe ofrecer a cada uno de ellos su Código Fuente Correspondiente bajo AGPL 3.0. Si es OpenAlgo sin modificar, no hay nada adicional que divulgar. Si no está seguro de si alguien cuenta como interno o externo, trátelo como externo."
   ],
   [
    "¿Puede nuestra empresa mantener confidenciales sus algoritmos de ejecución?",
    "Sí, si se encuentran fuera del núcleo: en sus propios programas que llaman a la API de OpenAlgo o usan los SDK. La lógica escrita en los propios archivos fuente de OpenAlgo pasa a formar parte de una versión modificada bajo AGPL 3.0 y debe compartirse con cualquier persona ajena que use esa versión."
   ],
   [
    "Somos un br��ker. ¿Podemos alojar OpenAlgo para nuestros clientes?",
    "Sí, de forma gratuita o de pago. Si lo ejecuta sin modificar, conserve los avisos e indique a los clientes dónde está el código fuente de OpenAlgo. Si lo modificó (incluido añadir su propia integración o cambiar la marca), debe ofrecer a cada cliente el Código Fuente Correspondiente de su versión bajo AGPL 3.0."
   ],
   [
    "¿Podemos usar OpenAlgo como marca blanca con nuestro propio nombre y logotipo?",
    "Sí, usted puede personalizar y cambiar la marca de la interfaz para sus clientes. Una compilación con otra marca sigue siendo una versión modificada del núcleo AGPL 3.0: si la aloja para clientes o la distribuye, debe poner sus modificaciones a disposición de ellos bajo AGPL 3.0, mantener los avisos de derechos de autor, de licencia y los avisos legales de la interfaz, e indicar que está modificada y basada en OpenAlgo. Las licencias no le dan derecho a usar el nombre ni el logotipo de OpenAlgo como su marca, así que consulte antes si desea hacerlo."
   ],
   [
    "¿Puedo cobrar por la configuración, instalación, configuración de VPS o soporte?",
    "Sí. Son servicios, y las reglas de monetización los permiten expresamente. Cobrar por su tiempo nunca exige divulgar código. Cualquier cambio en el núcleo que entregue a un cliente está bajo AGPL 3.0 para ese cliente."
   ],
   [
    "¿Puedo crear un SaaS de pago sobre OpenAlgo?",
    "Sí. Si su SaaS es un producto independiente que se comunica con OpenAlgo a través de su API, puede ser de código cerrado. Si su servicio ejecuta un OpenAlgo modificado con el que interactúan los usuarios, debe ofrecer a esos usuarios su Código Fuente Correspondiente bajo AGPL 3.0. Cobrar una suscripción está permitido en ambos casos."
   ],
   [
    "¿Puedo vender un plugin de pago para OpenAlgo?",
    "Sí, puede cobrar por él. Si el plugin modifica el núcleo o está integrado en él, queda cubierto por AGPL 3.0: las personas que lo reciban, y los usuarios de cualquier servicio alojado que lo ejecute, deben poder obtener su código fuente, y usted no puede impedirles que lo compartan. Si es una herramienta independiente que se comunica con la API, puede ser cerrado."
   ],
   [
    "¿Puedo hacer un fork de OpenAlgo?",
    "Sí. Hacer un fork es una libertad básica bajo AGPL 3.0. Su fork sigue siendo AGPL 3.0, conserva los avisos originales, señala sus cambios, y su código fuente debe llegar a cualquiera que lo reciba o lo use a través de una red."
   ],
   [
    "¿Puedo vender copias de OpenAlgo o de mi versión modificada?",
    "Sí, la Sección 4 le permite cobrar cualquier precio por las copias. Pero cada comprador obtiene todos los derechos de AGPL 3.0, incluido el código fuente y el derecho a compartirlo con otros, de forma gratuita o de pago."
   ],
   [
    "¿Las aplicaciones Mobile y TV siguen las mismas reglas?",
    "Sí. OpenAlgo Mobile y OpenAlgo TV son AGPL 3.0. La aplicación Mobile reutiliza el código del frontend web de OpenAlgo, por lo que cualquier compilación que distribuya, incluso a través de una tienda de aplicaciones, debe seguir siendo AGPL 3.0 con su código fuente disponible. Usar las aplicaciones oficiales con su propio servidor OpenAlgo no genera ninguna obligación."
   ],
   [
    "¿Es diferente OpenAlgo Desktop?",
    "No. OpenAlgo Desktop es AGPL 3.0 y está construido sobre OpenAlgo Web. Usarlo es gratuito; distribuir una compilación modificada requiere AGPL 3.0 y código fuente, igual que la aplicación web."
   ],
   [
    "¿Puedo incrustar OpenAlgo Charts en una aplicación de código cerrado?",
    "Sí. OpenAlgo Charts es Apache 2.0, una licencia permisiva. Conserve la licencia y cualquier archivo NOTICE, señale los archivos que haya modificado y no use las marcas del proyecto como propias. No se requiere divulgar el código fuente."
   ],
   [
    "¿Ejecutar OpenAlgo en Docker o en un servidor en la nube cuenta como distribución?",
    "Ejecutarlo usted mismo, no. Entregar a otra persona la imagen, o permitir que otras personas usen una versión modificada en ese servidor, sí."
   ],
   [
    "¿Conectar OpenAlgo a una plataforma de gráficos, Excel, AmiBroker, MetaTrader, NinjaTrader, clientes WebSocket o webhooks personalizados cambia algo?",
    "No. Esas conexiones envían órdenes y datos a través de la API de OpenAlgo, el feed WebSocket, los webhooks o los conectores MIT. Sus integraciones externas, scripts, AFL, EA y hojas de cálculo siguen siendo de su propiedad. AGPL 3.0 se aplica únicamente a las modificaciones del núcleo."
   ],
   [
    "Dos repositorios indican MIT en su README pero no tienen archivo LICENSE. ¿Puedo confiar en eso?",
    "OpenAlgo Indicator Skills y VectorBT Backtesting Skills indican MIT en su README, pero todavía no tienen archivo LICENSE. El README es la licencia declarada del proyecto; compruebe en el repositorio si se ha añadido un archivo LICENSE y consúltenos si necesita una confirmación por escrito."
   ],
   [
    "¿Existe una licencia comercial para empresas que no pueden aceptar AGPL 3.0?",
    "Sí. Como se explica en [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html), existe licencia comercial para las empresas que necesiten mantener en privado determinadas modificaciones. Sus condiciones no se publican; contáctenos a través de Discord, GitHub o la dirección de correo electrónico indicada abajo."
   ],
   [
    "¿Qué ocurre si incumplo AGPL por error?",
    "Conforme a la Sección 8, su licencia termina, pero se restablece si cesa la infracción. Si es el primer aviso que recibe del titular del copyright y la subsana dentro de los 30 días siguientes a dicho aviso, sus derechos se restablecen de forma permanente. En la práctica: entregue el código fuente a los usuarios que debieron haberlo recibido."
   ],
   [
    "¿Puedo usar Analyze Mode para pruebas propietarias?",
    "Sí. Analyze Mode (el API Analyzer) le permite probar estrategias sin riesgo de ejecución, y su lógica permanece privada."
   ],
   [
    "¿Afecta OpenAlgo GPT a la licencia?",
    "No. OpenAlgo GPT es un recurso de la comunidad que ayuda con la configuración, la integración con brokers y las estrategias. No modifica ninguna condición de licencia."
   ],
   [
    "¿OpenAlgo rastrea mis estrategias o envía mi código a algún lugar?",
    "No. OpenAlgo no incluye rastreadores de código y no se envía nada de vuelta a los servidores de OpenAlgo. Todo lo que usted construye permanece en su propia máquina o en su propio servidor."
   ],
   [
    "¿Es esta página asesoramiento legal?",
    "No. Es una guía para ayudarle a comprender las licencias. Los archivos LICENSE y el texto completo de AGPL 3.0 son los que prevalecen. Para una decisión comercial importante, consulte a un abogado."
   ]
  ]
 },
 "contact": {
  "title": "Preguntas sobre licencias y uso comercial",
  "intro": "Para preguntas sobre licencias, branding o uso comercial de OpenAlgo:",
  "company": "Empresa:",
  "email": "Correo electrónico:",
  "discord": "Únete a nuestra comunidad"
 },
 "closing": {
  "title": "Código abierto, ventaja privada",
  "body": "Sus estrategias siguen siendo suyas. Sus servicios siguen siendo propietarios. La infraestructura permanece abierta."
 }
}

export default content
