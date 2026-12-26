// The text blocks of the legal pages written in English only: the OpenAlgo Assist section of the
// privacy policy and its terms (app/assist/terms).

export const P = ({ children }) => <p className="text-on-surface-variant leading-relaxed mb-4">{children}</p>

export const H3 = ({ children }) => (
  <h3 className="text-lg font-semibold text-on-surface mt-8 mb-3">{children}</h3>
)

export const B = ({ children }) => <strong className="text-on-surface">{children}</strong>

export const A = ({ href, children }) => (
  <a
    href={href}
    className="text-primary underline underline-offset-4"
    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
  >
    {children}
  </a>
)

export function Bullets({ items }) {
  return (
    <ul className="space-y-2 text-on-surface-variant mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}
