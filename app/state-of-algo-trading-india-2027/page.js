import Image from 'next/image'
import { Download, FileText, BarChart3, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import sources from './sources'
import { SITE, PAGE_PATH, PDF_PATH, OG_PATH, pdfInfo, imageInfo } from './reportMeta'

const TITLE = 'State of Algo Trading in India 2027: Retail Market, Platforms, Costs, MCPs and TAM'
const CREDIT = 'Published by OpenAlgo Agentic Research Bots'
const DESCRIPTION =
  "OpenAlgo report on retail algo trading in India 2027: 44 platforms (32 stock and 12 crypto), 18 retail options platforms, 2 official CLIs, 7 brokers with official AI agent skills, and 66 brokers with public APIs covering 92.7% of NSE active clients."

const META_DESCRIPTION = DESCRIPTION + ' ' + CREDIT + '.'

export const metadata = {
  title: { absolute: 'State of Algo Trading in India 2027 | OpenAlgo Research Report' },
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'article',
    siteName: 'OpenAlgo',
    url: SITE + PAGE_PATH,
    title: 'State of Algo Trading in India 2027 | OpenAlgo Research Report',
    description: META_DESCRIPTION,
    publishedTime: '2027-01-02',
    images: [{ url: SITE + OG_PATH, width: 1200, height: 630, alt: 'State of Algo Trading in India 2027. Published by OpenAlgo Agentic Research Bots.', type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'State of Algo Trading in India 2027 | OpenAlgo Research Report',
    description: META_DESCRIPTION,
    images: [SITE + OG_PATH],
    creator: '@openalgoHQ',
    site: '@openalgoHQ',
  },
}

const IMG = {
  "cover": "sm-cover-hero",
  "retail": "01-india-retail-growth-2020-2026",
  "fo": "02-sebi-retail-fo-reality",
  "vendors": "03-nse-empanelled-vendors-shift",
  "pypi": "04-pypi-sdk-downloads-jan2027",
  "cost": "05-monthly-cost-stacks",
  "crypto": "06-crypto-india-fees-api",
  "mcp": "07-agentic-mcp-scorecard",
  "tam": "08-revenue-and-retail-tam",
  "11-nse-empanelled-vendors-full-list": "11-nse-empanelled-vendors-full-list",
  "chart_coverage_by_band": "chart_coverage_by_band",
  "13-desktop-algo-providers": "13-desktop-algo-providers",
  "09-open-source-wave": "09-open-source-wave",
  "chart_releases_by_category": "chart_releases_by_category",
  "12-release-timeline-1": "12-release-timeline-1",
  "12-release-timeline-2": "12-release-timeline-2",
  "10-pure-play-revenue": "10-pure-play-revenue",
  "chart-regulation-timeline": "chart-regulation-timeline",
  "chart-options-platforms": "chart-options-platforms",
  "chart-charting-scripting": "chart-charting-scripting",
  "chart-ai-assistants": "chart-ai-assistants",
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
    <div className={'flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4 ' + className}>
      <Button asChild size="lg">
        <a href={PDF_PATH} download>
          <Download className="mr-2 h-4 w-4" aria-hidden="true" />
          Download PDF
        </a>
      </Button>
      {pdfMeta ? <p className="text-sm text-on-surface-variant whitespace-nowrap">{pdfMeta}</p> : null}
    </div>
  )
}

function B({ children }) {
  return <strong className="font-semibold text-on-surface">{children}</strong>
}

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto mb-5 rounded-lg ghost-border">
      <table className="w-full text-left text-sm" style={{ minWidth: head.length * 150 }}>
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
function linkifyPlain(text) {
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

function linkify(text) {
  const out = []
  const re = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > 0 || last > 0 || m.index > last) {
      out.push(<span key={'t' + last}>{linkifyPlain(text.slice(last, m.index))}</span>)
    }
    const href = m[2]
    out.push(
      href.startsWith('http') ? (
        <a key={'l' + m.index} href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-all">{m[1]}</a>
      ) : (
        <span key={'l' + m.index}>{m[1]}</span>
      )
    )
    last = m.index + m[0].length
  }
  if (last === 0) return linkifyPlain(text)
  out.push(<span key={'t' + last}>{linkifyPlain(text.slice(last))}</span>)
  return out
}

const KEY_STATS = [
  [
    "44",
    "Platforms reviewed (32 stock and 12 crypto)"
  ],
  [
    "18",
    "Retail options platforms reviewed"
  ],
  [
    "2",
    "Official CLIs (Kite CLI and Pocketful CLI)"
  ],
  [
    "7",
    "Brokers that ship official AI agent skills"
  ],
  [
    "66",
    "Brokers with a public retail API, covering 92.7% of NSE active clients"
  ]
]

const BROKER_STATS = [
  ['56', 'Broker-native algo offerings (50 active)'],
  ['50', 'Active broker-native algo offerings'],
  ['45', 'Brokers in the NSE top 150 with an active no-code or algo offering'],
  ['298', 'Sources cited'],
]

const TOC = [
  ["headline-findings", "11 Headline Findings"],
  ["retail-base", "1. India's Retail Trading Base"],
  ["retail-fo", "2. Retail F&O: Fewer Traders, Still Heavy Losses"],
  ["rules", "3. Rules: SEBI Retail Algo Framework and NSE Vendors"],
  ["broker-apis", "4. Stock Broker APIs"],
  ["broker-matrix", "Broker API coverage across the NSE top 150"],
  ["no-code", "5. No-Code Platforms and Open Source"],
  ["desktop", "5A. Desktop Algo Providers"],
  ["broker-native", "5B. Broker-Native Algo Platforms (56 Offerings)"],
  ["broker-infra", "5C. Broker Trading Infrastructure & New Platform Additions"],
  ["options", "5D. Options Trading Platforms (18 Platforms)"],
  ["crypto", "6. Crypto Platforms"],
  ["adoption", "7. Developer Adoption and MCP Scorecard"],
  ["ai-skills", "AI Agent Skills Published by Brokers"],
  ["recent-releases", "Retail Algo Product Releases: October 2026 to January 2027"],
  ["charting", "7A. In-House Broker Charting & Scripting Languages"],
  ["ai-assistants", "7B. AI Assistants in Broker Apps, Cross-Platform AI Matrix & Buyer's Guide"],
  ["cost", "8. Monthly Cost to Run"],
  ["tam", "9. Revenue and Retail TAM"],
  ["strengths", "10. Strengths and Weaknesses"],
  ["what-to-pick", "11. What to Pick"],
  ["sources", "Sources"],
]

export default function ReportPage() {
  const pdf = pdfInfo()
  const pdfMeta = [pdf.pages ? pdf.pages + ' pages' : null, pdf.size].filter(Boolean).join(', ')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Report',
    '@id': SITE + PAGE_PATH + '#report',
    headline: TITLE,
    name: TITLE,
    description: META_DESCRIPTION,
    url: SITE + PAGE_PATH,
    image: SITE + OG_PATH,
    datePublished: '2027-01-02',
    inLanguage: 'en',
    author: { '@type': 'Person', name: 'Rajandran R' },
    publisher: { '@id': SITE + '/#organization' },
    isPartOf: { '@id': SITE + '/#website' },
    creditText: CREDIT,
    about: [
      'Retail algorithmic trading in India',
      'Stock broker APIs',
      'Desktop trading applications',
      'Model Context Protocol',
      'AI agent skills',
    ].map((name) => ({ '@type': 'Thing', name })),
    encoding: [
      {
        '@type': 'MediaObject',
        name: 'State of Algo Trading in India 2027 (PDF)',
        contentUrl: SITE + PDF_PATH,
        encodingFormat: 'application/pdf',
        ...(pdf.bytes ? { contentSize: pdf.size } : {}),
      },
    ],
    additionalProperty: [...KEY_STATS, ...BROKER_STATS].map(([value, label]) => ({
      '@type': 'PropertyValue',
      name: label,
      value,
    })),
    associatedMedia: [
      { '@type': 'MediaObject', contentUrl: SITE + PDF_PATH, encodingFormat: 'application/pdf' },
    ],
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
        <p className="text-sm text-on-surface-variant mt-2">Published by OpenAlgo Agentic Research Bots</p>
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
          <B>Disclosure and scope:</B> OpenAlgo is open source, created by Rajandran R. All figures in this report are strictly retail-only (institutional, prop, FPI and colocation turnover excluded), with sources listed at the end. Educational research only; not investment or tax advice. <B>Stock screener platforms are not covered in this report.</B>
        </p>
      </div>

      <dl className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-12">
        {KEY_STATS.map(([v, l], i) => (
          <div key={l} className={'rounded-xl ghost-border surface-low p-4 text-center ' + (i < 3 ? 'md:col-span-2' : i === 3 ? 'md:col-span-3' : 'col-span-2 md:col-span-3')}>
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
        <Section id="headline-findings" title={"11 Headline Findings"}>

          <Bullets ordered items={[
            <><B>{"24.65 crore demat accounts"}</B>{" (CDSL + NSDL, Nov 2026), "}<B>{"4.95x"}</B>{" the 4.98 crore of Dec 2020. NSE active clients: "}<B>{"4.69 crore"}</B>{"."}</>,
            <><B>{"87.71 lakh"}</B>{" individual F&O traders market-wide in FY26, down 17.5% from 106.30 lakh, and 1.71x the 51.35 lakh in FY22. In SEBI's 15-broker sample of 78.60 lakh individuals, "}<B>{"87.7%"}</B>{" lost money (Rs 91,685 crore in total, averaging Rs 1.17 lakh per sampled trader)."}</>,
            <><B>{"Platform churn in 2026:"}</B>{" "}<B>{"Zerodha Streak shut down"}</B>{" at 4:00 PM on 10 Dec 2026 (apps, website and Kite tools). "}<B>{"Groww Cloud"}</B>{": discontinued Sep 2026, according only to a LinkedIn user post; no official notice found."}</>,
            <><B>{"20 effective NSE-empanelled algo vendors"}</B>{" on 1 Jan 2027 (22 listed, 2 revoked on 31 Dec 2026): 17 Final, 3 Provisional."}</>,
            <><B>{"19 official broker MCP servers"}</B>{" in the NSE top 150, "}<B>{"plus 5 community ones"}</B>{". Delta Exchange and Mudrex (crypto), OpenAlgo and Volrix Trade are counted separately. Zerodha added "}<B>{"Kite CLI"}</B>{" on 22 Dec 2026, a free tool for scripts and AI agents that "}<B>{"needs no static IP"}</B>{". "}<B>{"OpenAlgo"}</B>{" had 3,262 GitHub stars and 105 contributors on 2 Jan 2027."}</>,
            <><B>{"Rs 600/month"}</B>{" for self-hosted OpenAlgo on a static-IP VPS, vs "}<B>{"Rs 1,416 to Rs 3,894/month"}</B>{" for cloud no-code stacks."}</>,
            <><B>{"0.05%"}</B>{" standard INR crypto futures taker fee, up to "}<B>{"10x"}</B>{" cheaper than 0.40% to 0.50% spot fees."}</>,
            <><B>{"Rs 44.92 crore"}</B>{": revised combined FY25 revenue of six active independent algo platforms (previously Rs 43.88 crore across five), vs an estimated "}<B>{"Rs 1,448 crore"}</B>{" retail TAM."}</>,
            <><B>{"Broker API coverage:"}</B>{" 66 of 150 brokers, covering "}<B>{"92.7% of NSE active clients"}</B>{" (see footnote on client shares), offer a public retail API. "}<B>{"43 of those 66 are free"}</B>{"; "}<B>{"50 offer WebSocket"}</B>{"; "}<B>{"16 run broker-hosted cloud algo platforms"}</B>{". "}<B>{"Zerodha Kite CLI"}</B>{" and "}<a href={"https://github.com/pocketful-tech/pocketful-cli"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Pocketful CLI"}</B></a>{" (first released 29 Dec 2026) are "}<B>{"official CLIs"}</B>{". "}<B>{"OpenAlgo covers 30 of the 150, or 82% of clients"}</B>{" (see footnote on client shares). Data: NSE active clients, Nov 2026 (top 150 of 246 brokers); capabilities checked 2 Jan 2027."}</>,
            <><B>{"75 algo releases from 20 companies:"}</B>{" Between 2 Oct 2026 and 2 Jan 2027, we recorded 75 algo releases from 20 companies. The headline releases were Kite CLI, Volrix Trade, the AlgoTest MCP upgrade, Dhan's new data APIs, the Sahi MCP, and OpenAlgo's desktop and agentic releases."}</>,
            <><B>{"7 brokers ship official AI agent skills:"}</B>{" Zerodha, Upstox, Dhan, FYERS, Pocketful, Rupeezy and SMIFS publish official AI agent skills, covering "}<B>{"21.68% of NSE active clients"}</B>{" (see footnote on client shares). Five other brokers have community skills only, and none were found for 61 of the 73 brokers checked."}</>,
          ]} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Footnote on client shares:"}</B>{" The denominator is the 46,106,131 active clients of all 246 NSE brokers in dbbot's Nov 2026 dataset."}</p>

        </Section>

        <Section id="retail-base" title={"1. India's Retail Trading Base"}>

          <Figure name={IMG["retail"]} alt={"Bar chart of India's retail trading base: demat accounts grew from 4.98 crore in Dec 2020 to 24.65 crore in Nov 2026, with 4.69 crore NSE active retail clients, 14.0+ crore NSE unique investors and about 4.42 crore FIU-IND KYC crypto users"} />

          <Bullets items={[
            <>{"Demat accounts grew from 4.98 crore (Dec 2020) to 24.65 crore (Nov 2026). CDSL alone crossed 20 crore on 23 Dec 2026."}</>,
            <>{"NSE active clients rose from 1.60 crore (Dec 2020) to 4.69 crore (Nov 2026), 2.93x."}</>,
            <>{"Crypto: 3.93 crore KYC-verified accounts across 54 FIU-IND platforms (13 May 2026). Operator-reported figures of about 4.42 crore across 55 platforms (Oct 2026) come from secondary sources."}</>,
            <>{"CoinDCX reported 2.33 crore registered users (31 Oct 2026)."}</>,
          ]} />

          <Table
            head={["Metric", "Baseline", "Latest", "Change"]}
            rows={[
              ["CDSL + NSDL demat accounts", "4.98 cr (Dec 2020)", "24.65 cr (Nov 2026)", "4.95x"],
              ["NSE active clients", "1.60 cr (Dec 2020)", "4.69 cr (Nov 2026)", "2.93x"],
              ["NSE unique investors", "n/a", "14.0+ cr (Dec 2026)", "Crossed 14 cr on 17 Dec 2026"],
              ["Individual F&O traders (market-wide, SEBI Table 2)", "51.35 lakh (FY22)", "87.71 lakh (FY26)", "1.71x"],
              ["FIU-IND KYC crypto accounts", "3.93 cr (May 2026)", "~4.42 cr (Oct 2026, secondary)", "Up"],
            ]}
          />

        </Section>

        <Section id="retail-fo" title={"2. Retail F&O: Fewer Traders, Still Heavy Losses"}>

          <Figure name={IMG["fo"]} alt={"Chart of market-wide individual F&O traders from FY22 to FY26: traders grew 1.71x from 51.35 lakh in FY22 to 87.71 lakh in FY26, falling 17.5% from FY25. In SEBI's 15-broker sample, 87.7% lost money in FY26, with aggregate net losses of Rs 91,685 crore"} />

          <Bullets items={[
            <>{"Market-wide, individual F&O traders fell from 106.30 lakh (FY25) to 87.71 lakh (FY26). They grew 1.71x from 51.35 lakh in FY22 (SEBI Table 2, actual counts)."}</>,
            <>{"In SEBI's 15-broker sample of 78.60 lakh individuals, 87.7% lost money in FY26 (90.9% in FY25). The sample's aggregate net loss: Rs 91,685 crore, averaging Rs 1.17 lakh per sampled trader."}</>,
            <>{"Only 15% of 84.2 lakh individual NSE F&O traders had an algo-tagged order. SEBI says this overstates real algo use because broker auto square-offs carry algo tags."}</>,
          ]} />

          <h3 className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"Retail context: NSE Market Pulse, December 2026"}</h3>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"NSE's registered investor base crossed "}<B>{"14 crore"}</B>{" on 17 Dec 2026; NSE had 1,393 lakh unique PANs on 30 Nov 2026. From FY26 to FY27TD (April to November 2026), individuals' share of equity options premium turnover rose from "}<B>{"37.5% to 39.1%"}</B>{", while their share of cash turnover fell from 33.4% to 32.3% and of equity futures from 17.0% to 16.3%. Proprietary traders' share of equity options fell from 50.7% to 47.4%."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"In November 2026, investors who traded more than Rs 10 crore of equity options premium were "}<B>{"0.4% of investors but 70.1% of premium turnover"}</B>{". Those trading Rs 10,000 or less were 10.6% of investors and about 0% of turnover. The report has no dedicated algo-trading section; algo trading and HFT appear only as a research topic, \"High-frequency/algorithmic trading\", for NSE's Research Initiative 2.0 grant programme. Source: "}<a href={"https://nsearchives.nseindia.in/web/mediaattachment/2026-12/Market_Pulse_December_2026.pdf"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"NSE Market Pulse, December 2026"}</a>{", published 21 Dec 2026 (data to 30 Nov 2026 unless stated)."}</p>

        </Section>

        <Section id="rules" title={"3. Rules: SEBI Retail Algo Framework and NSE Vendors"}>

          <Figure name={IMG["vendors"]} alt={"Chart of NSE empanelled algo providers: 15 listed on 8 Oct 2026, 22 listed and 20 effective on 1 Jan 2027 after two revocations, split into 17 Final and 3 Provisional, with the three legal routes for retail algo trading"} />

          <Bullets items={[
            <>{"Full enforcement since 1 Apr 2026. Retail API traders need 1 static IP (1 change per week) and stay under 10 orders per second per segment to avoid individual registration."}</>,
            <>{"Three legal routes: DIY self-hosted (static IP, under 10 OPS), broker in-house tools (no static IP, one broker), or exchange-empanelled vendors."}</>,
            <>{"NSE circular NSE/INVG/78313 (31 Dec 2026) revoked provisional empanelment of Quartgen Solutions and Koti Labs from 1 Jan 2027."}</>,
            <>{"Of the 20 effective vendors, 12 are White Box and 8 are White Box and Black Box. Black-box providers need SEBI Research Analyst registration."}</>,
          ]} />

          <Table
            head={["NSE list, 1 Jan 2027", "Count"]}
            rows={[
              ["Listed vendors", "22"],
              ["Revoked from 1 Jan 2027", "2"],
              ["Effective vendors", "20"],
              ["Final / Provisional", "17 / 3"],
              ["Oct 2026 list", "15"],
            ]}
          />

          <Figure name={IMG["chart-regulation-timeline"]} alt={"Timeline of Indian algo trading regulation: institutional DMA in April 2008, first algo guidelines in March 2012, SEBI retail algo circular on 4 February 2025, and full enforcement from 1 April 2026"} />

          <h3 className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"Full list of NSE-empanelled algo providers"}</h3>

          <Figure name={IMG["11-nse-empanelled-vendors-full-list"]} alt={"Full list of 22 NSE-empanelled algo providers with White Box and Black Box approvals and current status"} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"NSE-empanelled algo providers, full list (22 listed, 20 effective from 1 Jan 2027):"}</B></p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"NSE does not list brand names; brands are from earlier report research and NSE-listed contact domains. Market Maya is the algo platform of Multiicon Ideotechnology Private Limited. This list names every vendor in the PDF table, including Multiicon (Market Maya), Quick Algoplus, OI Pulse (Options Scalping Private Limited) and Stockwiz / StrykeX."}</p>

          <ol className="list-decimal pl-6 space-y-2 mb-5 text-on-surface-variant leading-relaxed marker:text-primary">
              <li>Neutrino Trading Private Limited: Tradetron. White Box. Provisional. NSE circular dates: 25 Nov 2025.</li>
              <li>Algobulls Technologies Private Limited: AlgoBulls. White Box. Final. NSE circular dates: 26 Nov 2025, 22 Sep 2026.</li>
              <li>Quantiply Technologies Private Limited: Quantiply. White Box and Black Box. Final. NSE circular dates: 2 Dec 2025, 21 Sep 2026, 22 Sep 2026.</li>
              <li>Oraph Private Limited: AlgoTest. White Box and Black Box. Provisional. NSE circular dates: 16 Dec 2025.</li>
              <li>Simply Algo Fintech Private Limited: QuantMan. White Box. Final. NSE circular dates: 23 Dec 2025, 22 Sep 2026.</li>
              <li>Stratzy Fintech Private Limited: Stratzy. White Box and Black Box. Final. NSE circular dates: 24 Dec 2025, 22 Sep 2026.</li>
              <li>Multiicon Ideotechnology Private Limited: Multiicon (Market Maya). White Box. Final. NSE circular dates: 9 Jan 2026, 23 Sep 2026.</li>
              <li>Modern Algos Private Limited: Modern Algos. White Box and Black Box. Final. NSE circular dates: 19 Jan 2026, 22 Sep 2026.</li>
              <li>Quick Algoplus Private Limited: Quick Algoplus. White Box. Final. NSE circular dates: 5 Feb 2026, 22 Sep 2026.</li>
              <li>Options Scalping Private Limited: OI Pulse. White Box. Provisional. NSE circular dates: 17 Feb 2026.</li>
              <li>Stockwiz Technologies LLP: Stockwiz / StrykeX. White Box and Black Box. Final. NSE circular dates: 2 Mar 2026, 22 Sep 2026.</li>
              <li>Quartgen Solutions Private Limited: Cirrus. White Box. Revoked 1 Jan 2027. NSE circular dates: 6 May 2026.</li>
              <li>Koti Labs Private Limited: Aagman. White Box. Revoked 1 Jan 2027. NSE circular dates: 3 Jun 2026.</li>
              <li>Optibase Financial Technologies Private Limited: returns.trade. White Box. Final. NSE circular dates: 17 Jun 2026, 18 Nov 2026.</li>
              <li>Futures Unchained LLP: Futures Unchained. White Box. Final. NSE circular dates: 31 Jul 2026, 22 Oct 2026.</li>
              <li>QICAP Management Private Limited: QICAP. White Box and Black Box. Final. NSE circular dates: 14 Oct 2026.</li>
              <li>Ratel Fintech Private Limited: optionx.trade. White Box. Final. NSE circular dates: 16 Oct 2026.</li>
              <li>Options Mart Consultancy Private Limited: Options Mart. White Box. Final. NSE circular dates: 2 Nov 2026.</li>
              <li>Finharbour Fintech Pvt. Ltd.: Finharbour. White Box. Final. NSE circular dates: 9 Nov 2026.</li>
              <li>Ai4Trades LLP: Ai4Trades. White Box. Final. NSE circular dates: 12 Nov 2026.</li>
              <li>Equi Trend Financial Research Private Limited: Equi Trend. White Box and Black Box. Final. NSE circular dates: 18 Nov 2026.</li>
              <li>SuprTrading Fintech Private Limited: SuprTrading. White Box and Black Box. Final. NSE circular dates: 23 Dec 2026.</li>
          </ol>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"NSE's spreadsheet still lists 22 entries, but circular NSE/INVG/78313 revoked the provisional empanelment of Quartgen Solutions (Cirrus) and Koti Labs (Aagman) from 1 Jan 2027, so 20 are effective. Koti Labs separately holds SEBI Investment Adviser registration INA000021951 (per its own site). The 20 effective vendors comprise 12 White Box only and 8 White Box and Black Box providers; no vendor is listed as Black Box only. NSE gives circular dates rather than separate empanelment dates and does not break the list down by exchange or segment. Brand names in the image come from earlier report research and NSE-listed contact domains."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Sources, rechecked 2 Jan 2027: "}<a href={"https://www.nseindia.in/static/trade/empanelled-algo-providers-exchange"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"NSE empanelled algo providers"}</a>{", "}<a href={"https://nsearchives.nseindia.in/web/mediaattachment/2026-12/ap_vendors__20261231202918.xlsx"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"NSE spreadsheet"}</a>{", "}<a href={"https://nsearchives.nseindia.com/content/circulars/INVG78313.pdf"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"revocation circular NSE/INVG/78313"}</a>{"."}</p>

        </Section>

        <Section id="broker-apis" title={"4. Stock Broker APIs"}>

          <Bullets items={[
            <>{"11 of 14 broker APIs are free. Paid: Zerodha Kite Connect Rs 500/month (waived for clients with Rs 2,000+ monthly brokerage), Groww Rs 499/month + GST, FYERS Prime Rs 499/month + GST. Dhan charges only for data (Rs 499 or Rs 999/month)."}</>,
            <>{"Most order APIs allow about 10 requests per second. Upstox allows 50 and 5paisa 25 only with a registered Algo ID."}</>,
            <>{"Official MCP across the NSE top 150 (19 brokers): Groww, Zerodha, Upstox (read-only), Kotak Securities (read-only), HDFC Securities, Dhan, INDmoney, Sharekhan, Sahi (free, read-only; launched 30 Dec 2026), 5paisa, Fyers, Bajaj Broking, Arihant Capital, Flattrade Broking Pvt Ltd, Astha Trade (Rupeezy), Tradejini Financial Services Pvt Ltd, Definedge Securities Broking Pvt Ltd, Smifs Ltd, Zanskar Securities (Nubra)."}</>,
          ]} />

          <Table
            head={["Broker API", "API / data fee per month", "Order rate limit", "Official MCP"]}
            rows={[
              ["Zerodha Kite Connect", "Rs 0 Personal; Rs 500 Connect (waiver at Rs 2,000+ brokerage)", "Not on pricing page", "Yes (free, hosted + self-host); also free Kite CLI"],
              ["Upstox", "Rs 0; Plus price Not found", "10 req/s (50 with registered algo)", "Yes (read-only)"],
              ["Angel One SmartAPI", "Rs 0", "9 req/s", "None found"],
              ["Dhan", "Rs 0 trading; data Rs 499 + GST; Pro Traders Rs 999 + GST", "10 req/s, 7,000/day", "Yes"],
              ["FYERS", "Rs 0; Prime Rs 499 + 18% GST", "10 req/s", "Yes"],
              ["Groww", "Rs 499 + GST (Rs 4,999/yr)", "10 req/s", "Yes"],
              ["ICICI Breeze", "Rs 0", "10 req/s", "None found"],
              ["Kotak Neo", "Rs 0", "10 req/s", "Yes (read-only)"],
              ["5paisa Xstream", "Rs 0", "10 OPS (25 with Algo ID)", "Yes (local)"],
              ["Shoonya", "Rs 0", "~10 req/s", "None found"],
              ["Flattrade", "Rs 0", "10 OPS cap", "Yes (GitHub)"],
            ]}
          />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Alice Blue, Paytm Money and Motilal Oswal also offer free APIs; no official MCP found."}</p>

          <h3 className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"Advanced API Plans"}</h3>

          <Table
            head={["Broker and plan", "Price", "What it adds to the free API"]}
            rows={[
              ["FYERS Prime", "Rs 499/mo or Rs 4,990/yr + 18% GST", "Data requests 10 vs 5/sec and 500,000 vs 5,000/day; 1,000 vs 50 quote symbols; longer history, seconds data and more expired F&O; WebSocket 5,000 vs 100 symbols. API brokerage Rs 10 vs Rs 20/order."],
              ["Dhan Data API and Pro Traders API", "Data API Rs 499/mo + GST; Pro Traders API Rs 999/mo + GST", "Data: real-time prices, up to 5 years intraday and full daily history, 20-level depth, option chain, expired options, US stocks feed and company info. Pro adds 200-level depth, technical data, market movers, CAS live feed and news headlines. Higher rate limits: Not found."],
              ["Upstox Plus", "Subscription price and subscription GST: Not found. Terms say the plan can be activated free initially", "Up to 5 vs 2 market-data WebSocket connections; 30-level depth for up to 50 instruments; expired F&O data. Brokerage up to Rs 30 vs Rs 20/order, plus 18% GST on brokerage."],
            ]}
          />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Checked 2 Jan 2027. Across the NSE top 150, "}<B>{"43 of 66"}</B>{" retail API brokers offer free API access; FYERS and Upstox offer optional upgrades on top. The highest published monthly API and data cost remains "}<B>{"Rs 2,000"}</B>{" (ProStocks full bundle)."}</p>

          <h3 id="broker-matrix" className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"Broker API coverage across the NSE top 150"}</h3>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"In this wider survey, 66 of 150 brokers, covering "}<B>{"92.7% of NSE active clients"}</B>{" (see footnote on client shares), offer a public retail API. "}<B>{"43 of those 66 are free"}</B>{"; "}<B>{"50 offer WebSocket"}</B>{"; "}<B>{"16 run broker-hosted cloud algo platforms"}</B>{". "}<B>{"Zerodha Kite CLI"}</B>{" and "}<a href={"https://github.com/pocketful-tech/pocketful-cli"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Pocketful CLI"}</B></a>{" (first released 29 Dec 2026) are "}<B>{"official CLIs"}</B>{". "}<B>{"OpenAlgo covers 30 of the 150, or 82% of clients"}</B>{" (see footnote on client shares). Data: NSE active clients, Nov 2026 (top 150 of 246 brokers); capabilities checked 2 Jan 2027."}</p>

          <Figure name={IMG["chart_coverage_by_band"]} alt={"Broker API, WebSocket, MCP, cloud, CLI and OpenAlgo coverage by NSE broker rank band"} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Nine of the top 10 brokers offer a public retail API. Among the 73 brokers with a public or partner API, "}<B>{"7 brokers ship official AI agent skills"}</B>{", 5 have community skills only, and none were found for 61. The full broker matrix is summarised in the appendix tables of the "}<a href={PDF_PATH} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"PDF report"}</a>{"."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Footnote on client shares:"}</B>{" The denominator is the 46,106,131 active clients of all 246 NSE brokers in dbbot's Nov 2026 dataset."}</p>

        </Section>

        <Section id="no-code" title={"5. No-Code Platforms and Open Source"}>

          <Bullets items={[
            <><B>{"OpenAlgo v3.0.0.0"}</B>{" (1 Jan 2027): free, AGPL-3.0, self-hosted, 40 broker plugins including CoinDCX and Delta Exchange."}</>,
            <><B>{"Tradetron"}</B>{" (Provisional): Starter Rs 300, Retail Rs 1,200, Retail+ Rs 2,500 per month, before GST."}</>,
            <><B>{"AlgoTest"}</B>{" (Provisional): credits Rs 499 to Rs 14,999; Signals Rs 1,599 per 30 days + GST."}</>,
            <><B>{"QuantMan"}</B>{" (Final): Basic Rs 1,300, Premium Rs 3,300 per month + GST. "}<B>{"Quantiply"}</B>{" (Final): Rs 250 to Rs 2,000 per month, GST included. "}<B>{"uTrade Algos"}</B>{": Rs 99 to Rs 4,999 per month + GST."}</>,
            <><B>{"Volrix Trade"}</B>{" (new open-source contender): free, Apache 2.0, self-hosted with Docker Compose. Python strategies, paper trading on live prices, multi-account execution, kill switch and a built-in MCP server. Brokers: Zerodha, Angel One, Upstox, FYERS, 5paisa, Kotak Neo, Nubra, Arrow, Pocketful and Delta Exchange India, plus Paper. Backtesting is pointed to the separate volrix.ai research product (Free Rs 0; Pro Rs 999/month). GitHub: 14 stars, 7 forks; latest release v0.1.4 (2 Jan 2027)."}</>,
            <><B>{"Streak"}</B>{": closed 10 Dec 2026."}</>,
            <><B>{"Groww Cloud"}</B>{": "}<B>{"discontinued Sep 2026"}</B>{". The only report is a "}<a href={"https://www.linkedin.com/posts/faisal-sayeedi-5bbb7b24_what-a-perfect-example-of-just-in-time-communication-activity-7500853540844822529-J0uI"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"LinkedIn user post"}</a>{" from 2 Sep 2026, which said Groww discontinued it effective that same day. Groww Support replied on 3 Sep 2026 asking for account details. No official Groww shutdown notice was found, and Groww's launch page now returns 404."}</>,
          ]} />

          <h3 className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"Broker In-House Cloud Platforms"}</h3>

          <Bullets items={[
            <><B>{"Nubra Cloud"}</B>{" (Zanskar Securities): runs Python strategies on Nubra's servers. "}<B>{"Free, with a static IP included"}</B>{"; normal brokerage applies. It offers scheduled start and stop, automatic daily login and live logs. ChatGPT, Claude or Gemini can write Cloud strategies from Nubra's reference file, and a separate Nubra MCP connects AI assistants to the broker with order-size and daily-loss limits. Nubra's direct API still requires a static IP for live orders. No official launch date was found; Cloud support first appeared in nubra-sdk 0.5.3, uploaded to PyPI on 15 Sep 2026."}</>,
            <><B>{"Dhan Cloud"}</B>{": a browser workspace where an AI agent writes editable Python from plain English; the site also lists Pine Script support. It offers scheduling, live logs, run history and cost estimates, and Dhan shows 1 vCPU and 2 GB RAM for deployed strategies. "}<B>{"Pay per use"}</B>{", based on cloud resources consumed; Dhan publishes no fixed rate. "}<B>{"No static IP required."}</B></>,
            <><B>{"Definedge RZone:"}</B>{" Definedge Securities, a stock broker, sells RZone as a paid web platform for technical scanners, a no-code system builder and backtesting across chart types such as candlesticks, Point & Figure and Renko. It is priced at Rs 849 + GST for 30 days or Rs 8,499 + GST for 365 days, and the subscription is credited to the user's Definedge wallet for use against brokerage. RZone is a broker-run product, separate from Definedge's Algostra no-code algo builder. Sources: "}<a href={"https://www.definedgesecurities.com/products/rzone/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"RZone product page"}</a>{" ; "}<a href={"https://www.definedgesecurities.com/faqs/rzone/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"RZone FAQ"}</a>{"."}</>,
            <>{"Each broker cloud trades only through that broker. Self-hosted platforms such as OpenAlgo and Volrix Trade leave the user to provide a server and a static IP."}</>,
          ]} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"This report now covers "}<B>{"44 platforms (32 stock and 12 crypto)"}</B>{", plus 1 upcoming AI trading terminal (Tradomate Lojic, Q2 2027). Stock screener platforms are not covered in this report. Adding Nubra Cloud raises the count from 36; Kite CLI is an additional Zerodha tool, and Groww Cloud is recorded as discontinued Sep 2026 (LinkedIn-only user report; no official notice found)."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Platform churn:"}</B>{" Streak shut down in Dec 2026 and Groww Cloud was discontinued Sep 2026 (LinkedIn-only user report; no official notice found), in the same year that brokers added hosted clouds and agent tools. Keep an exportable copy of strategy code and settings, and check how hard it would be to move to another broker or a self-hosted platform."}</p>

        </Section>

        <Section id="desktop" title={"5A. Desktop Algo Providers"}>

          <Figure name={IMG["13-desktop-algo-providers"]} alt={"Comparison of seven desktop algo trading providers"} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"We compared seven desktop trading terminals for Indian retail traders, checked on 2 Jan 2027. Volrix Trade is excluded because it is a self-hosted server application, not a desktop app. Stoxxo, TradeFlow, Quantower India and MyAlgoMate are listed as closed because they are commercial products with no published open-source licence."}</p>

          <Table
            head={["Desktop provider", "Operating system", "Licence", "Pricing"]}
            rows={[
              ["Stoxxo", "Windows", "Closed", "Rs 750/month; 12-day free trial"],
              ["FYERS TradeFlow", "Windows", "Closed", "30-day free trial, then Rs 2,500 + GST/month"],
              ["OpenAlgo Desktop", "Windows 10/11 (x64, ARM64); macOS 13.3+ (Apple Silicon, Intel); Linux (x64, ARM64)", "Open source, AGPL-3.0", "Free"],
              ["Vyuh", "Windows 10/11; macOS 13.3+ (Apple Silicon, Intel)", "Closed", "Rs 750 for 1 month; Rs 4,000 for 6 months; Rs 7,500 for 12 months"],
              ["Quantower India", "Windows 10/11", "Closed", "Free tier with 1 connection; Lite Rs 1,200/month; Advanced Rs 1,200 to Rs 3,000/month; paid plans + GST. One-week trial."],
              ["BlitzTrader", "Windows (installed app, .NET Framework 4.7.1)", "Closed", "Distributed through brokers; retail pricing not published"],
              ["MyAlgoMate (also listed as APEX)", "Windows (own PC or own cloud machine)", "Closed", "From Rs 500/month per account, or Rs 400/month on the annual plan; + 18% GST; 7-day free trial"],
            ]}
          />

          <Bullets items={[
            <><a href={"https://algobaba.com/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Stoxxo"}</B></a>{" (AlgoBaba). "}<B>{"Brokers:"}</B>{" 70+ brokers. "}<B>{"Key features:"}</B>{" Multi-leg options, time-based straddles, butterflies and iron condors; order slicing; risk management; multi-account trading; TradingView, Chartink and AmiBroker bridges. "}<B>{"Static IP:"}</B>{" Required for live orders through the user's broker API, according to TrueIP (third party); supports proxies. See "}<a href={"https://www.trueip.in/platforms/stoxxo-static-ip/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"TrueIP"}</a>{". "}<B>{"Agent or MCP:"}</B>{" No AI agent or MCP support found. Includes a Telegram bot."}</>,
            <><a href={"https://fyers.in/products/tradeflow"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"FYERS TradeFlow"}</B></a>{" (Third-party app offered by FYERS). "}<B>{"Brokers:"}</B>{" FYERS only. "}<B>{"Key features:"}</B>{" No-code, semi-automated multi-leg options; up to 8 legs; rule-based entries, rolling and re-entry; basket P&L stop loss and target. "}<B>{"Static IP:"}</B>{" Not required for TradeFlow. FYERS' direct API still requires one for live orders. "}<B>{"Agent or MCP:"}</B>{" No AI agent or MCP support found."}</>,
            <><a href={"https://docs.openalgo.in/openalgo-desktop/openalgo-desktop"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"OpenAlgo Desktop"}</B></a>{" (OpenAlgo). "}<B>{"Brokers:"}</B>{" 40, including Delta Exchange and CoinDCX. "}<B>{"Key features:"}</B>{" Multi-leg options strategies; risk management with strategy stops and targets; Flow visual builder; sandbox paper trading; charts. "}<B>{"Static IP:"}</B>{" User-provided for live orders, under broker API rules. "}<B>{"Agent or MCP:"}</B>{" Built-in AI agent with order approval; built-in MCP server."}</>,
            <><a href={"https://derivativesindicators.com/vyuh/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Vyuh"}</B></a>{" (Derivatives Indicators). "}<B>{"Brokers:"}</B>{" 31 brokers. "}<B>{"Key features:"}</B>{" Turns alerts into orders; up to 10 legs; exits on every leg; trailing stops; kill switch; paper trading. "}<B>{"Static IP:"}</B>{" Required for live API orders; paper trading works without one. "}<B>{"Agent or MCP:"}</B>{" Built-in AI assistant; connects to Claude Desktop, Claude Code and Cursor, with approval."}</>,
            <><a href={"https://quantower.in/pricing"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Quantower India"}</B></a>{" (Quantower Technologies). "}<B>{"Brokers:"}</B>{" Multiple brokers through APIs, including Dhan, Zerodha, Upstox, FYERS, Angel One and XTS brokers such as RMoney. "}<B>{"Key features:"}</B>{" Multi-asset charts, order flow and market depth; free API for custom indicators and C# strategies; trading simulator. Does not supply ready-made strategies. "}<B>{"Static IP:"}</B>{" Required to execute trades. Every broker connection needs an API key, except Dhan. "}<B>{"Agent or MCP:"}</B>{" No AI agent or MCP support found on the Quantower India pages checked."}</>,
            <><a href={"https://symphonyfintech.com/blitz_retail_algo/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"BlitzTrader"}</B></a>{" (Symphony Fintech, XTS). "}<B>{"Brokers:"}</B>{" Distributed through brokers; historically offered through brokers such as Finvasia. "}<B>{"Key features:"}</B>{" Installed Windows application built on Microsoft .NET Framework 4.7.1, not a web app. A BlitzTrader server application container hosts the strategies, with an OMS/RMS, market data server and a trading dashboard; custom strategies are C# DLLs; ready retail strategies (calendar spread, CSV/Excel call executor, AmiBroker automation, bracket order, candle breakout, multi-leg); execution algos (VWAP, TWAP, POV). "}<B>{"Pricing:"}</B>{" Distributed through brokers; retail pricing not published. "}<B>{"Static IP:"}</B>{" Not stated. "}<B>{"Agent or MCP:"}</B>{" No AI agent or MCP support found. "}<a href={"https://quantxpress.com/docs/Developer-Guide/blitztrader/introduction/sdk-architecture/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"SDK docs"}</a>{"."}</>,
            <><a href={"https://myalgomate.com/about"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"MyAlgoMate"}</B></a>{" (Myalgomate Technologies LLP; also listed as APEX in the October 2026 platform comparison). "}<B>{"Brokers:"}</B>{" 155+ Indian brokers, including Zerodha, Angel One, Upstox and Dhan. "}<B>{"Key features:"}</B>{" No-code strategy automation; cross-broker copy trading and crypto copy trading; multi-expiry option chain (TradeMate); TradingView and Chartink alerts (TradeBridge); risk management; paper trading. "}<B>{"Pricing:"}</B>{" Rs 500/month per account for Copy Trading, or Rs 400/month on the annual plan; other products cost more. Prices + 18% GST. 7-day free trial on selected products. "}<B>{"Static IP:"}</B>{" Required for each Indian stock broker trading account; bought separately, or included with an optional cloud server. "}<B>{"Agent or MCP:"}</B>{" No AI trading agent or MCP support found on the MyAlgoMate pages checked. "}<a href={"https://myalgomate.com/pricing"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Pricing"}</a>{" ; "}<a href={"https://myalgomate.com/products"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Products"}</a>{" ; "}<a href={"https://tracxn.com/d/companies/myalgomate/__ViHZMLJEVfZ_0K5PnvYkLX7Qd0d9q7MqGZ1HIcvbHGw"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Tracxn"}</a>{"."}</>,
          ]} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"MyAlgoMate company and regulatory status:"}</B>{" Myalgomate Technologies LLP, based in Rajkot, Gujarat, says MyAlgoMate has been live since 2020. It describes itself as a technology provider, not a SEBI-registered investment adviser or research analyst ("}<a href={"https://myalgomate.com/risk-disclosure-statement"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"risk disclosure"}</a>{"). It is not listed among the "}<a href={"https://www.nseindia.in/static/trade/empanelled-algo-providers-exchange"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"NSE-empanelled algo providers"}</a>{" as of the list updated 1 Jan 2027. No tied research analyst or investment adviser was named on the pages checked. As of 27 Dec 2026, its "}<a href={"https://myalgomate.com/products"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"products page"}</a>{" marked Crypto Copy Trading, Trade Scalper and TradeBridge as new launches, without giving launch dates."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Desktop terminals trend:"}</B>{" Along with OpenAlgo Desktop and the self-hosted Volrix Trade, traders can now use third-party desktop apps offered by brokers. FYERS posted on "}<a href={"https://x.com/fyers1/status/2120545937005371653"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"X on 11 Nov 2026"}</a>{" about TradeFlow, a no-code Windows app for semi-automated multi-leg options trading, after first introducing the integration on "}<a href={"https://fyers.in/whats-new/introducing-tradeflow-integration-on-fyers"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"17 Oct 2026"}</a>{". TradeFlow supports straddles, strangles, spreads and up to 8 custom legs, with rule-based entries, rolling and re-entry. It connects through the FYERS API and needs no static IP. According to "}<a href={"https://fyers.in/products/tradeflow"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"FYERS"}</a>{" (checked 2 Jan 2027), FYERS users pay Rs 2,500 + GST a month after a 30-day free trial, 75% off the standard Rs 10,000 a month. OpenAlgo Desktop and Vyuh also offer an AI agent or assistant connection. Of these seven, only TradeFlow states that it needs no static IP."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Quantower India was formed in 2020 as a joint venture between Quantower LLC and IQN Data Solutions ("}<a href={"https://site.quantower.in/blog/quantower-announces-an-indian-venture"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Quantower"}</a>{"). It connects through broker APIs and says it has no official arrangement with the brokers listed; every connection needs a broker API key except Dhan ("}<a href={"https://quantower.in/feature-matrix.html"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"feature matrix"}</a>{"). "}<a href={"https://rmoneyindia.com/support/rmoney-platforms/connect-quantower-rmoney-demat-account/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"RMoney documents an XTS connection"}</a>{"."}</p>

          <h3 id="openalgo-desktop-releases" className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"OpenAlgo Desktop"}</h3>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><a href={"https://docs.openalgo.in/openalgo-desktop/openalgo-desktop"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"OpenAlgo Desktop"}</B></a>{" is a free, open-source desktop app under AGPL-3.0 for Windows, macOS and Linux, built with Rust and Tauri 2, and its current version is v1.0.16, released on 31 Dec 2026."}</p>

        </Section>

        <Section id="broker-native" title={"5B. Broker-Native Algo Platforms (56 Offerings)"}>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"We mapped "}<B>{"56 broker-native algo offerings"}</B>{" across Indian brokers (including Firstock and Arrow outside the NSE top 150): "}<B>{"50 active"}</B>{", "}<B>{"3 shut down"}</B>{" (Groww Cloud on 2 Sep 2026 via LinkedIn/Groww Support reply, and Streak at Zerodha and inside Angel One on 10 Dec 2026), "}<B>{"2 coming or launching soon"}</B>{" (Arrow, Navia Algo), and "}<B>{"1 at RFP stage"}</B>{" (SBI Securities). Active offerings span no-code builders (FYERS Automate, Definedge Algostra, Kotak Neo Strategy Bot, Alice Blue 1LyAlgos, Firstock Algos launched 7 Oct 2026, Lemonn Smart Invest, TradeSmart SmartAlgo), strategy marketplaces (Upstox Algoverse, Flattrade Qubit, 5paisa AlgoSpace, Motilal Oswal STRATX, IIFL Capital Algo Marketplace, HDFC Securities White Box Algos powered by AlgoBulls, Zebu Algo, mastertrust mtAlgoZ), and hosted Python clouds (Dhan Cloud, ICICI Direct Spring, Nubra Cloud)."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"TradeSmart SmartAlgo (#89):"}</B>{" "}<a href={"https://tradesmartonline.in/platforms/smart-algo/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"TradeSmart SmartAlgo"}</a>{" is a web-based, no-code platform with AI-assisted strategy creation (describe your idea), TradingView alert automation, 40+ ready-made strategies, an options platform with multi-leg payoff analytics, Practice Mode (paper trading) and live deployment, plus entry, exit and risk rules. Users do not need to set up a VPS, static IP or servers. Currently there are no platform charges. SmartAlgo trades have zero brokerage for 1 year, excluding MA/AP-referred clients and unlimited plans; statutory charges apply."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"A sweep of the official websites of all 150 brokers in the NSE top 150 (2 Jan 2027) found "}<B>{"45 of 150 brokers"}</B>{" with an active no-code or algo offering. The sweep added 25 offerings to this list: 21 at brokers not previously listed, plus 4 extra products at brokers already listed (Dhan Algos, 5paisa partner pages, mastertrust mtQuant, Globe Capital AI Algo)."}</p>

          <Table
            head={["Broker", "Platform", "Type", "Powered by", "Pricing", "Status"]}
            rows={[
              ["#8 Dhan", <><a href={"https://algos.dhan.co/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Dhan Algos"}</a></>, "Ready-made algo marketplace (180 live algos)", "Stratzy strategies featured", "Not published", "Active"],
              ["#13 Sharekhan", <><a href={"https://www.sharekhan.com/algo-solutions"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Algo Solutions: AlgoScalp; Greek Software; AmiBroker bridge"}</a></>, "Automated scalping; partner algos; chart bridge", "Sharekhan; Greeksoft (partner)", "Not published", "Active"],
              ["#14 Axis Securities", <><a href={"https://simplehai.axisdirect.in/markets/greeksoft"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Greeksoft Algorithmic Trading Strategies"}</a></>, "Terminal algo strategies (CTCL/IBT); 40 exchange-approved strategies", "Greeksoft (partner)", "Not published", "Active"],
              ["#17 5paisa", <><a href={"https://www.5paisa.com/trading-partners/stoxxo"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"API Market Place partners: Stoxxo, Algocrabs, Modern Algos, Algobazar"}</a></>, "Partner algo tools", "Partners", "Not published", "Active"],
              ["#23 m.Stock (Mirae Asset)", <><a href={"https://www.mstock.com/articles/how-to-use-a-mstock-demat-account-for-algo-trading-using-cirrus-trade"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Cirrus.trade"}</a></>, "No-code algo and alert execution", "Cirrus (Quartgen Solutions)", "Free with m.Stock account", "Active (1)"],
              ["#24 Jainam Broking", <><a href={"https://www.jainam.in/product/algotrendz"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"AlgoTrendz"}</a></>, "No-code builder, backtest, marketplace", "Jainam", "Free", "Active"],
              ["#35 Finvasia (Shoonya)", <><a href={"https://shoonya.com/algo-trading"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Supported platforms: Quantiply, AlgoTest, Quantman"}</a></>, "Supported no-code platforms", "Partners", "Shoonya API Rs 0; platform charges not published", "Active"],
              ["#40 Bajaj Broking", <><a href={"https://www.bajajbroking.in/algo-trading"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"AlgoTrade"}</a></>, "AI and manual no-code builder, RA strategies", "Bajaj Broking", "Not published", "Active"],
              ["#42 mastertrust (Master Capital)", <><a href={"https://mastertrust.co.in/mtquant"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"mtQuant"}</a></>, "Backtesting and no-code deploy", "mastertrust", "Not published", "Active"],
              ["#43 Indiabulls Securities", <><a href={"https://www.indiabullssecurities.com/ib-algo"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"IB Algo"}</a></>, "No-code builder, pre-tested strategies", "Indiabulls (in-house)", "Not published", "Active"],
              ["#46 Arihant Capital", <><a href={"https://www.arihantplus.com/algotrading"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"ArihantPlus Algo Trading"}</a></>, "RA ready-made algos, no-code builder", "Arihant", "Not published", "Active"],
              ["#47 Bonanza Portfolio (Bigul)", <><a href={"https://bigul.co/bigul-algos"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Bigul Algos / Bigul Quant Algo"}</a></>, "250+ ready-made strategies, no coding", "Bigul / Bonanza", "No cost (brokerage Rs 18/order)", "Active"],
              ["#50 Globe Capital", <><a href={"https://globecapital.com/ai-algo-platform/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"AI Algo"}</a></>, "AI no-code builder, ready-made strategies", "Not confirmed", "Not published", "Active"],
              ["#53 Swastika Investmart", <><a href={"https://www.swastika.co.in/algo-trading"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Live algo strategies"}</a></>, "Ready-made strategies", "Not stated", "Not published", "Active"],
              ["#71 Goodwill", <><a href={"https://gigaalgo.gwcindia.in/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"GIGA Algo"}</a></>, "Pre-built strategies, no code", "Goodwill", "Starter Rs 999/mo; Pro Rs 2,499/mo", "Active"],
              ["#79 ANS Pvt Ltd", <><a href={"https://ansplshares.com/algo-trading/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Greeksoft Algo Platform; Symphony XTS"}</a></>, "Partner options algo and XTS", "Greeksoft; Symphony (partners)", "Not published", "Active"],
              ["#80 Navia Markets", <><a href={"https://navia.co.in/algo-trading"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Navia Algo"}</a></>, "No-code and AI builder, marketplace", "Navia", "Free; zero brokerage on algo trades", "Launching soon"],
              ["#81 Acumen Capital", <><a href={"https://acumengroup.in/best-algo-trading-platform/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Modern Algos (partner link)"}</a></>, "Partner platform link only", "Modern Algos (partner)", "Not published", "Active (2)"],
              ["#82 Pocketful", <><a href={"https://cirrus.pocketful.in/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Cirrus"}</a></>, "No-code algo desk, multi-account", "Quartgen Solutions (Cirrus)", "Free with Pocketful", "Active (1)"],
              ["#98 Enrich", <><a href={"https://enrichmoney.in/algo-strategy"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"ORCA Algo"}</a></>, "Ready-made rules-based strategies", "Enrich; partners QuantMan, StockAnts", "Yearly subscription by margin / algo limit", "Active"],
              ["#105 Indira Securities", <><a href={"https://www.indiratrade.com/fox-trader"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Fox Trader"}</a></>, "Desktop strategy automation, no code", "FoxTrader (partner)", "Segment based (NSE 24,300 standard)", "Active"],
              ["#110 Share India", <><a href={"https://www.shareindia.com/algo-trading"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"uTrade Algos"}</a></>, "No-code platform", "uTrade", "Not published", "Active"],
              ["#117 Mansukh (Moneysukh)", <><a href={"https://www.moneysukh.com/Quantman"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Trade Radar, FoxTrader, Quantman, AlgoBulls"}</a></>, "Partner algo tools", "Partners", "Not published", "Active"],
              ["#123 ProStocks (Sunlight Broking)", <><a href={"https://www.prostocks.com/fox-trader.html"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"FoxTrader"}</a></>, "Desktop strategy automation, no code", "FoxTrader (partner)", "Paid subscription; 7-day trial", "Active"],
              ["#131 RMoney (Raghunandan Capital)", <><a href={"https://rmoneyindia.com/marketplace/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"TradeTron, AlgoTest, Market Maya, Stoxxo"}</a></>, "Partner marketplace", "Partners", "Not published", "Active"],
            ]}
          />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Notes on new entries:"}</B></p>

          <Bullets ordered items={[
            <>{"Cirrus at m.Stock (#23) and Pocketful (#82) is still shown on the broker pages, but Quartgen Solutions' NSE algo vendor empanelment was revoked from 1 Jan 2027 (NSE circular NSE/INVG/78313, 31 Dec 2026). Pocketful's Cirrus page still says Provisional."}</>,
            <>{"Acumen Capital (#81) is partner-bundled: its site only links to the Modern Algos broker login, with no feature detail."}</>,
            <>{"Navia Algo (#80) links a login and demo, but a popup says launching soon, so it is listed as launching soon, not active."}</>,
            <>{"Globe Capital AI Algo: the provider is not confirmed."}</>,
            <>{"Not counted as active: Univest TradeZapp is described on a Univest blog; the product page was unavailable. Groww Cloud and Streak (Zerodha, Angel One) are shut. SBI Securities is at RFP stage only. Mangal Keshav mentions in-house algos with no product page found. Execution algos, options strategy builders without automation, API-only pages and scanners are not counted."}</>,
          ]} />

        </Section>

        <Section id="broker-infra" title={"5C. Broker Trading Infrastructure & New Platform Additions"}>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Few Indian brokers sell trading infrastructure directly to retail traders. "}<B>{"Arrow (iRage)"}</B>{" parks scheduled orders in colo and offers a compressed binary WebSocket feed (10 req/sec; higher rates need exchange approval, which Arrow arranges). "}<B>{"Nubra Cloud"}</B>{" runs Python strategies free with a static IP included (not inside the exchange cage). "}<B>{"Globe Capital"}</B>{" and "}<B>{"BOB Capital"}</B>{" offer co-location, DMA and FIX strictly to institutional clients. Across the 73 top-150 API brokers, "}<B>{"17"}</B>{" offer a sandbox/UAT (Zerodha Kite docs carry sandbox.kite.trade while a 26 Sep 2025 support article still says none), "}<B>{"7"}</B>{" offer expired F&O contract data plus "}<B>{"1 partial"}</B>{" (Zerodha daily expired futures only), "}<B>{"19"}</B>{" publish order rate limits (mostly 10 orders/sec; m.Stock and TradeSmart publish 30/sec, Arihant 25/sec, Nirmal Bang not rate-limited), and "}<B>{"1"}</B>{" publishes 1-second historical candles (ICICI Breeze). No speed, latency or outage figures are used, and no data from openbroker.in or fastestbroker.in is used."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Platforms becoming brokers (Tradomate):"}</B>{" Tradomate's subsidiary "}<B>{"Tradomate Broking Pvt Ltd"}</B>{" received SEBI stockbroker registration ("}<B>{"INZ000339735"}</B>{") effective 30 Nov 2026 and announced a "}<B>{"$2.5M (~Rs 23.4 cr) seed round"}</B>{" led by Roots Ventures with Antler on 26 Dec 2026 (company claims 80,000 registered users and 35,000 MAU). Tradomate says it is building "}<B>{"Lojic"}</B>{", an AI trading terminal due in Q2 2027 (labelled upcoming; not counted as an API broker)."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Expanded platform landscape (44 live platforms: 32 stock + 12 crypto):"}</B></p>

          <Bullets items={[
            <><B>{"QuantPower"}</B>{" (quantpower.tech, Wisdom Tree Ventures, Noida; web + Android, not a desktop app): 102 brokers on homepage, white-box only, Arth.live charts (214 indicators), Arth Script, QuantyGPT (voice/text/video in 25 languages), Connect AI (MCP). Standard free in Beta (Rs 299/mo after), Pro Rs 499/mo; tokens Rs 1 each (live algo 200/28d, forward test 100, backtest 2 with 10 free/wk; +GST)."}</>,
            <><B>{"StockMock"}</B>{" (stockmock.in, since 2020): Options backtesting and analytics only. "}<B>{"No automated/algo execution and no forward testing"}</B>{"; manual orders only via 8 brokers; terms ban scripts and automation; not SEBI-registered. Analytics Rs 349/30d, Rs 1,599/180d, Rs 2,599/360d; Backtest Rs 449/7d, Rs 1,299/28d, Rs 2,999/84d (+18% GST)."}</>,
            <><B>{"Mirrorpip"}</B>{" (mirrorpip.com, Mirrorpip Pvt Ltd): Crypto copy trading (\"Mirror Leaders\" into user's own exchange account, non-custodial) plus TradingView/Pine/webhook bots across Delta, Pi42, Bybit, CoinSwitch and Mudrex (up to 8 accounts); free; Web/iOS/Android; company claims 120K+ active users, 150+ leaders, $450M+ trades copied."}</>,
            <><B>{"Vecktor"}</B>{" (vecktor.in, founded by Kirubakaran Rajendran): AI strategy engine for Indian crypto derivatives (open beta, Delta Exchange India, non-custodial); plain-English strategy composer, 1-6 leg options, net-of-fees/funding/slippage backtests, walk-forward, Monte Carlo, AI analyst, scheduled bots, server-side kill switch; free sign-up with 500 AI credits/mo, backtests and bots free."}</>,
            <><B>{"CryptoBot"}</B>{" (cryptobot.in, "}<B>{"Simply Algo Fintech Pvt Ltd, maker of QuantMan"}</B>{"): Sister no-code crypto backtesting (4 years of data) and live deployment product; 7-day free trial (no card), Basic and Premium plans (exact INR prices and exchange list behind login)."}</>,
            <><B>{"Aagman (Koti Labs Pvt Ltd)"}</B>{" ("}<a href={"https://www.aagman.ai/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"aagman.ai"}</a>{"): an AI trading desk for Indian markets. It takes strategies described in plain English (simple orders, systematic strategies, multi-leg options, execution algos), does backtests and screening, offers paper mode on live prices, and goes live after one approval. It has risk gates and a kill switch, Telegram alerts, and orders routed from the user's own machine with a whitelisted static IP. Brokers listed: Zerodha, Upstox, Angel One, Dhan, Groww, Motilal Oswal, RMoney and more. White Box only. "}<B>{"Status:"}</B>{" SEBI-registered Investment Adviser INA000021951 (per aagman.ai terms and risk pages; not a Research Analyst). NSE provisional White Box empanelment granted via NSE/INVG/74530 (3 Jun 2026) was revoked w.e.f. 1 Jan 2027 by NSE/INVG/78313 (31 Dec 2026). NSE's spreadsheet dated 1 Jan 2027 still lists it as Provisional. Aagman's site still says it is NSE-empanelled (checked 2 Jan 2027). Pricing: Not found."}</>,
            <><B>{"Algomojo"}</B>{" ("}<a href={"https://www.algomojo.com/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"algomojo.com"}</a>{", FinfoLab Technologies LLP, Bengaluru; web algo platform): turns signals from TradingView, Chartink, AmiBroker, NinjaTrader, MetaTrader, Excel, Google Sheets, Python and C# into broker orders through a dedicated webhook URL and REST API. Multi-leg and options strategies, paper and live trading, auto square-off and rollover, live MTM, Telegram alerts and a built-in broker terminal; 30+ brokers. No built-in strategies: signals come from the user's own tools. Pricing: Rs 999/month, Rs 3,599 half-yearly or Rs 5,999 yearly; 7-day free trial; lifetime free access if a broker account is opened through Algomojo. Independent, not broker-run. Not on the "}<a href={"https://www.nseindia.in/static/trade/empanelled-algo-providers-exchange"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"NSE empanelled algo provider list"}</a>{" updated 1 Jan 2027. Static IP per trading account, configurable in the app."}</>,
          ]} />

        </Section>

        <Section id="options" title={"5D. Options Trading Platforms (18 Platforms)"}>

          <Figure name={IMG["chart-options-platforms"]} alt={"Comparison of 18 retail options platforms: 17 send orders to a broker and 6 support automated execution; Hedgewall is analytics only"} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Of "}<B>{"18 retail options platforms"}</B>{" reviewed, "}<B>{"17"}</B>{" send orders to a broker while "}<B>{"Hedgewall"}</B>{" is analytics only. "}<B>{"6"}</B>{" support automated execution: "}<B>{"OpenAlgo, Quantsapp, AlgoTest, FNOTrader, FYERS Options Analytics & Strategy Builder and TradeSmart SmartAlgo"}</B>{"; "}<B>{"11"}</B>{" offer analytics plus manual execution. "}<B>{"12"}</B>{" provide an ongoing free tier (including free with a broker account) and "}<B>{"8"}</B>{" document AI features. "}<B>{"Sensibull"}</B>{", backed by Zerodha's Rainmatter (no acquisition), is free for Zerodha users; Dhan, Definedge (Opstra), FYERS, ICICI Direct, Kotak Neo and TradeSmart (SmartAlgo, multi-leg payoff analytics) bundle their own tools. IOURING's NxtOption and Simply Algo's InstaOptions both reach users via HDFC SKY; FYERS ended InstaOptions on 1 April 2026 citing SEBI's retail algo rules. "}<B>{"OpenAlgo"}</B>{", a complete open-source trading ecosystem, includes built-in options tools in both web (20 tools) and desktop (17 tools): Option Chain, Greeks, OI Tracker, Max Pain, IV Smile, Vol Surface, GEX Dashboard, Straddle Chart, Strategy Builder (live Greeks, payoff and basket execution), Analyzer Mode and Flow."}</p>

        </Section>

        <Section id="crypto" title={"6. Crypto Platforms"}>

          <Figure name={IMG["crypto"]} alt={"Chart comparing spot and perpetual futures taker fees on Indian crypto platforms: futures taker fees of 0.05% are up to 10x cheaper than spot fees of 0.40% to 0.50%, with each platform's automation options"} />

          <Bullets items={[
            <>{"Standard INR perpetual futures: 0.02% maker / 0.05% taker at CoinDCX, Delta Exchange India, Pi42, Mudrex and ZebPay. Giottus: 0.018% / 0.048%."}</>,
            <>{"Regular spot fees: CoinDCX 0.50%, Mudrex 0.45%, ZebPay 0.45%, Giottus 0.40%, Bitbns 0.25%. All fees below exclude 18% GST."}</>,
            <>{"Official crypto MCPs: Delta Exchange India and Mudrex. CoinDCX and Delta Exchange have OpenAlgo plugins."}</>,
            <>{"Spot VDA tax: 1% TDS + 30% on gains. Tax treatment of INR crypto derivatives is still not settled by CBDT."}</>,
          ]} />

          <Table
            head={["Platform", "Spot fee", "Futures maker / taker", "Automation"]}
            rows={[
              ["Delta Exchange India", "0% buy / 0.10% sell", "0.02% / 0.05%", "Bot, TV webhooks, MCP, OpenAlgo"],
              ["CoinDCX", "0.50%", "0.02% / 0.05%", "Webhooks, OpenAlgo"],
              ["Pi42", "No spot", "0.02% / 0.05%", "TV webhooks, 20 orders/s"],
              ["Mudrex", "0.45%", "0.02% / 0.05%", "Official MCP, copy trading"],
              ["ZebPay", "0.45%", "0.02% / 0.05%", "API on approval"],
              ["Giottus", "0.40%", "0.018% / 0.048%", "REST API"],
              ["Bitbns", "0.25%", "0.10% / 0.10%", "REST/SDK"],
              ["WazirX", "ZERO plan Rs 99/mo", "In-app tiers", "REST + WS, 10 orders/s"],
              ["CoinSwitch PRO", "Free API, 0% first 30 days", "In-app tiers", "Spot v2, Futures v2 APIs"],
            ]}
          />

        </Section>

        <Section id="adoption" title={"7. Developer Adoption and MCP Scorecard"}>

          <Figure name={IMG["pypi"]} alt={"Bar chart of 30-day PyPI downloads of Indian trading SDKs on 2 Jan 2027: Kite Connect leads with 214,905, and OpenAlgo ranks fourth with 64,423"} />

          <Bullets items={[
            <>{"Kite Connect leads with 214,905 downloads in 30 days. Angel One SmartAPI 99,046, FYERS 86,840."}</>,
            <><B>{"OpenAlgo ranks #4 at 64,423"}</B>{", ahead of Upstox (63,220) and Dhan (58,296)."}</>,
            <>{"delta-rest-client leads Indian crypto SDKs at 13,701."}</>,
          ]} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"The NSE top 150 includes "}<B>{"19 official broker MCP servers plus 5 brokers with community MCPs"}</B>{". Official broker MCPs cover "}<B>{"62.28% of NSE active clients"}</B>{". "}<a href={"https://x.com/Sahi_HQ/status/2138165353901691013"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Sahi"}</a>{" (rank 15) launched a "}<B>{"free, read-only"}</B>{" official MCP server on 30 Dec 2026 ("}<a href={"https://docs.sahi.com/mcp/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"documentation"}</a>{"). Community MCP brokers are Angel One, Pocketful, Zebu, TradeSmart and Wealthyin. Data: NSE active clients, Nov 2026 (top 150 of 246 brokers); MCPs checked 2 Jan 2027."}</p>

          <Figure name={IMG["mcp"]} alt={"Agentic readiness scorecard showing 19 official broker MCP servers in the NSE top 150 and 5 community ones, with separate entries for OpenAlgo, Volrix Trade and crypto platforms"} />

          <Bullets items={[
            <>{"Kite MCP is free; orders ask for confirmation by default, but GTT and alert changes sit outside that guard."}</>,
            <>{"Upstox MCP and Kotak Neo MCP are read-only. Upstox order placement uses its separate upstox-skill."}</>,
            <>{"Delta MCP is read-only unless real-funds trading is enabled and never withdraws. Mudrex write actions need confirmation."}</>,
            <><B>{"Volrix Trade"}</B>{" ships a built-in MCP server on the user's own install (localhost:8080/api/mcp, bearer token). Assistants can read the desk and act only with confirmation. It is an open-source platform MCP, not a broker MCP, so it is not counted among the 19 official broker MCPs or the 5 community broker MCPs."}</>,
            <>{"No official MCP found for Angel One, ICICI Breeze, Shoonya or CoinDCX. Earlier research also noted community projects for ICICI Breeze, Shoonya and CoinDCX; these are not included in the broker matrix's five community MCPs. \"None found\" is not proof of absence."}</>,
          ]} />

          <h3 id="agent-clis" className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"CLI for Agents: A New Signal Alongside MCP"}</h3>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Zerodha Kite CLI"}</B>{", announced on "}<a href={"https://zerodha.com/z-connect/business-updates/introducing-kite-cli"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"22 Dec 2026"}</a>{" after a beta on 4 Nov 2026, is Zerodha's official command-line tool and terminal workspace for macOS, Linux and Windows. It is written in Rust and released under the MIT license. It shows live prices, market depth, charts, option chains, holdings, positions and margins, and can place, modify and cancel orders, GTTs and alerts."}</p>

          <Bullets items={[
            <><B>{"No paid Kite Connect subscription is required."}</B>{" Kite Connect otherwise costs Rs 500/month."}</>,
            <><B>{"No static IP is required."}</B>{" Zerodha staff wrote on "}<a href={"https://tradingqna.com/t/introducing-kite-cli-beta-kite-in-your-terminal/199286"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Trading Q&A"}</a>{" on 9 Nov 2026: \"No, a Kite Connect API subscription or a static IP is not required to use kite-cli.\" Direct Kite Connect API orders have required a static IP since 1 Apr 2026, and users running scripts through self-hosted OpenAlgo or Volrix Trade must provide one."}</>,
            <><B>{"Scripts and AI agents:"}</B>{" "}<code className="font-mono text-sm rounded surface-low px-1 py-0.5 text-on-surface">{"--json"}</code>{" output serves scripts, and Claude Code, Codex and Cursor can use Kite CLI through an official agent skill, without a separate MCP server. Orders are previewed by default and execute only with "}<code className="font-mono text-sm rounded surface-low px-1 py-0.5 text-on-surface">{"--confirm"}</code>{"."}</>,
            <><B>{"CLI trend:"}</B>{" openalgo-cli (Go, Apache 2.0), whose repository was created on 26 Sep 2026 IST, gives traders and AI agents terminal access to an OpenAlgo server across its brokers. Community CLIs also exist for Dhan and FYERS, and Upstox and FYERS offer official agent skills."}</>,
          ]} />

          <p className="text-on-surface-variant leading-relaxed mb-4"><B>Two official broker CLIs:</B> Zerodha Kite CLI and <a href="https://github.com/pocketful-tech/pocketful-cli" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">Pocketful CLI</a>. Pocketful CLI is a Rust command-line tool and terminal released on 29 Dec 2026 that ships the Pocketful agent skill. It is separate from Zerodha&apos;s Kite CLI.</p>

          <h3 id="ai-skills" className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"AI Agent Skills Published by Brokers"}</h3>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Skills, usually folders containing SKILL.md, teach AI assistants such as Claude Code, Codex and Cursor how to use a broker's API or tools. We counted them separately from MCP servers and CLIs. On 2 Jan 2027 we checked all 73 brokers with a public or partner API on GitHub, in their developer documentation and on X."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"7 brokers ship official AI agent skills"}</B>{", covering 21.68% of NSE active clients."}</p>

          <Bullets items={[
            <><a href={"https://github.com/zerodha/kite-cli/blob/main/skills/kite/SKILL.md"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Zerodha"}</B></a>{" (rank 3): Kite CLI agent skill; Kite MCP server also contains skills."}</>,
            <><a href={"https://github.com/upstox/upstox-skills"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Upstox"}</B></a>{" (rank 5): Upstox agent skill for trading, market data and portfolios."}</>,
            <><a href={"https://github.com/dhan-oss/dhanhq-skills"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Dhan"}</B></a>{" (rank 8): DhanHQ agent skills for Claude Code, Codex and other agents."}</>,
            <><a href={"https://fyers.in/api-docs/ai/skills/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"FYERS"}</B></a>{" (rank 22): FYERS agent skills for trading and building strategies."}</>,
            <><a href={"https://github.com/pocketful-tech/pocketful-cli/blob/production/SKILL.md"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Pocketful"}</B></a>{" (rank 82): Agent skill shipped with Pocketful CLI; Pocketful's API docs link to the pocketful-tech organization."}</>,
            <><a href={"https://github.com/RupeezyTech/algo_ai_skill"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Rupeezy"}</B></a>{" (rank 95): Rupeezy plugin for writing Python algo strategies, with Rupeezy/Vortex as the primary broker."}</>,
            <><a href={"https://smifsgq.smifs.com/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Smifs"}</B></a>{" (rank 118): SMIFS says its MCP server bundles a SKILL.md file covering venue rules and error codes."}</>,
          ]} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Community skills only (5 brokers, 46.99% of NSE active clients):"}</p>

          <Bullets items={[
            <><a href={"https://github.com/Shubham1992/groww-skill"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Groww"}</B></a>{" (rank 1): Community OpenClaw skill for the Groww Trade API."}</>,
            <><a href={"https://github.com/santosh1664/Angle-agent-skills"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Angel One"}</B></a>{" (rank 2): Community Claude skills for Angel One SmartAPI."}</>,
            <><a href={"https://github.com/vinodganesan/INDmoney-skill"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"INDmoney"}</B></a>{" (rank 11): Community skill for the INDmoney / INDstocks API."}</>,
            <><a href={"https://github.com/adityaa-k/shoonya-finvasia-skill"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Shoonya"}</B></a>{" (rank 35): Community Claude Code skill for Shoonya (Finvasia)."}</>,
            <><a href={"https://github.com/zanshash/nubra-options-backtest-claude-skills"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Nubra"}</B></a>{" (rank 129): Community skill for options backtesting with the Nubra API."}</>,
          ]} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"No broker-specific skill was found for the other 61 of the 73 brokers with a public or partner API. The remaining 77 of the 150 brokers, for which no public or partner API was found, were not individually checked. "}<a href={"https://docs.openalgo.in/skills"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"OpenAlgo"}</B></a>{" also publishes official agent skills; as a platform, it is counted separately. General multi-broker packs were not counted for each broker they support, and unrelated skills, such as Groww's web interface skills and Paytm's payment skills, were excluded. \"None found\" is not proof of absence. The results are summarised in Appendix A of the "}<a href={PDF_PATH} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"PDF report"}</a>{"."}</p>

          <h3 className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"The Open-Source Wave"}</h3>

          <Figure name={IMG["09-open-source-wave"]} alt={"GitHub stars and forks of open-source trading projects, 2 January 2027"} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"GitHub data fetched 2 Jan 2027 (stars / forks / contributors / releases, including pre-releases):"}</p>

          <Bullets items={[
            <><a href={"https://docs.openalgo.in/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"OpenAlgo"}</B></a>{" (AGPL-3.0, created Feb 2024): "}<B>{"3,262 / 1,587 / 105 / 86"}</B>{". The openalgo package had "}<B>{"64,423"}</B>{" PyPI downloads in 30 days."}</>,
            <><a href={"https://github.com/zerodha/kite-mcp-server"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Kite MCP server"}</B></a>{" (MIT, created Feb 2025): 355 / 158 / 2 / 48, of which 41 releases are pre-releases."}</>,
            <><a href={"https://github.com/zerodha/kite-cli"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Kite CLI"}</B></a>{" (MIT, created Oct 2026): 319 / 97 / 20 / 18, from v0.1.0 on 22 Oct 2026 to v0.3.5 on 31 Dec 2026."}</>,
            <><a href={"https://github.com/volrixqt/volrix-trade"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"Volrix Trade"}</B></a>{" (Apache 2.0, created Dec 2026): 14 / 7 / 1 / 5."}</>,
            <><a href={"https://docs.openalgo.in/cli"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words"><B>{"openalgo-cli"}</B></a>{" (Apache 2.0, created Sep 2026): 7 / 4 / 1 / 5."}</>,
            <>{"Broker and exchange SDKs: "}<a href={"https://github.com/Kotak-Neo/kotak-neo-python"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Kotak Neo Python"}</a>{" 42 / 20 / 2 / 7; "}<a href={"https://github.com/bitbns-official/bitbnspy"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Bitbns Python"}</a>{" 8 / 6 / 8 / 2."}</>,
          ]} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"OpenAlgo has the largest GitHub following among these projects, while Zerodha's kiteconnect package leads PyPI downloads at 214,905 in 30 days. Older projects have had more time to accumulate stars, and stars, forks and downloads are not counts of active users."}</p>

          <h3 id="recent-releases" className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"Retail Algo Product Releases: October 2026 to January 2027"}</h3>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"75 algo releases from 20 companies"}</B>{" were recorded between 2 Oct 2026 and 2 Jan 2027. The headline releases were Kite CLI, Volrix Trade, the AlgoTest MCP upgrade, Dhan's new data APIs, the Sahi MCP, and OpenAlgo's desktop and agentic releases. OpenAlgo, the publisher of this report, had 19 of the 75 releases."}</p>

          <Figure name={IMG["chart_releases_by_category"]} alt={"75 retail algo releases from 20 companies by category, 2 Oct 2026 to 2 Jan 2027"} />

          <Figure name={IMG["12-release-timeline-1"]} alt={"Timeline of highlighted retail algo releases, October and November 2026"} />

          <Figure name={IMG["12-release-timeline-2"]} alt={"Timeline of highlighted retail algo releases, December 2026"} />

        </Section>

        <Section id="charting" title={"7A. In-House Broker Charting & Scripting Languages"}>

          <Figure name={IMG["chart-charting-scripting"]} alt={"Chart showing six Indian brokers with in-house charting engines, four of which offer their own scripting languages, alongside OpenAlgo OpenScript and QuantPower Arth Script"} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Six Indian brokers"}</B>{" now ship in-house charting engines: "}<B>{"Groww Charts"}</B>{" (Aug 2025), "}<B>{"Charting by Firstock"}</B>{" (Sep 2026, outside top 150), "}<B>{"FYERS Smart Charts"}</B>{" (Oct 2026), "}<B>{"Dhan TradingCharts"}</B>{" (Nov 2026), "}<B>{"Pocketful Photon"}</B>{" (web + mobile 30 Nov 2026), and "}<B>{"Sahi Charts"}</B>{". Four pair them with proprietary scripting languages: "}<B>{"Dhan ChartScript"}</B>{" (Pine v6 syntax compatible), "}<B>{"Sahi SAHI Script"}</B>{", "}<B>{"FYERS Smart Script"}</B>{", and "}<B>{"Pocketful ChartScript"}</B>{". "}<B>{"OpenAlgo"}</B>{" ships open-source "}<B>{"OpenAlgo Charts"}</B>{" (Apache-2.0, v2.7.5) and "}<B>{"OpenScript"}</B>{" (340 names in v1 ref; free course at https://openalgo.in/learn/openscript). "}<B>{"QuantPower"}</B>{" ships "}<B>{"Arth Script"}</B>{". Caveats: Upstox Chart 360 is not counted as in-house, and charting engines are not identified for 55 of the 73 top-150 API brokers."}</p>

        </Section>

        <Section id="ai-assistants" title={"7B. AI Assistants in Broker Apps, Cross-Platform AI Matrix & Buyer's Guide"}>

          <Figure name={IMG["chart-ai-assistants"]} alt={"Chart comparing eight broker in-app AI chatbots, OpenAlgo Agents and QuantPower QuantyGPT; none of the verified assistants places autonomous live orders"} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Eight top-150 brokers"}</B>{" ship an in-app AI market chatbot: "}<B>{"FYERS FIA"}</B>{", "}<B>{"Sahi Kyro"}</B>{", "}<B>{"Dhan fuzz (AskFuzz)"}</B>{", "}<B>{"Groww GR-1"}</B>{", "}<B>{"Angel One Ask Angel"}</B>{", "}<B>{"INDmoney mIND"}</B>{", "}<B>{"Kotak Neo NEOME"}</B>{" (caveat: sourced from staff LinkedIn posts and a COO interview; no official product page located), and "}<B>{"Pocketful GPT"}</B>{"; plus "}<B>{"OpenAlgo Agents"}</B>{" (orders only after explicit approval per call), "}<B>{"QuantPower QuantyGPT"}</B>{", and upcoming "}<B>{"Tradomate Lojic"}</B>{" (Q2 2027). Zero verified broker chatbots place autonomous live orders."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"AI strategy creation:"}</B>{" "}<a href={"https://tradesmartonline.in/platforms/smart-algo/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"TradeSmart SmartAlgo"}</a>{" also builds strategy logic from a trading idea described by the user, who can then use Practice Mode or live deployment. This is an AI strategy tool, separate from the eight in-app market chatbots listed above."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Cross-platform AI & static IP highlights:"}</B>{" OpenAlgo pairs OpenAlgo Agents with an official MCP (40 brokers, explicit approval per order); AlgoTest offers Signals AI, Agent 920 and a free market-data/backtest MCP (paid VEE for static IP); Tradetron offers Cookie AI and an official MCP restricted to Live Offline only (paid virtual server for static IP); uTrade Algos offers uTrade Intelligence (2 credits/message); QuantPower offers QuantyGPT (voice in 25 languages) and Connect AI (MCP)."}</p>

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words"><B>{"Choosing a platform (4 checks):"}</B>{" verify broker support and expired data charges first; count every extra app (TradingView, bridge, data feed, VPS); check who provides the static IP and its cost; and check who runs \"free\" software. Run a "}<B>{"2-week test checklist"}</B>{" (days 1-3 sandbox/UAT & static IP; days 4-7 backtests with realistic costs; days 8-11 paper/forward tests on live ticks; days 12-14 1-lot live test with a hard daily loss kill-switch) before paying for an annual plan."}</p>

        </Section>

        <Section id="cost" title={"8. Monthly Cost to Run"}>

          <Figure name={IMG["cost"]} alt={"Bar chart of all-in monthly retail algo stack costs: self-hosted OpenAlgo with a free broker API and static-IP VPS at Rs 600 per month, cloud no-code stacks from Rs 1,416 to Rs 3,894 per month"} />

          <Bullets items={[
            <>{"Cheapest full stack: OpenAlgo + free broker API + static-IP Linux VPS, about Rs 600/month."}</>,
            <>{"Kite Connect + VPS: Rs 1,100/month, or Rs 600 with the brokerage waiver."}</>,
            <>{"Cloud no-code: Tradetron Retail Rs 1,416, AlgoTest Signals Rs 1,887, QuantMan Premium Rs 3,894 per month, GST included."}</>,
            <>{"Self-hosting cuts fixed monthly cost by 58% to 85% against these cloud stacks. Brokerage excluded."}</>,
          ]} />

        </Section>

        <Section id="tam" title={"9. Revenue and Retail TAM"}>

          <Figure name={IMG["tam"]} alt={"Chart of disclosed FY25 revenues of six independent algo platforms totalling Rs 44.92 crore, beside the bottom-up retail estimate of about Rs 1,448 crore TAM, Rs 360 crore SAM and Rs 44.92 crore SOM baseline. AlgoBulls, Sensibull, OI Pulse and Quantsapp are shown in grey and excluded from the total"} />

          <Bullets items={[
            <>{"Six disclosed independent algo platforms earned Rs 44.92 crore combined in FY25 (including Modern Algos at Rs 1.04 crore). AlgoBulls, Sensibull, OI Pulse and Quantsapp are shown separately and excluded from this total. Tradetron's Rs 11.9 crore is secondary-sourced."}</>,
            <>{"uTrade Solutions also sells to institutional and proprietary desks, so its Rs 17.7 crore is not purely retail."}</>,
            <>{"TAM and SAM are estimates. The 10% and 1.5% adoption rates, the ARPU figures and the SAM user counts are assumptions."}</>,
          ]} />

          <Table
            head={["Tier", "Estimate", "Formula"]}
            rows={[
              ["Retail TAM", "~Rs 1,448 cr/yr", "Stock: 87.5L x 10% = 8.75L x Rs 12,000 = Rs 1,050 cr. Crypto: 4.42 cr x 1.5% = 6.63L x Rs 6,000 = Rs 398 cr"],
              ["Retail SAM", "~Rs 360 cr/yr", "2.5L stock x Rs 12,000 = Rs 300 cr; 1.0L crypto x Rs 6,000 = Rs 60 cr"],
              ["SOM baseline", "Rs 44.92 cr/yr", "Six active platforms, FY25. About 8.0x headroom inside SAM"],
            ]}
          />

          <h3 className="scroll-mt-24 text-lg font-semibold text-on-surface mt-8 mb-4">{"Pure-play algo platform revenue"}</h3>

          <Figure name={IMG["10-pure-play-revenue"]} alt={"Filed revenue and Tracxn estimates for pure-play algo platforms, with AlgoBulls, Sensibull, OI Pulse and Quantsapp shown separately and excluded from the totals"} />

          <p className="text-on-surface-variant leading-relaxed mb-4 break-words">{"Filed or reported revenue compared with the values Tracxn shows publicly, checked 2 Jan 2027. Tracxn calls these annual revenue; most appear only as ranges."}</p>

          <Bullets items={[
            <><B><a href={"https://tracxn.com/d/companies/utradealgos/___B0eL-gSYSmrvyXu3K29UEUNwse6XgzeGm1J-g6ypvQ"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"uTrade Solutions"}</a></B>{": Filed / reported: Rs 17.70 cr (FY25, Inc42). "}<B>{"Tracxn estimate: Rs 17.7 cr (FY25)"}</B>{". Founded 2021 (product); 2011 (legal entity). Tracxn lists it as unfunded, with no funding round. Employees: 92 (1 Feb 2026, legal entity); company profile: 86 (30 Nov 2020)."}</>,
            <><B><a href={"https://tracxn.com/d/companies/tradetron/__T78jhhTxXqcdYY12WjAY9586soFz-pT9MbUjJRV7G_o"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Tradetron"}</a></B>{": Filed / reported: Rs 11.90 cr (FY25, TheCompanyCheck via Oct 2026 report, secondary). "}<B>{"Tracxn estimate: Rs 10 to 50 cr (FY25)"}</B>{". Founded 2019. Tracxn lists it as unfunded, with no funding round. Employees: 31 (30 Sep 2026)."}</>,
            <><B><a href={"https://tracxn.com/d/legal-entities/india/simply-algo-fintech-private-limited/__NncdxUmv2NyOjpp5v2OfOiEmvk8xTkJWqBCG3f6j-4k"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"QuantMan"}</a></B>{": Filed / reported: Rs 6.24 cr (FY25, TheCompanyCheck). "}<B>{"Tracxn estimate: Rs 0 to 10 cr (FY25)"}</B>{". Founded 2019. Tracxn lists it as unfunded, with no funding round. Employees: 25 (1 Apr 2026, legal entity)."}</>,
            <><B><a href={"https://tracxn.com/d/companies/algotest/__y-C5IoZb7HNH_ADpxbZYhbAfbiwxpHCQlF_5jwoHz_A"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"AlgoTest"}</a></B>{": Filed / reported: Rs 5.30 cr (FY25, Inc42). "}<B>{"Tracxn estimate: Rs 0 to 10 cr (FY25)"}</B>{". Founded 2021. Total funding $500K in 1 round; latest round Seed, 5 Aug 2022; amount not shown publicly. Employees: 36 (30 Sep 2026)."}</>,
            <><B><a href={"https://tracxn.com/d/legal-entities/india/quantiply-technologies-private-limited/__sq-w8NWDt7FLufMSVN8_MjJikqE7QnJwElxZwGspDSE"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Quantiply"}</a></B>{": Filed / reported: Rs 2.74 cr (FY25, Tracxn legal-entity record). "}<B>{"Tracxn estimate: Rs 2.74 cr (FY25)"}</B>{". Founded 2020 (platform); 2013 (legal entity). Tracxn lists it as unfunded, with no funding round. Employees: not shown publicly."}</>,
            <><B><a href={"https://tracxn.com/d/companies/modern-algos/__yCUeT28u30IC3okOwlPUwm206xtkkuweDcH8gFojYxE"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Modern Algos"}</a></B>{": Filed / reported: no separate figure found. "}<B>{"Tracxn estimate: Rs 1.04 cr (FY25)"}</B>{". Founded 2020. Tracxn lists it as unfunded, with no funding round. Employees: 5 (1 Jul 2024)."}</>,
            <><B><a href={"https://tracxn.com/d/companies/stratzy/__6c5ZMGa-oE8mfVW3Rw3VBkXe84Qquu72CZvSffQ6alI"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Stratzy"}</a></B>{" (acquired by Dhan's parent): Filed / reported: no separate figure found. "}<B>{"Tracxn estimate: Rs 0 to 10 cr for each of two Indian legal entities (FY25)"}</B>{". Founded 2021. Total funding $800K in 1 round; latest round Seed, 9 Nov 2021; amount not shown publicly. Employees: 20 (31 May 2026)."}</>,
            <><B><a href={"https://tracxn.com/d/companies/algobaba/__JUO-YZaEKIz3LOa39bYPBcxZndkLrX2Z7gS0mbgZKuk"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Stoxxo (AlgoBaba)"}</a></B>{": Filed / reported: no separate figure found. "}<B>{"Tracxn estimate: Rs 0 to 10 cr (FY25)"}</B>{". Founded 2020. Tracxn lists it as unfunded, with no funding round. Employees: not shown publicly."}</>,
            <><B><a href={"https://tracxn.com/d/companies/streak/__h-f3MGvuygnbBI1lCTWkCqyhQaZvk7ZRIgv4CMqP6OQ"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Streak"}</a></B>{" (closed 10 Dec 2026): Filed / reported: Rs 6.80 cr (FY25, Inc42). "}<B>{"Tracxn estimate: Rs 0 to 10 cr (FY26)"}</B>{". Founded 2017. Total funding $1.35M in 3 rounds; latest round Seed, 27 Jul 2021; amount not shown publicly. Employees: 19 (30 Sep 2026)."}</>,
            <><B><a href={"https://tracxn.com/d/companies/algobulls/__9Rd9Zq0nBpd7R_LUQcDTG7UuU7rk95ZrCQA91zjWi00"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"AlgoBulls"}</a></B>{" (consolidated; excluded from totals; see footnote below): Filed / reported: Rs 356.30 cr (FY25, Inc42, consolidated). "}<B>{"Tracxn estimate: Rs 100 to 500 cr (FY25)"}</B>{". Founded 2019. Total funding $2.82M in 3 rounds; latest round Seed, 10 May 2023; amount not shown publicly. Employees: 29 (30 Sep 2026)."}</>,
            <><B><a href={"https://tracxn.com/d/companies/sensibull/__GkZCFgiWMo-6jML1dgqQZFjZtD65JYNqTaXLaNb2Lew"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Sensibull"}</a></B>{" (shown separately; excluded from totals; see footnote below): Filed / reported: Rs 28.40 cr (FY25, "}<a href={"https://inc42.com/company/sensibull/financials/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Inc42"}</a>{"; down 28.7% from Rs 39.8 cr in FY24). "}<B>{"Tracxn estimate: Rs 10 to 50 cr (FY25)"}</B>{". Founded 2013 (Tracxn); legal entity Riskilla Software Technologies incorporated 2017. Total funding $7.34M in 2 rounds; latest round Series A, 29 Jan 2025; amount not shown publicly. Employees: 31 (31 Aug 2025)."}</>,
            <><B><a href={"https://tracxn.com/d/legal-entities/india/options-scalping-private-limited/__fX394nm_gEMWzPjTllEXOf8Esc6XSloBDlAjCyzM3kQ"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"OI Pulse (Options Scalping)"}</a></B>{" (shown separately; excluded from totals; see footnote below): Filed / reported: Rs 16 cr (FY25, Tracxn legal-entity record for Options Scalping Private Limited). "}<B>{"Tracxn estimate: Rs 16 cr (FY25)"}</B>{". Founded 2020. Tracxn lists it as unfunded, with no funding round. Employees: not shown publicly."}</>,
            <><B><a href={"https://tracxn.com/d/companies/quantsapp/__rtXsNmI16wqC2sDqttlFGKWBJOFMzjyDprucPMkh4h4"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Quantsapp"}</a></B>{" (shown separately; excluded from totals; see footnote below): Filed / reported: Rs 6.60 cr (FY25, "}<a href={"https://inc42.com/company/quantsapp/financials/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:no-underline break-words">{"Inc42"}</a>{"; down 31% from FY24). "}<B>{"Tracxn estimate: Rs 0 to 10 cr (FY25)"}</B>{". Founded 2017 (Tracxn); incorporated May 2016. Tracxn lists it as unfunded, with no funding round. Employees: 100 (31 Aug 2026)."}</>,
          ]} />

          <Bullets items={[
            <><B>{"Revised current capture: Rs 44.92 crore."}</B>{" The previous Rs 43.88 crore across five platforms plus Modern Algos' Rs 1.04 crore, reported by Tracxn for FY25. This is 12.5% of the Rs 360 crore SAM, leaving Rs 315.08 crore; SAM is 8.0x this revenue."}</>,
            <><B>{"Illustrative range: Rs 44.92 to under Rs 54.92 crore."}</B>{" Adds Stoxxo's Tracxn estimate of Rs 0 to under 10 crore for FY25. No midpoint is assumed. The remaining SAM gap is over Rs 305.08 to Rs 315.08 crore."}</>,
            <><B>{"Historical FY25: Rs 51.72 crore."}</B>{" Adds Streak's Rs 6.80 crore. Streak closed in December 2026, so it is excluded from current capture."}</>,
            <>{"Stratzy is excluded from the totals because Tracxn gives its company-level range for FY24 and lists separate FY25 ranges for two Indian entities."}</>,
          ]} />

          <blockquote className="my-5 border-l-4 border-outline-variant pl-4 text-sm text-on-surface-variant"><B>{"Footnote, AlgoBulls:"}</B>{" Its Rs 356.3 cr consolidated FY25 revenue (Inc42) looks too high for a pure algo platform. It probably includes broking or other business, although the published figure does not break this down. Entrackr also reported that cost of materials was nearly 98% of its FY24 expenses. AlgoBulls is excluded from the revenue totals."}</blockquote>

          <blockquote className="my-5 border-l-4 border-outline-variant pl-4 text-sm text-on-surface-variant"><B>{"Footnote, shown separately and excluded from totals:"}</B>{" AlgoBulls (Rs 356.30 cr consolidated), Sensibull (Rs 28.40 cr), OI Pulse (Rs 16 cr, Tracxn legal-entity record) and Quantsapp (Rs 6.60 cr), all FY25. Sensibull is mainly an options analytics platform, and much of its revenue comes from broker partnerships; Zerodha pays to keep Sensibull free for its own users. Quantsapp is mainly options analytics with broker execution. Options Scalping Private Limited, which runs OI Pulse, also runs the Options Scalping courses brand and 1Cliq, so its revenue is not purely algo. Their revenue is therefore not comparable with the pure-play algo platforms and is excluded from the totals, like AlgoBulls."}</blockquote>

          <Bullets items={[
            <>{"Each platform is counted once. Quantiply's earlier figure already came from Tracxn, so Tracxn is not an independent check for that company. The totals are a partial view of company revenue and are not purely retail. TAM and SAM are unchanged. Sensibull, Quantsapp and OI Pulse are shown separately and excluded from the totals, as explained in the footnote above; Quantra/QuantInsti (education) is also outside this pure-play set."}</>,
          ]} />

        </Section>

        <Section id="strengths" title={"10. Strengths and Weaknesses"}>

          <Table
            head={["Platform", "Strengths", "Weaknesses"]}
            rows={[
              ["OpenAlgo", "Free, 40 plugins, local + remote MCP, CLI", "User runs VPS and static IP"],
              ["Zerodha Kite", "#1 SDK, free MCP, free Kite CLI (no static IP), API fee waiver", "One broker; Streak gone"],
              ["Dhan", "Free trading API, deep data, MCP, Dhan Cloud (pay per use)", "Data API costs Rs 499 to 999"],
              ["FYERS", "Free API, Automate, MCP", "Prime adds a fee"],
              ["Upstox", "Free APIs, skill for trading", "MCP is read-only"],
              ["Angel One", "Free APIs, #2 SDK", "No official MCP found"],
              ["Groww", "Largest NSE client base, MCP", "Paid API"],
              ["Tradetron", "85+ brokers, marketplace", "Provisional; plan per exchange set"],
              ["AlgoTest", "Options simulator, AI Signals", "Provisional; complex credits"],
              ["QuantMan", "Final empanelment, options tools", "Rs 1,300 to 5,434/month"],
              ["Delta Exchange", "Bot, webhooks, MCP, OpenAlgo", "Derivatives risk"],
              ["CoinDCX", "2.33 cr users, OpenAlgo plugin", "0.50% spot fee; no official MCP"],
              ["Pi42", "20 orders/s, TV webhooks", "No spot"],
              ["Mudrex", "Official MCP", "No sandbox"],
              ["Volrix Trade", "Free Apache 2.0 self-hosted desk; 10 brokers incl. Delta Exchange; paper trading; built-in MCP with confirmation", "Very new (repo created 21 Dec 2026, v0.1.x, 14 GitHub stars); no backtesting inside Trade (volrix.ai is separate); user runs Docker server and static IP"],
            ]}
          />

        </Section>

        <Section id="what-to-pick" title={"11. What to Pick"}>

          <Table
            head={["Trader type", "Stack", "Fixed monthly cost"]}
            rows={[
              ["Python / open-source coder", "OpenAlgo + free broker API + CoinDCX/Delta", "~Rs 600 (VPS)"],
              ["AI-native trader", "Kite MCP or Kite CLI, Dhan MCP, Delta MCP or OpenAlgo MCP", "Rs 0 to 600"],
              ["No-code options seller", "AlgoTest, QuantMan or Tradetron", "Rs 1,416 to 3,894"],
              ["Single-broker beginner", "FYERS Automate, Nubra Cloud, 5paisa AlgoSpace", "Rs 0"],
              ["Crypto derivatives algo trader", "Delta Exchange India or Pi42", "Rs 0 + trading fees"],
            ]}
          />

        </Section>

        <Section id="sources" title="Sources">
          <div className="space-y-8">
            {sources.map((g) => (
              <div key={g.title}>
                <h3 className="text-lg font-semibold text-on-surface mb-3">{g.title}</h3>
                {g.blocks.map((block, bi) => {
                  if (block.type === 'list') return (
                    <ol key={bi} className="space-y-2 mb-4 text-sm text-on-surface-variant leading-relaxed">
                      {block.items.map((s) => (
                        <li key={s.n} className="flex gap-3">
                          <span className="font-label text-on-surface shrink-0 w-9 text-right">{s.n}.</span>
                          <span className="min-w-0 break-words">{linkify(s.text)}</span>
                        </li>
                      ))}
                    </ol>
                  )
                  if (block.type === 'heading') return <h4 key={bi} className="font-semibold text-on-surface mt-5 mb-3">{block.text}</h4>
                  if (block.type === 'table') return <div key={bi}><Table head={block.head} rows={block.rows.map((row) => row.map((cell, ci) => <span key={ci}>{linkify(cell)}</span>))} /></div>
                  return <p key={bi} className="text-sm text-on-surface-variant leading-relaxed mb-4 break-words">{linkify(block.text)}</p>
                })}
              </div>
            ))}
          </div>
        </Section>

        <div className="rounded-xl ghost-border surface-low p-6 md:p-6 text-center">
          <FileText className="h-8 w-8 text-primary mx-auto mb-3" aria-hidden="true" />
          <p className="text-lg font-semibold text-on-surface mb-1">Get the full report</p>
          <p className="text-on-surface-variant mb-5">The PDF has the complete research, charts and source list.</p>
          <DownloadButton pdfMeta={pdfMeta} />
        </div>
      </article>
    </div>
  )
}
