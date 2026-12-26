import { withOg } from "@/lib/og"
import { metadata as section } from "./metadata"

// The page is a client component, which cannot export metadata.
export const metadata = withOg(section, "assist", "/assist")

export default function Layout({ children }) {
  return children
}
