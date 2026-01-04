"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { BBSMDashboard } from "@/components/bbsm/bbsm-dashboard"
import { BBSMObservations } from "@/components/bbsm/bbsm-observations"
import { BBSMAnalytics } from "@/components/bbsm/bbsm-analytics"
import { BBSMReports } from "@/components/bbsm/bbsm-reports"
import { CERPDashboard } from "@/components/cerp/cerp-dashboard"
import { ReportsDashboard } from "@/components/reports/reports-dashboard"
import { OHIHDashboard } from "@/components/ohih/ohih-dashboard"
import { RTSBDashboard } from "@/components/rtsb/rtsb-dashboard"
import { PSDSDashboard } from "@/components/psds/psds-dashboard"
import { PSSRDashboard } from "@/components/pssr/pssr-dashboard"
import { SCRPDashboard } from "@/components/scrp/scrp-dashboard"
import { SettingsDashboard } from "@/components/settings/settings-dashboard"
import { EPTWDashboard } from "@/components/eptw/eptw-dashboard"
import { EMOCDashboard } from "@/components/emoc/emoc-dashboard"
import { IncidentDashboard } from "@/components/incident/incident-dashboard"
import { CAPADashboard } from "@/components/capa/capa-dashboard"
import { AuditDashboard } from "@/components/audit/audit-dashboard"
import { EnvironmentDashboard } from "@/components/environment/environment-dashboard"
import { RiskDashboard } from "@/components/risk/risk-dashboard"
import { EptwPlaceholder } from "@/components/eptw/eptw-placeholder"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle, Clock, Eye, MapPin, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { mockObservations, mockActionItems } from "@/lib/mock-data/observations"

export default function HomePage() {
  const searchParams = useSearchParams()
  const [activeModule, setActiveModule] = useState("dashboard")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const moduleParam = searchParams.get("module")
    if (moduleParam) setActiveModule(moduleParam)
  }, [searchParams])

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024
      setIsMobile(mobile)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const renderModule = () => {
    switch (activeModule) {
      case "eptw":
        return <EPTWDashboard />
      case "eptw-dashboard":
        return <EPTWDashboard initialView="dashboard" />
      case "eptw-permits":
        return <EPTWDashboard initialView="permits" />
      case "eptw-jsa-rams":
        return <EptwPlaceholder title="JSA/RAMS" description="Job Safety Analysis and Risk Assessment Method Statement" />
      case "eptw-isolation":
        return <EptwPlaceholder title="Isolation & LOTO" description="Isolation planning and Lockout/Tagout control" />
      case "eptw-simops":
        return <EptwPlaceholder title="SIMOPS" description="Simultaneous operations planning and coordination" />
      case "eptw-competency":
        return <EptwPlaceholder title="Competency" description="Competency management for permit roles and approvals" />
      case "bbsm":
        return <BBSMDashboard />
      case "bbsm-observations":
        return <BBSMObservations />
      case "bbsm-analytics":
        return <BBSMAnalytics />
      case "bbsm-reports":
        return <BBSMReports />
      case "cerp":
      case "cerp-planning":
      case "cerp-drills":
      case "cerp-kpis":
        return <CERPDashboard />
      case "ohih":
      case "ohih-ih-dashboard":
      case "ohih-oh-dashboard":
      case "ohih-assessments":
      case "ohih-monitoring":
      case "ohih-surveillance":
        return <OHIHDashboard />
      case "rtsb":
      case "rtsb-sce":
      case "rtsb-barriers":
      case "rtsb-soe":
      case "rtsb-risk":
      case "rtsb-integrity":
      case "rtsb-monitoring":
        return <RTSBDashboard />
      case "psds":
      case "psds-management":
      case "psds-reviews":
      case "psds-compliance":
        return <PSDSDashboard />
      case "pssr":
      case "pssr-reviews":
      case "pssr-checklist":
      case "pssr-approvals":
        return <PSSRDashboard />
      case "scrp":
      case "scrp-reports":
      case "scrp-templates":
      case "scrp-dashboard":
        return <SCRPDashboard />
      case "reports":
        return <ReportsDashboard />
      case "settings":
        return <SettingsDashboard />
      case "emoc":
      case "emoc-dashboard":
      case "emoc-requests":
      case "emoc-approvals":
      case "emoc-implementation":
        return <EMOCDashboard />
      case "incident":
      case "incident-dashboard":
      case "incident-reports":
      case "incident-investigation":
      case "incident-tracking":
        return <IncidentDashboard />
      case "capa":
      case "capa-dashboard":
      case "capa-corrective":
      case "capa-preventive":
      case "capa-tracking":
        return <CAPADashboard />
      case "audit":
      case "audit-dashboard":
      case "audit-schedule":
      case "audit-findings":
      case "audit-reports":
        return <AuditDashboard />
      case "environment":
      case "environment-dashboard":
      case "environment-monitoring":
      case "environment-compliance":
      case "environment-reporting":
        return <EnvironmentDashboard />
      case "risk":
      case "risk-dashboard":
      case "risk-register":
      case "risk-assessment":
      case "risk-mitigation":
        return <RiskDashboard />
      default:
        return <DashboardHome />
    }
  }

  const DashboardHome = () => {
    const [stats, setStats] = useState({
      totalObservations: 0,
      atRiskBehaviors: 0,
      totalActions: 0,
      openActions: 0,
      closedActions: 0,
    })
    const [recentObservations, setRecentObservations] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
      const fetchDashboardData = async () => {
        try {
          await new Promise((resolve) => setTimeout(resolve, 500))

          const totalObs = mockObservations.length
          const atRisk = mockObservations.filter((o) => o.type === "At-Risk").length
          const totalAct = mockActionItems.length
          const openAct = mockActionItems.filter((a) => a.status === "Open").length
          const closedAct = mockActionItems.filter((a) => a.status === "Closed").length

          setStats({
            totalObservations: totalObs,
            atRiskBehaviors: atRisk,
            totalActions: totalAct,
            openActions: openAct,
            closedActions: closedAct,
          })

          setRecentObservations(mockObservations.slice(0, 4))
        } catch (error) {
          console.error("[v0] Error fetching dashboard data:", error)
        } finally {
          setLoading(false)
        }
      }

      fetchDashboardData()
    }, [])

    const openPercentage = stats.totalActions > 0 ? Math.round((stats.openActions / stats.totalActions) * 100) : 0
    const closedPercentage = 100 - openPercentage

    const kpiCards = [
      {
        title: "Total Observations",
        value: loading ? "..." : stats.totalObservations.toString(),
        change: "+12%",
        trend: "up",
        icon: Eye,
        color: "text-primary",
        bgColor: "bg-white",
        borderColor: "border-primary/20",
        href: "/dashboard/observations",
        clickable: true,
      },
      {
        title: "At-Risk Behaviors",
        value: loading ? "..." : stats.atRiskBehaviors.toString(),
        change: "-8%",
        trend: "down",
        icon: AlertTriangle,
        color: "text-destructive",
        bgColor: "bg-white",
        borderColor: "border-destructive/20",
        href: "/dashboard/at-risk-behaviors",
        clickable: true,
      },
      {
        title: "Completed Drills",
        value: "24/28",
        change: "86%",
        trend: "up",
        icon: CheckCircle,
        color: "text-success",
        bgColor: "bg-white",
        borderColor: "border-success/20",
        href: "/dashboard/completed-drills",
        clickable: true,
      },
      {
        title: "Actions",
        value: loading ? "..." : stats.totalActions.toString(),
        change: "+5%",
        trend: "up",
        icon: Clock,
        color: "text-warning",
        bgColor: "bg-white",
        borderColor: "border-warning/20",
        href: "/dashboard/open-actions",
        clickable: true,
        showPercentage: true,
        openPercentage,
        closedPercentage,
        openCount: stats.openActions,
        closedCount: stats.closedActions,
      },
    ]

    const recentActivities = loading
      ? []
      : recentObservations.map((obs) => ({
          type: "observation",
          title: `${obs.type} observation - ${obs.category}`,
          description: obs.description || "No description provided",
          time: new Date(obs.created_at).toLocaleString(),
          priority: obs.severity === "Critical" ? "high" : obs.severity === "Major" ? "medium" : "low",
          icon: obs.type === "At-Risk" ? AlertTriangle : Eye,
        }))

    return (
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-balance">OSOS QHSE</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-success/10 text-success border-success/20">
              System Online
            </Badge>
            <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
              {stats.atRiskBehaviors} At-Risk
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {kpiCards.map((kpi, index) => {
            const cardContent = (
              <Card
                key={index}
                className={cn(
                  "border-2 transition-all",
                  kpi.borderColor,
                  kpi.clickable && "hover:shadow-lg cursor-pointer hover:scale-[1.02]",
                )}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                  <div
                    className={cn(
                      "p-2 rounded-lg",
                      kpi.color === "text-primary"
                        ? "bg-primary/10"
                        : kpi.color === "text-destructive"
                          ? "bg-destructive/10"
                          : kpi.color === "text-success"
                            ? "bg-success/10"
                            : "bg-warning/10",
                    )}
                  >
                    <kpi.icon className={cn("w-5 h-5", kpi.color)} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className={cn("text-2xl font-bold", kpi.color)}>{kpi.value}</div>
                  {kpi.showPercentage ? (
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-warning font-medium">Open: {kpi.openPercentage}%</span>
                        <span className="text-success font-medium">Closed: {kpi.closedPercentage}%</span>
                      </div>
                      <div className="flex gap-1 h-2 rounded-full overflow-hidden bg-muted">
                        <div className="bg-warning transition-all" style={{ width: `${kpi.openPercentage}%` }} />
                        <div className="bg-success transition-all" style={{ width: `${kpi.closedPercentage}%` }} />
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-warning font-medium">{kpi.openCount} open</span>
                        <span className="text-success font-medium">{kpi.closedCount} closed</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-xs mt-1">
                      <TrendingUp className={cn("w-3 h-3", kpi.trend === "up" ? "text-success" : "text-destructive")} />
                      <span className={cn("font-medium", kpi.trend === "up" ? "text-success" : "text-destructive")}>
                        {kpi.change}
                      </span>
                      <span className="text-muted-foreground">from last month</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )

            return kpi.clickable && kpi.href ? (
              <Link key={index} href={kpi.href}>
                {cardContent}
              </Link>
            ) : (
              <div key={index}>{cardContent}</div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Recent Activities
              </CardTitle>
              <CardDescription>Latest safety observations and system activities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                <div className="text-center text-muted-foreground py-8">Loading recent activities...</div>
              ) : recentActivities.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">No recent activities</div>
              ) : (
                recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg border-2 hover:shadow-md transition-all"
                  >
                    <div
                      className={cn(
                        "p-2 rounded-lg",
                        activity.priority === "high"
                          ? "bg-destructive/10 text-destructive border-2 border-destructive/20"
                          : activity.priority === "medium"
                            ? "bg-warning/10 text-warning border-2 border-warning/20"
                            : "bg-muted text-muted-foreground border-2 border-border",
                      )}
                    >
                      <activity.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="font-medium text-sm">{activity.title}</h4>
                        <Badge
                          variant={
                            activity.priority === "high"
                              ? "destructive"
                              : activity.priority === "medium"
                                ? "secondary"
                                : "outline"
                          }
                          className={cn(
                            "text-xs w-fit",
                            activity.priority === "medium" && "bg-warning/10 text-warning border-warning/20",
                          )}
                        >
                          {activity.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground text-pretty">{activity.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                className="w-full justify-start gap-2 hover:bg-primary/10 hover:text-primary hover:border-primary/20 bg-transparent"
                variant="outline"
              >
                <Eye className="w-4 h-4 text-primary" />
                Submit Observation
              </Button>
              <Button
                className="w-full justify-start gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 bg-transparent"
                variant="outline"
              >
                <AlertTriangle className="w-4 h-4 text-destructive" />
                Report Incident
              </Button>
              <Button
                className="w-full justify-start gap-2 hover:bg-warning/10 hover:text-warning hover:border-warning/20 bg-transparent"
                variant="outline"
              >
                <MapPin className="w-4 h-4 text-warning" />
                Emergency Response
              </Button>
              <Button
                className="w-full justify-start gap-2 hover:bg-success/10 hover:text-success hover:border-success/20 bg-transparent"
                variant="outline"
              >
                <Calendar className="w-4 h-4 text-success" />
                Schedule Drill
              </Button>
              <Button
                className="w-full justify-start gap-2 hover:bg-primary/10 hover:text-primary hover:border-primary/20 bg-transparent"
                variant="outline"
              >
                <BarChart3 className="w-4 h-4 text-primary" />
                View Reports
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        isMobileOpen={isMobileMenuOpen}
        onMobileToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      <main className={cn("p-4 lg:p-6 transition-all duration-300 overflow-y-auto", !isMobile && "ml-80")}>
        <div className="max-w-7xl mx-auto">{renderModule()}</div>
      </main>
    </div>
  )
}
