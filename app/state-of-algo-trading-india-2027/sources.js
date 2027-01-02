// Sources for the State of Algo Trading in India 2027 report, from sources.md.
// URLs and Markdown links inside each item are turned into links when the page renders.
const sources = [
  {
    "title": "Baseline & OpenAlgo Primary Sources",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 1,
            "text": "OpenAlgo Oct 2026 Report (baseline): https://blog.openalgo.in/state-of-algo-trading-in-india-2026-rules-platforms-costs-91fcc19a0d20"
          },
          {
            "n": 2,
            "text": "OpenAlgo Documentation & MCP Docs: https://docs.openalgo.in and https://docs.openalgo.in/mcp"
          },
          {
            "n": 3,
            "text": "OpenAlgo v3.0.0.0 Release Notes (1 Jan 2027): https://github.com/marketcalls/openalgo/releases"
          },
          {
            "n": 4,
            "text": "OpenAlgo CLI & GitHub Organization: https://github.com/marketcalls and https://github.com/marketcalls/openalgo-cli"
          },
          {
            "n": 5,
            "text": "Live PyPI 30-Day Download Statistics (fetched 2 Jan 2027): https://pypistats.org/api/packages/kiteconnect/recent (plus smartapi-python, fyers-apiv3, openalgo, upstox-python-sdk, dhanhq, growwapi, breeze-connect, delta-rest-client, py5paisa)"
          }
        ]
      }
    ]
  },
  {
    "title": "SEBI Regulation, NSE Vendors & Retail Market Data",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 6,
            "text": "SEBI Retail Algo Circular (4 Feb 2025, SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013): https://www.sebi.gov.in/sebi_data/attachdocs/feb-2025/1738665456458.pdf"
          },
          {
            "n": 7,
            "text": "SEBI Retail F&O Study (Sep 2024): https://www.sebi.gov.in/sebi_data/attachdocs/sep-2024/1727085659479.pdf"
          },
          {
            "n": 8,
            "text": "SEBI Retail F&O Study (Jul 2025): https://www.sebi.gov.in/sebi_data/attachdocs/jul-2025/1751900271726.pdf"
          },
          {
            "n": 9,
            "text": "SEBI Retail F&O Study (Aug 2026): https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233506209.pdf"
          },
          {
            "n": 10,
            "text": "SEBI Individual Trader Behaviour Study (Aug 2026; not the source of the 15% algo figure, which is in the Profitability study, item 9): https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233601328.pdf"
          },
          {
            "n": 11,
            "text": "NSE Empanelled Algo Providers (updated 1 Jan 2027) & Circular NSE/INVG/78313 (31 Dec 2026): NSE India Exchange Archives. Rechecked 2 Jan 2027: https://www.nseindia.in/static/trade/empanelled-algo-providers-exchange ; spreadsheet https://nsearchives.nseindia.in/web/mediaattachment/2026-12/ap_vendors__20261231202918.xlsx ; revocation circular https://nsearchives.nseindia.com/content/circulars/INVG78313.pdf"
          },
          {
            "n": 12,
            "text": "NSE Registered Client Accounts & 14 Cr Unique Investors (Dec 2026): https://www.nseindia.in/registered-client-accounts and https://economictimes.indiatimes.com/markets/stocks/news/nse-investor-base-crosses-14-crore-adds-1-crore-in-8-months-registered-accounts-top-28-crore/articleshow/136872411.cms"
          },
          {
            "n": 13,
            "text": "CDSL 20 Crore Demat Accounts (23 Dec 2026) & NSDL Statistics: https://krore.in/blog/cdsl-20-crore-demat-accounts and https://nsdl.com/about-us/statistics"
          },
          {
            "n": 14,
            "text": "NSE Active Retail Clients (Dec 2020 to Nov 2026): https://exchanges.broker/digest/Dec-2020 , https://www.wrightresearch.in/blog/top-10-stock-brokers-in-india-with-highest-customers/ , https://www.thehindubusinessline.com/markets/stock-markets/nse-active-clients-fall-7-in-fy26-zerodha-angel-one-upstox-drive-bulk-of-decline/article70863949.ece"
          }
        ]
      }
    ]
  },
  {
    "title": "Stock Broker APIs & Official Broker MCPs",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 15,
            "text": "Zerodha Kite Connect & Official Kite MCP: https://zerodha.com/products/api/ and https://mcp.kite.trade/reference/faq/"
          },
          {
            "n": 16,
            "text": "Upstox Trading API, Rate Limits & Official MCP: https://upstox.com/trading-api/ , https://upstox.com/developer/api-documentation/rate-limiting/ , https://upstox.com/developer/api-documentation/mcp-integration/"
          },
          {
            "n": 17,
            "text": "Angel One SmartAPI & Rate Limits: https://smartapi.angelone.in/new/apps and https://smartapi.angelone.in/docs/RateLimit"
          },
          {
            "n": 18,
            "text": "DhanHQ APIs & Official Dhan MCP: https://www.dhanhq.co/trading-apis/ , https://docs.dhanhq.co/docs-export.md , https://docs.dhanhq.co/mcp/overview/what-is-mcp"
          },
          {
            "n": 19,
            "text": "FYERS API Plans/Limits & Official MCP: https://fyers.in/api-docs/v3/getting-started/plans-and-limits/ and https://fyers.in/mcp"
          },
          {
            "n": 20,
            "text": "Groww Trading API & MCP Engineering Deep-Dive: https://groww.in/pricing/futures-and-options , https://groww.in/trade-api/docs/curl , https://daily.dev/posts/building-groww-mcp-a-technical-deep-dive-into-ai-powered-portfolio-intelligence-two6t6uza"
          },
          {
            "n": 21,
            "text": "ICICI Breeze API: https://www.icicidirect.com/futures-and-options/api/breeze and https://api.icicidirect.com/breezeapi/documents/index.html"
          },
          {
            "n": 22,
            "text": "Kotak Neo API & Official MCP: https://github.com/Kotak-Neo/kotak-neo-python and https://www.kotakneo.com/platform/kotak-neo-mcp/"
          },
          {
            "n": 23,
            "text": "5paisa Xstream API & Official MCP: https://xstream.5paisa.com/ and https://school.5paisa.com/technology/mcp-ai-trading-assistant"
          },
          {
            "n": 24,
            "text": "Shoonya API & Rate Limits: https://www.shoonya.com/api-documentation/rate-limits"
          }
        ]
      }
    ]
  },
  {
    "title": "Stock No-Code Platforms, Bridges & Disclosed Revenues",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 25,
            "text": "Zerodha Streak Shutdown (10 Dec 2026): https://www.streak.tech/notice (notice dated 19 Nov 2026) and https://www.marketcalls.in/fintech/zerodha-streak-shutdown.html"
          },
          {
            "n": 26,
            "text": "Tradetron Pricing & Overview: https://tradetron.tech/pricing and https://tradetron.tech/at-a-glance"
          },
          {
            "n": 27,
            "text": "AlgoTest Pricing & Signals AI: https://algotest.in/pricing and https://docs.algotest.in/Signals-AI/Pricing/"
          },
          {
            "n": 28,
            "text": "Quantiply Pricing: https://quantiply.tech/pricing/"
          },
          {
            "n": 29,
            "text": "uTrade Algos Pricing: https://www.utradealgos.com/pricing"
          },
          {
            "n": 30,
            "text": "QuantMan Plans: https://www.quantman.trade/plans and https://www.quantman.trade/faq/plans-and-billing/"
          },
          {
            "n": 31,
            "text": "Stoxxo & AlgoBulls: https://algobaba.com/ and https://algobulls.com/pricing"
          },
          {
            "n": 32,
            "text": "TradingView Pricing: https://in.tradingview.com/pricing/"
          },
          {
            "n": 33,
            "text": "Disclosed FY25/FY26 Platform & Broker Revenues: Inc42 (AlgoTest, uTrade, AlgoBulls, Zerodha), Tracxn (Quantiply), TheCompanyCheck (QuantMan), Groww FY26 Annual Report, Angel One Investor Presentation, Entrackr (Upstox, Dhan), Moneycontrol (Zerodha, Dhan)."
          }
        ]
      }
    ]
  },
  {
    "title": "Indian Crypto Platforms, FIU-IND & Tax",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 34,
            "text": "Lok Sabha FIU-IND Registered VDA List (9 Mar 2026, 54 platforms): https://sansad.in/getFile/lsapps/loksabhaquestions/annex/187/AU5805_lMTYNK.pdf"
          },
          {
            "n": 35,
            "text": "Standing Committee on Finance VDA Report (Dec 2026; 3.93 cr KYC accounts as of 13 May 2026, 54 providers) & Deccan Herald (30 Dec 2026); ~4.42 cr / 55 platforms (Oct 2026) is from secondary reports only: https://www.medianama.com/wp-content/uploads/2026/12/pdfName.pdf and https://www.deccanherald.com/business/crypto-investor-protection-and-innovation-can-go-hand-in-hand-mudrex-ceo-edul-patel-4272689"
          },
          {
            "n": 36,
            "text": "CBDT Section 194S TDS Circular & Finance Bill Memorandum (Sec 115BBH): https://www.incometaxindia.gov.in/documents/20117/6507196/Circular-No-13-2022.pdf/1af47e65-a4cd-7521-4ddf-0bab57d65c4f"
          },
          {
            "n": 37,
            "text": "CoinDCX Fees, API & Oct 2026 Transparency Report: https://coindcx.com/fees , https://docs.coindcx.com/ , https://coindcx.com/blog/transparency-reports/coindcx-transparency-report-october-2026-overview"
          },
          {
            "n": 38,
            "text": "Delta Exchange India Fees, API, Bot & Official MCP: https://www.delta.exchange/fees , https://docs.delta.exchange/ , https://mcp.delta.exchange/docs"
          },
          {
            "n": 39,
            "text": "Pi42 Fees, API, Webhooks & Tax Position: https://pi42.com/fee-structure , https://docs.pi42.com/ , https://pi42.com/blog/crypto-taxes/"
          },
          {
            "n": 40,
            "text": "Mudrex Fees, Rate Limits & Official MCP: https://mudrex.com/fee , https://docs.trade.mudrex.com/docs/rate-limits , https://docs.trade.mudrex.com/docs/mcp"
          },
          {
            "n": 41,
            "text": "CoinSwitch PRO API Surfaces & Q3 2025 Report: https://coinswitch.co/pro/api-trading and https://api-trading.coinswitch.co/get-started/api-surfaces"
          },
          {
            "n": 42,
            "text": "Giottus Fees & API: https://www.giottus.com/docs/fees.html and https://api.giottus.com/docs/"
          },
          {
            "n": 43,
            "text": "WazirX Restart Anniversary, Recovery Tokens, API & WazirX AI: https://wazirx.com/blog/wazirx-restart-anniversary/ , https://docs.wazirx.com/ , https://wazirx.com/blog/introducing-wazirx-ai/"
          },
          {
            "n": 44,
            "text": "Bitbns Fees & API: https://bitbns.com/fees/?type=crypto and https://github.com/bitbns-official/bitbnspy"
          },
          {
            "n": 45,
            "text": "ZebPay Pricing & API Services: https://zebpay.com/in/features/pricing and https://zebpay.com/in/api-services-for-spot-and-futures"
          }
        ]
      }
    ]
  },
  {
    "title": "Volrix (added 2 Jan 2027)",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 46,
            "text": "Volrix Trade product site, \"Give your AI agent a trading desk\" (checked 2 Jan 2027): https://volrix.trade"
          },
          {
            "n": 47,
            "text": "Volrix Trade GitHub repository, README and Apache 2.0 LICENSE, volrixqt/volrix-trade (created 21 Dec 2026; 14 stars and 7 forks on 2 Jan 2027): https://github.com/volrixqt/volrix-trade"
          },
          {
            "n": 48,
            "text": "Volrix Trade releases, v0.1.0 (21 Dec 2026) to v0.1.4 (published 1 Jan 2027 23:01 UTC, 2 Jan 2027 04:31 IST): https://github.com/volrixqt/volrix-trade/releases"
          },
          {
            "n": 49,
            "text": "Volrix (volrix.ai) plans and pricing, research, simulation and MCP backtesting product (checked 2 Jan 2027): https://volrix.ai/pricing/"
          }
        ]
      }
    ]
  },
  {
    "title": "Kite CLI, Open-Source Activity and Broker Cloud Platforms (added 2 Jan 2027)",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 50,
            "text": "Introducing Kite CLI. Publisher: Zerodha Z-Connect. Date: 22 Dec 2026. https://zerodha.com/z-connect/business-updates/introducing-kite-cli"
          },
          {
            "n": 51,
            "text": "Kite CLI repository, README and MIT license. Publisher: Zerodha on GitHub. Date: Checked 2 Jan 2027. https://github.com/zerodha/kite-cli"
          },
          {
            "n": 52,
            "text": "Kite CLI releases, v0.1.0 to v0.3.5. Publisher: Zerodha on GitHub. Date: 22 Oct 2026 to 31 Dec 2026. https://github.com/zerodha/kite-cli/releases"
          },
          {
            "n": 53,
            "text": "Kite CLI: using with AI agents. Publisher: Zerodha on GitHub. Date: Checked 2 Jan 2027. https://github.com/zerodha/kite-cli/blob/main/docs/guide/agents.md"
          },
          {
            "n": 54,
            "text": "Introducing Kite CLI (Beta), post 27: Zerodha staff confirms no Kite Connect subscription or static IP is required. Publisher: Trading Q&A, Zerodha. Date: 4 Nov 2026; staff reply 9 Nov 2026. https://tradingqna.com/t/introducing-kite-cli-beta-kite-in-your-terminal/199286"
          },
          {
            "n": 55,
            "text": "Kite CLI announcement comment: no static IP required for Kite CLI orders, including scripts; NSE and BSE IBT approval. Publisher: Zerodha Z-Connect comments. Date: 28 Dec 2026. https://zerodha.com/z-connect/featured/introducing-kite-cli#comment-320861"
          },
          {
            "n": 56,
            "text": "What is a static IP and how to add one to your developer account?. Publisher: Zerodha Support. Date: 12 May 2026. https://support.zerodha.com/category/trading-and-markets/general-kite/kite-api/articles/static-ip"
          },
          {
            "n": 57,
            "text": "OpenAlgo repository: GitHub stars, forks, contributors and releases. Publisher: OpenAlgo on GitHub. Date: Fetched 2 Jan 2027. https://github.com/marketcalls/openalgo"
          },
          {
            "n": 58,
            "text": "Kite MCP server repository. Publisher: Zerodha on GitHub. Date: Fetched 2 Jan 2027. https://github.com/zerodha/kite-mcp-server"
          },
          {
            "n": 59,
            "text": "Nubra Cloud: run your Python trading strategy on our servers. Publisher: Nubra (Zanskar Securities). Date: Checked 2 Jan 2027. https://nubra.io/products/api/nubra-cloud"
          },
          {
            "n": 60,
            "text": "Nubra Trading API: free API, cloud and AI agents. Publisher: Nubra (Zanskar Securities). Date: Checked 2 Jan 2027. https://nubra.io/products/api/"
          },
          {
            "n": 61,
            "text": "Nubra MCP documentation. Publisher: Nubra (Zanskar Securities). Date: Checked 2 Jan 2027. https://nubra.io/products/api/apiverse/mcp"
          },
          {
            "n": 62,
            "text": "Nubra Python SDK release notes: Cloud support from SDK 0.5.3. Publisher: Nubra (Zanskar Securities). Date: Checked 2 Jan 2027. https://nubra.io/products/api/docs/python-sdk-cloud/release-notes.html"
          },
          {
            "n": 63,
            "text": "nubra-sdk package releases (0.5.3 uploaded 15 Sep 2026). Publisher: PyPI. Date: 15 Sep 2026. https://pypi.org/project/nubra-sdk/"
          },
          {
            "n": 64,
            "text": "Dhan Cloud. Publisher: Dhan. Date: Checked 2 Jan 2027. https://cloud.dhanhq.co/"
          },
          {
            "n": 65,
            "text": "What are the charges for deploying my algo on Dhan Cloud?. Publisher: Dhan Support. Date: Checked 2 Jan 2027. https://dhan.co/support/platforms/dhanhq-api/what-are-the-charges-for-deploying-my-algo-on-dhan-cloud/"
          },
          {
            "n": 66,
            "text": "Is a Static IP required for Dhan Cloud?. Publisher: Dhan Support. Date: Checked 2 Jan 2027. https://dhan.co/support/platforms/dhanhq-api/is-a-static-ip-required-for-dhan-cloud/"
          },
          {
            "n": 67,
            "text": "Groww Cloud: discontinued Sep 2026 (LinkedIn-only user report, 2 Sep 2026; no official notice found). Publisher: LinkedIn, Faisal Sayeedi. Date: 2 Sep 2026. https://www.linkedin.com/posts/faisal-sayeedi-5bbb7b24_what-a-perfect-example-of-just-in-time-communication-activity-7500853540844822529-J0uI"
          },
          {
            "n": 68,
            "text": "Groww Cloud: Run algos without servers or Wi-Fi worries (launch announcement). Publisher: Groww on LinkedIn. Date: 17 Nov 2025. https://www.linkedin.com/posts/groww.in_groww-cloud-activity-7396141549765570560-taVn"
          }
        ]
      }
    ]
  },
  {
    "title": "Pure-Play Algo Platform Revenue and Tracxn (added 2 Jan 2027)",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 69,
            "text": "uTrade Solutions: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/utradealgos/___B0eL-gSYSmrvyXu3K29UEUNwse6XgzeGm1J-g6ypvQ"
          },
          {
            "n": 70,
            "text": "Tradetron: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/tradetron/__T78jhhTxXqcdYY12WjAY9586soFz-pT9MbUjJRV7G_o"
          },
          {
            "n": 71,
            "text": "QuantMan: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/quantman/__yVygae6Aq1BSQAQl-B4ushaTyx-yjAzgs4sjG9VKeM8"
          },
          {
            "n": 72,
            "text": "Simply Algo Fintech (QuantMan): legal entity revenue and employees. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/legal-entities/india/simply-algo-fintech-private-limited/__NncdxUmv2NyOjpp5v2OfOiEmvk8xTkJWqBCG3f6j-4k"
          },
          {
            "n": 73,
            "text": "AlgoTest: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/algotest/__y-C5IoZb7HNH_ADpxbZYhbAfbiwxpHCQlF_5jwoHz_A"
          },
          {
            "n": 74,
            "text": "Quantiply: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/legal-entities/india/quantiply-technologies-private-limited/__sq-w8NWDt7FLufMSVN8_MjJikqE7QnJwElxZwGspDSE"
          },
          {
            "n": 75,
            "text": "Modern Algos: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/modern-algos/__yCUeT28u30IC3okOwlPUwm206xtkkuweDcH8gFojYxE"
          },
          {
            "n": 76,
            "text": "Stratzy: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/stratzy/__6c5ZMGa-oE8mfVW3Rw3VBkXe84Qquu72CZvSffQ6alI"
          },
          {
            "n": 77,
            "text": "Stoxxo (AlgoBaba): revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/algobaba/__JUO-YZaEKIz3LOa39bYPBcxZndkLrX2Z7gS0mbgZKuk"
          },
          {
            "n": 78,
            "text": "Streak: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/streak/__h-f3MGvuygnbBI1lCTWkCqyhQaZvk7ZRIgv4CMqP6OQ"
          },
          {
            "n": 79,
            "text": "AlgoBulls: revenue, funding and company profile. Publisher: Tracxn. Date: Checked 2 Jan 2027. https://tracxn.com/d/companies/algobulls/__9Rd9Zq0nBpd7R_LUQcDTG7UuU7rk95ZrCQA91zjWi00"
          },
          {
            "n": 80,
            "text": "uTrade Solutions FY25 financials. Publisher: Inc42. Date: FY25; checked 2 Jan 2027. https://inc42.com/company/utrade-solutions/financials/"
          },
          {
            "n": 81,
            "text": "QuantMan FY25 financials. Publisher: TheCompanyCheck. Date: FY25; checked 2 Jan 2027. https://www.thecompanycheck.com/company/b/quantman/a8d093798db743208"
          },
          {
            "n": 82,
            "text": "AlgoTest FY25 financials. Publisher: Inc42. Date: FY25; checked 2 Jan 2027. https://inc42.com/company/algotest/financials/"
          },
          {
            "n": 83,
            "text": "Streak FY25 financials. Publisher: Inc42. Date: FY25; checked 2 Jan 2027. https://inc42.com/company/streak/financials/"
          },
          {
            "n": 84,
            "text": "AlgoBulls FY25 financials. Publisher: Inc42. Date: FY25; checked 2 Jan 2027. https://inc42.com/company/algobulls/financials/"
          },
          {
            "n": 85,
            "text": "AlgoBulls posts 4.4X revenue jump in FY24; cost of materials. Publisher: Entrackr. Date: FY24 report; checked 2 Jan 2027. https://entrackr.com/fintrackr/algobulls-posts-44x-revenue-jump-in-fy24-swings-to-positive-ebitda-8895995"
          }
        ]
      }
    ]
  },
  {
    "title": "Broker Matrix: NSE Top 150",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 86,
            "text": "NSE Report 1C: trading-member complaints and active clients, Nov 2026. Publisher: NSE. Date: 30 Nov 2026. https://nsearchives.nseindia.com/miscellaneous/ArbitrationReports/isc_report1C_2627.xls"
          },
          {
            "n": 87,
            "text": "Groww: official broker MCP. Publisher: Groww. Date: Checked 2 Jan 2027. https://groww.in/trade-api"
          },
          {
            "n": 88,
            "text": "Zerodha: official broker MCP. Publisher: Zerodha. Date: Checked 2 Jan 2027. https://mcp.kite.trade/mcp"
          },
          {
            "n": 89,
            "text": "INDmoney: official broker MCP. Publisher: INDmoney. Date: Checked 2 Jan 2027. https://mcp.indmoney.com/mcp"
          },
          {
            "n": 90,
            "text": "Sharekhan: official broker MCP. Publisher: Sharekhan. Date: Checked 2 Jan 2027. https://www.sharekhan.com/mcp-ai-trading-assistant"
          },
          {
            "n": 91,
            "text": "Fyers: official broker MCP. Publisher: Fyers. Date: Checked 2 Jan 2027. https://mcp.fyers.in/mcp"
          },
          {
            "n": 92,
            "text": "Bajaj Broking: official broker MCP. Publisher: Bajaj Broking. Date: Checked 2 Jan 2027. https://mcp.bajajbroking.in/mcp"
          },
          {
            "n": 93,
            "text": "Arihant Capital: official broker MCP. Publisher: Arihant Capital. Date: Checked 2 Jan 2027. https://www.arihantplus.com/lp/mcp"
          },
          {
            "n": 94,
            "text": "Astha Trade (Rupeezy): official broker MCP. Publisher: Astha Trade (Rupeezy). Date: Checked 2 Jan 2027. https://mcp.rupeezy.in/mcp"
          },
          {
            "n": 95,
            "text": "Tradejini Financial Services Pvt Ltd: official broker MCP. Publisher: Tradejini Financial Services Pvt Ltd. Date: Checked 2 Jan 2027. https://developer.tradejini.com/mcp"
          },
          {
            "n": 96,
            "text": "Definedge Securities Broking Pvt Ltd: official broker MCP. Publisher: Definedge Securities Broking Pvt Ltd. Date: Checked 2 Jan 2027. https://mcp.definedgesecurities.com/mcp"
          },
          {
            "n": 97,
            "text": "Smifs Ltd: official broker MCP. Publisher: Smifs Ltd. Date: Checked 2 Jan 2027. https://registry.modelcontextprotocol.io/v0/servers/com.smifs%2Fsmifs/versions/latest"
          },
          {
            "n": 98,
            "text": "Angel One community MCP. Publisher: Angel One SmartAPI forum. Date: Checked 2 Jan 2027. https://smartapi.angelone.in/smartapi/forum/topic/5658/angelone-mcp"
          },
          {
            "n": 99,
            "text": "Community MCP access listed for Pocketful, Zebu and TradeSmart. Publisher: OpenAlgo. Date: Checked 2 Jan 2027. https://openalgo.in/mcp"
          },
          {
            "n": 100,
            "text": "Dhan API documentation. Publisher: Dhan. Date: Checked 2 Jan 2027. https://docs.dhanhq.co/"
          },
          {
            "n": 101,
            "text": "5paisa AlgoSpace cloud algo platform. Publisher: 5paisa. Date: Checked 2 Jan 2027. https://www.5paisa.com/algospace"
          },
          {
            "n": 102,
            "text": "FYERS Automate cloud algo platform. Publisher: FYERS. Date: Checked 2 Jan 2027. https://fyers.in/automate"
          }
        ]
      },
      {
        "type": "text",
        "text": "Full broker matrix CSV (150 brokers, 32 columns, with per-broker source URLs): [state-of-algo-trading-india-2027-broker-matrix.csv](https://openalgo.in/reports/state-of-algo-trading-india-2027-broker-matrix.csv). Already-cited matrix sources remain in the sections above."
      }
    ]
  },
  {
    "title": "Final additions: Sahi MCP, NSE Market Pulse and product releases",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 103,
            "text": "Sahi MCP launch announcement. Publisher: Sahi on X. Date: 30 Dec 2026. https://x.com/Sahi_HQ/status/2138165353901691013"
          },
          {
            "n": 104,
            "text": "Sahi MCP documentation (free, read-only). Publisher: Sahi. Date: Checked 2 Jan 2027. https://docs.sahi.com/mcp/"
          },
          {
            "n": 105,
            "text": "NSE Market Pulse, December 2026 (Vol. 8, Issue 12). Publisher: NSE. Date: 21 Dec 2026; data to 30 Nov 2026. https://nsearchives.nseindia.in/web/mediaattachment/2026-12/Market_Pulse_December_2026.pdf"
          },
          {
            "n": 106,
            "text": "Retail algo product releases, 2 Oct 2026 to 2 Jan 2027: all X post URLs and other sources. Publisher: OpenAlgo Research. Date: 2 Jan 2027. State-of-Algo-Trading-India-2027-Releases.csv"
          }
        ]
      },
      {
        "type": "text",
        "text": "The 59 X post URLs and 14 other release sources are in [State-of-Algo-Trading-India-2027-Releases.csv](State-of-Algo-Trading-India-2027-Releases.csv)."
      },
      {
        "type": "heading",
        "text": "Tracxn public data recorded on 2 Jan 2027"
      },
      {
        "type": "table",
        "head": [
          "Platform",
          "Tracxn revenue",
          "Total funding",
          "Latest round",
          "Founded",
          "Employees"
        ],
        "rows": [
          [
            "[uTrade Solutions](https://tracxn.com/d/companies/utradealgos/___B0eL-gSYSmrvyXu3K29UEUNwse6XgzeGm1J-g6ypvQ)",
            "Tracxn estimate: Rs 17.7 cr (FY25)",
            "Unfunded (Tracxn lists no funding)",
            "No funding round listed",
            "2021 (product); 2011 (legal entity)",
            "92 (1 Feb 2026, legal entity); company profile: 86 (30 Nov 2020)"
          ],
          [
            "[Tradetron](https://tracxn.com/d/companies/tradetron/__T78jhhTxXqcdYY12WjAY9586soFz-pT9MbUjJRV7G_o)",
            "Tracxn estimate: Rs 10 to 50 cr (FY25)",
            "Unfunded (Tracxn lists no funding)",
            "No funding round listed",
            "2019",
            "31 (30 Sep 2026)"
          ],
          [
            "[QuantMan](https://tracxn.com/d/companies/quantman/__yVygae6Aq1BSQAQl-B4ushaTyx-yjAzgs4sjG9VKeM8)",
            "Tracxn estimate: Rs 0 to 10 cr (FY25)",
            "Unfunded (Tracxn lists no funding)",
            "No funding round listed",
            "2019",
            "25 (1 Apr 2026, legal entity)"
          ],
          [
            "[AlgoTest](https://tracxn.com/d/companies/algotest/__y-C5IoZb7HNH_ADpxbZYhbAfbiwxpHCQlF_5jwoHz_A)",
            "Tracxn estimate: Rs 0 to 10 cr (FY25)",
            "$500K in 1 round",
            "Seed, 5 Aug 2022; amount not shown publicly",
            "2021",
            "36 (30 Sep 2026)"
          ],
          [
            "[Quantiply](https://tracxn.com/d/legal-entities/india/quantiply-technologies-private-limited/__sq-w8NWDt7FLufMSVN8_MjJikqE7QnJwElxZwGspDSE)",
            "Tracxn estimate: Rs 2.74 cr (FY25)",
            "Unfunded (Tracxn lists no funding)",
            "No funding round listed",
            "2020 (platform); 2013 (legal entity)",
            "not shown publicly"
          ],
          [
            "[Modern Algos](https://tracxn.com/d/companies/modern-algos/__yCUeT28u30IC3okOwlPUwm206xtkkuweDcH8gFojYxE)",
            "Tracxn estimate: Rs 1.04 cr (FY25)",
            "Unfunded (Tracxn lists no funding)",
            "No funding round listed",
            "2020",
            "5 (1 Jul 2024)"
          ],
          [
            "[Stratzy](https://tracxn.com/d/companies/stratzy/__6c5ZMGa-oE8mfVW3Rw3VBkXe84Qquu72CZvSffQ6alI)",
            "Tracxn estimate: Rs 0 to 10 cr for each of two Indian legal entities (FY25)",
            "$800K in 1 round",
            "Seed, 9 Nov 2021; amount not shown publicly",
            "2021",
            "20 (31 May 2026)"
          ],
          [
            "[Stoxxo (AlgoBaba)](https://tracxn.com/d/companies/algobaba/__JUO-YZaEKIz3LOa39bYPBcxZndkLrX2Z7gS0mbgZKuk)",
            "Tracxn estimate: Rs 0 to 10 cr (FY25)",
            "Unfunded (Tracxn lists no funding)",
            "No funding round listed",
            "2020",
            "not shown publicly"
          ],
          [
            "[Streak](https://tracxn.com/d/companies/streak/__h-f3MGvuygnbBI1lCTWkCqyhQaZvk7ZRIgv4CMqP6OQ)",
            "Tracxn estimate: Rs 0 to 10 cr (FY26)",
            "$1.35M in 3 rounds",
            "Seed, 27 Jul 2021; amount not shown publicly",
            "2017",
            "19 (30 Sep 2026)"
          ],
          [
            "[AlgoBulls](https://tracxn.com/d/companies/algobulls/__9Rd9Zq0nBpd7R_LUQcDTG7UuU7rk95ZrCQA91zjWi00)",
            "Tracxn estimate: Rs 100 to 500 cr (FY25)",
            "$2.82M in 3 rounds",
            "Seed, 10 May 2023; amount not shown publicly",
            "2019",
            "29 (30 Sep 2026)"
          ]
        ]
      },
      {
        "type": "text",
        "text": "Individual amounts of the latest funded rounds are masked on Tracxn. Some FAQ lines on Tracxn pages for companies marked unfunded contradict the main profile and show a masked amount; this report uses the main profile. A separate Tracxn page for a Palo Alto company also named Quantiply (founded 2013, deadpooled) was excluded; Quantiply data here comes from Quantiply Technologies Private Limited and its associated Indian platform. Stratzy Tracxn company-level revenue: $0 to $1M as of 31 Mar 2024. Financial statement tables on some legal-entity pages show unexplained numbers without units and were not used."
      }
    ]
  },
  {
    "title": "FYERS and TradeFlow desktop app",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 107,
            "text": "FYERS: TradeFlow re-entry and rolling on FYERS. Publisher: FYERS on X. Date: 11 Nov 2026. https://x.com/fyers1/status/2120545937005371653"
          },
          {
            "n": 108,
            "text": "Introducing TradeFlow integration on FYERS. Publisher: FYERS. Date: 17 Oct 2026. https://fyers.in/whats-new/introducing-tradeflow-integration-on-fyers"
          },
          {
            "n": 109,
            "text": "FYERS product recap, October 2026 (TradeFlow; no static IP). Publisher: FYERS. Date: 30 Oct 2026. https://fyers.in/community/t/fyers-product-recap-october-2026/25174"
          },
          {
            "n": 110,
            "text": "Introducing TradeFlow on FYERS: simplifying multi-leg options trading. Publisher: FYERS. Date: 5 Nov 2026. https://fyers.in/community/t/introducing-tradeflow-on-fyers-simplifying-multi-leg-options-trading/25257"
          },
          {
            "n": 111,
            "text": "TradeFlow on FYERS: features and pricing. Publisher: FYERS. Date: Checked 2 Jan 2027. https://fyers.in/products/tradeflow"
          }
        ]
      }
    ]
  },
  {
    "title": "Desktop algo providers and AI agent skills",
    "blocks": [
      {
        "type": "list",
        "items": [
          {
            "n": 112,
            "text": "OpenAlgo Desktop: desktop trading platform. Publisher: OpenAlgo, by Marketcalls. Date: Checked 2 Jan 2027. https://github.com/marketcalls/openalgo-desktop"
          },
          {
            "n": 113,
            "text": "QuantGrid AlgoTrader: desktop trading platform. Publisher: Tristack Technologies. Date: Checked 2 Jan 2027. https://quantgrid.in/algotrader"
          },
          {
            "n": 114,
            "text": "Vyuh: desktop trading platform. Publisher: Derivatives Indicators. Date: Checked 2 Jan 2027. https://derivativesindicators.com/vyuh/"
          },
          {
            "n": 115,
            "text": "Quantower India: desktop trading platform. Publisher: Quantower Technologies. Date: Checked 2 Jan 2027. https://quantower.in/pricing"
          },
          {
            "n": 116,
            "text": "Stoxxo desktop trading bridge (Windows). Publisher: 5paisa. Date: Checked 2 Jan 2027. https://www.5paisa.com/trading-partners/stoxxo"
          },
          {
            "n": 117,
            "text": "Stoxxo static IP requirements. Publisher: TrueIP (third party). Date: Checked 2 Jan 2027. https://www.trueip.in/platforms/stoxxo-static-ip/"
          },
          {
            "n": 118,
            "text": "OpenAlgo Desktop releases, v1.0.0 to v1.0.16. Publisher: OpenAlgo on GitHub. Date: Checked 2 Jan 2027. https://github.com/marketcalls/openalgo-desktop/releases"
          },
          {
            "n": 119,
            "text": "OpenAlgo Desktop v1.0.16: signed and notarized Mac build. Publisher: OpenAlgo on GitHub. Date: Checked 2 Jan 2027. https://github.com/marketcalls/openalgo-desktop/releases/tag/v1.0.16"
          },
          {
            "n": 120,
            "text": "Vyuh pricing. Publisher: Derivatives Indicators. Date: Checked 2 Jan 2027. https://derivativesindicators.com/pricing/"
          },
          {
            "n": 121,
            "text": "Quantower India feature matrix. Publisher: Quantower India. Date: Checked 2 Jan 2027. https://quantower.in/feature-matrix.html"
          },
          {
            "n": 122,
            "text": "Quantower India FAQ: trial and operating systems. Publisher: Quantower India. Date: Checked 2 Jan 2027. https://quantower.in/faq"
          },
          {
            "n": 123,
            "text": "Quantower India connections. Publisher: Quantower India. Date: Checked 2 Jan 2027. https://quantower.in/connections"
          },
          {
            "n": 124,
            "text": "Quantower announces an Indian venture. Publisher: Quantower India. Date: Checked 2 Jan 2027. https://site.quantower.in/blog/quantower-announces-an-indian-venture"
          },
          {
            "n": 125,
            "text": "Connect Quantower with RMoney. Publisher: RMoney. Date: Checked 2 Jan 2027. https://rmoneyindia.com/support/rmoney-platforms/connect-quantower-rmoney-demat-account/"
          },
          {
            "n": 126,
            "text": "Groww: community AI agent skills. Publisher: Community on GitHub. Date: Checked 2 Jan 2027. https://github.com/Shubham1992/groww-skill"
          },
          {
            "n": 127,
            "text": "Angel One: community AI agent skills. Publisher: Community on GitHub. Date: Checked 2 Jan 2027. https://github.com/santosh1664/Angle-agent-skills"
          },
          {
            "n": 128,
            "text": "Zerodha: official AI agent skills. Publisher: Zerodha. Date: Checked 2 Jan 2027. https://github.com/zerodha/kite-cli/blob/main/skills/kite/SKILL.md"
          },
          {
            "n": 129,
            "text": "Upstox: official AI agent skills. Publisher: Upstox. Date: Checked 2 Jan 2027. https://github.com/upstox/upstox-skills"
          },
          {
            "n": 130,
            "text": "Dhan: official AI agent skills. Publisher: Dhan. Date: Checked 2 Jan 2027. https://github.com/dhan-oss/dhanhq-skills"
          },
          {
            "n": 131,
            "text": "INDmoney: community AI agent skills. Publisher: Community on GitHub. Date: Checked 2 Jan 2027. https://github.com/vinodganesan/INDmoney-skill"
          },
          {
            "n": 132,
            "text": "FYERS: official AI agent skills. Publisher: FYERS. Date: Checked 2 Jan 2027. https://fyers.in/api-docs/ai/skills/"
          },
          {
            "n": 133,
            "text": "Shoonya: community AI agent skills. Publisher: Community on GitHub. Date: Checked 2 Jan 2027. https://github.com/adityaa-k/shoonya-finvasia-skill"
          },
          {
            "n": 134,
            "text": "Pocketful: official AI agent skills. Publisher: Pocketful. Date: Checked 2 Jan 2027. https://github.com/pocketful-tech/pocketful-cli/blob/production/SKILL.md"
          },
          {
            "n": 135,
            "text": "Rupeezy: official AI agent skills. Publisher: Rupeezy. Date: Checked 2 Jan 2027. https://github.com/RupeezyTech/algo_ai_skill"
          },
          {
            "n": 136,
            "text": "Smifs: official AI agent skills. Publisher: Smifs. Date: Checked 2 Jan 2027. https://smifsgq.smifs.com/"
          },
          {
            "n": 137,
            "text": "Nubra: community AI agent skills. Publisher: Community on GitHub. Date: Checked 2 Jan 2027. https://github.com/zanshash/nubra-options-backtest-claude-skills"
          },
          {
            "n": 138,
            "text": "OpenAlgo official AI agent skills. Publisher: OpenAlgo on GitHub. Date: Checked 2 Jan 2027. https://github.com/marketcalls/openalgo-skills"
          },
          {
            "n": 139,
            "text": "FYERS agent skills repository. Publisher: FYERS on GitHub. Date: Checked 2 Jan 2027. https://github.com/FyersTech/fyers-skills"
          },
          {
            "n": 140,
            "text": "Upstox agent skills documentation. Publisher: Upstox. Date: Checked 2 Jan 2027. https://upstox.com/developer/api-documentation/agent-skills/"
          },
          {
            "n": 141,
            "text": "Pocketful CLI. Publisher: Pocketful on GitHub. Date: Checked 2 Jan 2027. https://github.com/pocketful-tech/pocketful-cli"
          }
        ]
      }
    ]
  }
]

export default sources
