// es text of /features. Mirrors content/en.js.
const content = {
 "meta": {
  "title": "Funcionalidades",
  "subtitle": "Todo lo que incluye OpenAlgo, un ecosistema de trading completo",
  "intro": "OpenAlgo es un ecosistema de trading completo gratuito, de código abierto y autoalojado para traders e inversores. Grafique, analice opciones, pruebe ideas, ejecute estrategias, automatice órdenes en 40 plugins de brokers y consulte a un agente de AI, todo desde su propio servidor. Las funcionalidades principales aparecen primero; las características secundarias y para usuarios avanzados se enumeran más abajo.",
  "updated": "Cubre OpenAlgo 2.0.4.2, lanzado el 13 de diciembre de 2026",
  "company": "OpenAlgo forma parte del Openflare Technologies Ecosystem, creado por Rajandran R y desarrollado y mantenido por Openflare Technologies."
 },
 "stats": [
  {
   "value": "40",
   "label": "Plugins de brokers"
  },
  {
   "value": "20",
   "label": "Herramientas de opciones y cartera"
  },
  {
   "value": "113",
   "label": "Indicadores de gráficos integrados"
  },
  {
   "value": "90",
   "label": "Herramientas de dibujo"
  },
  {
   "value": "12+",
   "label": "SDK y conectores"
  },
  {
   "value": "190+",
   "label": "Funcionalidades en esta página"
  }
 ],
 "ui": {
  "jumpTo": "Ir a",
  "searchLabel": "Buscar funcionalidades",
  "searchPlaceholder": "Buscar funcionalidades, por ejemplo straddle, GTT, Telegram",
  "clear": "Borrar búsqueda",
  "resultsOne": "1 funcionalidad coincide",
  "resultsMany": "{n} funcionalidades coinciden",
  "noResults": "Ninguna funcionalidad coincide con su búsqueda. Intente con otra palabra o borre la búsqueda.",
  "newBadge": "Nuevo",
  "newNote": "Nuevo indica funcionalidades añadidas o sustancialmente mejoradas entre mediados de octubre y el 13 de diciembre de 2026.",
  "showAll": "Mostrar todas las funcionalidades"
 },
 "apiList": {
  "title": "Cobertura de la REST API",
  "intro": "La REST API /api/v1 cubre órdenes, GTT, libros y cuenta, datos de mercado, símbolos, analítica de opciones, herramientas de cartera, el calendario de mercado, modo Analyzer, notificaciones y el módulo de estrategia.",
  "head": [
   "Área",
   "Endpoints"
  ],
  "rows": [
   [
    "Órdenes",
    "Colocar, inteligente, modificar, cancelar, cancelar todas, cerrar posición, basket, división, orden de opciones, multiorden de opciones, estado de la orden"
   ],
   [
    "GTT",
    "Colocar, modificar, cancelar y libro de órdenes GTT"
   ],
   [
    "Libros y cuenta",
    "Libro de órdenes, libro de operaciones, libro de posiciones, tenencias, fondos, margen, cargos, posición abierta, P&L"
   ],
   [
    "Datos de mercado",
    "Cotizaciones, multicotizaciones, profundidad, historial, ticker, intervalos, instrumentos, gráfico"
   ],
   [
    "Símbolos",
    "Símbolo, búsqueda, vencimiento, símbolo de opción, futuro sintético"
   ],
   [
    "Analítica de opciones",
    "Option chain, griegas de opción, griegas multi-opción"
   ],
   [
    "Cartera y herramientas",
    "Backtests de cartera y tearsheets, backtests de SIP, rotación sectorial"
   ],
   [
    "Calendario",
    "Días festivos del mercado y horarios del mercado"
   ],
   [
    "Analyzer",
    "Estado e interruptor de Analyzer, ping"
   ],
   [
    "Notificaciones",
    "Notificaciones de Telegram, WhatsApp, Slack y Discord"
   ],
   [
    "Módulo de estrategia",
    "Lista, estado, iniciar, detener, cerrar todo, cerrar pata, ejecuciones, órdenes, eventos"
   ]
  ]
 },
 "closing": {
  "title": "Comience con OpenAlgo",
  "body": "Descargue OpenAlgo, conecte su broker y explore cada funcionalidad en su propio servidor.",
  "download": "Descargar",
  "docs": "Documentación",
  "licensing": "Licencias"
 },
 "tiers": [
  {
   "id": "major",
   "title": "Funcionalidades principales para traders e inversores",
   "intro": "Las funcionalidades que más utilizan los traders e inversores, y las que más han cambiado en los últimos dos meses.",
   "groups": [
    {
     "id": "major-all",
     "title": "",
     "items": [
      {
       "id": "charting-terminal",
       "title": "Terminal de gráficos",
       "desc": "Un terminal de gráficos a pantalla completa en /trading basado en OpenAlgo Charts, un motor de lienzo desarrollado desde cero con 19 tipos de gráficos, 113 indicadores integrados y 90 herramientas de dibujo. Lea el gráfico, configure alertas y opere desde él, todo con la transmisión en tiempo real de su broker."
      },
      {
       "id": "openscript",
       "title": "OpenScript: Indicadores y estrategias personalizadas",
       "desc": "Escriba sus propios estudios y estrategias en OpenScript, el lenguaje de trading abierto integrado en /trading. El editor compila con cada guardado e indica la línea, el error y la solución. Pruebe una estrategia en el gráfico mediante backtest y luego despliéguela en el servidor."
      },
      {
       "id": "ai-agent",
       "title": "Agente de trading de AI integrado con bots",
       "desc": "Solicite un gráfico, un indicador, una option chain o una estrategia en lenguaje natural en /agent o en el panel lateral de /trading. Cada chat pertenece a un bot con sus propias instrucciones, modelo, memoria, habilidades aprendidas, diario y límites. Las respuestas pueden provenir de cualquier modelo de LiteLLM, su plan de ChatGPT, un modelo local de Ollama, o Claude Code, Codex y Grok Build con sesión iniciada en su servidor. Cada orden espera su aprobación."
      },
      {
       "id": "agent-automations",
       "title": "Automatizaciones, seguimientos y bandeja de entrada del agente",
       "desc": "Un bot ejecuta una rutina según una programación al minuto, mediante un webhook o un evento de orden, como Código, AI o Verificación previa a AI. Realiza el seguimiento de un precio o una orden y regresa cuando sucede. La bandeja de entrada solo contiene lo que requiere su atención, y los resultados de las rutinas se notifican en el chat del bot y en Telegram, WhatsApp, Slack o Discord."
      },
      {
       "id": "strategy-builder",
       "title": "Constructor de estrategias de opciones",
       "desc": "Construya estrategias de opciones de múltiples patas, consulte las griegas en vivo y el rendimiento al vencimiento y hoy, pruebe escenarios alternativos de precio, tiempo y volatilidad, y envíe la cesta completa a su broker con un solo clic."
      },
      {
       "id": "option-chain",
       "title": "Option chain en vivo",
       "desc": "Una option chain en vivo con griegas, open interest, volumen y bid/ask para cada strike. Haga clic en cualquier strike para operar al instante o abrirlo en el gráfico."
      },
      {
       "id": "options-analytics",
       "title": "Suite de analítica de opciones",
       "desc": "Analice el posicionamiento y la volatilidad con OI Tracker, OI Range, Max Pain, Straddle Chart, Straddle PnL Simulator, Volatility Surface, GEX Dashboard, Strike Profile, Gamma Density, IV Smile, OI Profile, griegas de opción y el escáner de arbitraje de futuros."
      },
      {
       "id": "investor-tools",
       "title": "Herramientas para inversores y cartera",
       "desc": "Para inversores: realice backtesting de una cartera ponderada contra un índice con costes reales, mida los rendimientos de SIP con XIRR, clasifique las tenencias en su poder y observe qué sectores, acciones e índices lideran o se rezagan en el mapa de rotación sectorial."
      },
      {
       "id": "sandbox",
       "title": "Modo Analyzer y sandbox para paper trading",
       "desc": "Practique con Rs. 1 Crore de capital virtual con datos de mercado en vivo: precios reales, márgenes reales y ahora costes reales de corretaje y cargos legales en cada ejecución, con cero riesgo para su dinero. Cambie el flujo de cualquier orden entre Live y Analyze desde la barra superior."
      },
      {
       "id": "unified-api",
       "title": "Una sola API para 40 plugins de brokers",
       "desc": "Una sola REST API y una sola fuente de WebSocket funcionan en 40 plugins de brokers, con un formato de símbolo común. Escriba su lógica de órdenes una vez y cambie de broker sin reescribir código."
      },
      {
       "id": "companion-apps",
       "title": "Aplicaciones para Desktop, Mobile y TV con inicio de sesión por dispositivo",
       "desc": "OpenAlgo Desktop ejecuta el ecosistema en Windows, macOS y Linux sin necesidad de configuración. OpenAlgo Mobile y OpenAlgo TV inician sesión con un código corto o código QR que usted aprueba en la web, sin ver nunca su clave API, y la configuración de sus gráficos de /trading y listas de seguimiento se sincronizan con ellos."
      },
      {
       "id": "strategy-module",
       "title": "Motor de estrategias con gestión de riesgos",
       "desc": "Ejecute cestas de opciones o patas impulsadas por señales en /strategy, desplegadas desde OpenScript o activadas por alertas de TradingView, con stop-loss, objetivo y trailing integrados por pata, un nivel mínimo de beneficio bloqueado para la cesta y un límite de pérdida diaria que se mantiene tras un reinicio."
      },
      {
       "id": "python-host",
       "title": "Host de estrategias en Python",
       "desc": "Cargue y ejecute sus estrategias de Python dentro de OpenAlgo en /python, cada una en su propio proceso aislado, programadas en horarios de inicio y parada IST con registros en vivo en el navegador. Sin servidores adicionales ni tareas de cron."
      },
      {
       "id": "sdk-backtesting",
       "title": "Backtesting y trading en vivo con el SDK de Python",
       "desc": "El SDK de Python de OpenAlgo 2.4.1 realiza backtests de estrategias con corretaje e impuestos de la India, genera un tearsheet completo, ejecuta verificaciones de walk-forward y solidez, y opera en vivo con bt.live. Incluye 146 indicadores técnicos en openalgo.ta."
      },
      {
       "id": "flow",
       "title": "Flow: Constructor de estrategias sin código",
       "desc": "Arrastre y suelte una estrategia en un lienzo en /flow: conecte datos de mercado, indicadores, condiciones, acciones de órdenes y notificaciones sin escribir código. Activelá mediante una programación, por webhook o a partir de actualizaciones de precios y órdenes."
      },
      {
       "id": "webhooks",
       "title": "Automatización de TradingView, Chartink, AmiBroker y GoCharting",
       "desc": "Cualquier alerta de TradingView, estrategia de Pine Script, escáner de Chartink, señal AFL de AmiBroker o alerta de GoCharting puede colocar órdenes reales en su broker a través de un webhook de OpenAlgo."
      },
      {
       "id": "mcp",
       "title": "MCP para asistentes de AI",
       "desc": "Conecte Claude, Cursor, Windsurf o ChatGPT a su OpenAlgo y coloque órdenes, consulte posiciones y obtenga precios en vivo simplemente pidiéndolo. Utilice el servidor MCP local o MCP remoto a través de HTTPS con OAuth 2.1, que ahora es seguro por defecto: se requiere aprobación y el envío de órdenes está deshabilitado hasta que usted lo permita."
      },
      {
       "id": "historify",
       "title": "Almacén de datos Historify",
       "desc": "Descargue el historial del broker en su propio almacenamiento local en /historify, programe actualizaciones, exporte a CSV o Parquet y sirva gráficos, herramientas de cartera y backtests desde él."
      }
     ]
    }
   ]
  },
  {
   "id": "core",
   "title": "Funciones principales de trading, gráficos, opciones y estrategias",
   "intro": "Las herramientas diarias detrás del gráfico, la boleta de órdenes, la mesa de opciones y sus estrategias.",
   "groups": [
    {
     "id": "charting",
     "title": "Terminal gráfica",
     "items": [
      {
       "id": "chart-types",
       "title": "19 tipos de gráficos",
       "desc": "Velas, barras, línea, área y más, además de Heikin Ashi, Renko, Range Bars, Line Break, Point & Figure y Kagi, que se forman en vivo a medida que el precio se mueve, con sus propias configuraciones."
      },
      {
       "id": "indicators",
       "title": "113 indicadores integrados",
       "desc": "Estudios de tendencia, momentum, volumen y volatilidad, incluyendo Pivot Points Standard con seis juegos de niveles, además de Open Interest, Open Interest Change y Open Interest Buildup."
      },
      {
       "id": "drawing-tools",
       "title": "90 herramientas de dibujo",
       "desc": "Líneas de tendencia, canales incluyendo variantes de regresión y tridente (pitchfork), abanicos y arcos de Fibonacci y Gann, conteos de ondas de Elliott con etiquetas de grado, formas, texto y herramientas de medición, con modos magnético y mantener herramienta seleccionada."
      },
      {
       "id": "custom-intervals",
       "title": "Intervalos personalizados",
       "desc": "Añada cualquier intervalo, como 7 minutos a partir de barras de 1 minuto, o semanas, meses y trimestres a partir de barras diarias, y marque sus favoritos con una estrella para un acceso rápido."
      },
      {
       "id": "mtf-studies",
       "title": "Estudios de marcos temporales superiores",
       "desc": "Muestre un estudio de un marco temporal superior en uno inferior, como una EMA 200 diaria en un gráfico de cinco minutos, calculado de manera independiente del intervalo del gráfico."
      },
      {
       "id": "session-profiles",
       "title": "Perfiles TPO y Volume Profile de sesión",
       "desc": "Tipos de gráfico Time Price Opportunity (Market Profile) y Session Volume Profile, con líneas POC, VAH y VAL, niveles en desarrollo y períodos diarios, semanales o mensuales."
      },
      {
       "id": "market-replay",
       "title": "Repetición de mercado (Market Replay)",
       "desc": "Reproduzca barras pasadas en un gráfico o en todos los gráficos del diseño con un reloj compartido, y practique la lectura de la acción del precio barra por barra."
      },
      {
       "id": "chart-alerts",
       "title": "Alertas en gráficos y estudios",
       "desc": "Haga clic derecho en un precio, en un trazo de estudio o en un dibujo para configurar una alerta allí, incluyendo alertas generadas por alert() y signal() en OpenScript, y siga cada activación en el registro de alertas."
      },
      {
       "id": "one-click",
       "title": "Trading desde el gráfico a un solo clic",
       "desc": "Compre y venda desde el panel del gráfico o el menú del clic derecho con filas de mercado, límite y stop. Con la función de un solo clic desactivada, cada orden se verifica y confirma primero."
      },
      {
       "id": "multi-chart",
       "title": "Diseños de múltiples gráficos y sincronización",
       "desc": "Hasta ocho paneles de gráficos en ajustes preestablecidos, o dieciséis en un espacio de trabajo importado, con sincronización opcional de símbolo, intervalo, rango de tiempo y cursor en cruz (crosshair)."
      },
      {
       "id": "workspaces",
       "title": "Espacios de trabajo y plantillas de indicadores",
       "desc": "Guarde cuadrículas de gráficos completas como espacios de trabajo con nombre, y guarde conjuntos de estudios como plantillas para aplicarlos a cualquier símbolo."
      },
      {
       "id": "compare",
       "title": "Comparar símbolos",
       "desc": "Superponga varios símbolos como precio, cambio porcentual, indexado a 100 o en su propia escala."
      },
      {
       "id": "bottom-dock",
       "title": "Panel inferior (Bottom Dock)",
       "desc": "Órdenes, posiciones, operaciones y órdenes GTT de todos los símbolos debajo del gráfico, con P&L abierto en tiempo real, conteos de órdenes activas y acciones para modificar, cancelar o salir."
      },
      {
       "id": "watchlist",
       "title": "Listas de seguimiento (Watchlists)",
       "desc": "Listas de instrumentos con precios en vivo, cambio y % de cambio por defecto, columnas personalizables, almacenadas en el servidor para que le sigan entre dispositivos."
      },
      {
       "id": "chart-assistant",
       "title": "Asistente de gráficos",
       "desc": "Un chat que lee el gráfico que está viendo, lo marca con niveles, líneas de tendencia, zonas y marcadores, y añade o elimina indicadores. Sus dibujos se mantienen en sus propios grupos."
      },
      {
       "id": "custom-indicators",
       "title": "Indicadores JavaScript personalizados",
       "desc": "Escriba sus propios indicadores de gráficos en JavaScript, junto con los estudios de OpenScript."
      },
      {
       "id": "chart-export",
       "title": "Opciones de visualización y exportación de gráficos",
       "desc": "Descargue o copie una imagen del gráfico como PNG o SVG, exporte los datos mostrados como CSV, elija entre 30 zonas horarias, cambie entre horario regular o extendido, y use pantalla completa."
      },
      {
       "id": "openscript-strategies",
       "title": "Backtests y estrategias de servidor con OpenScript",
       "desc": "Ejecute una estrategia en el gráfico para ver sus trazados y ejecuciones históricas, luego despliéguela en el servidor. OpenScript 0.9.0 lee cualquier marco temporal en minutos, y las lecturas intradía se cuentan desde la apertura de la sesión."
      }
     ]
    },
    {
     "id": "orders",
     "title": "Órdenes, ejecución y riesgo",
     "items": [
      {
       "id": "smart-orders",
       "title": "Órdenes inteligentes (Smart Orders)",
       "desc": "Indique a OpenAlgo la posición que desea y este calculará la orden para alcanzarla, con protecciones que la rechazan cuando no se puede leer la posición."
      },
      {
       "id": "basket-orders",
       "title": "Órdenes cesta (Basket Orders)",
       "desc": "Envíe múltiples órdenes en varios símbolos en una sola solicitud, para pares de cobertura, spreads o reequilibrios."
      },
      {
       "id": "sequential-basket",
       "title": "Órdenes cesta secuenciales",
       "desc": "Las patas de compra se ejecutan primero y las de venta a continuación, de modo que el margen esté disponible y las patas no sean rechazadas a mitad de la cesta."
      },
      {
       "id": "split-orders",
       "title": "División inteligente de órdenes",
       "desc": "Las órdenes grandes se dividen en fragmentos más pequeños dentro de la cantidad límite de congelación (freeze quantity) del mercado."
      },
      {
       "id": "order-types",
       "title": "Todos los tipos de órdenes",
       "desc": "Órdenes Market, Limit, Stop-Loss y Stop-Loss Market en productos CNC, MIS y NRML."
      },
      {
       "id": "gtt",
       "title": "Órdenes GTT",
       "desc": "Coloque, modifique y cancele órdenes Good Till Triggered (GTT), individuales o OCO, donde su broker lo admita, y véalas en el libro de órdenes GTT."
      },
      {
       "id": "options-orders",
       "title": "Órdenes de opciones por Offset",
       "desc": "Coloque órdenes de opciones de una o varias patas según el desplazamiento (offset) del strike como ATM, ITM5 u OTM10, hasta ITM50 y OTM50, sin necesidad de buscar símbolos."
      },
      {
       "id": "action-center",
       "title": "Centro de acción (Aprobación semiautomática)",
       "desc": "En modo Semi-Auto, cada señal espera su revisión, para que pueda aprobarla, cambiarla o rechazarla antes de que llegue al broker. Las órdenes nunca omiten Semi-Auto: si el modo de orden no se puede leer, la orden es rechazada."
      },
      {
       "id": "modify-waiting-sl",
       "title": "Modificar órdenes Stop-Loss pendientes",
       "desc": "Las órdenes Stop-Loss que están esperando su activación se pueden modificar o cancelar desde el libro de órdenes."
      },
      {
       "id": "lost-reply",
       "title": "Seguridad ante respuestas perdidas de órdenes",
       "desc": "Si se pierde la respuesta del broker a una orden enviada, OpenAlgo informa que la orden puede haber sido enviada, nunca que falló, para que no la envíe dos veces."
      },
      {
       "id": "freeze-limits",
       "title": "Cantidades de congelación (Freeze Quantities) y protección de mercado",
       "desc": "Los límites de congelación (freeze limits) del mercado se mantienen actualizados, incluidos los cambios del índice NSE de octubre y noviembre de 2026, y se pueden revisar en la página Freeze Quantities. La protección de precio de mercado se aplica donde los brokers lo requieren."
      },
      {
       "id": "books",
       "title": "Posiciones, Tenencias, Libro de órdenes y Libro de operaciones",
       "desc": "Vista en vivo de posiciones abiertas, precio medio, P&L no realizado, tenencias a largo plazo y cada orden y operación del día."
      },
      {
       "id": "margin",
       "title": "Calculadoras de margen y cargos",
       "desc": "Consulte el margen que necesita una orden y la comisión de corretaje y cargos legales que pagará antes de realizarla."
      },
      {
       "id": "close-all",
       "title": "Cerrar posición, Cancelar todo y Cerrar todo",
       "desc": "Liquide una posición, cancele todas las órdenes activas o salga de todo en un solo paso."
      },
      {
       "id": "scalping",
       "title": "Terminal de Scalping",
       "desc": "Una terminal impulsada por teclado en /scalping para opciones, futuros y acciones: una sola tecla envía una orden de mercado, con stop-loss, objetivo y trailing automáticos, F6 para cerrar todo y F7 para cancelar todo, y una gestión de riesgo que sigue funcionando después de salir de la página."
      },
      {
       "id": "leverage",
       "title": "Ajustes de apalancamiento para cripto",
       "desc": "Configure el apalancamiento para brokers de criptomonedas como Delta Exchange y CoinDCX desde la página Leverage."
      }
     ]
    },
    {
     "id": "options",
     "title": "Herramientas de análisis de opciones",
     "items": [
      {
       "id": "strategy-portfolio",
       "title": "Portafolio de estrategias",
       "desc": "Guarde sus estrategias de opciones favoritas para seguimiento en vivo o trading en sandbox, y reabra cualquiera de ellas en segundos."
      },
      {
       "id": "option-greeks",
       "title": "Gráfico de griegas de opciones",
       "desc": "Vea cómo se movieron la IV, Delta, Theta, Vega y Gamma a lo largo del tiempo para el strike at-the-money (ATM)."
      },
      {
       "id": "oi-tracker",
       "title": "Rastreador de OI (OI Tracker)",
       "desc": "Interés abierto de Calls y Puts uno al lado del otro, con PCR y un marcador para el precio spot actual."
      },
      {
       "id": "oi-range",
       "title": "Rango de OI (OI Range)",
       "desc": "Interés abierto por strike a lo largo de un rango personalizado, con selectores rápidos at-the-money y actualización automática opcional cada minuto."
      },
      {
       "id": "max-pain",
       "title": "Max Pain",
       "desc": "El strike donde los vendedores de opciones pierden menos al vencimiento, mostrado en todos los strikes."
      },
      {
       "id": "straddle-chart",
       "title": "Gráfico de Straddle",
       "desc": "El precio combinado de la call y put at-the-money, con ajuste automático de strike a medida que el spot se mueve, y superposiciones de spot y futuros sintéticos."
      },
      {
       "id": "straddle-pnl",
       "title": "Simulador de PnL de Straddle",
       "desc": "Simule cómo se habría desarrollado un straddle de forma intradía con ajustes automatizados y un registro completo de operaciones."
      },
      {
       "id": "vol-surface",
       "title": "Superficie de volatilidad",
       "desc": "Una vista 3D en vivo de la volatilidad implícita a través de cada strike y vencimiento, mostrando el sesgo (skew) y la estructura temporal."
      },
      {
       "id": "gex",
       "title": "Panel de GEX",
       "desc": "Exposición a Gamma (GEX) por strike, con muros de interés abierto y los principales strikes de gamma que actúan como soporte y resistencia."
      },
      {
       "id": "strike-profile",
       "title": "Perfil de Strike (Strike Profile)",
       "desc": "Mapa de calor de GEX y DEX por strike y vencimiento, con picos por vencimiento, el gamma flip y muros de call y put."
      },
      {
       "id": "gamma-density",
       "title": "Densidad de Gamma",
       "desc": "Densidad de Gamma multiplicada por el interés abierto y zonas de convexidad, con vistas intradía y a vencimiento, IV ATM y bandas de movimiento esperado de uno y dos sigma."
      },
      {
       "id": "iv-smile",
       "title": "Sonrisa de IV (IV Smile)",
       "desc": "Curvas de volatilidad implícita de call y put con el marcador at-the-money, para que pueda leer el sesgo (skew) al instante."
      },
      {
       "id": "oi-profile",
       "title": "Perfil de OI (OI Profile)",
       "desc": "Velas de futuros con mariposa de interés abierto entre call y put y cambio diario de OI."
      },
      {
       "id": "arbitrage",
       "title": "Escáner de arbitraje",
       "desc": "Un escáner en tiempo real de spreads de calendario de futuros en NFO y MCX, clasificado por spread bid/ask ejecutable, con órdenes de dos patas a un solo clic."
      },
      {
       "id": "options-accuracy",
       "title": "Valoración precisa de opciones",
       "desc": "GEX, opciones MCX, la cadena de opciones, la sonrisa de IV, la superficie de vol y el gráfico de IV calculan precios a partir de un forward verificado y cuentan el interés abierto una sola vez, y las opciones MCX se valoran con respecto al futuro de su propio mes de contrato."
      },
      {
       "id": "greeks-api",
       "title": "API de griegas y cadena de opciones",
       "desc": "La cadena de opciones, griegas de opciones individuales y múltiples, símbolos de opciones por offset y futuros sintéticos están disponibles a través de la API REST."
      }
     ]
    },
    {
     "id": "investing",
     "title": "Herramientas de portafolio e inversión",
     "items": [
      {
       "id": "portfolio-backtester",
       "title": "Backtester de portafolios",
       "desc": "Realice un backtest de un portafolio ponderado contra un índice con costos reales de entrega, reglas de reequilibrio, períodos de crisis y una hoja de resultados completa (tearsheet)."
      },
      {
       "id": "sip-backtester",
       "title": "Backtester de SIP",
       "desc": "Rendimientos de SIP mensuales, semanales o trimestrales con XIRR, promediado de costo en rupias, sensibilidad a la fecha de inicio y comparación con inversión a suma fija (lumpsum)."
      },
      {
       "id": "portfolio-analyzer",
       "title": "Analizador de portafolio",
       "desc": "Califique las tenencias que posee: concentración, comovimiento, resiliencia ante caídas (drawdown) y comportamiento en crisis pasadas."
      },
      {
       "id": "sector-rotation",
       "title": "Rotación sectorial",
       "desc": "Vea qué sectores, acciones e índices de NSE están liderando, debilitándose, rezagándose o mejorando frente a un punto de referencia (benchmark), con trazados diarios o semanales."
      }
     ]
    },
    {
     "id": "strategy",
     "title": "Construcción y alojamiento de estrategias",
     "items": [
      {
       "id": "python-editor",
       "title": "Editor de Python con controles de ejecución",
       "desc": "Un editor CodeMirror con resaltado de Python, enlaces para iniciar, detener y ver registros directamente en el editor, y una guía de estrategias de Python integrada."
      },
      {
       "id": "python-schedule",
       "title": "Programación en IST y cripto 24/7",
       "desc": "Programe estrategias por hora de inicio y parada y día de la semana, ejecute estrategias cripto las 24 horas del día y mantenga el estado a través de los reinicios."
      },
      {
       "id": "python-isolation",
       "title": "Aislamiento de procesos y límites de recursos",
       "desc": "Cada estrategia alojada se ejecuta en su propio proceso aislado con límites de recursos, de modo que una estrategia no pueda tumbar a otra."
      },
      {
       "id": "python-env",
       "title": "Variables de estrategia cifradas",
       "desc": "Las variables de entorno para las estrategias alojadas se almacenan cifradas con Fernet."
      },
      {
       "id": "strategy-templates",
       "title": "Plantillas de estrategias",
       "desc": "Comience a partir de plantillas ya preparadas en lugar de un archivo en blanco."
      },
      {
       "id": "flow-nodes",
       "title": "Nodos de flujo y depuración",
       "desc": "Nodos para datos de mercado, indicadores, condiciones, órdenes y notificaciones, bordes de condición, interpolación de variables y resaltado de ejecución para depuración visual."
      },
      {
       "id": "flow-share",
       "title": "Programación y uso compartido de flujos",
       "desc": "Ejecute flujos de trabajo según una programación, actívelos desde TradingView u otros webhooks, y compártalos mediante importación y exportación JSON."
      },
      {
       "id": "strategy-rms",
       "title": "Controles de riesgo de estrategia",
       "desc": "Stop-loss, objetivo y trailing stop por pata, un nivel mínimo de ganancia bloqueada por cesta, un límite de pérdida diaria, programaciones y un botón de cancelación de emergencia (kill switch), para estrategias por lotes y señales."
      },
      {
       "id": "strategy-api",
       "title": "API de estrategias y webhooks",
       "desc": "Inicie, detenga, cierre todo, cierre una pata y lea el estado, ejecuciones, órdenes y eventos a través de /api/v1/strategy, y dirija estrategias de señal desde un webhook con token."
      },
      {
       "id": "strategy-binding",
       "title": "Ejecuciones de estrategia vinculadas al broker",
       "desc": "Una ejecución de estrategia en vivo permanece vinculada a la cuenta de broker en la que comenzó, por lo que nunca se envía una salida a través de otra cuenta."
      },
      {
       "id": "chartink",
       "title": "Estrategias de Chartink",
       "desc": "Convierta un escáner de Chartink en una estrategia con acciones BUY, SELL, SHORT y COVER, liquidación automática intradía o tenencia posicional, y configuración masiva de símbolos mediante CSV."
      },
      {
       "id": "openscript-deploy",
       "title": "Despliegues de OpenScript",
       "desc": "Despliegue estrategias de OpenScript en el servidor, donde se ejecutan en barras en vivo y verifican el modo de plataforma antes de una salida."
      }
     ]
    },
    {
     "id": "sandbox-details",
     "title": "Modo Analyzer y detalles de Sandbox",
     "items": [
      {
       "id": "sandbox-capital",
       "title": "Capital virtual y márgenes",
       "desc": "Capital inicial de Rs. 1 Crore, un sistema de margen realista con apalancamiento y una base de datos separada para que las operaciones en sandbox nunca se mezclen con las reales."
      },
      {
       "id": "sandbox-charges",
       "title": "Comisiones de corretaje y cargos legales",
       "desc": "Cada ejecución en sandbox paga corretaje, STT o CTT, tarifas del mercado, tarifas de SEBI, impuesto de timbre (stamp duty) y GST, configurados por segmento en la página Charges con un informe de costos en CSV."
      },
      {
       "id": "sandbox-calculator",
       "title": "Calculadora de corretaje",
       "desc": "Vea cargos, punto de equilibrio y P&L neto para una operación antes de realizarla, una tarjeta por segmento."
      },
      {
       "id": "charges-api",
       "title": "API de cargos",
       "desc": "POST /api/v1/charges devuelve los cargos de una orden, para estrategias e informes."
      },
      {
       "id": "sandbox-gtt",
       "title": "GTT y liquidación en Sandbox",
       "desc": "Las órdenes GTT funcionan en el sandbox, con horarios de liquidación configurables y límites de sesión, e instantáneas de P&L de fin de semana para cripto."
      },
      {
       "id": "sandbox-pnl",
       "title": "Mi P&L y registros en Sandbox",
       "desc": "Revise las pérdidas y ganancias en sandbox después de cargos, y siga la actividad de sandbox en sus propios registros."
      },
      {
       "id": "analyzer-api",
       "title": "Modo Analyzer a través de la API",
       "desc": "Verifique o cambie el modo Analyzer a través de /api/v1/analyzer, para que las estrategias externas se puedan probar antes de pasar a real. En una cuenta Semi-Auto, cámbielo desde la barra superior."
      }
     ]
    },
    {
     "id": "ai",
     "title": "Detalles del agente de IA",
     "items": [
      {
       "id": "agent-data",
       "title": "Respuestas a partir de sus propios datos",
       "desc": "El agente lee cotizaciones, profundidad, historial, cadenas de opciones y griegas a través de los propios servicios de OpenAlgo, nunca desde un proveedor de datos de terceros, y calcula indicadores con openalgo.ta."
      },
      {
       "id": "agent-charts",
       "title": "Gráficos, tarjetas y vistas en vivo",
       "desc": "Dibuja velas, análisis de opciones y diagramas de rendimiento (payoff), marca su gráfico en /trading y crea tarjetas interactivas que leen datos reales y se actualizan cada segundo."
      },
      {
       "id": "agent-approval",
       "title": "Aprobación de órdenes y límites de riesgo",
       "desc": "Cada orden se pausa en una tarjeta de aprobación que muestra los argumentos exactos y se rechaza después de cinco minutos, y los límites de riesgo se aplican después de aprobar. Las órdenes duplicadas se verifican en todos los chats, y un bot puede operar en simulación (paper trading)."
      },
      {
       "id": "agent-bots",
       "title": "Bots con memoria y habilidades",
       "desc": "Cada bot tiene su propio nombre, apariencia, instrucciones, modelo, herramientas y límites. Recuerda lo que le pida, rememora chats anteriores, aprende la forma en que realiza una tarea como una habilidad y mantiene un diario de sus días."
      },
      {
       "id": "agent-engines",
       "title": "Motores y modelos",
       "desc": "Utilice cualquier proveedor compatible con LiteLLM, inicie sesión con su plan de ChatGPT, ejecute modelos locales a través de Ollama, o use Claude Code, Codex y Grok Build instalados en su servidor, limitados a las herramientas de OpenAlgo y verificados por una prueba de seguridad. Un modelo de respaldo responde cuando un motor no puede hacerlo."
      },
      {
       "id": "agent-routines",
       "title": "Página de rutinas y automatizaciones",
       "desc": "Programaciones al minuto en texto o cron, en IST, opcionalmente solo en días de negociación; activadores de webhook desde TradingView o Chartink; activadores de eventos de orden; rutinas de Code, AI o Check then AI; un límite diario de ejecuciones de AI; y un calendario de próximas ejecuciones con la opción Deshacer (Undo)."
      },
      {
       "id": "agent-watches",
       "title": "Monitoreo de precios, seguimiento de órdenes y verificaciones posteriores",
       "desc": "Un bot vigila un precio por usted sin ejecutar un modelo, monitorea una orden y notifica ejecuciones, rechazos o cancelaciones, o regresa a un chat en el momento fijado para verificar algo."
      },
      {
       "id": "agent-inbox",
       "title": "Bandeja de entrada e informes",
       "desc": "La bandeja de entrada solo contiene lo que espera por usted. Los resultados de las rutinas se informan en el chat del bot y llegan a Telegram, WhatsApp, Slack o Discord."
      },
      {
       "id": "agent-chat-apps",
       "title": "Hable con sus bots desde Telegram y WhatsApp",
       "desc": "Chatee con sus bots desde Telegram o WhatsApp, y apruebe órdenes desde la aplicación. El trading desde una aplicación de chat permanece desactivado hasta que lo active."
      },
      {
       "id": "agent-connectors",
       "title": "Conectores de agentes",
       "desc": "Los servidores MCP públicos de NSE están integrados y puede añadir hasta 20 servidores MCP propios. Cada conector tiene una página con Permitir, Preguntar primero o Bloqueado por herramienta, inicio de sesión OAuth donde sea necesario, y las imágenes y videos de un conector se muestran en el chat."
      },
      {
       "id": "agent-cost",
       "title": "Límites de gasto y registro de costos",
       "desc": "Un registro contabiliza lo que costó cada respuesta, un límite mensual detiene el gasto en API, un modelo rápido gestiona preguntas sencillas y un temporizador (watchdog) finaliza una respuesta que se haya quedado en silencio."
      },
      {
       "id": "agent-chat-ux",
       "title": "Archivos adjuntos, exportaciones e historial de chat",
       "desc": "Adjunte imágenes, texto, archivos Word, Excel, zip y PDF, guarde un gráfico o tarjeta como PNG o PDF, busque en chats anteriores, ararchive bots y permita que los chats largos conserven las intervenciones anteriores como un resumen."
      },
      {
       "id": "agent-voice",
       "title": "Conversaciones por voz",
       "desc": "Haga preguntas al agente en voz alta y vea su respuesta, incluidos los gráficos, en la pantalla."
      },
      {
       "id": "agent-web",
       "title": "Búsqueda web y lectura de páginas",
       "desc": "El agente puede buscar en la web y leer páginas, con fuentes preferidas para datos fundamentales, y los motores utilizan sus propias herramientas web tras una protección de salida (egress guard)."
      },
      {
       "id": "agent-keys",
       "title": "Claves de IA cifradas",
       "desc": "Las claves de los proveedores de IA se cifran en su propia base de datos y nunca se escriben en un archivo de configuración."
      }
     ]
    }
   ]
  },
  {
   "id": "ecosystem",
   "title": "Aplicaciones del ecosistema, SDKs, conectores y brokers",
   "intro": "OpenAlgo se conecta a las aplicaciones, lenguajes y plataformas que ya utiliza.",
   "groups": [
    {
     "id": "apps",
     "title": "Aplicaciones complementarias",
     "items": [
      {
       "id": "desktop",
       "title": "OpenAlgo Desktop",
       "desc": "Una versión de escritorio para un solo usuario de OpenAlgo para Windows, macOS y Linux, sin servidor, runtime de Python ni archivo .env que configurar, la misma API y WebSocket que la web, y actualizaciones dentro de la app."
      },
      {
       "id": "desktop-ngrok",
       "title": "Túnel ngrok integrado en Desktop",
       "desc": "OpenAlgo Desktop incluye un túnel ngrok, por lo que las alertas de TradingView, Chartink y GoCharting pueden llegar sin configuración adicional."
      },
      {
       "id": "mobile",
       "title": "OpenAlgo Mobile",
       "desc": "Un terminal móvil con gráficos, intervalos personalizados, bar replay, watchlists, profundidad de mercado, trading incluyendo GTT, la cadena de opciones y la mayoría de las páginas de Herramientas, con inicio de sesión mediante inicio de sesión de dispositivo. Disponible en Google Play."
      },
      {
       "id": "tv",
       "title": "OpenAlgo TV",
       "desc": "Una aplicación de Android TV exclusivamente para gráficos controlada por el control remoto del televisor, que muestra su diseño de gráficos web, indicadores, estudios de OpenScript, watchlists y la cadena de opciones."
      },
      {
       "id": "device-signin",
       "title": "Inicio de sesión de dispositivo",
       "desc": "Las aplicaciones móviles y de TV muestran un código corto y un código QR. Lo aprueba en /device y elige permisos para datos de mercado, cuenta, trading y gráficos. El dispositivo nunca ve su clave API."
      },
      {
       "id": "connected-devices",
       "title": "Dispositivos conectados",
       "desc": "/devices enumera cada dispositivo con sesión iniciada con sus permisos y último uso, y cierra la sesión de un dispositivo o de todos ellos."
      },
      {
       "id": "chart-sync",
       "title": "Sincronización de gráficos a dispositivos",
       "desc": "/trading guarda la configuración de su gráfico, incluidos estudios, ajustes, dibujos, estudios de OpenScript y espacios de trabajo, en el servidor, y los dispositivos con sesión iniciada la leen."
      },
      {
       "id": "device-watchlists",
       "title": "Watchlists web en dispositivos",
       "desc": "Los dispositivos con sesión iniciada pueden leer las watchlists que mantiene en OpenAlgo web."
      },
      {
       "id": "fastscalper",
       "title": "FastScalper Desktop",
       "desc": "Una aplicación rápida de scalping de escritorio para Windows, macOS y Linux que opera a través de OpenAlgo."
      },
      {
       "id": "chrome",
       "title": "Extensión de Chrome",
       "desc": "La extensión de Chrome de OpenAlgo funciona en cualquier sitio web, con precios en tiempo real y opciones."
      },
      {
       "id": "excel-addin",
       "title": "Complemento de Excel",
       "desc": "Opere y extraiga datos de mercado desde Microsoft Excel con el complemento descargable."
      },
      {
       "id": "download-page",
       "title": "Página de descargas",
       "desc": "La página /download enumera OpenAlgo Desktop, FastScalper, la extensión de Chrome y el complemento de Excel con una explicación para cada uno."
      }
     ]
    },
    {
     "id": "sdks",
     "title": "SDKs, conectores y plataformas",
     "items": [
      {
       "id": "python-sdk",
       "title": "Python SDK",
       "desc": "Órdenes, datos, streaming, opciones, GTT, alertas de Telegram, WhatsApp, Slack y Discord, 146 indicadores técnicos, y backtesting y trading en vivo."
      },
      {
       "id": "sdk-backtest-detail",
       "title": "Backtesting en el Python SDK",
       "desc": "Clases de estrategia o señales, órdenes a mercado, límite, stop y trailing, GTT, futuros con rolado automático, reequilibrio de cartera, cargos de India desde 2020, optimización, walk-forward, verificaciones de robustez y sobreajuste, y tearsheets HTML."
      },
      {
       "id": "sdk-live",
       "title": "Trading en vivo en el Python SDK",
       "desc": "bt.live y bt.record ejecutan estrategias en vivo, varias estrategias pueden compartir una cuenta, y cada orden en vivo se conserva en un registro de auditoría."
      },
      {
       "id": "other-sdks",
       "title": "SDKs de Node.js, Go, Rust, Java, .NET, R y MATLAB",
       "desc": "Las librerías oficiales para cada lenguaje se comunican con la misma API de OpenAlgo."
      },
      {
       "id": "mt5-nt8",
       "title": "SDKs de MetaTrader 5 y NinjaTrader 8",
       "desc": "Las librerías de MQL5 y NinjaScript conectan MetaTrader 5 y NinjaTrader 8 con OpenAlgo."
      },
      {
       "id": "amibroker",
       "title": "Plugin de AmiBroker",
       "desc": "Envíe señales de compra y venta en AFL directamente a su broker a través de OpenAlgo."
      },
      {
       "id": "tradingview",
       "title": "Webhooks de TradingView",
       "desc": "Las alertas de TradingView y las estrategias de Pine Script envían órdenes a través de un webhook JSON."
      },
      {
       "id": "gocharting",
       "title": "Integración con GoCharting",
       "desc": "Las alertas e indicadores de GoCharting activan órdenes a través de OpenAlgo."
      },
      {
       "id": "sheets-n8n",
       "title": "Google Sheets y n8n",
       "desc": "Llame a la API REST desde Google Sheets o cree flujos de trabajo en n8n."
      },
      {
       "id": "cli",
       "title": "OpenAlgo CLI",
       "desc": "Una herramienta de línea de comandos orientada a agentes para órdenes, posiciones, datos de mercado, opciones, estrategias y streaming."
      },
      {
       "id": "charts-lib",
       "title": "Librerías de OpenAlgo Charts y OpenScript",
       "desc": "El motor de gráficos de código abierto y el lenguaje de scripting detrás de /trading están disponibles de forma independiente bajo Apache 2.0."
      },
      {
       "id": "collections",
       "title": "Colecciones de Postman y Bruno",
       "desc": "Colecciones de API listas para usar para probar cada endpoint."
      }
     ]
    },
    {
     "id": "ai-integrations",
     "title": "Asistentes y Skills de AI",
     "items": [
      {
       "id": "local-mcp",
       "title": "Servidor MCP local",
       "desc": "Conecte Claude Desktop, Cursor, Windsurf y otros clientes MCP en su propia máquina, con herramientas para cotizaciones, historial, cadenas de opciones, griegas, órdenes, capturas instantáneas de mercado y alertas."
      },
      {
       "id": "remote-mcp",
       "title": "MCP remoto con OAuth 2.1",
       "desc": "Conecte ChatGPT, Claude.ai y la aplicación móvil de Claude a su propio OpenAlgo a través de HTTPS. Es opcional, y las nuevas instalaciones requieren aprobación y mantienen desactivada la colocación de órdenes hasta que lo permita. Admin, Remote MCP enumera, aprueba y revoca clientes y cuenta con un interruptor de apagado de emergencia."
      },
      {
       "id": "ai-skills",
       "title": "Skills de AI para indicadores, gráficos y backtesting",
       "desc": "Las skills listas para usar permiten a un asistente de AI graficar cualquier indicador, escanear acciones, crear indicadores personalizados, escribir OpenScript, crear y alojar estrategias de Python, y realizar backtesting con corretaje e impuestos reales."
      },
      {
       "id": "ai-apps",
       "title": "Funciona con más de 40 aplicaciones de AI",
       "desc": "Instale skills de OpenAlgo en Claude Code, Cursor, Codex, Windsurf, Cline, Copilot, Gemini y más; el instalador selecciona la ubicación correcta automáticamente."
      }
     ]
    },
    {
     "id": "alerts",
     "title": "Alertas y notificaciones",
     "items": [
      {
       "id": "alerts-page",
       "title": "Una página de Alertas para cuatro canales",
       "desc": "/alerts gestiona Telegram, WhatsApp, Slack y Discord, con un interruptor de encendido/apagado, una cuadrícula por evento y un botón de prueba para cada canal."
      },
      {
       "id": "telegram",
       "title": "Bot de Telegram",
       "desc": "Alertas de órdenes, trades y P&L en su teléfono, comandos como /positions o /pnl, gráficos intradía y diarios, un menú interactivo y gestión de usuarios y analíticas."
      },
      {
       "id": "whatsapp",
       "title": "Alertas de WhatsApp",
       "desc": "Reciba alertas de órdenes y estrategias en WhatsApp, y la conexión permanece activa a través de los reinicios."
      },
      {
       "id": "slack-discord",
       "title": "Alertas de Slack y Discord",
       "desc": "Envíe alertas a Slack o Discord desde la página de Alertas, desde nodos de Flow, desde herramientas MCP o a través de /api/v1/slack/notify y /api/v1/discord/notify."
      },
      {
       "id": "strategy-alerts",
       "title": "Alertas de estrategia a su teléfono",
       "desc": "Las alertas de TradingView, AmiBroker, Chartink y estrategias alojadas se pueden reenviar a Telegram."
      }
     ]
    },
    {
     "id": "brokers",
     "title": "Brokers",
     "items": [
      {
       "id": "broker-setup",
       "title": "Configuración del broker en la app",
       "desc": "Elija su broker e ingrese sus claves en las páginas de Selección de broker y Configuración de broker. Guarde claves para varios brokers, conecte uno a la vez y mantenga las claves cifradas. Una instalación limpia ya no solicita un broker."
      },
      {
       "id": "new-brokers",
       "title": "Brokers nuevos y actualizados",
       "desc": "CoinDCX se unió como broker de criptomonedas. Rupeezy, Sahi y Nuvama se unieron en los últimos dos meses, Pocketful se reconstruyó sobre su nueva API, e INDmoney incorporó MCX, órdenes GTT, actualizaciones de órdenes y cadena de opciones en vivo."
      },
      {
       "id": "order-updates",
       "title": "Flujos de actualización de órdenes en vivo",
       "desc": "Las actualizaciones de órdenes se transmiten en vivo desde el broker para Tradejini, Groww, Sahi y otros, y están disponibles para sus aplicaciones en el WebSocket de actualización de órdenes."
      },
      {
       "id": "broker-plugins",
       "title": "Arquitectura de plugins",
       "desc": "Cada broker es un plugin independiente integrado directamente sobre las APIs REST y WebSocket del broker, sin wrappers de SDK de terceros."
      },
      {
       "id": "fyers-plans",
       "title": "Planes de API de brokers",
       "desc": "Se respetan los planes de API Fyers Standard y Prime, con límites de streaming y ritmo de solicitudes definidos por el plan."
      },
      {
       "id": "crypto-broker",
       "title": "Derivados de criptomonedas",
       "desc": "Delta Exchange y CoinDCX incorporan el mercado spot y los derivados de criptomonedas a la misma API, gráficos y estrategias."
      }
     ]
    }
   ]
  },
  {
   "id": "utilities",
   "title": "Funcionalidades de utilidades, confiabilidad e infraestructura",
   "intro": "Las características complementarias que mantienen a OpenAlgo confiable, seguro y fácil de ejecutar.",
   "groups": [
    {
     "id": "data",
     "title": "Datos de mercado y símbolos",
     "items": [
      {
       "id": "streaming",
       "title": "Cotizaciones en streaming",
       "desc": "Actualizaciones de LTP y cotizaciones en vivo en todos los brokers conectados."
      },
      {
       "id": "depth",
       "title": "Profundidad de mercado",
       "desc": "Profundidad Nivel 5 en la app, y profundidad de 5, 20, 30 o 50 niveles en el WebSocket donde el broker lo proporcione."
      },
      {
       "id": "ws-layer",
       "title": "Capa WebSocket común",
       "desc": "Un flujo en tiempo real normalizado para cada broker, distribuido a través de ZeroMQ, construido directamente sobre los WebSockets de los brokers."
      },
      {
       "id": "reconnect",
       "title": "Reconexión automática",
       "desc": "Si se interrumpe el flujo del broker, OpenAlgo se reconecta y se vuelve a suscribir, y los clientes de WebSocket se reconectan después de cambios en las credenciales del broker."
      },
      {
       "id": "multiquotes",
       "title": "Cotizaciones de múltiples símbolos",
       "desc": "Obtenga cotizaciones para múltiples símbolos en una sola solicitud."
      },
      {
       "id": "history",
       "title": "Acceso a datos históricos",
       "desc": "Velas históricas para cualquier símbolo y temporalidad a través de la API REST, con carga de gráficos semanales y mensuales para cada broker."
      },
      {
       "id": "symbols",
       "title": "Búsqueda y formato de símbolos común",
       "desc": "El mismo nombre de símbolo funciona en todos los brokers, y una sola búsqueda encuentra cualquier acción, contrato de F&O o índice."
      },
      {
       "id": "master-contract",
       "title": "Contratos maestros",
       "desc": "La lista completa de instrumentos se actualiza diariamente, con una página de estado de contratos maestros, y un inicio de sesión durante el horario de mercado ya no activa una nueva descarga."
      },
      {
       "id": "instruments-api",
       "title": "API de instrumentos más rápida",
       "desc": "/api/v1/instruments se sirve desde la caché de símbolos."
      },
      {
       "id": "calendar",
       "title": "Horarios de mercado y días festivos",
       "desc": "Horarios de mercado y días festivos a través de la API y páginas de administración, incluidas sesiones especiales como Diwali Muhurat y el cierre de F&O a las 15:45 a partir del 7 de diciembre de 2026."
      },
      {
       "id": "feed-quality",
       "title": "Feeds de broker confiables",
       "desc": "Correcciones de datos en vivo en quince feeds de brokers, horas de operaciones bursátiles en cotizaciones de Zerodha y valores correctos de cierre anterior, interés abierto e índices."
      }
     ]
    },
    {
     "id": "monitoring",
     "title": "Monitoreo y registros",
     "items": [
      {
       "id": "pnl-tracker",
       "title": "Rastreador de PnL en tiempo real",
       "desc": "Curva de P&L en vivo, drawdown, porcentaje de operaciones ganadoras y desglose por estrategia."
      },
      {
       "id": "latency",
       "title": "Monitor de latencia",
       "desc": "Tiempos de ida y vuelta de las órdenes, divididos entre llamadas de órdenes y llamadas de datos, con una tabla Por Endpoint."
      },
      {
       "id": "traffic",
       "title": "Registros de tráfico",
       "desc": "Cada llamada a la API se registra, con filtros por origen, estado o endpoint y exportación a CSV."
      },
      {
       "id": "audit",
       "title": "Pista de auditoría",
       "desc": "Un registro respaldado por base de datos de cada orden, inicio de sesión y cambio de configuración."
      },
      {
       "id": "live-logs",
       "title": "Registros en vivo, sandbox y de seguridad",
       "desc": "Vistas en vivo independientes de los registros de la aplicación, sandbox y seguridad."
      },
      {
       "id": "health",
       "title": "Monitor de estado del sistema",
       "desc": "Endpoints de estado y una página de estado con gráficos, para que las herramientas de monitoreo sepan cuándo el servidor está activo."
      },
      {
       "id": "diagnostics",
       "title": "Diagnósticos",
       "desc": "Los diagnósticos de administración muestran eventos de inicio de sesión de dispositivos y detalles de conexión."
      },
      {
       "id": "playground",
       "title": "Playground de API y probadores de WebSocket",
       "desc": "Pruebe llamadas a la API en el Playground y pruebe el streaming en las páginas de prueba de WebSocket."
      }
     ]
    },
    {
     "id": "security",
     "title": "Seguridad y privacidad",
     "items": [
      {
       "id": "two-factor",
       "title": "Autenticación de dos factores",
       "desc": "Proteja cada inicio de sesión con un código basado en tiempo desde cualquier app TOTP."
      },
      {
       "id": "password-reset",
       "title": "Restablecimiento de contraseña",
       "desc": "Restablezca con su app autenticadora o, opcionalmente, por correo electrónico a través de su propio SMTP. Los enlaces de restablecimiento funcionan una vez y luego expiran."
      },
      {
       "id": "passwords",
       "title": "Almacenamiento seguro de contraseñas y tokens",
       "desc": "Las contraseñas se hashean con Argon2 y los tokens se cifran con Fernet."
      },
      {
       "id": "api-keys",
       "title": "Autenticación mediante clave API",
       "desc": "Autenticación simple por clave API para cada endpoint, fácil de rotar y revocar. Un inicio de sesión expirado ya no puede leer su clave API y los registros de órdenes nunca la almacenan."
      },
      {
       "id": "browser-security",
       "title": "Seguridad a nivel de navegador",
       "desc": "Encabezados CSP, reglas CORS, protección CSRF, sesiones seguras y prevención de inyección SQL."
      },
      {
       "id": "rate-limit",
       "title": "Límite de peticiones y bloqueo de IP",
       "desc": "Límites de frecuencia por endpoint y un panel de seguridad para bloquear direcciones IP sospechosas."
      },
      {
       "id": "login-security",
       "title": "Inicio de sesión y sesiones seguras en brokers",
       "desc": "Los inicios de sesión en el broker solo pueden iniciarse mediante OpenAlgo, las cuentas se verifican al iniciar sesión, el cierre de sesión llega a cada copia de una sesión y el inicio de sesión diario limpio cumple con las normas del mercado."
      },
      {
       "id": "channel-security",
       "title": "Canales en vivo y postbacks protegidos",
       "desc": "El canal en vivo de Socket.IO requiere una sesión activa, Telegram /link verifica la clave API de esta instancia y los postbacks del broker requieren prueba de su remitente."
      },
      {
       "id": "no-secrets-logs",
       "title": "Credenciales excluidas de los registros",
       "desc": "Las claves API, tokens y secretos se mantienen fuera de los registros."
      },
      {
       "id": "compliance",
       "title": "Cumplimiento con el mercado de valores",
       "desc": "Los tokens de autenticación caducan en el corte diario, por lo que su cuenta cumple automáticamente las normativas."
      },
      {
       "id": "privacy",
       "title": "Sin recolección de datos",
       "desc": "Cero telemetría y cero rastreo. Todo se ejecuta en su servidor y sus datos de trading nunca lo abandonan."
      }
     ]
    },
    {
     "id": "infra",
     "title": "Instalación, despliegue e infraestructura",
     "items": [
      {
       "id": "install",
       "title": "Instalación fácil",
       "desc": "Instaladores de un solo comando para Windows, macOS y Linux, y un inicio rápido con uv."
      },
      {
       "id": "docker",
       "title": "Docker y despliegue multi-instancia",
       "desc": "Imágenes de Docker, Docker con SSL, un instalador de múltiples instancias y configuraciones de nginx y Caddy."
      },
      {
       "id": "web-server",
       "title": "Elección de servidor web",
       "desc": "Elija el servidor web gthread o eventlet, y cambie con switch-worker.sh."
      },
      {
       "id": "upgrades",
       "title": "Actualizaciones y migraciones",
       "desc": "upgrade/migrate_all.py ejecuta migraciones de base de datos, y las actualizaciones conservan los días festivos editados."
      },
      {
       "id": "pooling",
       "title": "Pooling de conexiones",
       "desc": "Las conexiones del broker se reutilizan entre solicitudes para menor latencia."
      },
      {
       "id": "sqlite",
       "title": "Bases de datos embebidas con almacenamiento en caché",
       "desc": "Bases de datos SQLite con almacenamiento en caché, sin necesidad de configurar una base de datos externa."
      },
      {
       "id": "standardized",
       "title": "Solicitudes y respuestas estandarizadas",
       "desc": "Cada broker utiliza la misma estructura de solicitudes y respuestas."
      },
      {
       "id": "evals",
       "title": "Evaluaciones y benchmarks",
       "desc": "Un marco de evaluación de la plataforma con suites de evaluación matemática y pruebas de rendimiento para desarrolladores."
      }
     ]
    },
    {
     "id": "ui",
     "title": "Interfaz y calidad de vida",
     "items": [
      {
       "id": "themes",
       "title": "Temas",
       "desc": "Temas claro y oscuro con 8 colores de acento, y estilo para el modo Analyzer."
      },
      {
       "id": "indian-formats",
       "title": "Formatos de números y fechas de India",
       "desc": "Las cantidades, precios y dinero utilizan la agrupación de India en lakh y crore, y las fechas se leen con el día primero."
      },
      {
       "id": "responsive",
       "title": "Interfaz moderna y adaptable",
       "desc": "Una interfaz React 19 con actualizaciones en tiempo real, diseños adaptados a móviles y estados de carga accesibles."
      },
      {
       "id": "guides",
       "title": "Preguntas frecuentes y guías dentro de la app",
       "desc": "Una página de preguntas frecuentes y guías como la Guía de estrategias en Python dentro de la app."
      },
      {
       "id": "token-search",
       "title": "Búsqueda de tokens",
       "desc": "Consulte el token de broker de cualquier símbolo."
      }
     ]
    },
    {
     "id": "community",
     "title": "Comunidad y código abierto",
     "items": [
      {
       "id": "discord",
       "title": "Comunidad de Discord",
       "desc": "Canales activos para desarrolladores, traders y ayuda específica por broker."
      },
      {
       "id": "gpt",
       "title": "OpenAlgo GPT",
       "desc": "Un GPT dedicado entrenado en la documentación de OpenAlgo para preguntas sobre configuración, integración y estrategias."
      },
      {
       "id": "meetups",
       "title": "Encuentros virtuales",
       "desc": "Sesiones periódicas en línea sobre el mapa de desarrollo, nuevas funcionalidades y preguntas y respuestas en vivo."
      },
      {
       "id": "open-dev",
       "title": "Desarrollo abierto",
       "desc": "Cada línea de código, pull request e issue es pública en GitHub."
      },
      {
       "id": "license",
       "title": "Código abierto bajo AGPL 3.0",
       "desc": "Las aplicaciones principales están licenciadas bajo AGPL 3.0, mientras que las estrategias y trabajos basados en SDK siguen siendo suyos. Consulte la página de Licencias para más detalles."
      },
      {
       "id": "single-user",
       "title": "Diseño para un solo usuario",
       "desc": "Cada instalación sirve a un trader con una cuenta de broker conectada a la vez, manteniendo la configuración simple."
      }
     ]
    }
   ]
  }
 ],
 "brokerList": {
  "title": "Los 40 plugins de brokers",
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
