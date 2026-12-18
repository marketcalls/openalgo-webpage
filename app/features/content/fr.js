// fr text of /features. Mirrors content/en.js.
const content = {
 "meta": {
  "title": "Fonctionnalités",
  "subtitle": "Tout ce que contient OpenAlgo, un écosystème de trading complet",
  "intro": "OpenAlgo est un écosystème de trading complet, gratuit, open-source et hébergé par vos soins, conçu pour les traders et les investisseurs. Analysez les graphiques, étudiez les options, testez vos idées, exécutez des stratégies, automatisez vos ordres sur 40 plugins de courtiers et sollicitez un agent AI, le tout depuis votre propre serveur. Les fonctionnalités principales figurent en premier ; les fonctionnalités secondaires et avancées sont répertoriées plus bas.",
  "updated": "Couvre OpenAlgo 2.0.4.2, publié le 13 décembre 2026",
  "company": "OpenAlgo fait partie de l'Openflare Technologies Ecosystem, créé par Rajandran R, développé et maintenu par Openflare Technologies."
 },
 "stats": [
  {
   "value": "40",
   "label": "Plugins de courtiers"
  },
  {
   "value": "20",
   "label": "Outils d'options et de portefeuille"
  },
  {
   "value": "113",
   "label": "Indicateurs graphiques intégrés"
  },
  {
   "value": "90",
   "label": "Outils de dessin"
  },
  {
   "value": "12+",
   "label": "SDKs et connecteurs"
  },
  {
   "value": "190+",
   "label": "Fonctionnalités sur cette page"
  }
 ],
 "ui": {
  "jumpTo": "Accéder à",
  "searchLabel": "Rechercher des fonctionnalités",
  "searchPlaceholder": "Rechercher des fonctionnalités, par exemple straddle, GTT, Telegram",
  "clear": "Effacer la recherche",
  "resultsOne": "1 fonctionnalité correspondante",
  "resultsMany": "{n} fonctionnalités correspondantes",
  "noResults": "Aucune fonctionnalité ne correspond à votre recherche. Essayez un autre mot ou effacez la recherche.",
  "newBadge": "Nouveau",
  "newNote": "Nouveau indique les fonctionnalités ajoutées ou considérablement améliorées entre mi-octobre et le 13 décembre 2026.",
  "showAll": "Afficher toutes les fonctionnalités"
 },
 "apiList": {
  "title": "Couverture de l'API REST",
  "intro": "L'API REST /api/v1 couvre les ordres, les GTT, les carnets et le compte, les données de marché, les symboles, l'analyse d'options, les outils de portefeuille, le calendrier boursier, le mode Analyzer, les notifications et le module de stratégie.",
  "head": [
   "Domaine",
   "Endpoints"
  ],
  "rows": [
   [
    "Orders",
    "Passation, intelligents, modification, annulation, tout annuler, fermeture de position, panier, fractionnement, ordre d'options, multi-ordre d'options, statut d'ordre"
   ],
   [
    "GTT",
    "Passation, modification, annulation et carnet d'ordres GTT"
   ],
   [
    "Books and account",
    "Carnet d'ordres, carnet de transactions, carnet de positions, positions en portefeuille, fonds, marge, frais, position ouverte, P&L"
   ],
   [
    "Market data",
    "Citations, citations multiples, profondeur du marché, historique, ticker, intervalles, instruments, graphique"
   ],
   [
    "Symbols",
    "Symbole, recherche, échéance, symbole d'option, futur synthétique"
   ],
   [
    "Options analytics",
    "Option chain, grecques d'options, grecques multi-options"
   ],
   [
    "Portfolio and tools",
    "Backtests de portefeuille et tearsheets, backtests SIP, rotation sectorielle"
   ],
   [
    "Calendar",
    "Jours fériés du marché et horaires de cotation"
   ],
   [
    "Analyzer",
    "Statut d'Analyzer et basculement, ping"
   ],
   [
    "Notifications",
    "Notifications Telegram, WhatsApp, Slack et Discord"
   ],
   [
    "Strategy module",
    "Liste, statut, démarrer, arrêter, tout fermer, fermer la jambe, exécutions, ordres, événements"
   ]
  ]
 },
 "closing": {
  "title": "Démarrez avec OpenAlgo",
  "body": "Téléchargez OpenAlgo, connectez votre courtier et explorez chaque fonctionnalité sur votre propre serveur.",
  "download": "Télécharger",
  "docs": "Documentation",
  "licensing": "Licences"
 },
 "tiers": [
  {
   "id": "major",
   "title": "Fonctionnalités principales pour les traders et investisseurs",
   "intro": "Les fonctionnalités les plus utilisées par les traders et investisseurs, et celles qui ont le plus évolué au cours des deux derniers mois.",
   "groups": [
    {
     "id": "major-all",
     "title": "",
     "items": [
      {
       "id": "charting-terminal",
       "title": "Terminal Graphique",
       "desc": "Un terminal graphique en plein écran à l'adresse /trading basé sur OpenAlgo Charts, un moteur canvas conçu de zéro proposant 19 types de graphiques, 113 indicateurs intégrés et 90 outils de dessin. Lisez le graphique, définissez des alertes et tradez directement depuis celui-ci, le tout sur le flux en direct de votre courtier."
      },
      {
       "id": "openscript",
       "title": "OpenScript : Indicateurs et Stratégies Personnalisés",
       "desc": "Rédigez vos propres études et stratégies en OpenScript, le langage de trading ouvert intégré à /trading. L'éditeur compile à chaque sauvegarde et indique la ligne, l'erreur ainsi que la correction. Testez une stratégie en backtest sur le graphique, puis déployez-la sur le serveur."
      },
      {
       "id": "ai-agent",
       "title": "Agent de Trading AI Intégré avec Bots",
       "desc": "Demandez un graphique, un indicateur, une option chain ou une stratégie en langage naturel à l'adresse /agent ou dans le panneau latéral de /trading. Chaque chat appartient à un bot disposant de ses propres instructions, modèle, mémoire, compétences acquises, journal et limites. Les réponses peuvent provenir de n'importe quel modèle LiteLLM, de votre abonnement ChatGPT, d'un modèle Ollama local, ou de Claude Code, Codex et Grok Build connectés sur votre serveur. Chaque ordre attend votre approbation."
      },
      {
       "id": "agent-automations",
       "title": "Automatisations d'Agent, Surveillances et Boîte de Réception",
       "desc": "Un bot exécute une routine selon une planification à la minute près, sur un webhook ou sur un événement d'ordre, sous forme de Code, d'AI, ou de Vérification puis AI. Il surveille un prix ou un ordre et intervient lorsqu'il se produit. La boîte de réception ne contient que ce qui requiert votre attention, et les résultats des routines sont envoyés dans le chat du bot ainsi que sur Telegram, WhatsApp, Slack ou Discord."
      },
      {
       "id": "strategy-builder",
       "title": "Constructeur de Stratégies d'Options",
       "desc": "Construisez des stratégies d'options multi-jambes, visualisez les grecques en direct et le profil de gain/perte à l'échéance et aujourd'hui, testez des scénarios simulés pour le prix, le temps et la volatilité, et envoyez l'ensemble du panier à votre courtier en un clic."
      },
      {
       "id": "option-chain",
       "title": "Option Chain en Direct",
       "desc": "Une option chain en direct affichant les grecques, l'OI, le volume et le bid/ask pour chaque strike. Cliquez sur n'importe quel strike pour le trader instantanément ou l'ouvrir sur le graphique."
      },
      {
       "id": "options-analytics",
       "title": "Suite d'Analyse d'Options",
       "desc": "Analysez le positionnement et la volatilité grâce à OI Tracker, OI Range, Max Pain, Straddle Chart, Straddle PnL Simulator, Volatility Surface, GEX Dashboard, Strike Profile, Gamma Density, IV Smile, OI Profile, Option Greeks et le scanner d'arbitrage de futures."
      },
      {
       "id": "investor-tools",
       "title": "Outils de Portefeuille et pour Investisseurs",
       "desc": "Pour les investisseurs : effectuez le backtest d'un portefeuille pondéré par rapport à un indice avec les coûts réels, mesurez les rendements SIP avec XIRR, évaluez les positions que vous détenez et identifiez les secteurs, actions et indices en tête ou en retard sur la carte de rotation sectorielle."
      },
      {
       "id": "sandbox",
       "title": "Mode Analyzer et Trading Virtuel Sandbox",
       "desc": "Entraînez-vous avec 1 Crore de roupies de capital virtuel sur des données de marché en direct : prix réels, marges réelles, et désormais vrais frais de courtage et taxes légales sur chaque exécution, sans aucun risque pour votre argent. Basculez n'importe quel flux d'ordres entre Live et Analyze depuis la barre supérieure."
      },
      {
       "id": "unified-api",
       "title": "Une API Unique pour 40 Plugins de Courtiers",
       "desc": "Une API REST unique et un flux WebSocket fonctionnent sur 40 plugins de courtiers, avec un format de symbole commun. Rédigez votre logique d'ordre une seule fois et changez de courtier sans réécrire votre code."
      },
      {
       "id": "companion-apps",
       "title": "Applications Desktop, Mobile et TV avec Connexion par Appareil",
       "desc": "OpenAlgo Desktop exécute l'écosystème sur Windows, macOS et Linux sans aucune configuration requise. OpenAlgo Mobile et OpenAlgo TV se connectent au moyen d'un code court ou d'un QR code que vous approuvez sur le web, sans jamais exposer votre clé API, et votre configuration de graphique /trading ainsi que vos listes de surveillance y sont synchronisées."
      },
      {
       "id": "strategy-module",
       "title": "Moteur de Stratégie avec Gestion des Risques",
       "desc": "Exécutez des paniers d'options ou des jambes pilotées par des signaux sur /strategy, déployés depuis OpenScript ou déclenchés par des alertes TradingView, avec stop-loss, objectif et trailing intégrés par jambe, un seuil de verrouillage des profits par panier et une limite de perte quotidienne qui subsiste après un redémarrage."
      },
      {
       "id": "python-host",
       "title": "Hôte de Stratégies Python",
       "desc": "Téléchargez et exécutez vos stratégies Python au sein d'OpenAlgo à l'adresse /python, chacune dans son propre processus isolé, planifiées selon les heures de début et de fin IST avec des journaux en direct dans le navigateur. Pas de serveur supplémentaire, pas de tâches cron."
      },
      {
       "id": "sdk-backtesting",
       "title": "Backtest et Trading en Direct via le SDK Python",
       "desc": "Le SDK Python OpenAlgo 2.4.1 effectue le backtest de stratégies en intégrant les frais de courtage et taxes indiennes, génère un tearsheet complet, exécute des contrôles de robustesse et de walk-forward, et trade en direct avec bt.live. Il inclut 146 indicateurs techniques dans openalgo.ta."
      },
      {
       "id": "flow",
       "title": "Flow : Constructeur de Stratégies No-Code",
       "desc": "Glissez-déposez une stratégie sur un canevas à l'adresse /flow : connectez des données de marché, des indicateurs, des conditions, des actions d'ordres et des notifications sans écrire de code. Déclenchez-la selon une planification, par webhook, ou à partir de mises à jour de prix et d'ordres."
      },
      {
       "id": "webhooks",
       "title": "Automatisation TradingView, Chartink, AmiBroker et GoCharting",
       "desc": "Toute alerte TradingView, stratégie Pine Script, scanner Chartink, signal AmiBroker AFL ou alerte GoCharting peut passer de véritables ordres chez votre courtier via un webhook OpenAlgo."
      },
      {
       "id": "mcp",
       "title": "MCP pour Assistants AI",
       "desc": "Connectez Claude, Cursor, Windsurf ou ChatGPT à votre OpenAlgo et passez des ordres, consultez vos positions et récupérez les prix en direct simplement en demandant. Utilisez le serveur MCP local ou le Remote MCP via HTTPS avec OAuth 2.1, désormais sécurisé par défaut : une approbation est requise et la passation d'ordres reste désactivée tant que vous ne l'autorisez pas."
      },
      {
       "id": "historify",
       "title": "Entrepôt de Données Historify",
       "desc": "Téléchargez l'historique du courtier dans votre propre espace de stockage local à l'adresse /historify, planifiez des mises à jour, exportez au format CSV ou Parquet, et alimentez vos graphiques, outils de portefeuille et backtests à partir de celui-ci."
      }
     ]
    }
   ]
  },
  {
   "id": "core",
   "title": "Fonctionnalités principales de trading, de graphiques, d'options et de stratégies",
   "intro": "Les outils du quotidien derrière le graphique, le ticket d'ordre, le desk d'options et vos stratégies.",
   "groups": [
    {
     "id": "charting",
     "title": "Terminal de graphiques",
     "items": [
      {
       "id": "chart-types",
       "title": "19 types de graphiques",
       "desc": "Bougies, barres, ligne, zone et plus encore, plus Heikin Ashi, Renko, Range Bars, Line Break, Point & Figure et Kagi, qui se forment en direct selon les mouvements de prix, avec leurs propres paramètres."
      },
      {
       "id": "indicators",
       "title": "113 indicateurs intégrés",
       "desc": "Études de tendance, d'impulsion, de volume et de volatilité, y compris les Points Pivots Standard avec six ensembles de niveaux, plus l'Open Interest, la variation d'Open Interest et le Buildup d'Open Interest."
      },
      {
       "id": "drawing-tools",
       "title": "90 outils de dessin",
       "desc": "Lignes de tendance, canaux (y compris les variantes de régression et Fourchette de Andrews), éventails et arcs de Fibonacci et Gann, décomptes d'vagues d'Elliott avec étiquettes de degré, formes, texte et outils de mesure, avec modes aimant et maintien de l'outil sélectionné."
      },
      {
       "id": "custom-intervals",
       "title": "Intervalles personnalisés",
       "desc": "Ajoutez n'importe quel intervalle, comme 7 minutes à partir de barres de 1 minute ou des semaines, mois et trimestres à partir de barres quotidiennes, et mettez vos favoris en étoile pour un accès rapide."
      },
      {
       "id": "mtf-studies",
       "title": "Études sur unités de temps supérieures",
       "desc": "Affichez une étude d'une unité de temps supérieure sur une unité inférieure, comme une EMA 200 quotidienne sur un graphique en cinq minutes, calculée indépendamment de l'intervalle du graphique."
      },
      {
       "id": "session-profiles",
       "title": "TPO et Profil de Volume de Session",
       "desc": "Types de graphiques Time Price Opportunity (Market Profile) et Profil de Volume de Session, avec lignes POC, VAH et VAL, niveaux en développement et périodes journalières, hebdomadaires ou mensuelles."
      },
      {
       "id": "market-replay",
       "title": "Market Replay",
       "desc": "Rejouez les barres passées sur un graphique ou sur tous les graphiques de la disposition avec une horloge partagée, et entraînez-vous à lire le price action barre par barre."
      },
      {
       "id": "chart-alerts",
       "title": "Alertes graphiques et d'études",
       "desc": "Faites un clic droit sur un prix, un tracé d'étude ou un dessin pour y configurer une alerte, y compris les alertes déclenchées par alert() et signal() dans OpenScript, et suivez chaque déclenchement dans le journal d'alertes."
      },
      {
       "id": "one-click",
       "title": "Trading sur graphique en un clic",
       "desc": "Achetez et vendez depuis le panneau graphique ou le menu contextuel du clic droit avec des lignes market, limit et stop. Quand One-Click est désactivé, chaque ordre est d'abord vérifié et confirmé."
      },
      {
       "id": "multi-chart",
       "title": "Dispositions multi-graphiques et synchronisation",
       "desc": "Jusqu'à huit panneaux de graphiques dans les préréglages, ou seize dans un espace de travail importé, avec synchronisation optionnelle du symbole, de l'intervalle, de la plage horaire et du réticule."
      },
      {
       "id": "workspaces",
       "title": "Espaces de travail et modèles d'indicateurs",
       "desc": "Enregistrez des grilles de graphiques complètes sous forme d'espaces de travail nommés, et enregistrez des ensembles d'études sous forme de modèles à appliquer sur n'importe quel symbole."
      },
      {
       "id": "compare",
       "title": "Comparer les symboles",
       "desc": "Superposez plusieurs symboles en prix, variation en pourcentage, indexés à 100 ou sur leur propre échelle."
      },
      {
       "id": "bottom-dock",
       "title": "Dock inférieur",
       "desc": "Ordres, positions, transactions et ordres GTT pour chaque symbole sous le graphique, avec P&L ouvert en cours, décompte des ordres en cours et actions pour modifier, annuler ou sortir."
      },
      {
       "id": "watchlist",
       "title": "Watchlists",
       "desc": "Listes d'instruments avec prix en direct, variation et % de variation par défaut, colonnes personnalisables, stockées sur le serveur afin de vous suivre entre vos appareils."
      },
      {
       "id": "chart-assistant",
       "title": "Assistant graphique",
       "desc": "Un chat qui lit le graphique que vous consultez, le balise avec des niveaux, des lignes de tendance, des zones et des repères, et ajoute ou supprime des indicateurs. Ses dessins restent dans leurs propres groupes."
      },
      {
       "id": "custom-indicators",
       "title": "Indicateurs JavaScript personnalisés",
       "desc": "Écrivez vos propres indicateurs graphiques en JavaScript, aux côtés des études OpenScript."
      },
      {
       "id": "chart-export",
       "title": "Exportation de graphiques et options d'affichage",
       "desc": "Téléchargez ou copiez une image de graphique au format PNG ou SVG, exportez les données affichées au format CSV, choisissez parmi 30 fuseaux horaires, basculez entre heures régulières ou extended hours, et utilisez le mode plein écran."
      },
      {
       "id": "openscript-strategies",
       "title": "Backtests OpenScript et stratégies serveur",
       "desc": "Exécutez une stratégie sur le graphique pour voir ses tracés et exécutions historiques, puis déployez-la sur le serveur. OpenScript 0.9.0 lit n'importe quelle unité de temps en minutes, et les lectures intraday sont comptées à partir de l'ouverture de la session."
      }
     ]
    },
    {
     "id": "orders",
     "title": "Ordres, exécution et risque",
     "items": [
      {
       "id": "smart-orders",
       "title": "Ordres intelligents",
       "desc": "Indiquez à OpenAlgo la position que vous souhaitez et il calcule l'ordre pour y parvenir, avec des garde-fous qui refusent l'ordre lorsque la position ne peut pas être lue."
      },
      {
       "id": "basket-orders",
       "title": "Ordres panier",
       "desc": "Lancez plusieurs ordres sur différents symboles en une seule requête, pour des paires de couverture, des spreads ou du rééquilibrage."
      },
      {
       "id": "sequential-basket",
       "title": "Ordres panier séquentiels",
       "desc": "Les jambes d'achat passent en premier et les jambes de vente suivent, afin que la marge soit disponible et que les jambes ne soient pas rejetées en cours de panier."
      },
      {
       "id": "split-orders",
       "title": "Fractionnement d'ordres intelligent",
       "desc": "Les ordres volumineux sont fractionnés en tranches plus petites dans la limite de la quantité de gel de la bourse."
      },
      {
       "id": "order-types",
       "title": "Tous les types d'ordres",
       "desc": "Ordres Market, Limit, Stop-Loss et Stop-Loss Market sur les produits CNC, MIS et NRML."
      },
      {
       "id": "gtt",
       "title": "Ordres GTT",
       "desc": "Placez, modifiez et annulez des ordres Good Till Triggered, simples ou OCO, là où votre courtier les prend en charge, et affichez-les dans le carnet d'ordres GTT."
      },
      {
       "id": "options-orders",
       "title": "Ordres d'options par offset",
       "desc": "Placez des ordres d'options à une ou plusieurs jambes par décalage de strike comme ATM, ITM5 ou OTM10, jusqu'à ITM50 et OTM50, sans rechercher les symboles."
      },
      {
       "id": "action-center",
       "title": "Centre d'action (Approbation semi-automatique)",
       "desc": "En mode semi-automatique, chaque signal attend votre examen, vous permettant de l'approuver, de le modifier ou de le rejeter avant qu'il n'atteigne le courtier. Les ordres ne sautent jamais le mode semi-automatique : si le mode d'ordre ne peut être lu, l'ordre est refusé."
      },
      {
       "id": "modify-waiting-sl",
       "title": "Modifier les ordres Stop-Loss en attente",
       "desc": "Les ordres stop-loss en attente de leur déclencheur peuvent être modifiés ou annulés depuis le carnet d'ordres."
      },
      {
       "id": "lost-reply",
       "title": "Sécurité en cas de perte de réponse d'ordre",
       "desc": "Si la réponse d'un courtier à un ordre envoyé est perdue, OpenAlgo indique que l'ordre a pu être placé et jamais qu'il a échoué, afin d'éviter de l'envoyer deux fois."
      },
      {
       "id": "freeze-limits",
       "title": "Quantités de gel et protection du marché",
       "desc": "Les limites de gel de la bourse sont tenues à jour, y compris les modifications des indices NSE d'octobre et novembre 2026, et peuvent être consultées sur la page Freeze Quantities. La protection de prix du marché est appliquée là où les courtiers l'exigent."
      },
      {
       "id": "books",
       "title": "Positions, Portefeuille (Holdings), Carnet d'ordres et Carnet de transactions",
       "desc": "Vue en direct des positions ouvertes, du prix moyen, du P&L non réalisé, des avoirs à long terme, ainsi que de chaque ordre et transaction de la journée."
      },
      {
       "id": "margin",
       "title": "Calculateurs de marge et de frais",
       "desc": "Vérifiez la marge requise par un ordre ainsi que les frais de courtage et réglementaires qu'il paiera avant de le placer."
      },
      {
       "id": "close-all",
       "title": "Fermer la position, tout annuler et tout fermer",
       "desc": "Soldez une position, annulez tous les ordres en cours ou sortez de tout en une seule étape."
      },
      {
       "id": "scalping",
       "title": "Terminal de Scalping",
       "desc": "Un terminal piloté au clavier sur /scalping pour les options, les futures et les actions : une touche déclenche un ordre market, avec stop-loss, objectif et trailing automatiques, F6 pour tout fermer et F7 pour tout annuler, ainsi qu'une gestion du risque qui continue de fonctionner après votre départ de la page."
      },
      {
       "id": "leverage",
       "title": "Paramètres de levier pour Crypto",
       "desc": "Définissez le levier pour les courtiers crypto tels que Delta Exchange et CoinDCX depuis la page Leverage."
      }
     ]
    },
    {
     "id": "options",
     "title": "Outils d'analyse d'options",
     "items": [
      {
       "id": "strategy-portfolio",
       "title": "Portefeuille de stratégies",
       "desc": "Enregistrez vos stratégies d'options préférées pour un suivi en direct ou du trading en sandbox, et rouvrez n'importe laquelle d'entre elles en quelques secondes."
      },
      {
       "id": "option-greeks",
       "title": "Graphique des grecques d'options",
       "desc": "Consultez l'évolution au fil du temps de l'IV, du Delta, du Theta, du Vega et du Gamma pour le strike ATM."
      },
      {
       "id": "oi-tracker",
       "title": "Suivi OI (OI Tracker)",
       "desc": "Open interest des calls et puts côte à côte, avec le PCR et un repère pour le spot actuel."
      },
      {
       "id": "oi-range",
       "title": "Plage d'OI",
       "desc": "Open interest par strike sur une plage personnalisée, avec des sélecteurs rapides at-the-money et un rafraîchissement automatique optionnel d'une minute."
      },
      {
       "id": "max-pain",
       "title": "Max Pain",
       "desc": "Le strike où les vendeurs d'options perdent le moins à l'échéance, affiché sur l'ensemble des strikes."
      },
      {
       "id": "straddle-chart",
       "title": "Graphique de Straddle",
       "desc": "Le prix combiné du call et du put at-the-money, avec roulement automatique du strike lorsque le spot bouge, et superpositions du spot et des futures synthétiques."
      },
      {
       "id": "straddle-pnl",
       "title": "Simulateur de PnL de Straddle",
       "desc": "Simulez le déroulement d'un straddle en intraday avec des ajustements automatisés et un journal de trading complet."
      },
      {
       "id": "vol-surface",
       "title": "Surface de volatilité",
       "desc": "Une vue 3D en direct de la volatilité implicite sur l'ensemble des strikes et échéances, montrant le skew et la structure par terme."
      },
      {
       "id": "gex",
       "title": "Tableau de bord GEX",
       "desc": "Exposition Gamma (GEX) par strike, avec les murs d'open interest et les principaux strikes gamma qui agissent comme supports et résistances."
      },
      {
       "id": "strike-profile",
       "title": "Profil de strike",
       "desc": "Carte thermique GEX et DEX par strike et échéance, avec pics par échéance, le basculement gamma et les murs de calls et puts."
      },
      {
       "id": "gamma-density",
       "title": "Densité Gamma",
       "desc": "Densité du gamma multiplié par l'open interest et zones de convexité, avec vues intraday et jusqu'à l'échéance, IV ATM et bandes de mouvement attendu à un et deux sigma."
      },
      {
       "id": "iv-smile",
       "title": "Smile d'IV",
       "desc": "Courbes de volatilité implicite des calls et puts avec le marqueur at-the-money, afin de lire le skew instantanément."
      },
      {
       "id": "oi-profile",
       "title": "Profil OI",
       "desc": "Bougies de futures avec un papillon d'open interest call contre put et la variation quotidienne d'OI."
      },
      {
       "id": "arbitrage",
       "title": "Scanner d'arbitrage",
       "desc": "Un scanner de calendar-spread sur futures en temps réel sur NFO et MCX, classé par spread bid/ask exécutable, avec ordres à deux jambes en un clic."
      },
      {
       "id": "options-accuracy",
       "title": "Tarification précise des options",
       "desc": "GEX, options MCX, l'option chain, le smile d'IV, la surface de vol et le graphique d'IV se basent sur un forward vérifié et comptent l'open interest une seule fois, et les options MCX sont cotées par rapport au futur du mois de leur propre contrat."
      },
      {
       "id": "greeks-api",
       "title": "API Grecques et Option Chain",
       "desc": "L'option chain, les grecques d'options simples et multiples, les symboles d'options par offset et les futures synthétiques sont disponibles via l'API REST."
      }
     ]
    },
    {
     "id": "investing",
     "title": "Outils de portefeuille et d'investissement",
     "items": [
      {
       "id": "portfolio-backtester",
       "title": "Backtester de portefeuille",
       "desc": "Testez à nouveau un portefeuille pondéré par rapport à un indice avec les coûts de livraison réels, les règles de rééquilibrage, les périodes de crise et une fiche de performance complète."
      },
      {
       "id": "sip-backtester",
       "title": "Backtester de SIP",
       "desc": "Rendements de SIP mensuels, hebdomadaires ou trimestriels avec XIRR, lissage des coûts en roupies, sensibilité à la date de début et comparaison avec un investissement forfaitaire."
      },
      {
       "id": "portfolio-analyzer",
       "title": "Analyseur de portefeuille",
       "desc": "Évaluez les positions que vous détenez : concentration, co-mouvement, résilience au drawdown et comportement lors des crises passées."
      },
      {
       "id": "sector-rotation",
       "title": "Rotation sectorielle",
       "desc": "Découvrez quels secteurs, actions et indices de la NSE sont en tête, en affaiblissement, en retard ou en amélioration par rapport à une référence, avec des suivis quotidiens ou hebdomadaires."
      }
     ]
    },
    {
     "id": "strategy",
     "title": "Création et hébergement de stratégies",
     "items": [
      {
       "id": "python-editor",
       "title": "Éditeur Python avec commandes d'exécution",
       "desc": "Un éditeur CodeMirror avec coloration syntaxique Python, des liens de démarrage, d'arrêt et de journal directement dans l'éditeur, et un guide de stratégie Python intégré."
      },
      {
       "id": "python-schedule",
       "title": "Planification IST et Crypto 24x7",
       "desc": "Planifiez des stratégies par heure de début et de fin et par jour de la semaine, exécutez des stratégies crypto 24h/24 et 7j/7, et conservez l'état lors des redémarrages."
      },
      {
       "id": "python-isolation",
       "title": "Isolation des processus et limites de ressources",
       "desc": "Chaque stratégie hébergée s'exécute dans son propre processus isolé avec des limites de ressources, afin qu'une stratégie ne puisse pas en faire planter une autre."
      },
      {
       "id": "python-env",
       "title": "Variables de stratégie chiffrées",
       "desc": "Les variables d'environnement des stratégies hébergées sont stockées et chiffrées avec Fernet."
      },
      {
       "id": "strategy-templates",
       "title": "Modèles de stratégies",
       "desc": "Commencez à partir de modèles prêts à l'emploi au lieu d'un fichier vierge."
      },
      {
       "id": "flow-nodes",
       "title": "Nœuds de flux et débogage",
       "desc": "Nœuds pour données de marché, indicateurs, conditions, ordres et notifications, liaisons de conditions, interpolation de variables et mise en évidence de l'exécution pour le débogage visuel."
      },
      {
       "id": "flow-share",
       "title": "Planification de flux et partage",
       "desc": "Exécutez des workflows selon un calendrier, déclenchez-les depuis TradingView ou d'autres webhooks, et partagez-les sous forme d'importation et d'exportation JSON."
      },
      {
       "id": "strategy-rms",
       "title": "Contrôles de risque de stratégie",
       "desc": "Stop-loss, target et trailing stop par jambe, seuil de verrouillage des profits du panier, limite de perte quotidienne, calendriers et interrupteur d'urgence, pour les stratégies par lots et par signaux."
      },
      {
       "id": "strategy-api",
       "title": "API de stratégie et webhooks",
       "desc": "Démarrez, arrêtez, fermez tout, fermez une jambe et lisez le statut, les exécutions, les ordres et les événements via /api/v1/strategy, et pilotez des stratégies basées sur des signaux à partir d'un webhook jetonné."
      },
      {
       "id": "strategy-binding",
       "title": "Exécutions de stratégie liées au courtier",
       "desc": "Une exécution de stratégie en direct reste liée au compte de courtier sur lequel elle a démarré, afin qu'une sortie ne soit jamais envoyée via un autre compte."
      },
      {
       "id": "chartink",
       "title": "Stratégies Chartink",
       "desc": "Transformez un scanner Chartink en stratégie avec les actions BUY, SELL, SHORT et COVER, débouclage automatique en intraday ou détention positionnelle, et configuration globale de symboles par CSV."
      },
      {
       "id": "openscript-deploy",
       "title": "Déploiements OpenScript",
       "desc": "Déployez des stratégies OpenScript sur le serveur, où elles s'exécutent sur des barres en direct et vérifient le mode de la plateforme avant une sortie."
      }
     ]
    },
    {
     "id": "sandbox-details",
     "title": "Mode Analyseur et détails du Sandbox",
     "items": [
      {
       "id": "sandbox-capital",
       "title": "Capital virtuel et marges",
       "desc": "1 Crore de Rs. de capital de départ, un système de marge réaliste avec levier, et une base de données distincte afin que les transactions sandbox ne se mélangent jamais avec les réelles."
      },
      {
       "id": "sandbox-charges",
       "title": "Frais de courtage et réglementaires",
       "desc": "Chaque exécution en sandbox paie le courtage, la STT ou la CTT, les frais de bourse, les frais SEBI, le droit de timbre et la GST, définis par segment sur la page Charges avec un rapport de coûts CSV."
      },
      {
       "id": "sandbox-calculator",
       "title": "Calculateur de courtage",
       "desc": "Affichez les frais, le point d'équilibre et le P&L net d'un trade avant de le placer, une carte par segment."
      },
      {
       "id": "charges-api",
       "title": "API de frais",
       "desc": "POST /api/v1/charges renvoie les frais d'un ordre, pour les stratégies et les rapports."
      },
      {
       "id": "sandbox-gtt",
       "title": "GTT sandbox et débouclage",
       "desc": "Les ordres GTT fonctionnent dans le sandbox, avec des calendriers de débouclage et des limites de session configurables, ainsi que des captures P&L le week-end pour la crypto."
      },
      {
       "id": "sandbox-pnl",
       "title": "P&L Sandbox et journaux",
       "desc": "Consultez le profit et la perte du sandbox après déduction des frais, et suivez l'activité sandbox dans ses propres journaux."
      },
      {
       "id": "analyzer-api",
       "title": "Mode Analyseur via l'API",
       "desc": "Vérifiez ou basculez le mode Analyseur via /api/v1/analyzer, afin que les stratégies externes puissent être testées avant d'être mises en ligne. Sur un compte semi-automatique, basculez-le depuis la barre supérieure."
      }
     ]
    },
    {
     "id": "ai",
     "title": "Détails de l'Agent IA",
     "items": [
      {
       "id": "agent-data",
       "title": "Réponses à partir de vos propres données",
       "desc": "L'agent lit les cotations, la profondeur du carnet, l'historique, les chaînes d'options et les grecques via les services propres d'OpenAlgo, jamais via un flux de données tiers, et calcule les indicateurs avec openalgo.ta."
      },
      {
       "id": "agent-charts",
       "title": "Graphiques, cartes et vues en direct",
       "desc": "Il trace les bougies, les analyses d'options et les diagrammes de gains, balise votre graphique /trading et crée des cartes interactives qui lisent des données réelles et s'actualisent chaque seconde."
      },
      {
       "id": "agent-approval",
       "title": "Approbation d'ordres et limites de risque",
       "desc": "Chaque ordre fait une pause sur une carte d'approbation montrant les arguments exacts et expire après cinq minutes, et les limites de risque s'appliquent après votre approbation. Les ordres en double sont vérifiés entre les chats, et un bot peut trader en virtuel."
      },
      {
       "id": "agent-bots",
       "title": "Bots avec mémoire et compétences",
       "desc": "Chaque bot a son propre nom, apparence, instructions, modèle, outils et limites. Il se souvient de ce que vous lui demandez, se rappelle des chats antérieurs, apprend votre manière d'effectuer une tâche sous forme de compétence, et tient un journal de ses journées."
      },
      {
       "id": "agent-engines",
       "title": "Moteurs et modèles",
       "desc": "Utilisez n'importe quel fournisseur pris en charge par LiteLLM, connectez-vous avec votre offre ChatGPT, exécutez des modèles locaux via Ollama, ou utilisez Claude Code, Codex et Grok Build installés sur votre serveur, confinés aux outils d'OpenAlgo et contrôlés par un test de sécurité. Un modèle de secours répond lorsqu'un moteur est indisponible."
      },
      {
       "id": "agent-routines",
       "title": "Page Routines et Automatisations",
       "desc": "Planification à la minute près en langage naturel ou cron, en IST, optionnellement sur les jours de trading uniquement ; déclencheurs webhook depuis TradingView ou Chartink ; déclencheurs d'événements d'ordres ; routines Code, IA, ou Vérification puis IA ; limite quotidienne d'exécutions IA ; et un calendrier des prochaines exécutions avec annulation."
      },
      {
       "id": "agent-watches",
       "title": "Surveillance des prix, surveillance des ordres et rappels",
       "desc": "Un bot surveille un prix pour vous sans exécuter de modèle, surveille un ordre et signale les exécutions, rejets ou annulations, ou revient sur un chat à un moment qu'il s'est fixé pour vérifier un élément."
      },
      {
       "id": "agent-inbox",
       "title": "Boîte de réception et rapports",
       "desc": "La boîte de réception contient uniquement ce qui nécessite votre intervention. Les résultats de routine sont rapportés dans le chat du bot et transmis vers Telegram, WhatsApp, Slack ou Discord."
      },
      {
       "id": "agent-chat-apps",
       "title": "Parlez à vos bots depuis Telegram et WhatsApp",
       "desc": "Discutez avec vos bots depuis Telegram ou WhatsApp, et approuvez les ordres depuis l'application. Le trading depuis une application de messagerie reste désactivé jusqu'à ce que vous l'activiez."
      },
      {
       "id": "agent-connectors",
       "title": "Connecteurs d'agent",
       "desc": "Les serveurs MCP publics de la NSE sont intégrés, et vous pouvez ajouter jusqu'à 20 serveurs MCP personnels. Chaque connecteur dispose d'une page avec Autoriser, Demander d'abord ou Bloqué par outil, connexion OAuth si nécessaire, et les images et vidéos d'un connecteur s'affichent dans le chat."
      },
      {
       "id": "agent-cost",
       "title": "Limites de dépenses et registre des coûts",
       "desc": "Un registre enregistre le coût de chaque réponse, une limite mensuelle stoppe les dépenses d'API, un modèle rapide gère les questions simples et un contrôleur interrompt les réponses devenues silencieuses."
      },
      {
       "id": "agent-chat-ux",
       "title": "Pièces jointes, exportations et historique de chat",
       "desc": "Joignez des images, des fichiers texte, Word, Excel, zip et PDF, enregistrez un graphique ou une carte au format PNG ou PDF, recherchez dans les anciens chats, archivez des bots, et permettez aux longs chats de résumer les échanges précédents."
      },
      {
       "id": "agent-voice",
       "title": "Conversations vocales",
       "desc": "Posez vos questions à l'agent à voix haute et consultez sa réponse, graphiques inclus, à l'écran."
      },
      {
       "id": "agent-web",
       "title": "Recherche Web et lecture de pages",
       "desc": "L'agent peut rechercher sur le Web et lire des pages, avec des sources préférées pour l'analyse fondamentale, et les moteurs utilisent leurs propres outils Web sous la protection d'un filtre de sortie."
      },
      {
       "id": "agent-keys",
       "title": "Clés IA chiffrées",
       "desc": "Les clés des fournisseurs d'IA sont chiffrées dans votre propre base de données et ne sont jamais écrites dans un fichier de configuration."
      }
     ]
    }
   ]
  },
  {
   "id": "ecosystem",
   "title": "Applications, SDK, connecteurs et courtages de l'écosystème",
   "intro": "OpenAlgo se connecte aux applications, langages et plateformes que vous utilisez déjà.",
   "groups": [
    {
     "id": "apps",
     "title": "Applications compagnons",
     "items": [
      {
       "id": "desktop",
       "title": "OpenAlgo Desktop",
       "desc": "Une version de bureau monoposte d'OpenAlgo pour Windows, macOS et Linux, sans serveur, environnement d'exécution Python ni fichier .env à configurer, disposant de la même API et du même WebSocket que le web, avec des mises à jour intégrées."
      },
      {
       "id": "desktop-ngrok",
       "title": "Built-in ngrok Tunnel on Desktop",
       "desc": "OpenAlgo Desktop inclut un tunnel ngrok, permettant aux alertes TradingView, Chartink et GoCharting de l'atteindre sans configuration supplémentaire."
      },
      {
       "id": "mobile",
       "title": "OpenAlgo Mobile",
       "desc": "Un terminal mobile avec graphiques, intervalles personnalisés, rejeu de barres, listes de surveillance, profondeur du marché, trading incluant GTT, la chaîne d'options et la plupart des pages d'outils, connecté via la connexion d'appareil. Disponible sur Google Play."
      },
      {
       "id": "tv",
       "title": "OpenAlgo TV",
       "desc": "Une application Android TV dédiée uniquement aux graphiques, pilotée par la télécommande TV, affichant la disposition de vos graphiques web, indicateurs, études OpenScript, listes de surveillance et chaîne d'options."
      },
      {
       "id": "device-signin",
       "title": "Device Sign-in",
       "desc": "Les applications mobiles et TV affichent un code court et un code QR. Vous le validez sur /device et choisissez les autorisations pour les données de marché, le compte, le trading et les graphiques. L'appareil ne voit jamais votre clé API."
      },
      {
       "id": "connected-devices",
       "title": "Connected Devices",
       "desc": "/devices répertorie chaque appareil connecté avec ses autorisations et sa dernière utilisation, et déconnecte un appareil spécifique ou l'ensemble des appareils."
      },
      {
       "id": "chart-sync",
       "title": "Chart Sync to Devices",
       "desc": "/trading enregistre sa configuration graphique sur le serveur, y compris les études, paramètres, tracés, études OpenScript et espaces de travail, et les appareils connectés la lisent."
      },
      {
       "id": "device-watchlists",
       "title": "Web Watchlists on Devices",
       "desc": "Les appareils connectés peuvent lire les listes de surveillance que vous conservez sur le web OpenAlgo."
      },
      {
       "id": "fastscalper",
       "title": "FastScalper Desktop",
       "desc": "Une application de scalping rapide sur bureau pour Windows, macOS et Linux qui passe des ordres via OpenAlgo."
      },
      {
       "id": "chrome",
       "title": "Chrome Extension",
       "desc": "L'extension Chrome d'OpenAlgo fonctionne sur n'importe quel site web, avec des prix en direct et des options."
      },
      {
       "id": "excel-addin",
       "title": "Excel Add-in",
       "desc": "Passez des ordres et récupérez des données de marché depuis Microsoft Excel grâce au complément téléchargeable."
      },
      {
       "id": "download-page",
       "title": "Download Page",
       "desc": "La page /download répertorie OpenAlgo Desktop, FastScalper, l'extension Chrome et le complément Excel avec un guide explicatif pour chacun."
      }
     ]
    },
    {
     "id": "sdks",
     "title": "SDK, connecteurs et plateformes",
     "items": [
      {
       "id": "python-sdk",
       "title": "Python SDK",
       "desc": "Ordres, données, streaming, options, GTT, alertes Telegram, WhatsApp, Slack et Discord, 146 indicateurs techniques, ainsi que backtesting et trading en direct."
      },
      {
       "id": "sdk-backtest-detail",
       "title": "Backtesting in the Python SDK",
       "desc": "Classes de stratégie ou signaux, ordres au marché, limite, stop et trailing, GTT, futures avec roulement automatique, rééquilibrage de portefeuille, frais indiens depuis 2020, optimisation, walk-forward, tests de robustesse et de surapprentissage, et fiches de performance HTML."
      },
      {
       "id": "sdk-live",
       "title": "Live Trading in the Python SDK",
       "desc": "bt.live et bt.record exécutent des stratégies en direct, plusieurs stratégies peuvent partager un même compte, et chaque ordre en direct est conservé dans un journal d'audit."
      },
      {
       "id": "other-sdks",
       "title": "Node.js, Go, Rust, Java, .NET, R and MATLAB SDKs",
       "desc": "Les bibliothèques officielles pour chaque langage communiquent avec la même API OpenAlgo."
      },
      {
       "id": "mt5-nt8",
       "title": "MetaTrader 5 and NinjaTrader 8 SDKs",
       "desc": "Les bibliothèques MQL5 et NinjaScript connectent MetaTrader 5 et NinjaTrader 8 à OpenAlgo."
      },
      {
       "id": "amibroker",
       "title": "AmiBroker Plugin",
       "desc": "Envoyez des signaux d'achat et de vente AFL directement à votre courtier via OpenAlgo."
      },
      {
       "id": "tradingview",
       "title": "TradingView Webhooks",
       "desc": "Les alertes TradingView et les stratégies Pine Script passent des ordres via un webhook JSON."
      },
      {
       "id": "gocharting",
       "title": "GoCharting Integration",
       "desc": "Les alertes et indicateurs GoCharting déclenchent des ordres via OpenAlgo."
      },
      {
       "id": "sheets-n8n",
       "title": "Google Sheets and n8n",
       "desc": "Appelez l'API REST depuis Google Sheets ou créez des flux de travail dans n8n."
      },
      {
       "id": "cli",
       "title": "OpenAlgo CLI",
       "desc": "Un outil en ligne de commande axé sur les agents pour les ordres, positions, données de marché, options, stratégies et streaming."
      },
      {
       "id": "charts-lib",
       "title": "OpenAlgo Charts and OpenScript Libraries",
       "desc": "Le moteur graphique open source et le langage de script derrière /trading sont disponibles séparément sous licence Apache 2.0."
      },
      {
       "id": "collections",
       "title": "Postman and Bruno Collections",
       "desc": "Collections d'API prêtes à l'emploi pour tester chaque endpoint."
      }
     ]
    },
    {
     "id": "ai-integrations",
     "title": "Assistants IA et compétences",
     "items": [
      {
       "id": "local-mcp",
       "title": "Local MCP Server",
       "desc": "Connectez Claude Desktop, Cursor, Windsurf et d'autres clients MCP sur votre propre machine, avec des outils pour les cotations, l'historique, les chaînes d'options, les Grecques, les ordres, les instantanés de marché et les alertes."
      },
      {
       "id": "remote-mcp",
       "title": "Remote MCP with OAuth 2.1",
       "desc": "Connectez ChatGPT, Claude.ai et l'application mobile Claude à votre propre OpenAlgo via HTTPS. Cette option est sur inscription volontaire ; les nouvelles installations nécessitent une approbation et maintiennent la passation d'ordres désactivée jusqu'à ce que vous l'autorisiez. Admin, Remote MCP répertorie, approuve et révoque les clients et dispose d'un interrupteur d'urgence."
      },
      {
       "id": "ai-skills",
       "title": "AI Skills for Indicators, Charts and Backtesting",
       "desc": "Des compétences prêtes à l'emploi permettent à un assistant IA de tracer n'importe quel indicateur, de scanner des actions, de créer des indicateurs personnalisés, d'écrire du code OpenScript, de créer et héberger des stratégies Python, et de faire du backtesting avec courtage et taxes réels."
      },
      {
       "id": "ai-apps",
       "title": "Works With 40+ AI Apps",
       "desc": "Installez les compétences OpenAlgo dans Claude Code, Cursor, Codex, Windsurf, Cline, Copilot, Gemini et plus encore ; l'installateur choisit automatiquement le bon emplacement."
      }
     ]
    },
    {
     "id": "alerts",
     "title": "Alertes et notifications",
     "items": [
      {
       "id": "alerts-page",
       "title": "One Alerts Page for Four Channels",
       "desc": "/alerts gère Telegram, WhatsApp, Slack et Discord, avec un interrupteur marche/arrêt, une grille par événement et un bouton de test pour chaque canal."
      },
      {
       "id": "telegram",
       "title": "Telegram Bot",
       "desc": "Alertes d'ordres, de transactions et de P&L sur votre téléphone, commandes telles que /positions ou /pnl, graphiques intraday et journaliers, un menu interactif, ainsi que la gestion des utilisateurs et des analyses."
      },
      {
       "id": "whatsapp",
       "title": "WhatsApp Alerts",
       "desc": "Recevez des alertes d'ordres et de stratégies sur WhatsApp, la connexion restant active après redémarrage."
      },
      {
       "id": "slack-discord",
       "title": "Slack and Discord Alerts",
       "desc": "Envoyez des alertes vers Slack ou Discord depuis la page Alertes, depuis des nœuds Flow, depuis des outils MCP, ou via /api/v1/slack/notify et /api/v1/discord/notify."
      },
      {
       "id": "strategy-alerts",
       "title": "Strategy Alerts to Your Phone",
       "desc": "Les alertes provenant de TradingView, AmiBroker, Chartink et des stratégies hébergées peuvent être transférées vers Telegram."
      }
     ]
    },
    {
     "id": "brokers",
     "title": "Courtiers",
     "items": [
      {
       "id": "broker-setup",
       "title": "Broker Setup in the App",
       "desc": "Choisissez votre courtier et saisissez ses clés sur les pages Sélectionner le courtier et Configuration du courtier. Enregistrez les clés de plusieurs courtiers, connectez-en un à la fois et conservez les clés chiffrées. Une nouvelle installation ne demande plus de courtier."
      },
      {
       "id": "new-brokers",
       "title": "New and Upgraded Brokers",
       "desc": "CoinDCX a été intégré comme courtier crypto. Rupeezy, Sahi et Nuvama ont été intégrés ces deux derniers mois, Pocketful a été reconstruit sur sa nouvelle API, et INDmoney s'est enrichi de MCX, des ordres GTT, des mises à jour d'ordres et d'une chaîne d'options en direct."
      },
      {
       "id": "order-updates",
       "title": "Live Order Update Streams",
       "desc": "Les flux de mise à jour des ordres sont transmis en direct depuis le courtier pour Tradejini, Groww, Sahi et d'autres, et sont accessibles à vos applications sur le WebSocket de mise à jour des ordres."
      },
      {
       "id": "broker-plugins",
       "title": "Plugin Architecture",
       "desc": "Chaque courtier est un plugin clé en main construit directement sur les API REST et WebSocket du courtier, sans wrappers SDK tiers."
      },
      {
       "id": "fyers-plans",
       "title": "Broker API Plans",
       "desc": "Les forfaits API Fyers Standard et Prime sont respectés, avec des limites de streaming et un rythme de requêtes définis par le forfait."
      },
      {
       "id": "crypto-broker",
       "title": "Crypto Derivatives",
       "desc": "Delta Exchange et CoinDCX intègrent le spot et les produits dérivés crypto dans la même API, les mêmes graphiques et stratégies."
      }
     ]
    }
   ]
  },
  {
   "id": "utilities",
   "title": "Fonctionnalités secondaires, utilitaires, de fiabilité et d'infrastructure",
   "intro": "Les fonctionnalités secondaires qui garantissent la fiabilité, la sécurité et la simplicité d'exécution d'OpenAlgo.",
   "groups": [
    {
     "id": "data",
     "title": "Données de marché et symboles",
     "items": [
      {
       "id": "streaming",
       "title": "Streaming Quotes",
       "desc": "Mises à jour en direct du LTP et des cotations chez tous les courtiers connectés."
      },
      {
       "id": "depth",
       "title": "Market Depth",
       "desc": "Profondeur de niveau 5 dans l'application, et profondeur de 5, 20, 30 ou 50 niveaux sur le WebSocket lorsque le courtier la fournit."
      },
      {
       "id": "ws-layer",
       "title": "Common WebSocket Layer",
       "desc": "Un flux temps réel normalisé pour chaque courtier, distribué via ZeroMQ, construit directement sur les WebSocket du courtier."
      },
      {
       "id": "reconnect",
       "title": "Auto-Reconnection",
       "desc": "Si le flux d'un courtier s'interrompt, OpenAlgo se reconnecte et se réabonne, et les clients WebSocket se reconnectent après un changement d'identifiants de courtier."
      },
      {
       "id": "multiquotes",
       "title": "Multi-Symbol Quotes",
       "desc": "Récupérez les cotations de plusieurs symboles en une seule requête."
      },
      {
       "id": "history",
       "title": "Historical Data Access",
       "desc": "Chandelles historiques pour n'importe quel symbole et unité de temps via l'API REST, avec chargement des graphiques hebdomadaires et mensuels pour chaque courtier."
      },
      {
       "id": "symbols",
       "title": "Common Symbol Format and Search",
       "desc": "Le même nom de symbole fonctionne chez tous les courtiers, et une seule recherche trouve n'importe quelle action, contrat F&O ou indice."
      },
      {
       "id": "master-contract",
       "title": "Master Contracts",
       "desc": "La liste complète des instruments s'actualise quotidiennement, avec une page de statut des contrats maîtres, et une connexion pendant les heures de marché ne déclenche plus de nouveau téléchargement."
      },
      {
       "id": "instruments-api",
       "title": "Faster Instruments API",
       "desc": "/api/v1/instruments est servi depuis le cache des symboles."
      },
      {
       "id": "calendar",
       "title": "Market Timings and Holidays",
       "desc": "Horaires de marché et jours fériés via l'API et les pages d'administration, y compris les séances spéciales telles que Diwali Muhurat et la clôture F&O à 15:45 à partir du 7 décembre 2026."
      },
      {
       "id": "feed-quality",
       "title": "Reliable Broker Feeds",
       "desc": "Correctifs des données en direct sur quinze flux de courtiers, heures d'exécution de la bourse sur les cotations Zerodha, et valeurs correctes pour la clôture précédente, l'open interest et les indices."
      }
     ]
    },
    {
     "id": "monitoring",
     "title": "Surveillance et journaux",
     "items": [
      {
       "id": "pnl-tracker",
       "title": "Real-Time PnL Tracker",
       "desc": "Courbe P&L en direct, drawdown, taux de réussite et ventilation par stratégie."
      },
      {
       "id": "latency",
       "title": "Latency Monitor",
       "desc": "Temps d'aller-retour des ordres, répartis entre appels d'ordres et appels de données, avec un tableau Par endpoint."
      },
      {
       "id": "traffic",
       "title": "Traffic Logs",
       "desc": "Chaque appel API est enregistré, avec des filtres par source, statut ou endpoint et une exportation CSV."
      },
      {
       "id": "audit",
       "title": "Audit Trail",
       "desc": "Un journal stocké en base de données de chaque ordre, connexion et modification de configuration."
      },
      {
       "id": "live-logs",
       "title": "Live, Sandbox and Security Logs",
       "desc": "Vues en direct séparées des journaux d'application, de sandbox et de sécurité."
      },
      {
       "id": "health",
       "title": "Health Monitor",
       "desc": "Endpoints d'état de santé et page de santé avec graphiques, permettant aux outils de surveillance de savoir quand le serveur est actif."
      },
      {
       "id": "diagnostics",
       "title": "Diagnostics",
       "desc": "Les diagnostics d'administration affichent les événements de connexion d'appareils et les détails de connexion."
      },
      {
       "id": "playground",
       "title": "API Playground and WebSocket Testers",
       "desc": "Essayez des appels API dans le Playground et testez le streaming sur les pages de test WebSocket."
      }
     ]
    },
    {
     "id": "security",
     "title": "Sécurité et confidentialité",
     "items": [
      {
       "id": "two-factor",
       "title": "Two-Factor Authentication",
       "desc": "Protégez chaque connexion avec un code temporaire issu de n'importe quelle application TOTP."
      },
      {
       "id": "password-reset",
       "title": "Password Reset",
       "desc": "Réinitialisez via votre application d'authentification, ou sur option par e-mail via votre propre SMTP. Les liens de réinitialisation fonctionnent une seule fois puis expirent."
      },
      {
       "id": "passwords",
       "title": "Strong Password and Token Storage",
       "desc": "Les mots de passe sont hachés avec Argon2 et les jetons sont chiffrés avec Fernet."
      },
      {
       "id": "api-keys",
       "title": "API Key Authentication",
       "desc": "Authentification simple par clé API pour chaque endpoint, facile à renouveler et révoquer. Une connexion expirée ne peut plus lire votre clé API, et les journaux d'ordres ne la stockent jamais."
      },
      {
       "id": "browser-security",
       "title": "Browser-Level Security",
       "desc": "En-têtes CSP, règles CORS, protection CSRF, sessions sécurisées et prévention des injections SQL."
      },
      {
       "id": "rate-limit",
       "title": "Rate Limiting and IP Bans",
       "desc": "Limites de débit par endpoint et tableau de bord de sécurité pour bannir les adresses IP suspectes."
      },
      {
       "id": "login-security",
       "title": "Secure Broker Login and Sessions",
       "desc": "Les connexions de courtier ne peuvent être démarrées que par OpenAlgo, les comptes sont vérifiés à la connexion, la déconnexion s'applique à chaque copie de session, et la nouvelle connexion quotidienne respecte les règles de la bourse."
      },
      {
       "id": "channel-security",
       "title": "Protected Live Channels and Postbacks",
       "desc": "Le canal temps réel Socket.IO nécessite une session connectée, /link de Telegram vérifie la clé API de cette instance, et les postbacks de courtier nécessitent une preuve de leur expéditeur."
      },
      {
       "id": "no-secrets-logs",
       "title": "Credentials Kept Out of Logs",
       "desc": "Les clés API, jetons et secrets sont exclus des journaux."
      },
      {
       "id": "compliance",
       "title": "Exchange Compliance",
       "desc": "Les jetons d'authentification expirent à l'heure limite quotidienne, afin que votre compte reste automatiquement conforme."
      },
      {
       "id": "privacy",
       "title": "No Data Collection",
       "desc": "Zéro télémétrie et zéro suivi. Tout s'exécute sur votre serveur et vos données de trading ne le quittent jamais."
      }
     ]
    },
    {
     "id": "infra",
     "title": "Installation, déploiement et infrastructure",
     "items": [
      {
       "id": "install",
       "title": "Easy Installation",
       "desc": "Installateurs en une commande pour Windows, macOS et Linux, et démarrage rapide avec uv."
      },
      {
       "id": "docker",
       "title": "Docker and Multi-Instance Deployment",
       "desc": "Images Docker, Docker avec SSL, installateur multi-instances, configurations nginx et Caddy."
      },
      {
       "id": "web-server",
       "title": "Web Server Choice",
       "desc": "Choisissez le serveur web gthread ou eventlet, et basculez avec switch-worker.sh."
      },
      {
       "id": "upgrades",
       "title": "Upgrades and Migrations",
       "desc": "upgrade/migrate_all.py exécute les migrations de base de données, et les mises à jour conservent les jours fériés que vous avez modifiés."
      },
      {
       "id": "pooling",
       "title": "Connection Pooling",
       "desc": "Les connexions des courtiers sont réutilisées entre les requêtes pour réduire la latence."
      },
      {
       "id": "sqlite",
       "title": "Embedded Databases with Caching",
       "desc": "Bases de données SQLite avec mise en cache, sans aucune base de données externe à configurer."
      },
      {
       "id": "standardized",
       "title": "Standardized Requests and Responses",
       "desc": "Chaque courtier utilise la même structure de requête et de réponse."
      },
      {
       "id": "evals",
       "title": "Evals and Benchmarks",
       "desc": "Un framework d'évaluation de plateforme avec des suites d'évaluation mathématiques et des benchmarks pour les développeurs."
      }
     ]
    },
    {
     "id": "ui",
     "title": "Interface et confort d'utilisation",
     "items": [
      {
       "id": "themes",
       "title": "Themes",
       "desc": "Thèmes clair et sombre avec 8 couleurs d'accentuation et un style pour le mode Analyzer."
      },
      {
       "id": "indian-formats",
       "title": "Indian Number and Date Formats",
       "desc": "Les quantités, prix et montants utilisent le groupement indien en lakh et crore, et les dates s'affichent avec le jour en premier."
      },
      {
       "id": "responsive",
       "title": "Modern, Responsive Interface",
       "desc": "Une interface React 19 avec mises à jour en temps réel, dispositions adaptées au mobile et états de chargement accessibles."
      },
      {
       "id": "guides",
       "title": "In-App FAQ and Guides",
       "desc": "Une page FAQ et des guides tels que le Python Strategy Guide intégrés à l'application."
      },
      {
       "id": "token-search",
       "title": "Token Search",
       "desc": "Recherchez le jeton de courtier de n'importe quel symbole."
      }
     ]
    },
    {
     "id": "community",
     "title": "Communauté et Open Source",
     "items": [
      {
       "id": "discord",
       "title": "Discord Community",
       "desc": "Canaux actifs pour les développeurs, traders et l'aide spécifique par courtier."
      },
      {
       "id": "gpt",
       "title": "OpenAlgo GPT",
       "desc": "Un GPT dédié entraîné sur la documentation OpenAlgo pour les questions de configuration, d'intégration et de stratégie."
      },
      {
       "id": "meetups",
       "title": "Virtual Meetups",
       "desc": "Sessions en ligne régulières sur la feuille de route, les nouvelles fonctionnalités et questions-réponses en direct."
      },
      {
       "id": "open-dev",
       "title": "Open Development",
       "desc": "Chaque ligne de code, pull request et ticket est public sur GitHub."
      },
      {
       "id": "license",
       "title": "Open Source under AGPL 3.0",
       "desc": "Les applications principales sont sous licence AGPL 3.0, tandis que vos stratégies et travaux basés sur les SDK restent votre propriété. Consultez la page Licence pour plus de détails."
      },
      {
       "id": "single-user",
       "title": "Single-User by Design",
       "desc": "Chaque installation sert un seul trader avec un seul compte de courtier connecté à la fois, garantissant une configuration simple."
      }
     ]
    }
   ]
  }
 ],
 "brokerList": {
  "title": "Les 40 plugins de courtage",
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
