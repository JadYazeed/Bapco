"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { cn } from "@/lib/utils"

export function AppShell({
  children,
  activeModule,
}: {
  children: React.ReactNode
  activeModule: string
}) {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024
      setIsMobile(mobile)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleModuleChange = (moduleId: string) => {
    router.push(`/?module=${encodeURIComponent(moduleId)}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        activeModule={activeModule}
        onModuleChange={handleModuleChange}
        isMobileOpen={isMobileMenuOpen}
        onMobileToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      <main className={cn("p-4 lg:p-6 transition-all duration-300 overflow-y-auto", !isMobile && "ml-80")}>
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  )
}
