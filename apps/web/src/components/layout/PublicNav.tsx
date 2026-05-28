"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const links = [
  { href: "/agentes", label: "Agentes" },
  { href: "/pricing", label: "Precios" },
  { href: "/about", label: "Nosotros" },
]

function DotlyGlyph({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" fill="none">
      <line x1="32" y1="32" x2="32" y2="12"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="52" y2="32"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="32" y2="52"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="12" y2="32"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <circle cx="32" cy="32" r="9" fill="#7C6BFF"/>
      <circle cx="32" cy="9"  r="3.5" fill="#FAFAFA"/>
      <circle cx="55" cy="32" r="3.5" fill="#FAFAFA"/>
      <circle cx="32" cy="55" r="3.5" fill="#FAFAFA"/>
      <circle cx="9"  cy="32" r="3.5" fill="#FAFAFA"/>
    </svg>
  )
}

export function PublicNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        background: "rgba(21,21,30,.85)",
        borderColor: "var(--da-border)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <DotlyGlyph size={28} />
          <span
            className="tracking-tight text-[15px]"
            style={{
              fontFamily: "var(--da-font-display)",
              fontWeight: 900,
              color: "var(--da-text)",
              letterSpacing: "-0.04em",
            }}
          >
            DOTLY<span style={{ color: "var(--da-violet)" }}>AGENTS</span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm transition-colors"
              style={{
                color: pathname === l.href ? "var(--da-text)" : "var(--da-text-3)",
                fontFamily: "var(--da-font-ui)",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--da-text)")}
              onMouseLeave={e => (e.currentTarget.style.color = pathname === l.href ? "var(--da-text)" : "var(--da-text-3)")}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA desktop */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login">
            <Button
              variant="ghost"
              size="sm"
              className="text-sm"
              style={{ color: "var(--da-text-3)" }}
            >
              Entrar
            </Button>
          </Link>
          <Link href="/register">
            <Button
              size="sm"
              className="text-sm rounded-lg px-4 text-white font-semibold"
              style={{ background: "var(--da-violet)" }}
            >
              Conectar dot-ly
            </Button>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-1 transition-colors"
          style={{ color: "var(--da-text-3)" }}
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t px-4 py-4 space-y-3"
          style={{
            background: "var(--da-bg-elevated)",
            borderColor: "var(--da-border)",
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm transition-colors"
              style={{ color: "var(--da-text-2)" }}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-2 space-y-2">
            <Link href="/login" onClick={() => setOpen(false)}>
              <Button
                variant="ghost"
                className="w-full justify-start"
                style={{ color: "var(--da-text-3)" }}
              >
                Entrar
              </Button>
            </Link>
            <Link href="/register" onClick={() => setOpen(false)}>
              <Button
                className="w-full rounded-lg text-white"
                style={{ background: "var(--da-violet)" }}
              >
                Conectar dot-ly
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
