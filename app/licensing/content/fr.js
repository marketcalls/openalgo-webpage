// French text of /licensing, translated from content/en.js (16 December 2026).
const content = {
 "meta": {
  "title": "Licences",
  "subtitle": "Ce que vous pouvez et ne pouvez pas faire avec OpenAlgo, en termes simples",
  "updated": "Dernière mise à jour : 16 décembre 2026",
  "company": "OpenAlgo fait partie de l'Openflare Technologies Ecosystem, créé par Rajandran R et développé et maintenu par Openflare Technologies."
 },
 "disclaimer": {
  "title": "Des orientations, pas un avis juridique",
  "body": "Cette page explique comment les licences d'OpenAlgo s'appliquent dans des situations courantes. Elle constitue une orientation, et non un avis juridique, et ne modifie aucune licence. Ce qui s'applique réellement, c'est le fichier LICENSE de chaque dépôt et le [texte intégral de la GNU AGPL 3.0](https://www.gnu.org/licenses/agpl-3.0.html). En cas de divergence entre cette page et une licence, la licence prévaut. Pour toute décision impliquant de l'argent réel ou un risque juridique, consultez un avocat."
 },
 "tocTitle": "Sur cette page",
 "summary": {
  "title": "En bref",
  "items": [
   "**L'utilisation d'OpenAlgo est gratuite, y compris pour le trading commercial.** Téléchargez-le, installez-le, auto-hébergez-le et tradez avec, pour vous-même ou pour votre entreprise, sans frais et sans obligation de partager quoi que ce soit.",
   "**Les applications principales sont sous AGPL 3.0.** OpenAlgo (web), OpenAlgo Desktop, OpenAlgo Mobile et OpenAlgo TV sont distribués sous la GNU Affero General Public License 3.0. Vous pouvez les modifier, mais si vous remettez une version modifiée à des tiers, ou si vous laissez des tiers l'utiliser via un réseau, vous devez leur proposer son code source sous AGPL 3.0.",
   "**Vos stratégies vous appartiennent.** Les stratégies, scanners, indicateurs, scripts OpenScript et programmes développés avec les SDK OpenAlgo qui communiquent avec OpenAlgo via son API REST ou WebSocket sont des œuvres distinctes. L'AGPL 3.0 ne s'y étend pas. Gardez-les privés, vendez-les ou concédez-les sous licence comme bon vous semble.",
   "**Les SDK, OpenScript et OpenAlgo Charts sont sous licences permissives.** Les SDK et connecteurs sont sous MIT. OpenScript, OpenAlgo Charts et OpenAlgo CLI sont sous Apache 2.0. Ils peuvent être utilisés dans des produits à code source fermé et commerciaux, à condition de conserver leurs mentions de licence.",
   "**La modification du cœur est le point où les règles s'appliquent réellement.** Les modifications privées pour votre propre usage, ou pour un usage interne au sein de votre entreprise, n'exigent rien. Les modifications qui parviennent à d'autres personnes, sous forme de copie ou de service hébergé, doivent être partagées avec ces personnes sous AGPL 3.0. Un fork en code fermé, ou un plugin fermé intégré au cœur, n'est pas autorisé par AGPL 3.0 ; une entreprise qui doit garder ses modifications privées peut se renseigner sur une licence commerciale.",
   "**Gagner de l'argent est autorisé.** Vendre l'installation, l'hébergement, le support, la formation, le conseil et le développement sur mesure est permis, tout comme faire payer des copies, tant que le code lui-même reste sous AGPL 3.0. Voir les [règles de monétisation](https://docs.openalgo.in/monetization)."
  ]
 },
 "why": {
  "title": "Pourquoi OpenAlgo utilise AGPL 3.0",
  "intro": "Rajandran R, le créateur d'OpenAlgo, explique ce choix dans [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html). Les raisons, en bref :",
  "items": [
   [
    "Protéger les contributions de la communauté",
    "Les connecteurs de courtiers, les améliorations de performance et les outils de gestion du risque proviennent de développeurs du monde entier. AGPL 3.0 maintient ces contributions à la disposition de tous, au lieu de les enfermer dans des forks propriétaires."
   ],
   [
    "Combler la faille du SaaS",
    "La GPL ordinaire protège les logiciels distribués, mais permet aux entreprises d'exécuter des versions modifiées en tant que services cloud sans partager leurs modifications. AGPL 3.0 comble cette lacune : quiconque exécute une version modifiée d'OpenAlgo en tant que service hébergé doit publier ces modifications à destination de ses utilisateurs. Cela évite la fragmentation et préserve l'unité de l'écosystème."
   ],
   [
    "Des modèles économiques équitables",
    "Les courtiers et les entreprises fintech peuvent adopter OpenAlgo librement et générer des revenus grâce à des services. Une entreprise qui doit garder des modifications propriétaires privées peut se renseigner sur une licence commerciale (voir la FAQ). Cela assure la pérennité du projet tout en encourageant une innovation équitable."
   ],
   [
    "La transparence dans le trading",
    "Dans le trading, la transparence est essentielle. AGPL 3.0 maintient OpenAlgo neutre vis-à-vis des fournisseurs, auditable et accessible, afin que les traders puissent toujours voir comment leurs ordres sont traités."
   ],
   [
    "Votre infrastructure, votre code",
    "OpenAlgo ne comporte aucun traceur de code et ne renvoie rien aux serveurs d'OpenAlgo. Tout ce que vous construisez reste sur votre propre machine ou votre propre serveur."
   ]
  ]
 },
 "map": {
  "title": "Carte des licences",
  "intro": "OpenAlgo n'est pas sous une seule licence. C'est un écosystème de dépôts, et chacun comporte son propre fichier LICENSE. Ce tableau les regroupe selon ce que la licence implique pour vous.",
  "head": [
   "Composant",
   "Licence",
   "Ce que cela signifie pour vous"
  ],
  "rows": [
   [
    "OpenAlgo (application web), OpenAlgo Desktop, OpenAlgo Mobile, OpenAlgo TV",
    "AGPL 3.0",
    "Copyleft fort avec clause réseau. Utilisation et modification libres. Les copies que vous remettez, et les versions modifiées utilisées par des tiers via un réseau, doivent être accompagnées de leur code source sous AGPL 3.0."
   ],
   [
    "AlgoMirror, OpenQuest, OpenBull",
    "AGPL 3.0",
    "Mêmes règles que pour les applications principales."
   ],
   [
    "OpenScript (le langage), OpenAlgo Charts, OpenAlgo CLI, OpenStatz, TickPipe",
    "Apache 2.0",
    "Permissive. Utilisation, modification et distribution dans des produits fermés ou commerciaux. Conservez la licence et tout fichier NOTICE, signalez les fichiers que vous avez modifiés, et notez qu'elle comprend une licence de brevet expresse et n'accorde aucun droit sur les marques."
   ],
   [
    "SDK et connecteurs : Python, Node.js, Go, Rust, Java, .NET, R, MATLAB, MetaTrader 5, NinjaTrader 8, Excel, AmiBroker",
    "MIT",
    "Permissive. Utilisez-les dans tout projet, ouvert ou fermé, gratuit ou payant. La seule condition est de conserver la mention de copyright et la mention d'autorisation dans les copies du SDK lui-même."
   ],
   [
    "Extension Chrome, FastScalper, OpenAlgo Heatmap, OpenGreeks, Marginism, TradingAgent",
    "MIT",
    "Permissive, comme ci-dessus."
   ],
   [
    "OpenAlgo Indicator Skills, VectorBT Backtesting Skills, le site web openalgo.in",
    "MIT*",
    "*Le README indique MIT, mais le dépôt ne contient pas encore de fichier LICENSE. Considérez-le comme MIT, comme l'indique le README, et vérifiez dans le dépôt si un fichier LICENSE a été ajouté."
   ],
   [
    "Stratégies, scanners, indicateurs, scripts OpenScript et programmes SDK que vous écrivez",
    "Votre choix",
    "Votre propre travail. L'AGPL 3.0 ne s'applique pas au code qui communique uniquement avec OpenAlgo via son API."
   ]
  ],
  "repoTitle": "Chaque dépôt, tel que l'indique son fichier LICENSE",
  "repoIntro": "Vérifié sur chaque dépôt GitHub le 16 décembre 2026.",
  "repoHead": [
   "Dépôt",
   "Licence",
   "Fichier LICENSE"
  ],
  "noFile": "Aucun pour l'instant (le README indique MIT)",
  "note": "OpenAlgo Charts (Apache 2.0) est également utilisé dans les applications principales sous AGPL 3.0. C'est autorisé : du code Apache 2.0 peut être combiné dans un programme AGPL 3.0, et la bibliothèque de graphiques reste sous Apache 2.0 lorsque vous l'utilisez seule."
 },
 "agpl": {
  "title": "Ce que signifie l'AGPL 3.0 pour les applications principales",
  "intro": "La GNU Affero General Public License 3.0 est une licence de logiciel libre. Elle donne à chacun la liberté d'utiliser, d'étudier, de modifier et de partager le logiciel, et garantit que ces libertés accompagnent chaque copie et chaque version hébergée. Voici ce que signifie chaque point en pratique. Les numéros d'article renvoient au [texte de l'AGPL 3.0](https://www.gnu.org/licenses/agpl-3.0.html).",
  "items": [
   [
    "Utilisation et exécution (article 2)",
    "Vous pouvez exécuter OpenAlgo à toute fin, personnelle ou commerciale, sans payer et sans demander d'autorisation. L'exécution du logiciel ne vous oblige jamais à publier quoi que ce soit."
   ],
   [
    "Auto-hébergement",
    "Vous pouvez l'installer sur votre propre ordinateur, un VPS, un serveur cloud ou les serveurs de votre entreprise. L'héberger pour votre propre usage revient simplement à l'exécuter."
   ],
   [
    "Modification privée (article 2)",
    "Vous pouvez modifier le code source pour votre propre usage, ou pour l'usage interne de votre organisation, et garder ces modifications pour vous. Les obligations ne commencent que lorsque la version modifiée parvient à une autre personne."
   ],
   [
    "La clause réseau (article 13)",
    "Si vous modifiez OpenAlgo et que d'autres personnes utilisent votre version modifiée à distance via un réseau (elles s'y connectent dans un navigateur, y connectent l'application mobile ou TV, ou appellent son API), vous devez offrir de manière visible à ces utilisateurs la Source correspondante de votre version, gratuitement, sous AGPL 3.0. C'est ce qui distingue l'AGPL de la GPL ordinaire : l'hébergement compte, et pas seulement la remise de copies."
   ],
   [
    "Distribution (articles 4 à 6)",
    "Si vous remettez une copie à quelqu'un (un installateur, une image Docker, un APK, un zip, un fork), vous devez la lui concéder sous AGPL 3.0 et lui fournir la Source correspondante : tout ce qui est nécessaire pour compiler, installer et exécuter cette version. Vous pouvez facturer le prix de votre choix pour les copies, ainsi que pour le support ou une garantie (article 4)."
   ],
   [
    "Conserver les mentions (articles 4, 5 et 7)",
    "Conservez les mentions de droit d'auteur, le texte de la licence et les clauses d'exclusion de garantie. Une version modifiée doit comporter des mentions bien visibles indiquant que vous l'avez modifiée, avec une date pertinente (article 5(a)), et toute interface utilisateur interactive doit continuer d'afficher les mentions légales appropriées (article 5(d))."
   ],
   [
    "Aucune restriction supplémentaire (article 10)",
    "Vous ne pouvez pas ajouter de conditions qui retirent aux destinataires les droits que l'AGPL leur accorde, comme l'interdiction de partager, de modifier ou de faire de la rétro-ingénierie sur leur copie."
   ],
   [
    "Vos propres programmes restent distincts (article 5)",
    "Les programmes distincts et indépendants qui ne sont pas des extensions d'OpenAlgo et ne sont pas combinés avec lui au sein d'un programme plus large ne sont pas couverts, même s'ils se trouvent sur le même serveur ou sur le même support de stockage. Une stratégie qui appelle l'API d'OpenAlgo est un programme distinct."
   ],
   [
    "Brevets (article 11)",
    "Les contributeurs accordent une licence de brevet pour leurs contributions, et vous ne pouvez pas invoquer de revendications de brevet pour attaquer d'autres utilisateurs du logiciel."
   ],
   [
    "Perte et rétablissement de la licence (article 8)",
    "Si vous enfreignez la licence, vos droits prennent fin. Ils sont rétablis si vous mettez fin à la violation, et de façon définitive s'il s'agit de la première notification du titulaire des droits d'auteur et que vous corrigez la violation dans les 30 jours suivant cette notification."
   ],
   [
    "Aucune garantie (articles 15 et 16)",
    "OpenAlgo est fourni tel quel, sans aucune garantie. Les auteurs ne sont pas responsables des pertes, y compris les pertes de trading. Vous êtes responsable de vos ordres, de votre connexion au courtier et du respect des règles des bourses et de la réglementation."
   ]
  ]
 },
 "aud": {
  "title": "Qui peut faire quoi",
  "intro": "Les mêmes règles de l'AGPL 3.0 s'appliquent à tous. Ce qui change d'un public à l'autre, c'est la fréquence à laquelle le code parvient à d'autres personnes. Chaque tableau énumère des situations courantes, indique si elles sont autorisées et ce que vous devez faire.",
  "head": [
   "Situation",
   "Autorisé ?",
   "Ce que vous devez faire"
  ],
  "verdict": {
   "yes": "Oui",
   "cond": "Oui, sous conditions",
   "no": "Non",
   "ask": "Demander d'abord"
  },
  "groups": [
   {
    "id": "individual-traders",
    "title": "Traders particuliers",
    "intro": "Vous exécutez OpenAlgo pour votre propre trading, sur votre propre machine ou sur un serveur que vous contrôlez.",
    "rows": [
     [
      "Télécharger, installer et utiliser OpenAlgo Web, Desktop, Mobile ou TV pour votre propre trading",
      "yes",
      "Rien. C'est gratuit, et l'exécution ne crée aucune obligation."
     ],
     [
      "L'auto-héberger sur votre PC, un VPS ou un serveur cloud pour vous-même",
      "yes",
      "Rien."
     ],
     [
      "Modifier le cœur de l'application en privé pour votre propre usage",
      "yes",
      "Rien, tant que vous seul utilisez la version modifiée. Vous pouvez garder les modifications privées."
     ],
     [
      "Écrire des stratégies, des scanners, des indicateurs, des scripts OpenScript ou du code SDK",
      "yes",
      "Rien. Ils vous appartiennent, sous la licence de votre choix."
     ],
     [
      "Testez vos stratégies dans Analyze Mode (l'API Analyzer) avant de passer en réel",
      "yes",
      "Rien. Les tests ne créent aucune obligation et votre logique reste privée."
     ],
     [
      "Vendre ou louer vos stratégies, signaux ou indicateurs qui se connectent via l'API",
      "yes",
      "Rien au titre des licences OpenAlgo. La vente de conseils de trading, de recherche ou d'algorithmes peut être réglementée séparément (en Inde, par la SEBI et les bourses) ; cela relève de votre responsabilité."
     ],
     [
      "Permettre à des amis, à votre famille ou à d'autres de se connecter via un réseau à votre OpenAlgo modifié",
      "cond",
      "Offrir à ces utilisateurs le code source complet de votre version modifiée sous AGPL 3.0 (article 13), par exemple avec un lien vers un dépôt public ou privé auquel ils ont accès."
     ],
     [
      "Remettre à quelqu'un une copie de votre OpenAlgo modifié (fork, installateur, zip, APK)",
      "cond",
      "La concéder sous AGPL 3.0, inclure ou offrir la Source correspondante, conserver les mentions et signaler vos modifications."
     ],
     [
      "Vendre une version modifiée à code fermé, ou un plugin fermé intégré au cœur de l'application",
      "no",
      "Non autorisé par AGPL 3.0. Les versions modifiées que vous partagez ou hébergez pour d'autres doivent être sous AGPL 3.0, avec le code source."
     ],
     [
      "Supprimer les mentions de droit d'auteur, de licence ou d'attribution",
      "no",
      "Interdit."
     ]
    ]
   },
   {
    "id": "prop-desks",
    "title": "Traders pour compte propre et desks de prop trading",
    "intro": "La question essentielle pour un desk est de savoir qui utilise le logiciel : vos propres collaborateurs au sein de l'entreprise, ou des utilisateurs extérieurs tels que des clients, des investisseurs, des sous-traders externes ou toute personne extérieure à l'organisation.",
    "rows": [
     [
      "Exécuter OpenAlgo non modifié sur les serveurs du desk pour vos propres traders",
      "yes",
      "Rien."
     ],
     [
      "Modifier le cœur de l'application pour un usage interne par vos propres traders et collaborateurs",
      "yes",
      "Rien à publier. L'usage interne au sein de votre entreprise ne vous oblige pas à partager vos modifications ; les obligations d'AGPL 3.0 s'appliquent lorsque vous distribuez le logiciel ou que vous le proposez comme service réseau à des personnes extérieures à l'entreprise."
     ],
     [
      "Conserver des stratégies, des modèles de risque et une logique d'exécution propriétaires dans des programmes qui communiquent avec OpenAlgo via l'API ou les SDK",
      "yes",
      "Rien. Ils restent confidentiels et demeurent la propriété intellectuelle de votre entreprise."
     ],
     [
      "Placer la logique de stratégie ou de risque directement dans les fichiers source du cœur de l'application",
      "cond",
      "Acceptable pour un usage interne, mais ce code fait désormais partie d'une version modifiée sous AGPL 3.0. Si des utilisateurs extérieurs y accèdent un jour, ou en obtiennent une copie, ils obtiennent aussi ce code. Gardez la logique confidentielle en dehors du cœur et appelez plutôt l'API."
     ],
     [
      "Donner à des traders, clients ou investisseurs extérieurs l'accès via un réseau à votre OpenAlgo modifié",
      "cond",
      "Offrir à chacun de ces utilisateurs la Source correspondante de votre version modifiée sous AGPL 3.0 (article 13)."
     ],
     [
      "Donner à des utilisateurs extérieurs l'accès à OpenAlgo non modifié",
      "yes",
      "Aucune obligation de fournir le code source au-delà d'indiquer le code source d'OpenAlgo lui-même, puisque rien n'a été modifié. Gardez les mentions de licence visibles."
     ],
     [
      "Installer une version modifiée sur les machines de traders extérieurs",
      "cond",
      "C'est une distribution : licence AGPL 3.0, Source correspondante et mentions pour chaque destinataire."
     ],
     [
      "Facturer des traders extérieurs pour une plateforme construite sur un cœur modifié tout en gardant les modifications fermées",
      "no",
      "Non autorisé par AGPL 3.0. Une entreprise qui doit garder ses modifications privées peut se renseigner sur une licence commerciale."
     ]
    ]
   },
   {
    "id": "brokers",
    "title": "Courtiers",
    "intro": "Les courtiers souhaitent généralement proposer OpenAlgo à leurs clients, l'intégrer à leurs API ou le diffuser sous leur propre marque. Tout cela est possible, tant que le code qui parvient aux clients reste ouvert.",
    "rows": [
     [
      "Recommander OpenAlgo à vos clients, ou contribuer en amont à une intégration de courtier",
      "yes",
      "Rien. Les contributions en amont sont les bienvenues via GitHub."
     ],
     [
      "Connectez les API de vos courtiers afin que les traders puissent exécuter leurs stratégies via OpenAlgo sur votre plateforme",
      "yes",
      "Rien. L'intégration via la couche API d'OpenAlgo ne crée aucune obligation pour vos propres systèmes."
     ],
     [
      "Déployer OpenAlgo en interne pour l'exécution, la surveillance des risques ou la conformité",
      "yes",
      "Rien à publier tant qu'il reste au sein de votre organisation, même si vous l'avez modifié."
     ],
     [
      "Proposer des fonctionnalités de trading algorithmique aux clients comme service à valeur ajoutée",
      "cond",
      "Autorisé, gratuitement ou contre paiement. Si la version utilisée par les clients est modifiée, mettez à leur disposition son Code Source Correspondant sous AGPL 3.0."
     ],
     [
      "Écrire ou modifier une intégration de courtier à l'intérieur du cœur de l'application",
      "cond",
      "Autorisé. Il s'agit d'une version modifiée du cœur : si vous la distribuez ou l'exécutez comme service pour des clients, AGPL 3.0 s'applique et le code source doit être mis à leur disposition."
     ],
     [
      "Héberger OpenAlgo pour des clients comme service géré, gratuit ou payant",
      "cond",
      "Autorisé, et vous pouvez facturer l'hébergement. Si votre version hébergée est modifiée, offrez à chaque client la Source correspondante (article 13)."
     ],
     [
      "Proposer OpenAlgo en marque blanche sous votre propre marque",
      "cond",
      "Autorisé : vous pouvez personnaliser et rebaptiser l'interface. Une version rebaptisée reste une version modifiée du cœur sous AGPL 3.0 ; si vous l'hébergez pour des clients ou la distribuez, mettez à leur disposition le code source complet de votre version sous AGPL 3.0 ; conservez les mentions de droit d'auteur et de licence ainsi que les mentions légales de l'interface, et indiquez qu'elle est basée sur OpenAlgo et modifiée. La licence n'accorde aucun droit d'utiliser le nom ou le logo d'OpenAlgo pour votre produit."
     ],
     [
      "Intégrer OpenAlgo à votre propre application de trading ou le distribuer à vos clients",
      "cond",
      "La partie OpenAlgo doit être livrée sous AGPL 3.0 avec son code source. Votre propre application peut rester propriétaire s'il s'agit d'un programme distinct qui communique avec OpenAlgo via l'API, et non d'un code fusionné avec lui."
     ],
     [
      "Intégrer OpenAlgo Charts (Apache 2.0) ou les SDK (MIT) dans des applications propriétaires de courtiers",
      "yes",
      "Conservez leurs mentions de licence (et le fichier NOTICE d'Apache, le cas échéant). Aucune divulgation du code source n'est requise."
     ],
     [
      "Proposer à vos clients un fork d'OpenAlgo à code fermé",
      "no",
      "Non autorisé par AGPL 3.0. Vous ne pouvez pas fermer OpenAlgo en le transformant en produit propriétaire ; si vous devez garder des modifications privées, renseignez-vous sur une licence commerciale."
     ],
     [
      "Faire accepter aux clients de ne pas partager, modifier ni inspecter le code AGPL",
      "no",
      "Interdit (article 10)."
     ]
    ]
   },
   {
    "id": "fintech",
    "title": "Entreprises fintech, éditeurs et créateurs de SaaS",
    "intro": "Les éditeurs de logiciels construisent des produits sur OpenAlgo ou autour de lui. La ligne qui compte est de savoir si votre produit modifie OpenAlgo ou s'il se place à côté.",
    "rows": [
     [
      "Exploiter un service d'hébergement payant pour OpenAlgo non modifié",
      "yes",
      "Autorisé ; les règles de monétisation citent l'hébergement géré comme source de revenus. Conservez les mentions et orientez les utilisateurs vers le code source."
     ],
     [
      "Exploiter un SaaS sur un OpenAlgo modifié",
      "cond",
      "Offrir à tous les utilisateurs du service la Source correspondante de votre version modifiée sous AGPL 3.0 (article 13)."
     ],
     [
      "Construire un produit distinct (analyse, signaux, tableaux de bord, outils de risque) qui communique avec OpenAlgo via REST ou WebSocket",
      "yes",
      "Rien. Il s'agit d'une œuvre distincte, sous la licence de votre choix, y compris à code fermé."
     ],
     [
      "Vendre des plugins ou des extensions",
      "cond",
      "Vous pouvez les facturer. Un plugin qui modifie le cœur ou y est intégré est couvert par l'AGPL 3.0 : les acheteurs, ainsi que les utilisateurs de tout service hébergé qui l'exécute, doivent pouvoir en obtenir le code source."
     ],
     [
      "Facturer la configuration, l'installation, le conseil, le développement sur mesure, la formation ou le support",
      "yes",
      "Autorisé. Le code sur mesure qui modifie le cœur est sous AGPL 3.0 pour le client qui le reçoit."
     ],
     [
      "Vendre une version propriétaire à code fermé d'OpenAlgo ou un plugin fermé intégré à celui-ci",
      "no",
      "Non autorisé par AGPL 3.0. Une entreprise qui a besoin de modifications propriétaires peut se renseigner sur une licence commerciale."
     ],
     [
      "Utiliser le nom ou le logo OpenAlgo comme nom ou marque de votre produit",
      "ask",
      "Aucune des licences n'accorde de droits de marque. Décrire votre produit comme basé sur OpenAlgo ou compatible avec celui-ci est acceptable ; utiliser le nom ou le logo comme votre marque nécessite une autorisation."
     ]
    ]
   }
  ]
 },
 "ip": {
  "title": "Votre propriété intellectuelle vous appartient",
  "paras": [
   "OpenAlgo a été conçu pour que l'avantage d'un trader n'ait jamais à être cédé. Le cœur est sous AGPL 3.0, mais les outils que vous utilisez pour communiquer avec lui sont permissifs : les SDK sont sous MIT et OpenScript est sous Apache 2.0. Le code que vous écrivez avec ces outils vous appartient.",
   "**La règle est simple : appeler l'API garde votre code séparé ; modifier le cœur crée une version modifiée.** Un programme qui envoie des ordres, lit des cotations ou reçoit des données en flux via l'API REST, le flux WebSocket ou les webhooks d'OpenAlgo est un programme distinct, qui communique à distance. Le code qui est fusionné dans l'arborescence source d'OpenAlgo, qui modifie ses fichiers ou qui est compilé ou chargé comme partie d'OpenAlgo lui-même fait partie d'une version modifiée, et l'AGPL 3.0 s'applique lorsque cette version parvient à d'autres personnes."
  ],
  "head": [
   "Ce que vous créez",
   "Statut"
  ],
  "rows": [
   [
    "Une stratégie Python, Node.js, Go, Rust, Java, .NET, R ou MATLAB qui utilise le SDK OpenAlgo",
    "À vous. Œuvre distincte, sous n'importe quelle licence."
   ],
   [
    "Une étude, une stratégie, un scanner ou un indicateur OpenScript",
    "À vous. OpenScript est un langage sous Apache 2.0 ; les scripts que vous y écrivez sont votre propre œuvre."
   ],
   [
    "Des alertes envoyées à OpenAlgo par webhook depuis une plateforme de graphiques",
    "À vous. Envoyer des données à OpenAlgo ne fait pas de votre code une partie d'OpenAlgo."
   ],
   [
    "Une feuille Excel, un AFL AmiBroker, un EA MetaTrader 5 ou un script NinjaTrader 8 utilisant les connecteurs OpenAlgo",
    "À vous. Les connecteurs sont sous MIT."
   ],
   [
    "Votre propre application, tableau de bord ou bot qui utilise l'API d'OpenAlgo",
    "À vous, y compris en code fermé et payant."
   ],
   [
    "Stratégies Python que vous exécutez via l'hébergement de stratégies intégré d'OpenAlgo, ou que vous testez dans Analyze Mode",
    "Elles vous appartiennent. Exécuter ou tester votre script dans OpenAlgo n'en fait pas une partie d'OpenAlgo."
   ],
   [
    "Workflows personnalisés construits sur les webhooks, le flux WebSocket et les API d'OpenAlgo (par exemple avec des plateformes de graphiques, des scanners ou N8N)",
    "Ils vous appartiennent. Les intégrations externes restent votre propriété ; AGPL 3.0 ne s'applique qu'aux modifications du cœur."
   ],
   [
    "Du code ajouté à la source d'OpenAlgo : nouvelles pages, services modifiés, adaptateurs de courtiers corrigés, changement de marque",
    "Une version modifiée d'OpenAlgo, sous AGPL 3.0 dès lors qu'elle est partagée ou hébergée pour des tiers."
   ],
   [
    "Du code qui importe les modules internes d'OpenAlgo et s'exécute dans le processus OpenAlgo",
    "À considérer comme faisant partie d'une version modifiée (AGPL 3.0). Si vous souhaitez le garder privé, sortez-le du processus et appelez plutôt l'API."
   ]
  ],
  "note": "Lorsque vous redistribuez un SDK lui-même (par exemple en intégrant la bibliothèque Python dans votre programme d'installation), conservez sa mention MIT. Pour les composants sous Apache 2.0, conservez la licence et le fichier NOTICE, et signalez les fichiers que vous avez modifiés. Votre propre code qui les entoure peut porter n'importe quelle licence."
 },
 "mon": {
  "title": "Règles de monétisation",
  "intro": "La documentation d'OpenAlgo décrit comment les développeurs peuvent tirer des revenus d'OpenAlgo tout en respectant l'AGPL 3.0. Ceci est un résumé fidèle ; lisez la [page Monétisation](https://docs.openalgo.in/monetization) complète pour le texte original. La documentation l'exprime ainsi : si vous modifiez le cœur d'OpenAlgo et l'hébergez comme service web où les utilisateurs se connectent et négocient sur votre version modifiée, vous devez partager le code source de cette version avec vos utilisateurs et vous assurer qu'ils peuvent voir les modifications exactes que vous avez apportées.",
  "canTitle": "Moyens de générer des revenus encouragés par la documentation",
  "can": [
   [
    "1. Une base open source conforme à l'AGPL",
    "Développez de nouvelles fonctionnalités et extensions, à condition que les dérivés, et les services qui exposent OpenAlgo sur un réseau, mettent leur code source à la disposition des utilisateurs."
   ],
   [
    "2. Plugins et extensions payants, avec divulgation du code source",
    "Vous pouvez créer et vendre des plugins ou des extensions. S'ils sont utilisés dans le cadre d'un service en réseau tel qu'un SaaS, leur code source doit être accessible aux utilisateurs de ce service. Vous pouvez néanmoins facturer le plugin lui-même, le packaging, l'installation ou un support renforcé."
   ],
   [
    "3. Solutions sur mesure et conseil",
    "Facturez votre expertise pour concevoir des solutions adaptées à des besoins ou stratégies de trading spécifiques. Le code reste ouvert ; ce que vous vendez, c'est votre savoir-faire et votre travail de mise en œuvre."
   ],
   [
    "4. Services hébergés et fonctionnalités premium",
    "Proposez de l'hébergement géré, un support premium ou des intégrations de données distinctes du cœur, sur abonnement, tout en rendant accessible tout code source requis."
   ],
   [
    "5. Support, formation et documentation",
    "Plans de support payants, sessions de formation, webinaires, mentorat individuel et guides premium. Il s'agit de services et non de logiciels : aucune divulgation du code source n'est donc nécessaire."
   ]
  ],
  "avoidTitle": "Ce que la documentation recommande d'éviter",
  "avoid": [
   [
    "1. Modifications ou plugins en code fermé",
    "Ne vendez pas de versions en code fermé du framework, ni de plugins qui gardent des modifications propriétaires en violation de l'AGPL 3.0."
   ],
   [
    "2. Violer la clause réseau",
    "N'exploitez pas de services payants utilisant un OpenAlgo modifié sur un réseau sans publier le code source associé."
   ],
   [
    "3. Ne pas divulguer les dérivés",
    "Ne monétisez pas de dérivés d'OpenAlgo sans en rendre le code source accessible. La documentation demande que les modifications, en particulier celles qui alimentent des services ou plateformes en ligne, soient divulguées selon les mêmes conditions de l'AGPL, et décrit cela comme la mise à disposition publique du code source."
   ]
  ],
  "note": "En bref : vous pouvez facturer presque tout ce qui entoure OpenAlgo (hébergement, support, formation, conseil, intégration, copies), mais vous ne pouvez pas facturer le secret. Le code qui parvient à vos utilisateurs reste ouvert. Pour aller plus loin : [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html)."
 },
 "tm": {
  "title": "Marques et image de marque",
  "paras": [
   "OpenAlgo n'a pas publié de politique de marque distincte. Voici ce que disent les licences elles-mêmes : Apache 2.0 (Section 6) n'accorde expressément aucune autorisation d'utiliser les noms commerciaux, les marques ou les noms de produits, sauf pour décrire l'origine de l'œuvre ; la licence MIT et l'AGPL 3.0 n'accordent pas non plus de droits sur les marques.",
   "L'AGPL 3.0 exige en revanche qu'une version modifiée comporte des mentions bien visibles indiquant qu'elle a été modifiée, avec une date ; un fork ou une version en marque blanche ne doit donc pas se présenter comme l'OpenAlgo d'origine. Dire que votre produit est « basé sur OpenAlgo » ou « fonctionne avec OpenAlgo » est une description exacte. Si vous souhaitez utiliser le nom ou le logo OpenAlgo dans le nom ou la marque de votre propre produit, demandez d'abord l'autorisation en utilisant les coordonnées ci-dessous."
  ]
 },
 "about": {
  "title": "À propos d'OpenAlgo",
  "body": "OpenAlgo est un écosystème de trading complet, conçu de manière ouverte. Il fait partie de l'**Openflare Technologies Ecosystem**, créé par **Rajandran R** et développé et maintenu par **Openflare Technologies**."
 },
 "faq": {
  "title": "Questions fréquentes",
  "items": [
   [
    "OpenAlgo est-il gratuit, y compris pour le trading commercial ?",
    "Oui. Vous pouvez utiliser OpenAlgo pour du trading personnel ou commercial, à n'importe quelle échelle, sans frais. L'AGPL 3.0 n'impose aucune condition au simple fait d'exécuter le logiciel."
   ],
   [
    "Dois-je publier en open source mes stratégies de trading ?",
    "Non. Une stratégie qui communique avec OpenAlgo via son API REST, son flux WebSocket, des webhooks ou un SDK est un programme distinct. L'AGPL 3.0 ne s'y applique pas. Vous pouvez le garder privé."
   ],
   [
    "Puis-je vendre mes stratégies, mes scanners ou mes indicateurs ?",
    "Oui. Ce sont vos propres œuvres, et vous choisissez la licence et le prix. Les licences d'OpenAlgo ne l'interdisent pas. La vente de conseils en investissement, de recherches ou d'algos au public peut faire l'objet d'une réglementation distincte (en Inde, par la SEBI et les bourses) ; vérifiez donc les règles qui s'appliquent à votre situation."
   ],
   [
    "Le code OpenScript que j'écris m'appartient-il ? Puis-je l'utiliser commercialement ?",
    "Oui. OpenScript est sous licence Apache 2.0, et les scripts que vous y écrivez sont votre propre œuvre. Vous pouvez les vendre, les concéder sous licence ou les garder privés. Les conditions de l'Apache 2.0 ne s'appliquent que si vous redistribuez OpenScript lui-même (le langage et ses outils)."
   ],
   [
    "J'utilise uniquement le SDK Python (ou Node.js, Go, Rust, Java, .NET, R ou MATLAB). Ai-je des obligations ?",
    "Pratiquement aucune. Les SDK sont sous licence MIT. Votre programme vous appartient, sous la licence de votre choix. Si vous livrez une copie du SDK lui-même dans votre produit, conservez sa mention de copyright MIT et sa notice d'autorisation."
   ],
   [
    "J'ai modifié le cœur d'OpenAlgo pour mon propre usage. Dois-je publier mes modifications ?",
    "Non. La modification privée pour votre propre usage est autorisée sans rien partager (Section 2). Les obligations ne commencent que lorsqu'une autre personne reçoit une copie ou utilise votre version modifiée via un réseau."
   ],
   [
    "Et si j'apporte des modifications que je ne partage avec personne ?",
    "Dans ce cas, vous n'avez rien à publier. Assurez-vous simplement que c'est bien vrai : si quelqu'un d'autre se connecte à votre serveur modifié, y connecte une application ou en reçoit une copie, les obligations de l'AGPL s'appliquent à son égard."
   ],
   [
    "Mes amis se connectent à mon serveur OpenAlgo modifié. Que dois-je faire ?",
    "En vertu de la Section 13, vous devez leur proposer gratuitement le Code Source Correspondant de votre version modifiée, sous AGPL 3.0. Un lien vers un dépôt auquel ils peuvent accéder, affiché de manière visible dans l'application, est le moyen le plus simple."
   ],
   [
    "Notre prop desk a modifié le cœur pour un usage strictement interne. Devons-nous le publier ?",
    "Non. L'usage interne au sein de votre entreprise ne vous oblige pas à partager vos modifications, comme l'explique [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html). Les obligations d'AGPL 3.0 s'appliquent à la distribution et aux services réseau proposés à des tiers ; la situation change donc dès qu'une personne extérieure à l'entreprise utilise la version modifiée ou en reçoit une copie."
   ],
   [
    "Notre desk donne accès à des sous-traders externes, des traders financés ou des clients. Qu'est-ce qui change ?",
    "Ce sont des utilisateurs extérieurs à votre organisation. Si la version qu'ils utilisent est modifiée, vous devez proposer à chacun d'eux son Code Source Correspondant sous AGPL 3.0. S'il s'agit d'OpenAlgo non modifié, vous n'avez rien de plus à divulguer. Si vous ne savez pas si une personne est considérée comme interne ou externe, traitez-la comme externe."
   ],
   [
    "Notre société peut-elle garder confidentiels ses algorithmes d'exécution ?",
    "Oui, s'ils se trouvent en dehors du cœur : dans vos propres programmes qui appellent l'API d'OpenAlgo ou utilisent les SDK. La logique écrite dans les fichiers sources d'OpenAlgo lui-même fait partie d'une version modifiée sous AGPL 3.0 et doit être partagée avec toute personne extérieure qui utilise cette version."
   ],
   [
    "Nous sommes un courtier. Pouvons-nous héberger OpenAlgo pour nos clients ?",
    "Oui, gratuitement ou contre paiement. Si vous l'exécutez sans modification, conservez les mentions légales et orientez les clients vers le code source d'OpenAlgo. Si vous l'avez modifié (y compris en ajoutant votre propre intégration ou en changeant la marque), vous devez proposer à chaque client le Code Source Correspondant de votre version sous AGPL 3.0."
   ],
   [
    "Pouvons-nous proposer OpenAlgo en marque blanche avec notre propre nom et logo ?",
    "Oui, vous pouvez personnaliser et rebaptiser l'interface pour vos clients. Une version rebaptisée reste une version modifiée du cœur sous AGPL 3.0 : si vous l'hébergez pour des clients ou la distribuez, vous devez publier vos modifications à leur intention sous AGPL 3.0, conserver les mentions de droit d'auteur, de licence et les mentions légales de l'interface, et indiquer qu'elle est modifiée et basée sur OpenAlgo. Les licences ne vous donnent aucun droit d'utiliser le nom ou le logo d'OpenAlgo comme votre marque ; demandez donc d'abord l'autorisation si vous le souhaitez."
   ],
   [
    "Puis-je facturer la configuration, l'installation, le paramétrage d'un VPS ou le support ?",
    "Oui. Ce sont des services, et les règles de monétisation les autorisent expressément. Facturer votre temps n'exige jamais de divulguer du code. Toute modification du cœur que vous remettez à un client est sous AGPL 3.0 pour ce client."
   ],
   [
    "Puis-je créer un SaaS payant au-dessus d'OpenAlgo ?",
    "Oui. Si votre SaaS est un produit distinct qui communique avec OpenAlgo via son API, il peut être à code source fermé. Si votre service exécute une version modifiée d'OpenAlgo avec laquelle les utilisateurs interagissent, vous devez proposer à ces utilisateurs son Code Source Correspondant sous AGPL 3.0. Facturer un abonnement est autorisé dans les deux cas."
   ],
   [
    "Puis-je vendre un plugin payant pour OpenAlgo ?",
    "Oui, vous pouvez le facturer. Si le plugin modifie le cœur ou y est intégré, il est couvert par l'AGPL 3.0 : les personnes qui le reçoivent, ainsi que les utilisateurs de tout service hébergé qui l'exécute, doivent pouvoir en obtenir le code source, et vous ne pouvez pas les empêcher de le partager. S'il s'agit d'un outil distinct qui communique avec l'API, il peut rester fermé."
   ],
   [
    "Puis-je créer un fork d'OpenAlgo ?",
    "Oui. Le fork est une liberté fondamentale de l'AGPL 3.0. Votre fork reste sous AGPL 3.0, conserve les mentions d'origine, signale vos modifications, et son code source doit être remis à toute personne qui le reçoit ou l'utilise via un réseau."
   ],
   [
    "Puis-je vendre des copies d'OpenAlgo ou de ma version modifiée ?",
    "Oui, la Section 4 vous permet de facturer le prix que vous voulez pour les copies. Mais chaque acheteur obtient l'ensemble des droits de l'AGPL 3.0, y compris le code source et le droit de le partager avec d'autres, gratuitement ou contre paiement."
   ],
   [
    "Les applications Mobile et TV suivent-elles les mêmes règles ?",
    "Oui. OpenAlgo Mobile et OpenAlgo TV sont sous AGPL 3.0. L'application Mobile réutilise le code du frontend web d'OpenAlgo ; toute version que vous distribuez, y compris via une boutique d'applications, doit donc rester sous AGPL 3.0 avec son code source disponible. Utiliser les applications officielles avec votre propre serveur OpenAlgo ne crée aucune obligation."
   ],
   [
    "OpenAlgo Desktop est-il différent ?",
    "Non. OpenAlgo Desktop est sous AGPL 3.0 et construit sur OpenAlgo Web. Son utilisation est gratuite ; distribuer une version modifiée exige l'AGPL 3.0 et le code source, exactement comme pour l'application web."
   ],
   [
    "Puis-je intégrer OpenAlgo Charts dans une application à code source fermé ?",
    "Oui. OpenAlgo Charts est sous Apache 2.0, une licence permissive. Conservez la licence et tout fichier NOTICE, signalez les fichiers que vous avez modifiés et n'utilisez pas les marques du projet comme les vôtres. Aucune divulgation du code source n'est nécessaire."
   ],
   [
    "Exécuter OpenAlgo dans Docker ou sur un serveur cloud constitue-t-il une distribution ?",
    "Le faire vous-même, non. Donner l'image à quelqu'un d'autre, ou laisser d'autres personnes utiliser une version modifiée sur ce serveur, oui."
   ],
   [
    "Le fait de connecter OpenAlgo à une plateforme de graphiques, à Excel, AmiBroker, MetaTrader, NinjaTrader, à des clients WebSocket ou à des webhooks personnalisés change-t-il quoi que ce soit ?",
    "Non. Ces connexions envoient des ordres et des données via l'API d'OpenAlgo, son flux WebSocket, ses webhooks ou ses connecteurs MIT. Vos intégrations externes, scripts, AFL, EA et feuilles de calcul restent votre propriété. AGPL 3.0 ne s'applique qu'aux modifications du cœur."
   ],
   [
    "Deux dépôts indiquent MIT dans leur README mais n'ont pas de fichier LICENSE. Puis-je m'y fier ?",
    "OpenAlgo Indicator Skills et VectorBT Backtesting Skills indiquent MIT dans leur README mais n'ont pas encore de fichier LICENSE. Le README correspond à la licence déclarée du projet ; vérifiez si un fichier LICENSE a été ajouté au dépôt, et demandez-nous si vous avez besoin d'une confirmation écrite."
   ],
   [
    "Existe-t-il une licence commerciale pour les entreprises qui ne peuvent pas accepter l'AGPL 3.0 ?",
    "Oui. Comme l'explique [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html), une licence commerciale est disponible pour les entreprises qui doivent garder certaines modifications privées. Ses conditions ne sont pas publiées ; contactez-nous via Discord, GitHub ou l'adresse e-mail ci-dessous."
   ],
   [
    "Que se passe-t-il si je viole l'AGPL par erreur ?",
    "En vertu de la Section 8, votre licence prend fin, mais elle est rétablie si vous mettez fin à la violation. S'il s'agit de la première notification que vous recevez du titulaire des droits d'auteur et que vous corrigez la situation dans les 30 jours suivant cette notification, vos droits sont rétablis de façon définitive. En pratique : remettez le code source aux utilisateurs qui auraient dû le recevoir."
   ],
   [
    "Puis-je utiliser Analyze Mode pour des tests propriétaires ?",
    "Oui. Analyze Mode (l'API Analyzer) vous permet de tester des stratégies sans risque d'exécution, et votre logique reste privée."
   ],
   [
    "OpenAlgo GPT a-t-il une incidence sur la licence ?",
    "Non. OpenAlgo GPT est une ressource communautaire qui aide pour la configuration, l'intégration des courtiers et les stratégies. Il ne modifie aucune condition de licence."
   ],
   [
    "OpenAlgo suit-il mes stratégies ou envoie-t-il mon code quelque part ?",
    "Non. OpenAlgo ne contient aucun traceur de code et rien n'est renvoyé aux serveurs d'OpenAlgo. Tout ce que vous construisez reste sur votre propre machine ou votre propre serveur."
   ],
   [
    "Cette page constitue-t-elle un avis juridique ?",
    "Non. Il s'agit d'un guide destiné à vous aider à comprendre les licences. Les fichiers LICENSE et le texte intégral de l'AGPL 3.0 font foi. Pour une décision commerciale importante, consultez un avocat."
   ]
  ]
 },
 "contact": {
  "title": "Questions de licence et questions commerciales",
  "intro": "Pour toute question sur la licence, l'image de marque ou l'usage commercial d'OpenAlgo :",
  "company": "Société :",
  "email": "E-mail :",
  "discord": "Rejoignez notre communauté"
 },
 "closing": {
  "title": "Code ouvert, avantage privé",
  "body": "Vos stratégies restent les vôtres. Vos services restent propriétaires. L'infrastructure reste ouverte."
 }
}

export default content
