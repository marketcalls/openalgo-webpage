import Image from 'next/image'
import { Download, FileText, BarChart3, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import sources from './sources'
import { SITE, PAGE_PATH, PDF_PATH, OG_PATH, pdfInfo, imageInfo } from './reportMeta'

const TITLE = 'State of Algo Trading in India 2027: Retail Market, Platforms, Costs, MCPs and TAM'
const DESCRIPTION =
  'OpenAlgo research report on retail algo trading in India in 2027 across 36 platforms: demat growth, SEBI F&O losses, NSE empanelled vendors, broker APIs, crypto fees, MCPs, monthly costs and retail TAM. Free PDF.'

export const metadata = {
  title: { absolute: 'State of Algo Trading in India 2027 | OpenAlgo Research Report' },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'article',
    siteName: 'OpenAlgo',
    url: SITE + PAGE_PATH,
    title: 'State of Algo Trading in India 2027 | OpenAlgo Research Report',
    description: DESCRIPTION,
    publishedTime: '2027-01-02',
    images: [{ url: SITE + OG_PATH, width: 1200, height: 630, alt: 'State of Algo Trading in India 2027, OpenAlgo research report', type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'State of Algo Trading in India 2027 | OpenAlgo Research Report',
    description: DESCRIPTION,
    images: [SITE + OG_PATH],
    creator: '@openalgoHQ',
    site: '@openalgoHQ',
  },
}

const IMG = {
  cover: 'sm-cover-hero',
  retail: '01-india-retail-growth-2020-2026',
  fo: '02-sebi-retail-fo-reality',
  vendors: '03-nse-empanelled-vendors-shift',
  pypi: '04-pypi-sdk-downloads-jan2027',
  cost: '05-monthly-cost-stacks',
  crypto: '06-crypto-india-fees-api',
  mcp: '07-agentic-mcp-scorecard',
  tam: '08-revenue-and-retail-tam',
}

function Figure({ name, alt, caption, priority }) {
  const img = imageInfo(name)
  return (
    <figure className="my-6">
      <Image
        src={img.src}
        unoptimized
        alt={alt}
        width={img.width}
        height={img.height}
        priority={priority}
        className="w-full h-auto rounded-xl ghost-border"
      />
      {caption ? <figcaption className="mt-2 text-sm text-on-surface-variant text-center">{caption}</figcaption> : null}
    </figure>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-headline-sm mb-5 text-on-surface">{title}</h2>
      {children}
    </section>
  )
}

function Bullets({ items, ordered }) {
  const List = ordered ? 'ol' : 'ul'
  return (
    <List className={(ordered ? 'list-decimal' : 'list-disc') + ' pl-6 space-y-2.5 mb-5 text-on-surface-variant leading-relaxed marker:text-primary'}>
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </List>
  )
}

function DownloadButton({ pdfMeta, className = '' }) {
  return (
    <div className={'flex flex-col items-center gap-2 ' + className}>
      <Button size="lg" asChild>
        <a href={PDF_PATH} download className="inline-flex items-center gap-2">
          <Download className="h-5 w-5" aria-hidden="true" />
          Download the PDF report
        </a>
      </Button>
      <span className="font-label text-label-md text-on-surface-variant">{pdfMeta}</span>
    </div>
  )
}

function B({ children }) {
  return <strong className="font-semibold text-on-surface">{children}</strong>
}

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto mb-5 rounded-lg ghost-border">
      <table className="w-full text-left text-sm">
        <thead className="surface-low">
          <tr>
            {head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold text-on-surface align-top">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="border-t border-outline-variant">
              {row.map((cell, ci) => (
                <td key={ci} className={'px-4 py-3 align-top leading-relaxed ' + (ci === 0 ? 'text-on-surface font-medium' : 'text-on-surface-variant')}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Turns bare URLs in a source line into links. Trailing punctuation stays outside the link.
function linkify(text) {
  const out = []
  const re = /https?:\/\/[^\s,]+/g
  let last = 0
  let m
  let i = 0
  while ((m = re.exec(text))) {
    let url = m[0]
    let tail = ''
    while (/[.;:)]$/.test(url)) { tail = url.slice(-1) + tail; url = url.slice(0, -1) }
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(<a key={i++} href={url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-all">{url}</a>)
    if (tail) out.push(tail)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const TOC = [
  ['headline-findings', '8 Headline Findings'],
  ['retail-base', "1. India's Retail Trading Base"],
  ['retail-fo', '2. Retail F&O: Fewer Traders, Still Heavy Losses'],
  ['rules', '3. Rules: SEBI Retail Algo Framework and NSE Vendors'],
  ['broker-apis', '4. Stock Broker APIs'],
  ['no-code', '5. No-Code Platforms and Open Source'],
  ['crypto', '6. Crypto Platforms'],
  ['adoption', '7. Developer Adoption and MCP Scorecard'],
  ['cost', '8. Monthly Cost to Run'],
  ['tam', '9. Revenue and Retail TAM'],
  ['strengths', '10. Strengths and Weaknesses'],
  ['what-to-pick', '11. What to Pick'],
  ['sources', 'Sources'],
]

export default function ReportPage() {
  const pdf = pdfInfo()
  const pdfMeta = [pdf.pages ? pdf.pages + ' pages' : null, pdf.size ? 'PDF, ' + pdf.size : 'PDF'].filter(Boolean).join(', ')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Report',
    '@id': SITE + PAGE_PATH + '#report',
    headline: TITLE,
    name: TITLE,
    description: DESCRIPTION,
    url: SITE + PAGE_PATH,
    image: SITE + OG_PATH,
    datePublished: '2027-01-02',
    inLanguage: 'en',
    author: { '@type': 'Person', name: 'Rajandran R' },
    publisher: { '@id': SITE + '/#organization' },
    isPartOf: { '@id': SITE + '/#website' },
    encoding: {
      '@type': 'MediaObject',
      contentUrl: SITE + PDF_PATH,
      encodingFormat: 'application/pdf',
      ...(pdf.bytes ? { contentSize: pdf.size } : {}),
    },
    associatedMedia: { '@type': 'MediaObject', contentUrl: SITE + PDF_PATH, encodingFormat: 'application/pdf' },
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="text-center mb-10">
        <div className="inline-flex p-4 rounded-2xl surface-low ghost-border mb-6">
          <BarChart3 className="h-10 w-10 text-primary" aria-hidden="true" />
        </div>
        <p className="font-label text-label-md uppercase tracking-widest text-on-surface-variant mb-3">2027 Research Report, Retail-Only</p>
        <h1 className="text-display-md mb-4 text-on-surface">State of Algo Trading in India 2027</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">Retail Market, Platforms, Costs, MCPs and TAM</p>
        <p className="font-label text-label-md text-on-surface-variant mt-3">OpenAlgo (openalgo.in) | Data snapshot: 2 January 2027</p>
        <p className="text-sm text-on-surface-variant mt-2">Published by OpenAlgo in collaboration with Marketcalls Agentic Bots</p>
        <DownloadButton pdfMeta={pdfMeta} className="mt-7" />
      </header>

      <Figure
        name={IMG.cover}
        priority
        alt="Cover illustration of an Indian retail algo trading hub linking stock markets and crypto networks"
      />

      <div className="rounded-xl p-5 mb-10 ghost-border surface-low flex items-start gap-3">
        <Info className="h-5 w-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-on-surface-variant leading-relaxed text-sm">
          <B>Disclosure and scope:</B> OpenAlgo is open source, created by Rajandran R (Marketcalls). All figures in this report are strictly retail-only (institutional, prop, FPI and colocation turnover excluded), with sources listed at the end. Educational research only; not investment or tax advice.
        </p>
      </div>

      <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          ['36', 'Platforms reviewed (27 stock and 9 crypto)'],
          ['24.65 Cr', 'Demat accounts (Nov 2026), 4.95x since Dec 2020'],
          ['11', 'Official broker and crypto MCP servers'],
          ['Rs 1,448 Cr', 'Estimated retail TAM per year (approx.)'],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl ghost-border surface-low p-5 text-center">
            <dt className="sr-only">{l}</dt>
            <dd className="text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight whitespace-nowrap">{v}</dd>
            <dd className="mt-2 text-sm text-on-surface-variant leading-snug">{l}</dd>
          </div>
        ))}
      </dl>

      <nav aria-label="Contents" className="mb-12 rounded-xl surface-low ghost-border p-6">
        <p className="font-label text-label-md uppercase tracking-widest text-on-surface-variant mb-3">Contents</p>
        <ul className="grid gap-2 sm:grid-cols-2 text-on-surface">
          {TOC.map(([id, label]) => <li key={id}><a href={'#' + id} className="hover:underline">{label}</a></li>)}
        </ul>
      </nav>

      <article className="space-y-14">
        <Section id="headline-findings" title="8 Headline Findings">
          <Bullets ordered items={[
            <><B>24.65 crore demat accounts</B> (CDSL + NSDL, Nov 2026), <B>4.95x</B> the 4.98 crore of Dec 2020. NSE active clients: <B>4.69 crore</B>.</>,
            <><B>87.5 lakh</B> individual F&amp;O traders in FY26, down 17.6% from 106.2 lakh, yet <B>87.7%</B> lost money (Rs 91,685 crore in total).</>,
            <><B>Zerodha Streak shut down</B> at 4:00 PM on 10 Dec 2026: apps, website and Kite tools, not just Explore.</>,
            <><B>20 effective NSE-empanelled algo vendors</B> on 1 Jan 2027 (22 listed, 2 revoked on 31 Dec 2026): 17 Final, 3 Provisional.</>,
            <><B>At least 11 official MCP servers</B> from Indian brokers and crypto exchanges since May 2025.</>,
            <><B>Rs 600/month</B> for self-hosted OpenAlgo on a static-IP VPS, vs <B>Rs 1,416 to Rs 3,894/month</B> for cloud no-code stacks.</>,
            <><B>0.05%</B> standard INR crypto futures taker fee, up to <B>10x</B> cheaper than 0.40% to 0.50% spot fees.</>,
            <><B>Rs 43.88 crore</B>: combined FY25 revenue of five disclosed independent algo platforms, vs an estimated <B>Rs 1,448 crore</B> retail TAM.</>,
          ]} />
        </Section>

        <Section id="retail-base" title="1. India's Retail Trading Base">
          <Figure name={IMG.retail} alt="Bar chart of India's retail trading base: demat accounts grew from 4.98 crore in Dec 2020 to 24.65 crore in Nov 2026, with 4.69 crore NSE active retail clients, 14.0+ crore NSE unique investors and about 4.42 crore FIU-IND KYC crypto users" />
          <Bullets items={[
            'Demat accounts grew from 4.98 crore (Dec 2020) to 24.65 crore (Nov 2026). CDSL alone crossed 20 crore on 23 Dec 2026.',
            'NSE active clients rose from 1.60 crore (Dec 2020) to 4.69 crore (Nov 2026), 2.93x.',
            'Crypto: 3.93 crore KYC-verified accounts across 54 FIU-IND platforms (13 May 2026). Operator-reported figures of about 4.42 crore across 55 platforms (Oct 2026) come from secondary sources.',
            'CoinDCX reported 2.33 crore registered users (31 Oct 2026).',
          ]} />
          <Table
            head={['Metric', 'Baseline', 'Latest', 'Change']}
            rows={[
              ['CDSL + NSDL demat accounts', '4.98 cr (Dec 2020)', '24.65 cr (Nov 2026)', '4.95x'],
              ['NSE active clients', '1.60 cr (Dec 2020)', '4.69 cr (Nov 2026)', '2.93x'],
              ['NSE unique investors', 'n/a', '14.0+ cr (Dec 2026)', 'Crossed 14 cr on 17 Dec 2026'],
              ['Individual F&O traders', '42.7 lakh (FY22)', '87.5 lakh (FY26)', '2.05x'],
              ['FIU-IND KYC crypto accounts', '3.93 cr (May 2026)', '~4.42 cr (Oct 2026, secondary)', 'Up'],
            ]}
          />
        </Section>

        <Section id="retail-fo" title="2. Retail F&O: Fewer Traders, Still Heavy Losses">
          <Figure name={IMG.fo} alt="Chart of unique individual F&O traders from FY22 to FY26: traders fell 17.6% to 87.5 lakh in FY26, yet 87.7% lost money, with aggregate net losses of Rs 91,685 crore" />
          <Bullets items={[
            'Individual F&O traders fell from 106.2 lakh (FY25) to 87.5 lakh (FY26).',
            '87.7% lost money in FY26 (90.9% in FY25). Aggregate net loss: Rs 91,685 crore, averaging Rs 1.17 lakh per trader.',
            'Only 15% of 84.2 lakh individual NSE F&O traders had an algo-tagged order. SEBI says this overstates real algo use because broker auto square-offs carry algo tags.',
          ]} />
        </Section>

        <Section id="rules" title="3. Rules: SEBI Retail Algo Framework and NSE Vendors">
          <Figure name={IMG.vendors} alt="Chart of NSE empanelled algo providers: 15 listed on 8 Oct 2026, 22 listed and 20 effective on 1 Jan 2027 after two revocations, split into 17 Final and 3 Provisional, with the three legal routes for retail algo trading" />
          <Bullets items={[
            'Full enforcement since 1 Apr 2026. Retail API traders need 1 static IP (1 change per week) and stay under 10 orders per second per segment to avoid individual registration.',
            'Three legal routes: DIY self-hosted (static IP, under 10 OPS), broker in-house tools (no static IP, one broker), or exchange-empanelled vendors.',
            'NSE circular NSE/INVG/78313 (31 Dec 2026) revoked provisional empanelment of Quartgen Solutions and Koti Labs from 1 Jan 2027.',
            'Of the 20 effective vendors, 12 are White Box and 8 are White Box and Black Box. Black-box providers need SEBI Research Analyst registration.',
          ]} />
          <Table
            head={['NSE list, 1 Jan 2027', 'Count']}
            rows={[
              ['Listed vendors', '22'],
              ['Revoked from 1 Jan 2027', '2'],
              ['Effective vendors', '20'],
              ['Final / Provisional', '17 / 3'],
              ['Oct 2026 list', '15'],
            ]}
          />
        </Section>

        <Section id="broker-apis" title="4. Stock Broker APIs">
          <Bullets items={[
            '11 of 14 broker APIs are free. Paid: Zerodha Kite Connect Rs 500/month (waived for clients with Rs 2,000+ monthly brokerage), Groww Rs 499/month + GST, FYERS Prime Rs 499/month + GST. Dhan charges only for data (Rs 499 or Rs 999/month).',
            'Most order APIs allow about 10 requests per second. Upstox allows 50 and 5paisa 25 only with a registered Algo ID.',
            'Official MCP: Kite, Upstox (read-only), Dhan, FYERS, Groww, Kotak Neo (read-only), 5paisa, Flattrade.',
          ]} />
          <Table
            head={['Broker API', 'API / data fee per month', 'Order rate limit', 'Official MCP']}
            rows={[
              ['Zerodha Kite Connect', 'Rs 0 Personal; Rs 500 Connect (waiver at Rs 2,000+ brokerage)', 'Not on pricing page', 'Yes (free, hosted + self-host)'],
              ['Upstox', 'Rs 0', '10 req/s (50 with registered algo)', 'Yes (read-only)'],
              ['Angel One SmartAPI', 'Rs 0', '9 req/s', 'None found'],
              ['Dhan', 'Rs 0 trading; Rs 499 data (Pro Rs 999)', '10 req/s, 7,000/day', 'Yes'],
              ['FYERS', 'Rs 0; Prime Rs 499 + GST', '10 req/s', 'Yes'],
              ['Groww', 'Rs 499 + GST (Rs 4,999/yr)', '10 req/s', 'Yes'],
              ['ICICI Breeze', 'Rs 0', '10 req/s', 'None found'],
              ['Kotak Neo', 'Rs 0', '10 req/s', 'Yes (read-only)'],
              ['5paisa Xstream', 'Rs 0', '10 OPS (25 with Algo ID)', 'Yes (local)'],
              ['Shoonya', 'Rs 0', '~10 req/s', 'None found'],
              ['Flattrade', 'Rs 0', '10 OPS cap', 'Yes (GitHub)'],
            ]}
          />
          <p className="text-on-surface-variant leading-relaxed">Alice Blue, Paytm Money and Motilal Oswal also offer free APIs; no official MCP found.</p>
        </Section>

        <Section id="no-code" title="5. No-Code Platforms and Open Source">
          <Bullets items={[
            <><B>OpenAlgo v3.0.0.0</B> (1 Jan 2027): free, AGPL-3.0, self-hosted, 40 broker plugins including CoinDCX and Delta Exchange.</>,
            <><B>Tradetron</B> (Provisional): Starter Rs 300, Retail Rs 1,200, Retail+ Rs 2,500 per month, before GST.</>,
            <><B>AlgoTest</B> (Provisional): credits Rs 499 to Rs 14,999; Signals Rs 1,599 per 30 days + GST.</>,
            <><B>QuantMan</B> (Final): Basic Rs 1,300, Premium Rs 3,300 per month + GST. <B>Quantiply</B> (Final): Rs 250 to Rs 2,000 per month, GST included. <B>uTrade Algos</B>: Rs 99 to Rs 4,999 per month + GST.</>,
            <><B>Volrix Trade</B> (new open-source contender): free, Apache 2.0, self-hosted with Docker Compose. Python strategies, paper trading on live prices, multi-account execution, kill switch and a built-in MCP server. Brokers: Zerodha, Angel One, Upstox, FYERS, 5paisa, Kotak Neo, Nubra, Arrow, Pocketful and Delta Exchange India, plus Paper. Backtesting is pointed to the separate volrix.ai research product (Free Rs 0; Pro Rs 999/month). GitHub: 14 stars, 7 forks; latest release v0.1.4 (2 Jan 2027).</>,
            <><B>Streak</B>: closed 10 Dec 2026.</>,
          ]} />
        </Section>

        <Section id="crypto" title="6. Crypto Platforms">
          <Figure name={IMG.crypto} alt="Chart comparing spot and perpetual futures taker fees on Indian crypto platforms: futures taker fees of 0.05% are up to 10x cheaper than spot fees of 0.40% to 0.50%, with each platform's automation options" />
          <Bullets items={[
            'Standard INR perpetual futures: 0.02% maker / 0.05% taker at CoinDCX, Delta Exchange India, Pi42, Mudrex and ZebPay. Giottus: 0.018% / 0.048%.',
            'Regular spot fees: CoinDCX 0.50%, Mudrex 0.45%, ZebPay 0.45%, Giottus 0.40%, Bitbns 0.25%. All fees below exclude 18% GST.',
            'Official crypto MCPs: Delta Exchange India and Mudrex. CoinDCX and Delta Exchange have OpenAlgo plugins.',
            'Spot VDA tax: 1% TDS + 30% on gains. Tax treatment of INR crypto derivatives is still not settled by CBDT.',
          ]} />
          <Table
            head={['Platform', 'Spot fee', 'Futures maker / taker', 'Automation']}
            rows={[
              ['Delta Exchange India', '0% buy / 0.10% sell', '0.02% / 0.05%', 'Bot, TV webhooks, MCP, OpenAlgo'],
              ['CoinDCX', '0.50%', '0.02% / 0.05%', 'Webhooks, OpenAlgo'],
              ['Pi42', 'No spot', '0.02% / 0.05%', 'TV webhooks, 20 orders/s'],
              ['Mudrex', '0.45%', '0.02% / 0.05%', 'Official MCP, copy trading'],
              ['ZebPay', '0.45%', '0.02% / 0.05%', 'API on approval'],
              ['Giottus', '0.40%', '0.018% / 0.048%', 'REST API'],
              ['Bitbns', '0.25%', '0.10% / 0.10%', 'REST/SDK'],
              ['WazirX', 'ZERO plan Rs 99/mo', 'In-app tiers', 'REST + WS, 10 orders/s'],
              ['CoinSwitch PRO', 'Free API, 0% first 30 days', 'In-app tiers', 'Spot v2, Futures v2 APIs'],
            ]}
          />
        </Section>

        <Section id="adoption" title="7. Developer Adoption and MCP Scorecard">
          <Figure name={IMG.pypi} alt="Bar chart of 30-day PyPI downloads of Indian trading SDKs on 2 Jan 2027: Kite Connect leads with 214,905, and OpenAlgo ranks fourth with 64,423" />
          <Bullets items={[
            'Kite Connect leads with 214,905 downloads in 30 days. Angel One SmartAPI 99,046, FYERS 86,840.',
            <><B>OpenAlgo ranks #4 at 64,423</B>, ahead of Upstox (63,220) and Dhan (58,296).</>,
            'delta-rest-client leads Indian crypto SDKs at 13,701.',
          ]} />
          <Figure name={IMG.mcp} alt="Agentic readiness scorecard of official broker and crypto MCP servers in India as of Jan 2027, including OpenAlgo and Volrix Trade, listing MCP status, transport and order execution for each platform" />
          <Bullets items={[
            'Kite MCP is free; orders ask for confirmation by default, but GTT and alert changes sit outside that guard.',
            'Upstox MCP and Kotak Neo MCP are read-only. Upstox order placement uses its separate upstox-skill.',
            'Delta MCP is read-only unless real-funds trading is enabled and never withdraws. Mudrex write actions need confirmation.',
            <><B>Volrix Trade</B> ships a built-in MCP server on the user&apos;s own install (localhost:8080/api/mcp, bearer token). Assistants can read the desk and act only with confirmation. It is an open-source platform MCP, not a broker MCP, so it is not counted in the 11 official broker and exchange MCPs.</>,
            'No official MCP found for Angel One, ICICI Breeze, Shoonya or CoinDCX. "None found" is not proof of absence.',
          ]} />
        </Section>

        <Section id="cost" title="8. Monthly Cost to Run">
          <Figure name={IMG.cost} alt="Bar chart of all-in monthly retail algo stack costs: self-hosted OpenAlgo with a free broker API and static-IP VPS at Rs 600 per month, cloud no-code stacks from Rs 1,416 to Rs 3,894 per month" />
          <Bullets items={[
            'Cheapest full stack: OpenAlgo + free broker API + static-IP Linux VPS, about Rs 600/month.',
            'Kite Connect + VPS: Rs 1,100/month, or Rs 600 with the brokerage waiver.',
            'Cloud no-code: Tradetron Retail Rs 1,416, AlgoTest Signals Rs 1,887, QuantMan Premium Rs 3,894 per month, GST included.',
            'Self-hosting cuts fixed monthly cost by 58% to 85% against these cloud stacks. Brokerage excluded.',
          ]} />
        </Section>

        <Section id="tam" title="9. Revenue and Retail TAM">
          <Figure name={IMG.tam} alt="Chart of disclosed FY25 revenues of five independent algo platforms totalling Rs 43.88 crore, beside the bottom-up retail estimate of about Rs 1,448 crore TAM, Rs 360 crore SAM and Rs 43.88 crore SOM baseline" />
          <Bullets items={[
            "Five disclosed independent algo platforms earned Rs 43.88 crore combined in FY25. Tradetron's Rs 11.9 crore is secondary-sourced.",
            'uTrade Solutions also sells to institutional and proprietary desks, so its Rs 17.7 crore is not purely retail.',
            'TAM and SAM are estimates. The 10% and 1.5% adoption rates, the ARPU figures and the SAM user counts are assumptions.',
          ]} />
          <Table
            head={['Tier', 'Estimate', 'Formula']}
            rows={[
              ['Retail TAM', '~Rs 1,448 cr/yr', 'Stock: 87.5L x 10% = 8.75L x Rs 12,000 = Rs 1,050 cr. Crypto: 4.42 cr x 1.5% = 6.63L x Rs 6,000 = Rs 398 cr'],
              ['Retail SAM', '~Rs 360 cr/yr', '2.5L stock x Rs 12,000 = Rs 300 cr; 1.0L crypto x Rs 6,000 = Rs 60 cr'],
              ['SOM baseline', 'Rs 43.88 cr/yr', 'Five disclosed platforms, FY25. About 8.2x headroom inside SAM'],
            ]}
          />
        </Section>

        <Section id="strengths" title="10. Strengths and Weaknesses">
          <Table
            head={['Platform', 'Strengths', 'Weaknesses']}
            rows={[
              ['OpenAlgo', 'Free, 40 plugins, local + remote MCP, CLI', 'User runs VPS and static IP'],
              ['Zerodha Kite', '#1 SDK, free MCP, API fee waiver', 'One broker; Streak gone'],
              ['Dhan', 'Free trading API, deep data, MCP', 'Data API costs Rs 499 to 999'],
              ['FYERS', 'Free API, Automate, MCP', 'Prime adds a fee'],
              ['Upstox', 'Free APIs, skill for trading', 'MCP is read-only'],
              ['Angel One', 'Free APIs, #2 SDK', 'No official MCP found'],
              ['Groww', 'Largest NSE client base, MCP', 'Paid API'],
              ['Tradetron', '85+ brokers, marketplace', 'Provisional; plan per exchange set'],
              ['AlgoTest', 'Options simulator, AI Signals', 'Provisional; complex credits'],
              ['QuantMan', 'Final empanelment, options tools', 'Rs 1,300 to 5,434/month'],
              ['Delta Exchange', 'Bot, webhooks, MCP, OpenAlgo', 'Derivatives risk'],
              ['CoinDCX', '2.33 cr users, OpenAlgo plugin', '0.50% spot fee; no official MCP'],
              ['Pi42', '20 orders/s, TV webhooks', 'No spot'],
              ['Mudrex', 'Official MCP', 'No sandbox'],
              ['Volrix Trade', 'Free Apache 2.0 self-hosted desk; 10 brokers incl. Delta Exchange; paper trading; built-in MCP with confirmation', 'Very new (repo created 21 Dec 2026, v0.1.x, 14 GitHub stars); no backtesting inside Trade (volrix.ai is separate); user runs Docker server and static IP'],
            ]}
          />
        </Section>

        <Section id="what-to-pick" title="11. What to Pick">
          <Table
            head={['Trader type', 'Stack', 'Fixed monthly cost']}
            rows={[
              ['Python / open-source coder', 'OpenAlgo + free broker API + CoinDCX/Delta', '~Rs 600 (VPS)'],
              ['AI-native trader', 'Kite MCP, Dhan MCP, Delta MCP or OpenAlgo MCP', 'Rs 0 to 600'],
              ['No-code options seller', 'AlgoTest, QuantMan or Tradetron', 'Rs 1,416 to 3,894'],
              ['Single-broker beginner', 'FYERS Automate, Dhan Cloud, 5paisa AlgoSpace', 'Rs 0'],
              ['Crypto derivatives algo trader', 'Delta Exchange India or Pi42', 'Rs 0 + trading fees'],
            ]}
          />
        </Section>

        <div className="rounded-xl ghost-border surface-low p-8 text-center">
          <FileText className="h-8 w-8 text-primary mx-auto mb-3" aria-hidden="true" />
          <p className="text-lg font-semibold text-on-surface mb-1">Get the full report</p>
          <p className="text-on-surface-variant mb-5">The PDF has the complete research, charts and source list.</p>
          <DownloadButton pdfMeta={pdfMeta} />
        </div>

        <Section id="sources" title="Sources">
          <div className="space-y-8">
            {sources.map((g) => (
              <div key={g.title}>
                <h3 className="text-lg font-semibold text-on-surface mb-3">{g.title}</h3>
                <ol className="space-y-2 text-sm text-on-surface-variant leading-relaxed">
                  {g.items.map((s) => (
                    <li key={s.n} className="flex gap-3">
                      <span className="font-label text-on-surface shrink-0 w-6 text-right">{s.n}.</span>
                      <span>{linkify(s.text)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Section>
      </article>
    </div>
  )
}
