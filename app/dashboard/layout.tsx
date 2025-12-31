import type React from "react"
import { AppShell } from "@/components/app-shell"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <AppShell activeModule="dashboard">{children}</AppShell>
}
