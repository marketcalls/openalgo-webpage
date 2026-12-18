// Metadata for /features. OpenAlgo is always described as a complete trading ecosystem.
const SITE = "https://openalgo.in"
const TITLE = "Features | OpenAlgo"
const DESCRIPTION =
  "Explore OpenAlgo, a complete trading ecosystem: charting terminal, OpenScript, AI agent with automations, 20-tool options and portfolio suite, Analyzer sandbox, strategy hosting, and 40 broker plugins, plus Desktop, Mobile and TV apps."
const KEYWORDS =
  "OpenAlgo features, complete trading ecosystem, open source trading, charting terminal, OpenScript, AI trading agent, options analytics, options strategy builder, option chain, Greeks, open interest, portfolio backtester, SIP backtester, sector rotation, broker API, Python strategies, self-hosted trading"
const IMAGE = { url: SITE + "/assets/og/features.png", width: 1200, height: 630, alt: "OpenAlgo Features", type: "image/png" }

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: "/features" },
  openGraph: { type: "website", siteName: "OpenAlgo", url: SITE + "/features", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE.url] },
}
