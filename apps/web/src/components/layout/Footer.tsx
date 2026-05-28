import Link from "next/link"

function DotlyGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" fill="none">
      <line x1="32" y1="32" x2="32" y2="12"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="52" y2="32"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="32" y2="52"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="12" y2="32"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <circle cx="32" cy="32" r="9"   fill="#7C6BFF"/>
      <circle cx="32" cy="9"  r="3.5" fill="#FAFAFA"/>
      <circle cx="55" cy="32" r="3.5" fill="#FAFAFA"/>
      <circle cx="32" cy="55" r="3.5" fill="#FAFAFA"/>
      <circle cx="9"  cy="32" r="3.5" fill="#FAFAFA"/>
    </svg>
  )
}

export function Footer() {
  return (
    <footer
      className="px-4 py-12"
      style={{ borderTop: "1px solid var(--da-border)", background: "var(--da-bg)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <DotlyGlyph size={24} />
              <span
                className="text-[13px] tracking-tight"
                style={{
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  color: "var(--da-text)",
                }}
              >
                DOTLY<span style={{ color: "var(--da-violet)" }}>AGENTS</span>
              </span>
            </div>
            <p className="text-sm max-w-xs leading-relaxed" style={{ color: "var(--da-text-4)" }}>
              El primer co-fundador con IA diseñado exclusivamente para negocios en dot-ly.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div className="space-y-3">
              <p className="font-medium" style={{ color: "var(--da-text-2)" }}>Producto</p>
              <div className="space-y-2">
                <Link href="/agentes" className="block transition-colors" style={{ color: "var(--da-text-4)" }}>Agentes</Link>
                <Link href="/pricing" className="block transition-colors" style={{ color: "var(--da-text-4)" }}>Precios</Link>
                <Link href="/register" className="block transition-colors" style={{ color: "var(--da-text-4)" }}>Empezar</Link>
              </div>
            </div>
            <div className="space-y-3">
              <p className="font-medium" style={{ color: "var(--da-text-2)" }}>Legal</p>
              <div className="space-y-2">
                <Link href="/privacy" className="block transition-colors" style={{ color: "var(--da-text-4)" }}>Privacidad</Link>
                <Link href="/terms" className="block transition-colors" style={{ color: "var(--da-text-4)" }}>Términos</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid var(--da-border)" }}>
          <p className="text-xs" style={{ color: "var(--da-text-4)" }}>
            © 2026 dotly agents · Hecho en Costa Rica para LATAM
          </p>
          <p className="text-xs" style={{ color: "var(--da-text-4)" }}>
            Requiere cuenta activa en{" "}
            <a href="https://dot-ly.com/saas" target="_blank" rel="noopener noreferrer" className="transition-colors" style={{ color: "var(--da-text-3)" }}>
              dot-ly.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
