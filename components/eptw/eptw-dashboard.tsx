"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, AlertTriangle, Shield, Activity, Clock, Calendar, MapPin } from "lucide-react"
import { PermitsList } from "./permits/permits-list"
import { PermitForm } from "./permits/permit-form"
import { PermitDetailsDialog } from "./permits/permit-details-dialog"

type EptwView = "dashboard" | "permits" | "new-permit"

type EptwDashboardProps = {
  initialView?: EptwView
}

export function EPTWDashboard({ initialView }: EptwDashboardProps) {
  const [activeView, setActiveView] = useState<EptwView>(initialView ?? "dashboard")
  const [stats, setStats] = useState({
    totalPermits: 0,
    activePermits: 0,
    pendingApproval: 0,
    completedToday: 0,
    highRiskPermits: 0,
    isolationsActive: 0,
    gasTestsDue: 0,
    expiringSoon: 0,
  })
  const [recentPermits, setRecentPermits] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [detailsPermitId, setDetailsPermitId] = useState<string | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  useEffect(() => {
    if (initialView) setActiveView(initialView)
  }, [initialView])

  useEffect(() => {
    if (activeView === "dashboard") {
      fetchDashboardData()
    }
  }, [activeView])

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("/api/eptw/permits?page=1&pageSize=5")
      const payload = await res.json().catch(() => null)

      if (!res.ok || !payload) {
        console.error("[v0] Error fetching EPTW dashboard data:", payload)
        setLoading(false)
        return
      }

      const permits = Array.isArray(payload.data) ? payload.data : []
      const statsFromApi = payload.stats ?? {}

      setStats({
        totalPermits: statsFromApi.total || 0,
        activePermits: statsFromApi.active || 0,
        pendingApproval: statsFromApi.pendingApproval || 0,
        completedToday: 3,
        highRiskPermits: statsFromApi.highRisk || 0,
        isolationsActive: 0,
        gasTestsDue: 2,
        expiringSoon: 4,
      })

      setRecentPermits(permits || [])
    } catch (error) {
      console.error("[v0] Error fetching EPTW dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const kpiCards = [
    {
      title: "Active Permits",
      value: stats.activePermits,
      total: stats.totalPermits,
      icon: FileText,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      title: "Pending Approval",
      value: stats.pendingApproval,
      icon: Clock,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      title: "High Risk Permits",
      value: stats.highRiskPermits,
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Active Isolations",
      value: stats.isolationsActive,
      icon: Shield,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
  ]

  const getRiskBadgeColor = (risk: string) => {
    switch (risk?.toLowerCase()) {
      case "extreme":
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
      case "very low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Issued":
      case "In Progress":
        return "default"
      case "Approved":
        return "secondary"
      case "Under Review":
        return "outline"
      case "Closed":
        return "outline"
      default:
        return "outline"
    }
  }

  if (activeView === "permits") {
    return <PermitsList onNewPermit={() => setActiveView("new-permit")} />
  }

  if (activeView === "new-permit") {
    return (
      <PermitForm
        onCancel={() => setActiveView("permits")}
        onDone={() => setActiveView("permits")}
      />
    )
  }

  return (
    <div className="space-y-6">
      <PermitDetailsDialog
        permitId={detailsPermitId}
        open={detailsOpen}
        onOpenChange={(open) => {
          setDetailsOpen(open)
          if (!open) setDetailsPermitId(null)
        }}
      />
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-12">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-balance">Electronic Permit to Work</h1>
          <p className="text-muted-foreground mt-1">Manage safe work permits, isolations, and certifications</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => setActiveView("new-permit")}>
            <FileText className="w-4 h-4 mr-2" />
            New Permit
          </Button>
          <Button variant="outline" onClick={() => setActiveView("permits")}>
            <Calendar className="w-4 h-4 mr-2" />
            View All
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {kpiCards.map((kpi, index) => (
          <Card key={index} className="hover:shadow-md transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loading ? "..." : kpi.value}
                {kpi.total && <span className="text-muted-foreground text-lg">/{kpi.total}</span>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="permits">Recent Permits</TabsTrigger>
          <TabsTrigger value="alerts">Alerts & Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Permit Status Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Permit Status Distribution</CardTitle>
                <CardDescription>Current status of all permits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-chart-1" />
                      <span className="text-sm">Issued / In Progress</span>
                    </div>
                    <span className="font-medium">{stats.activePermits}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-secondary" />
                      <span className="text-sm">Pending Approval</span>
                    </div>
                    <span className="font-medium">{stats.pendingApproval}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-chart-2" />
                      <span className="text-sm">Completed Today</span>
                    </div>
                    <span className="font-medium">{stats.completedToday}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-muted" />
                      <span className="text-sm">Draft</span>
                    </div>
                    <span className="font-medium">
                      {stats.totalPermits - stats.activePermits - stats.pendingApproval - stats.completedToday}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
                <CardDescription>Important metrics at a glance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                    <span className="text-sm font-medium">High Risk Permits</span>
                  </div>
                  <Badge variant="destructive">{stats.highRiskPermits}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-chart-2" />
                    <span className="text-sm font-medium">Active Isolations</span>
                  </div>
                  <Badge variant="secondary">{stats.isolationsActive}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-secondary" />
                    <span className="text-sm font-medium">Gas Tests Due</span>
                  </div>
                  <Badge variant="outline">{stats.gasTestsDue}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-secondary" />
                    <span className="text-sm font-medium">Expiring Soon</span>
                  </div>
                  <Badge variant="outline">{stats.expiringSoon}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="permits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Permits</CardTitle>
              <CardDescription>Latest permit activities</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading permits...</div>
              ) : recentPermits.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No permits found</div>
              ) : (
                <div className="space-y-4">
                  {recentPermits.map((permit) => (
                    <div
                      key={permit.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{permit.permitNumber}</span>
                          <Badge variant={getStatusBadgeColor(permit.status)}>{permit.status}</Badge>
                          <Badge variant={getRiskBadgeColor(permit.riskLevel)}>{permit.riskLevel}</Badge>
                        </div>
                        <h4 className="font-medium text-sm mb-1">{permit.workTitle}</h4>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            {permit.permitType}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {permit.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(permit.plannedStartDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setDetailsPermitId(permit.id)
                          setDetailsOpen(true)
                        }}
                      >
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alerts & Notifications</CardTitle>
              <CardDescription>Important items requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-lg border border-destructive/20 bg-destructive/5">
                  <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm mb-1">Gas Test Required</h4>
                    <p className="text-sm text-muted-foreground">
                      Permit SWP-2025-002 requires gas testing before work can commence
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Due in 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-lg border border-secondary/20 bg-secondary/5">
                  <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm mb-1">Permit Expiring Soon</h4>
                    <p className="text-sm text-muted-foreground">
                      4 permits will expire within the next 24 hours and may need renewal
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Review required</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-lg border border-chart-2/20 bg-chart-2/5">
                  <Shield className="w-5 h-5 text-chart-2 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm mb-1">Isolation Verification Pending</h4>
                    <p className="text-sm text-muted-foreground">
                      Isolation plan ISO-2025-001 requires field verification before permit can be issued
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Assigned to Mike Davis</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
