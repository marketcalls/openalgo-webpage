// The page is a client component (it follows the language switcher), so this server
// layout carries the metadata.
const SITE = "https://openalgo.in"
const TITLE = "Licensing | OpenAlgo"
const DESCRIPTION =
  "How OpenAlgo, a complete trading ecosystem, is licensed: what traders, prop desks, brokers and fintech companies can and cannot do with the AGPL 3.0 core apps, why your strategies and OpenScript code stay yours (MIT and Apache 2.0 SDKs), the monetization rules and a detailed FAQ."
const IMAGE = { url: `${SITE}/assets/images/og-image.png`, width: 1200, height: 630, alt: TITLE, type: "image/png" }

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/licensing" },
  openGraph: { type: "website", siteName: "OpenAlgo", url: `${SITE}/licensing`, title: TITLE, description: DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE.url] },
}

export default function Layout({ children }) {
  return children
}
