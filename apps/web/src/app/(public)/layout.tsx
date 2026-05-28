import { PublicNav } from "@/components/layout/PublicNav"
import { Footer } from "@/components/layout/Footer"

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--da-bg)" }}>
      <PublicNav />
      <main className="flex-1 pt-14">{children}</main>
      <Footer />
    </div>
  )
}
