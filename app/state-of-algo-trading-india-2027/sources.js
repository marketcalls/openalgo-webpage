// Sources for the State of Algo Trading in India 2027 report, from sources.md.
// URLs inside each item are turned into links when the page renders.
const sources = [
  {
    "title": "Baseline & OpenAlgo Primary Sources",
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
  },
  {
    "title": "SEBI Regulation, NSE Vendors & Retail Market Data",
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
        "text": "NSE Empanelled Algo Providers (updated 1 Jan 2027) & Circular NSE/INVG/78313 (31 Dec 2026): NSE India Exchange Archives"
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
  },
  {
    "title": "Stock Broker APIs & Official Broker MCPs",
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
  },
  {
    "title": "Stock No-Code Platforms, Bridges & Disclosed Revenues",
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
  },
  {
    "title": "Indian Crypto Platforms, FIU-IND & Tax",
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
  },
  {
    "title": "Volrix (added 2 Jan 2027)",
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

export default sources
