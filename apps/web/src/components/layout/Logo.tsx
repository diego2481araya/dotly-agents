import Link from "next/link"

interface DotlyLogoProps {
  size?: number
  showWordmark?: boolean
  href?: string
}

export function DotlyLogo({ size = 28, showWordmark = true, href = "/" }: DotlyLogoProps) {
  const symbol = (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <line x1="40" y1="40" x2="40" y2="10" stroke="var(--da-border-strong)" strokeWidth="1.5" />
      <line x1="40" y1="40" x2="70" y2="40" stroke="var(--da-border-strong)" strokeWidth="1.5" />
      <line x1="40" y1="40" x2="40" y2="70" stroke="var(--da-border-strong)" strokeWidth="1.5" />
      <line x1="40" y1="40" x2="10" y2="40" stroke="var(--da-border-strong)" strokeWidth="1.5" />
      <circle cx="40" cy="40" r="18" fill="var(--da-violet)" />
      <circle cx="40" cy="6"  r="5" fill="var(--da-text)" />
      <circle cx="74" cy="40" r="5" fill="var(--da-text)" />
      <circle cx="40" cy="74" r="5" fill="var(--da-text)" />
      <circle cx="6"  cy="40" r="5" fill="var(--da-text)" />
    </svg>
  )

  const wordmark = showWordmark && (
    <span
      className="text-sm leading-none"
      style={{
        fontFamily: "var(--da-font-display)",
        fontWeight: 900,
        letterSpacing: "-0.04em",
      }}
    >
      <span style={{ color: "var(--da-text)" }}>DOTLY</span>
      <span style={{ color: "var(--da-violet)" }}>AGENTS</span>
    </span>
  )

  return (
    <Link href={href} className="flex items-center gap-2.5">
      {symbol}
      {wordmark}
    </Link>
  )
}
