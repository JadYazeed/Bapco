import type React from "react"
import { AppShell } from "@/components/app-shell"

export default function BbsmLayout({ children }: { children: React.ReactNode }) {
  return <AppShell activeModule="bbsm-observations">{children}</AppShell>
}
