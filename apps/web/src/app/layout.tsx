import type { Metadata, Viewport } from "next"
import { Archivo, Manrope, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
})

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "dotly agents | Tu co-fundador con IA",
  description: "El sistema operativo de IA para emprendedores en solitario de LATAM.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "dotly agents",
  },
}

export const viewport: Viewport = {
  themeColor: "#0B0B10",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        style={{
          "--da-font-display": `var(--font-archivo), system-ui, sans-serif`,
          "--da-font-ui":      `var(--font-manrope), system-ui, sans-serif`,
          "--da-font-mono":    `var(--font-jetbrains-mono), ui-monospace, monospace`,
        } as React.CSSProperties}
        className={`${archivo.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
