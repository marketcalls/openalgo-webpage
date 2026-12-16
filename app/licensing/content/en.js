// English text of /licensing (the master copy). Other languages mirror this shape.
const content = {
 "meta": {
  "title": "Licensing",
  "subtitle": "What you can and cannot do with OpenAlgo, in plain language",
  "updated": "Last Updated: 16 December 2026",
  "company": "OpenAlgo is part of the Openflare Technologies Ecosystem, created by Rajandran R and developed and maintained by Openflare Technologies."
 },
 "disclaimer": {
  "title": "Guidance, not legal advice",
  "body": "This page explains how the OpenAlgo licences work in everyday situations. It is guidance, not legal advice, and it does not change any licence. The LICENSE file in each repository and the full [GNU AGPL 3.0 text](https://www.gnu.org/licenses/agpl-3.0.html) are what actually apply. If this page and a licence ever disagree, the licence wins. For a decision with real money or legal risk behind it, talk to a lawyer."
 },
 "tocTitle": "On this page",
 "summary": {
  "title": "The short version",
  "items": [
   "**Using OpenAlgo is free, including for commercial trading.** Download it, install it, self-host it and trade with it, for yourself or your firm, with no fee and no obligation to share anything.",
   "**The core apps are AGPL 3.0.** OpenAlgo (web), OpenAlgo Desktop, OpenAlgo Mobile and OpenAlgo TV are licensed under the GNU Affero General Public License 3.0. You may change them, but if you give a changed version to others, or let others use it over a network, you must offer them its source code under AGPL 3.0.",
   "**Your strategies are yours.** Strategies, scanners, indicators, OpenScript scripts and programs built with the OpenAlgo SDKs that talk to OpenAlgo through its REST or WebSocket API are separate works. AGPL 3.0 does not reach them. Keep them private, sell them or license them however you like.",
   "**The SDKs, OpenScript and OpenAlgo Charts are permissive.** The SDKs and connectors are MIT. OpenScript, OpenAlgo Charts and the OpenAlgo CLI are Apache 2.0. They can be used in closed-source and commercial products as long as you keep their licence notices.",
   "**Modifying the core is where the rules bite.** Private changes for your own use, or internal use inside your firm, need nothing. Changes that reach other people, as a copy or as a hosted service, must be shared with those people under AGPL 3.0. A closed-source fork, or a closed plugin built into the core, is not allowed under AGPL 3.0; a business that needs to keep changes private can ask about a commercial licence.",
   "**Making money is allowed.** Selling setup, hosting, support, training, consulting and custom development is fine, and so is charging for copies, as long as the code itself stays AGPL 3.0. See the [monetization rules](https://docs.openalgo.in/monetization)."
  ]
 },
 "why": {
  "title": "Why OpenAlgo uses AGPL 3.0",
  "intro": "Rajandran R, the creator of OpenAlgo, explains the choice in [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html). The reasons, in short:",
  "items": [
   [
    "Protecting community contributions",
    "Broker connectors, performance improvements and risk tools come from developers around the world. AGPL 3.0 keeps those contributions available to everyone instead of locked inside proprietary forks."
   ],
   [
    "Closing the SaaS loophole",
    "The ordinary GPL protects distributed software but lets companies run modified versions as cloud services without sharing their changes. AGPL 3.0 closes that gap: anyone who runs a modified OpenAlgo as a hosted service must release those modifications to its users. This prevents fragmentation and keeps the ecosystem unified."
   ],
   [
    "Fair business models",
    "Brokers and fintech companies can adopt OpenAlgo freely and earn through services. A business that needs to keep proprietary changes private can ask about a commercial licence (see the FAQ). This keeps the project sustainable while encouraging fair innovation."
   ],
   [
    "Transparency in trading",
    "In trading, transparency matters. AGPL 3.0 keeps OpenAlgo vendor-neutral, auditable and accessible, so traders can always see how their orders are handled."
   ],
   [
    "Your infrastructure, your code",
    "OpenAlgo has no code trackers and sends nothing back to OpenAlgo servers. Everything you build stays on your own machine or your own server."
   ]
  ]
 },
 "map": {
  "title": "License map",
  "intro": "OpenAlgo is not one licence. It is an ecosystem of repositories, and each one carries its own LICENSE file. This table groups them by what the licence means for you.",
  "head": [
   "Component",
   "License",
   "What it means for you"
  ],
  "rows": [
   [
    "OpenAlgo (web app), OpenAlgo Desktop, OpenAlgo Mobile, OpenAlgo TV",
    "AGPL 3.0",
    "Strong copyleft with a network clause. Free to use and modify. Copies you give out, and modified versions others use over a network, must come with their source code under AGPL 3.0."
   ],
   [
    "AlgoMirror, OpenQuest, OpenBull",
    "AGPL 3.0",
    "Same rules as the core apps."
   ],
   [
    "OpenScript (the language), OpenAlgo Charts, OpenAlgo CLI, OpenStatz, TickPipe",
    "Apache 2.0",
    "Permissive. Use, modify and ship in closed or commercial products. Keep the licence and any NOTICE file, mark files you changed, and note that it includes an express patent licence and grants no trademark rights."
   ],
   [
    "SDKs and connectors: Python, Node.js, Go, Rust, Java, .NET, R, MATLAB, MetaTrader 5, NinjaTrader 8, Excel, AmiBroker",
    "MIT",
    "Permissive. Use them in any project, open or closed, free or paid. The only condition is to keep the copyright and permission notice in copies of the SDK itself."
   ],
   [
    "Chrome extension, FastScalper, OpenAlgo Heatmap, OpenGreeks, Marginism, TradingAgent",
    "MIT",
    "Permissive, as above."
   ],
   [
    "OpenAlgo Indicator Skills, VectorBT Backtesting Skills, the openalgo.in website",
    "MIT*",
    "*The README says MIT, but the repository has no LICENSE file yet. Treat it as MIT as the README states, and check the repository for an added LICENSE file."
   ],
   [
    "Strategies, scanners, indicators, OpenScript scripts and SDK programs you write",
    "Your choice",
    "Your own work. AGPL 3.0 does not apply to code that only talks to OpenAlgo through its API."
   ]
  ],
  "repoTitle": "Every repository, as its LICENSE file states",
  "repoIntro": "Checked against each repository on GitHub on 16 December 2026.",
  "repoHead": [
   "Repository",
   "License",
   "LICENSE file"
  ],
  "noFile": "None yet (README says MIT)",
  "note": "OpenAlgo Charts (Apache 2.0) is also used inside the AGPL 3.0 core apps. That is allowed: Apache 2.0 code can be combined into an AGPL 3.0 program, and the charts library stays Apache 2.0 when you use it on its own."
 },
 "agpl": {
  "title": "What AGPL 3.0 means for the core apps",
  "intro": "The GNU Affero General Public License 3.0 is a free-software licence. It gives everyone the freedom to use, study, change and share the software, and it makes sure those freedoms travel with every copy and every hosted version. Here is what each part means in practice. Section numbers refer to the [AGPL 3.0 text](https://www.gnu.org/licenses/agpl-3.0.html).",
  "items": [
   [
    "Using and running (Section 2)",
    "You may run OpenAlgo for any purpose, personal or commercial, without paying and without asking. Running the software never obliges you to publish anything."
   ],
   [
    "Self-hosting",
    "You may install it on your own computer, a VPS, a cloud server or your firm's servers. Hosting it for your own use is just running it."
   ],
   [
    "Private modification (Section 2)",
    "You may change the source code for your own use, or your organisation's internal use, and keep the changes to yourself. Obligations start only when the modified version reaches someone else."
   ],
   [
    "The network clause (Section 13)",
    "If you modify OpenAlgo and other people use your modified version remotely over a network (they log in to it in a browser, connect the mobile or TV app to it, or call its API), you must prominently offer those users the Corresponding Source of your version, at no charge, under AGPL 3.0. This is what separates AGPL from the ordinary GPL: hosting counts, not only handing out copies."
   ],
   [
    "Distribution (Sections 4 to 6)",
    "If you give someone a copy (an installer, a Docker image, an APK, a zip, a fork), you must license it to them under AGPL 3.0 and give them the Corresponding Source: everything needed to build, install and run that version. You may charge any price for copies, and for support or a warranty (Section 4)."
   ],
   [
    "Keep the notices (Sections 4, 5 and 7)",
    "Keep the copyright notices, the licence text and the no-warranty statements. A modified version must carry prominent notices saying you changed it, with a relevant date (Section 5(a)), and any interactive user interface must keep showing the appropriate legal notices (Section 5(d))."
   ],
   [
    "No extra restrictions (Section 10)",
    "You cannot add terms that take away the rights the AGPL gives recipients, such as a ban on sharing, modifying or reverse-engineering their copy."
   ],
   [
    "Your own programs stay separate (Section 5)",
    "Separate, independent programs that are not extensions of OpenAlgo and are not combined with it into a larger program are not covered, even when they sit on the same server or the same storage medium. A strategy that calls the OpenAlgo API is a separate program."
   ],
   [
    "Patents (Section 11)",
    "Contributors grant a patent licence for their contributions, and you may not use patent claims to attack other users of the software."
   ],
   [
    "Losing and regaining the licence (Section 8)",
    "If you break the licence, your rights end. They come back if you stop the violation, and permanently if it is your first notice from the copyright holder and you fix it within 30 days of that notice."
   ],
   [
    "No warranty (Sections 15 and 16)",
    "OpenAlgo comes as is, with no warranty. The authors are not liable for losses, including trading losses. You are responsible for your orders, your broker connection and your compliance with exchange and regulatory rules."
   ]
  ]
 },
 "aud": {
  "title": "Who can do what",
  "intro": "The same AGPL 3.0 rules apply to everyone. What changes from one audience to the next is how often the code reaches other people. Each table lists common situations, whether they are allowed and what you must do.",
  "head": [
   "Situation",
   "Allowed?",
   "What you must do"
  ],
  "verdict": {
   "yes": "Yes",
   "cond": "Yes, with conditions",
   "no": "No",
   "ask": "Ask first"
  },
  "groups": [
   {
    "id": "individual-traders",
    "title": "Individual traders",
    "intro": "You run OpenAlgo for your own trading, on your own machine or a server you control.",
    "rows": [
     [
      "Download, install and use OpenAlgo Web, Desktop, Mobile or TV for your own trading",
      "yes",
      "Nothing. It is free, and running it creates no obligation."
     ],
     [
      "Self-host it on your PC, a VPS or a cloud server for yourself",
      "yes",
      "Nothing."
     ],
     [
      "Modify the core privately for your own use",
      "yes",
      "Nothing, as long as only you use the modified version. You may keep the changes private."
     ],
     [
      "Write strategies, scanners, indicators, OpenScript scripts or SDK code",
      "yes",
      "Nothing. They are yours, under any licence you choose."
     ],
     [
      "Test strategies in Analyze Mode (the API Analyzer) before going live",
      "yes",
      "Nothing. Testing creates no obligation, and your logic stays private."
     ],
     [
      "Sell or rent your strategies, signals or indicators that connect over the API",
      "yes",
      "Nothing under the OpenAlgo licences. Selling trading advice, research or algorithms can be regulated separately (in India, by SEBI and the exchanges); that is your responsibility."
     ],
     [
      "Let friends, family or others log in to your modified OpenAlgo over a network",
      "cond",
      "Offer those users the full source code of your modified version under AGPL 3.0 (Section 13), for example with a link to a public or private repository they can access."
     ],
     [
      "Give someone a copy of your modified OpenAlgo (fork, installer, zip, APK)",
      "cond",
      "License it under AGPL 3.0, include or offer the Corresponding Source, keep the notices and mark your changes."
     ],
     [
      "Sell a closed-source modified version, or a closed plugin built into the core",
      "no",
      "Not allowed under AGPL 3.0. Modified versions you share or host for others must be AGPL 3.0 with source."
     ],
     [
      "Remove copyright, licence or credit notices",
      "no",
      "Not allowed."
     ]
    ]
   },
   {
    "id": "prop-desks",
    "title": "Prop traders and prop trading desks",
    "intro": "The key question for a desk is who uses the software: your own people inside the firm, or outside users such as clients, investors, external sub-traders or anyone outside the organisation.",
    "rows": [
     [
      "Run unmodified OpenAlgo on desk servers for your own traders",
      "yes",
      "Nothing."
     ],
     [
      "Modify the core for internal use by your own traders and staff",
      "yes",
      "Nothing to release. Internal use within your firm does not require you to share modifications; AGPL 3.0 obligations apply when you distribute it or offer it as a network service to people outside the firm."
     ],
     [
      "Keep proprietary strategies, risk models and execution logic in programs that talk to OpenAlgo over the API or SDKs",
      "yes",
      "Nothing. They stay confidential and remain your firm's IP."
     ],
     [
      "Put strategy or risk logic directly inside the core source files",
      "cond",
      "Fine for internal use, but that code is now part of a modified AGPL 3.0 version. If outside users ever get access to it or a copy of it, they get that code too. Keep secret logic outside the core and call the API instead."
     ],
     [
      "Give outside traders, clients or investors access to your modified OpenAlgo over a network",
      "cond",
      "Offer every one of those users the Corresponding Source of your modified version under AGPL 3.0 (Section 13)."
     ],
     [
      "Give outside users access to unmodified OpenAlgo",
      "yes",
      "No source obligation beyond pointing to OpenAlgo's own source, because nothing was modified. Keep the licence notices visible."
     ],
     [
      "Install a modified build on outside traders' machines",
      "cond",
      "That is distribution: AGPL 3.0 licence, Corresponding Source and notices for every recipient."
     ],
     [
      "Charge outside traders for a platform built on a modified core while keeping the changes closed",
      "no",
      "Not allowed under AGPL 3.0. A firm that needs to keep changes private can ask about a commercial licence."
     ]
    ]
   },
   {
    "id": "brokers",
    "title": "Brokers",
    "intro": "Brokers usually want to offer OpenAlgo to clients, integrate it with their APIs or ship it under their own brand. All of that is possible, as long as the code that reaches clients stays open.",
    "rows": [
     [
      "Recommend OpenAlgo to clients, or contribute a broker integration upstream",
      "yes",
      "Nothing. Upstream contributions are welcome through GitHub."
     ],
     [
      "Connect your broker APIs so traders can run their strategies through OpenAlgo on your platform",
      "yes",
      "Nothing. Integration through OpenAlgo's API layer creates no obligation for your own systems."
     ],
     [
      "Deploy OpenAlgo internally for execution, risk monitoring or compliance",
      "yes",
      "Nothing to release while it stays inside your organisation, even if you modified it."
     ],
     [
      "Offer algo trading capabilities to clients as a value-added service",
      "cond",
      "Allowed, free or paid. If the version clients use is modified, offer them its Corresponding Source under AGPL 3.0."
     ],
     [
      "Write or modify a broker integration inside the core",
      "cond",
      "Allowed. It is a modified version of the core: if you distribute it or run it as a service for clients, AGPL 3.0 applies and the source must be available to them."
     ],
     [
      "Host OpenAlgo for clients as a managed service, free or paid",
      "cond",
      "Allowed, and you may charge for hosting. If your hosted version is modified, offer every client the Corresponding Source (Section 13)."
     ],
     [
      "White-label OpenAlgo under your own brand",
      "cond",
      "Allowed: you may customize and rebrand the interface. A rebranded build is still a modified version of the AGPL 3.0 core, so if you host it for clients or distribute it, offer them the full source of your version under AGPL 3.0; keep the copyright and licence notices and the legal notices in the interface, and state that it is based on OpenAlgo and modified. The licence grants no right to use the OpenAlgo name or logo for your product."
     ],
     [
      "Bundle OpenAlgo with your own trading app or distribute it to clients",
      "cond",
      "OpenAlgo's part must ship under AGPL 3.0 with source. Your own app can stay proprietary if it is a separate program that talks to OpenAlgo over the API, not code merged into it."
     ],
     [
      "Embed OpenAlgo Charts (Apache 2.0) or the SDKs (MIT) in proprietary broker apps",
      "yes",
      "Keep their licence notices (and the Apache NOTICE file, if any). No source disclosure needed."
     ],
     [
      "Offer clients a closed-source fork of OpenAlgo",
      "no",
      "Not allowed under AGPL 3.0. You cannot close off OpenAlgo as a proprietary product; if you need to keep changes private, ask about a commercial licence."
     ],
     [
      "Make clients agree not to share, modify or inspect the AGPL code",
      "no",
      "Not allowed (Section 10)."
     ]
    ]
   },
   {
    "id": "fintech",
    "title": "Fintech companies, vendors and SaaS builders",
    "intro": "Software companies build products on or around OpenAlgo. The line that matters is whether your product modifies OpenAlgo or sits next to it.",
    "rows": [
     [
      "Run a paid hosting service for unmodified OpenAlgo",
      "yes",
      "Allowed; the monetization rules list managed hosting as a way to earn. Keep the notices and point users to the source."
     ],
     [
      "Run a SaaS on a modified OpenAlgo",
      "cond",
      "Offer all users of the service the Corresponding Source of your modified version under AGPL 3.0 (Section 13)."
     ],
     [
      "Build a separate product (analytics, signals, dashboards, risk tools) that talks to OpenAlgo over REST or WebSocket",
      "yes",
      "Nothing. It is a separate work under any licence you choose, including closed source."
     ],
     [
      "Sell plugins or extensions",
      "cond",
      "You may charge for them. A plugin that modifies or is built into the core is covered by AGPL 3.0: buyers, and users of any hosted service running it, must be able to get its source."
     ],
     [
      "Charge for setup, installation, consulting, custom development, training or support",
      "yes",
      "Allowed. Custom code that modifies the core is AGPL 3.0 for the client who receives it."
     ],
     [
      "Sell a proprietary, closed-source version of OpenAlgo or a closed plugin built into it",
      "no",
      "Not allowed under AGPL 3.0. A business that needs proprietary changes can ask about a commercial licence."
     ],
     [
      "Use the OpenAlgo name or logo as your product's name or brand",
      "ask",
      "None of the licences grant trademark rights. Describing your product as based on or compatible with OpenAlgo is fine; using the name or logo as your brand needs permission."
     ]
    ]
   }
  ]
 },
 "ip": {
  "title": "Your IP stays yours",
  "paras": [
   "OpenAlgo was designed so that a trader's edge never has to be given away. The core is AGPL 3.0, but the tools you use to talk to it are permissive: the SDKs are MIT, and OpenScript is Apache 2.0. Code you write with them belongs to you.",
   "**The line is simple: calling the API keeps your code separate; changing the core makes a modified version.** A program that sends orders, reads quotes or streams data through OpenAlgo's REST API, WebSocket feed or webhooks is a separate program, communicating at arm's length. Code that is merged into the OpenAlgo source tree, edits its files or is compiled or loaded as part of OpenAlgo itself is part of a modified version, and AGPL 3.0 applies when that version reaches other people."
  ],
  "head": [
   "What you build",
   "Status"
  ],
  "rows": [
   [
    "A Python, Node.js, Go, Rust, Java, .NET, R or MATLAB strategy that uses the OpenAlgo SDK",
    "Yours. Separate work, any licence."
   ],
   [
    "An OpenScript study, strategy, scanner or indicator",
    "Yours. OpenScript is an Apache 2.0 language; scripts you write in it are your own work."
   ],
   [
    "Alerts sent into OpenAlgo by webhook from a charting platform",
    "Yours. Sending data to OpenAlgo does not make your code part of it."
   ],
   [
    "An Excel sheet, AmiBroker AFL, MetaTrader 5 EA or NinjaTrader 8 script using the OpenAlgo connectors",
    "Yours. The connectors are MIT."
   ],
   [
    "Your own app, dashboard or bot that uses OpenAlgo's API",
    "Yours, including closed source and paid."
   ],
   [
    "Python strategies you run through OpenAlgo's built-in strategy hosting, or test in Analyze Mode",
    "Yours. Running or testing your script in OpenAlgo does not make it part of OpenAlgo."
   ],
   [
    "Custom workflows built on OpenAlgo's webhooks, WebSocket feed and APIs (for example with charting platforms, scanners or N8N)",
    "Yours. External integrations remain your property; AGPL 3.0 applies only to modifications of the core."
   ],
   [
    "Code added to OpenAlgo's source: new pages, changed services, patched broker adapters, rebranding",
    "A modified version of OpenAlgo, under AGPL 3.0 once it is shared or hosted for others."
   ],
   [
    "Code that imports OpenAlgo's internal modules and runs inside the OpenAlgo process",
    "Treat it as part of a modified version (AGPL 3.0). If you want it kept private, move it out and call the API instead."
   ]
  ],
  "note": "When you redistribute an SDK itself (for example, bundling the Python library in your installer), keep its MIT notice. With Apache 2.0 components, keep the licence and NOTICE file and mark files you changed. Your own code around them can carry any licence."
 },
 "mon": {
  "title": "Monetization rules",
  "intro": "The OpenAlgo documentation sets out how developers can earn from OpenAlgo while respecting AGPL 3.0. This is a faithful summary; read the full [Monetization page](https://docs.openalgo.in/monetization) for the original wording. The docs put it this way: if you modify OpenAlgo's core and host it as a web service where users log in and trade on your modified version, you must share the source code of that version with your users and make sure they can see the exact changes you made.",
  "canTitle": "Ways to earn that the docs encourage",
  "can": [
   [
    "1. An open-source foundation with AGPL compliance",
    "Build new features and extensions, as long as derivatives, and services that expose OpenAlgo over a network, make their source code available to users."
   ],
   [
    "2. Paid plugins and extensions, with source disclosure",
    "You may create and sell plugins or extensions. If they are used as part of a networked service such as SaaS, their source must be available to the users of that service. You can still charge for the plugin itself, packaging, installation or enhanced support."
   ],
   [
    "3. Custom solutions and consulting",
    "Charge for your expertise in building tailored solutions for specific trading needs or strategies. The code stays open; your knowledge and implementation work is what you sell."
   ],
   [
    "4. Hosted services and premium features",
    "Offer managed hosting, premium support or data integrations that are separate from the core, on a subscription basis, while making any required source code available."
   ],
   [
    "5. Support, training and documentation",
    "Paid support plans, training sessions, webinars, one-on-one mentoring and premium guides. These are services, not software, so they need no source disclosure."
   ]
  ],
  "avoidTitle": "What the docs say to avoid",
  "avoid": [
   [
    "1. Closed-source modifications or plugins",
    "Do not sell closed-source versions of the framework, or plugins that keep modifications proprietary in breach of AGPL 3.0."
   ],
   [
    "2. Violating the network clause",
    "Do not run paid services that use a modified OpenAlgo over a network without releasing the associated source code."
   ],
   [
    "3. Not disclosing derivatives",
    "Do not monetize derivatives of OpenAlgo without making their source code available. The docs ask that modifications, especially those powering online services or platforms, be disclosed under the same AGPL terms, and describe this as making the source publicly available."
   ]
  ],
  "note": "In short: you can charge for almost anything around OpenAlgo (hosting, support, training, consulting, integration, copies), but you cannot charge for secrecy. The code that reaches your users stays open. Further reading: [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html)."
 },
 "tm": {
  "title": "Trademarks and branding",
  "paras": [
   "OpenAlgo has not published a separate trademark policy. What the licences themselves say is this: Apache 2.0 (Section 6) expressly grants no permission to use trade names, trademarks or product names, except to describe where the work came from; the MIT licence and AGPL 3.0 do not grant trademark rights either.",
   "AGPL 3.0 does require a modified version to carry prominent notices that it was modified, with a date, so a fork or white-label build should not present itself as the original OpenAlgo. Saying your product is \"based on OpenAlgo\" or \"works with OpenAlgo\" is accurate description. If you want to use the OpenAlgo name or logo as part of your own product name or brand, ask first using the contact details below."
  ]
 },
 "about": {
  "title": "About OpenAlgo",
  "body": "OpenAlgo is a complete trading ecosystem, built in the open. It is part of the **Openflare Technologies Ecosystem**, created by **Rajandran R** and developed and maintained by **Openflare Technologies**."
 },
 "faq": {
  "title": "Frequently asked questions",
  "items": [
   [
    "Is OpenAlgo free to use, including for commercial trading?",
    "Yes. You can use OpenAlgo for personal or commercial trading, at any scale, with no fee. AGPL 3.0 places no conditions on simply running the software."
   ],
   [
    "Do I have to open source my trading strategies?",
    "No. A strategy that talks to OpenAlgo through its REST API, WebSocket feed, webhooks or an SDK is a separate program. AGPL 3.0 does not apply to it. Keep it private."
   ],
   [
    "Can I sell my strategies, scanners or indicators?",
    "Yes. They are your work, and you choose the licence and the price. The OpenAlgo licences do not restrict this. Selling investment advice, research or algos to the public can be regulated separately (in India, by SEBI and the exchanges), so check the rules that apply to you."
   ],
   [
    "Is the OpenScript code I write mine? Can I use it commercially?",
    "Yes. OpenScript is licensed under Apache 2.0, and scripts you write in it are your own work. You can sell them, license them or keep them private. Apache 2.0 conditions only apply if you redistribute OpenScript itself (the language and its tools)."
   ],
   [
    "I only use the Python SDK (or Node.js, Go, Rust, Java, .NET, R or MATLAB). Do I have any obligations?",
    "Practically none. The SDKs are MIT. Your program is yours, under any licence. If you ship a copy of the SDK itself inside your product, keep its MIT copyright and permission notice."
   ],
   [
    "I modified the OpenAlgo core for myself. Do I have to publish my changes?",
    "No. Private modification for your own use is allowed without sharing anything (Section 2). Obligations start only when someone else gets a copy or uses your modified version over a network."
   ],
   [
    "What if I make changes I never share with anyone?",
    "Then you have nothing to publish. Just make sure that is really true: if anyone else logs in to your modified server, connects an app to it or gets a copy, the AGPL obligations apply to them."
   ],
   [
    "My friends log in to my modified OpenAlgo server. What must I do?",
    "Under Section 13 you must offer them the Corresponding Source of your modified version, free, under AGPL 3.0. A link to a repository they can access, shown prominently in the app, is the simplest way."
   ],
   [
    "Our prop desk modified the core for internal use only. Do we have to release it?",
    "No. Internal use within your firm does not require you to share modifications, as explained in [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html). AGPL 3.0 obligations apply to distribution and to network services offered to others, so the picture changes as soon as anyone outside the firm uses the modified version or receives a copy."
   ],
   [
    "Our desk gives external sub-traders, funded traders or clients access. What changes?",
    "They are users outside your organisation. If the version they use is modified, you must offer each of them its Corresponding Source under AGPL 3.0. If it is unmodified OpenAlgo, there is nothing extra to disclose. If you are unsure whether someone counts as inside or outside, treat them as outside."
   ],
   [
    "Can our firm keep its execution algorithms confidential?",
    "Yes, if they live outside the core: in your own programs that call OpenAlgo's API or use the SDKs. Logic written into OpenAlgo's own source files becomes part of a modified AGPL 3.0 version and must be shared with anyone outside who uses that version."
   ],
   [
    "We are a broker. Can we host OpenAlgo for our clients?",
    "Yes, free or paid. If you run it unmodified, keep the notices and point clients to the OpenAlgo source. If you modified it (including adding your own integration or rebranding), you must offer every client the Corresponding Source of your version under AGPL 3.0."
   ],
   [
    "Can we white-label OpenAlgo with our own name and logo?",
    "Yes, you can customize and rebrand the interface for your clients. A rebranded build is still a modified version of the AGPL 3.0 core: if you host it for clients or distribute it, you must release your modifications to them under AGPL 3.0, keep the copyright, licence and interface legal notices, and say it is modified and based on OpenAlgo. The licences give you no right to use the OpenAlgo name or logo as your brand, so ask first if you want to."
   ],
   [
    "Can I charge for setup, installation, VPS configuration or support?",
    "Yes. These are services, and the monetization rules explicitly allow them. Charging for your time never requires disclosing code. Any core changes you hand to a client are AGPL 3.0 for that client."
   ],
   [
    "Can I build a paid SaaS on top of OpenAlgo?",
    "Yes. If your SaaS is a separate product that talks to OpenAlgo over its API, it can be closed source. If your service runs a modified OpenAlgo that users interact with, you must offer those users its Corresponding Source under AGPL 3.0. Charging a subscription is allowed either way."
   ],
   [
    "Can I sell a paid plugin for OpenAlgo?",
    "Yes, you can charge for it. If the plugin modifies the core or is built into it, it is covered by AGPL 3.0: the people who receive it, and users of any hosted service running it, must be able to get its source, and you cannot stop them from sharing it. If it is a separate tool that talks to the API, it can be closed."
   ],
   [
    "Can I fork OpenAlgo?",
    "Yes. Forking is a basic freedom under AGPL 3.0. Your fork stays AGPL 3.0, keeps the original notices, marks your changes, and its source must go to anyone who receives it or uses it over a network."
   ],
   [
    "Can I sell copies of OpenAlgo or of my modified version?",
    "Yes, Section 4 lets you charge any price for copies. But each buyer gets the full AGPL 3.0 rights, including the source code and the right to share it with others, free or paid."
   ],
   [
    "Do the Mobile and TV apps follow the same rules?",
    "Yes. OpenAlgo Mobile and OpenAlgo TV are AGPL 3.0. The Mobile app reuses OpenAlgo's web frontend code, so any build you distribute, including through an app store, must stay AGPL 3.0 with its source available. Using the official apps with your own OpenAlgo server creates no obligation."
   ],
   [
    "Is OpenAlgo Desktop different?",
    "No. OpenAlgo Desktop is AGPL 3.0 and built on OpenAlgo web. Using it is free; distributing a modified build needs AGPL 3.0 and source, just like the web app."
   ],
   [
    "Can I embed OpenAlgo Charts in a closed-source app?",
    "Yes. OpenAlgo Charts is Apache 2.0, a permissive licence. Keep the licence and any NOTICE file, mark files you changed and do not use the project's trademarks as your own. No source disclosure is needed."
   ],
   [
    "Does running OpenAlgo in Docker or on a cloud server count as distribution?",
    "Running it yourself does not. Giving someone else the image, or letting other people use a modified version on that server, does."
   ],
   [
    "Does connecting OpenAlgo to a charting platform, Excel, AmiBroker, MetaTrader, NinjaTrader, WebSocket clients or custom webhooks change anything?",
    "No. Those connections send orders and data through OpenAlgo's API, WebSocket feed, webhooks or MIT connectors. Your external integrations, scripts, AFLs, EAs and sheets remain your property. AGPL 3.0 applies only to modifications of the core."
   ],
   [
    "Two repositories say MIT in their README but have no LICENSE file. Can I rely on that?",
    "OpenAlgo Indicator Skills and VectorBT Backtesting Skills state MIT in their README but have no LICENSE file yet. The README is the project's stated licence; check the repository for an added LICENSE file, and ask if you need written confirmation."
   ],
   [
    "Is there a commercial licence for companies that cannot accept AGPL 3.0?",
    "Yes. As explained in [Why OpenAlgo is Licensed Under AGPL-3.0 (and What It Means for Brokers and Traders)](https://www.marketcalls.in/openalgo/why-openalgo-is-licensed-under-agpl-3-0-and-what-it-means-for-brokers-and-traders.html), commercial licensing is available for businesses that need to keep certain modifications private. Its terms are not published; contact us through Discord, GitHub or the email address below."
   ],
   [
    "What happens if I break the AGPL by mistake?",
    "Under Section 8 your licence ends, but it comes back if you stop the violation. If it is the first notice you have received from the copyright holder and you fix it within 30 days of that notice, your rights are restored permanently. In practice: release the source to the users who should have had it."
   ],
   [
    "Can I use Analyze Mode for proprietary testing?",
    "Yes. Analyze Mode (the API Analyzer) lets you test strategies without execution risk, and your logic stays private."
   ],
   [
    "Does OpenAlgo GPT affect licensing?",
    "No. OpenAlgo GPT is a community resource that helps with setup, broker integration and strategies. It does not change any licensing terms."
   ],
   [
    "Does OpenAlgo track my strategies or send my code anywhere?",
    "No. There are no code trackers inside OpenAlgo, and nothing is sent back to OpenAlgo servers. Everything you build stays on your own machine or your own server."
   ],
   [
    "Is this page legal advice?",
    "No. It is guidance to help you understand the licences. The LICENSE files and the full AGPL 3.0 text are authoritative. For an important commercial decision, consult a lawyer."
   ]
  ]
 },
 "contact": {
  "title": "Licensing and commercial questions",
  "intro": "For questions about licensing, branding or commercial use of OpenAlgo:",
  "company": "Company:",
  "email": "Email:",
  "discord": "Join our community"
 },
 "closing": {
  "title": "Open code, private edge",
  "body": "Your strategies remain yours. Your services remain proprietary. The infrastructure stays open."
 }
}

export default content
