// The page is a client component, which cannot export metadata, so this
// server layout carries it. Without it the page inherited the home page's
// title and canonical, and Google treated it as a duplicate of the home page.
const SITE = "https://openalgo.in"
const TITLE = "Privacy Policy | OpenAlgo"
const DESCRIPTION =
  "The OpenAlgo privacy policy: the OpenAlgo you host yourself and this website use no analytics, telemetry or tracking cookies. Includes the policies for OpenAlgo Assist and the OpenAlgo Mobile and TV apps."
const IMAGE = { url: `${SITE}/assets/images/og-image.png`, width: 1200, height: 630, alt: TITLE, type: "image/png" }

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { type: "website", siteName: "OpenAlgo", url: `${SITE}/privacy-policy`, title: TITLE, description: DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE.url] },
}

export default function Layout({ children }) {
  return children
}
