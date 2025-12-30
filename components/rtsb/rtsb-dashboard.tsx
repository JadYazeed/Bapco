"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, AlertTriangle, TrendingUp, Activity, Settings, BarChart3, Clock, Zap } from "lucide-react"
import { SCEManagement } from "./sce-management"
import { BarrierManagement } from "./barrier-management"
import { SOEMonitoring } from "./soe-monitoring"
import { RiskRegister } from "./risk-register"
import { AssetIntegrityStandards } from "./asset-integrity-standards"
import { RealtimeMonitoring } from "./realtime-monitoring"

export function RTSBDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const kpiCards = [
    {
      title: "Safety Critical Equipment",
      value: "342",
      change: "+2%",
      trend: "up",
      icon: Shield,
      color: "text-chart-1",
      description: "Total SCE items monitored",
    },
    {
      title: "Barrier Health",
      value: "87%",
      change: "-3%",
      trend: "down",
      icon: Activity,
      color: "text-chart-2",
      description: "Overall barrier integrity",
    },
    {
      title: "SOE Deviations",
      value: "23",
      change: "+15%",
      trend: "up",
      icon: AlertTriangle,
      color: "text-destructive",
      description: "Active operating envelope breaches",
    },
    {
      title: "Risk Score",
      value: "4.2",
      change: "-8%",
      trend: "down",
      icon: TrendingUp,
      color: "text-chart-3",
      description: "Overall risk assessment",
    },
  ]

  const criticalAlerts = [
    {
      id: 1,
      type: "barrier",
      title: "Fire Detection System Impaired",
      description: "Unit 3 - Detector offline for maintenance",
      severity: "high",
      time: "15 min ago",
      icon: AlertTriangle,
    },
    {
      id: 2,
      type: "soe",
      title: "Temperature Excursion",
      description: "Reactor R-101 exceeding safe operating limit",
      severity: "critical",
      time: "32 min ago",
      icon: Zap,
    },
    {
      id: 3,
      type: "sce",
      title: "Pressure Relief Valve Test Overdue",
      description: "PSV-205 inspection due 3 days ago",
      severity: "medium",
      time: "2 hours ago",
      icon: Clock,
    },
  ]

  const barrierStatus = [
    { name: "Fire & Gas Detection", status: "healthy", count: 45, impaired: 2 },
    { name: "Emergency Shutdown", status: "degraded", count: 28, impaired: 5 },
    { name: "Pressure Relief", status: "healthy", count: 67, impaired: 1 },
    { name: "Process Containment", status: "critical", count: 89, impaired: 12 },
    { name: "Ignition Control", status: "healthy", count: 34, impaired: 0 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "degraded":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "critical":
        return "text-destructive bg-destructive/10 border-destructive/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "high":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "medium":
        return "text-chart-3 bg-chart-3/10 border-chart-3/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  if (activeTab !== "overview") {
    switch (activeTab) {
      case "sce":
        return <SCEManagement />
      case "barriers":
        return <BarrierManagement />
      case "soe":
        return <SOEMonitoring />
      case "risk":
        return <RiskRegister />
      case "integrity":
        return <AssetIntegrityStandards />
      case "monitoring":
        return <RealtimeMonitoring />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-end items-center gap-2">
        <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
          <Activity className="w-3 h-3 mr-1" />
          System Active
        </Badge>
        <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
          <AlertTriangle className="w-3 h-3 mr-1" />3 Critical
        </Badge>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sce">SCE Management</TabsTrigger>
          <TabsTrigger value="barriers">Barriers</TabsTrigger>
          <TabsTrigger value="soe">SOE Monitoring</TabsTrigger>
          <TabsTrigger value="risk">Risk Register</TabsTrigger>
          <TabsTrigger value="integrity">Asset Integrity</TabsTrigger>
          <TabsTrigger value="monitoring">Real-time</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {kpiCards.map((kpi, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
                  <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpi.value}</div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <TrendingUp className={`w-3 h-3 ${kpi.trend === "up" ? "text-chart-1" : "text-destructive"}`} />
                    <span className={kpi.trend === "up" ? "text-chart-1" : "text-destructive"}>{kpi.change}</span>
                    <span>from last month</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{kpi.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Critical Alerts */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Critical Alerts
                </CardTitle>
                <CardDescription>
                  Active safety barrier and equipment alerts requiring immediate attention
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {criticalAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-4 p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity)}`}>
                      <alert.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="font-medium text-sm">{alert.title}</h4>
                        <Badge
                          variant={alert.severity === "critical" ? "destructive" : "secondary"}
                          className="text-xs w-fit"
                        >
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground text-pretty">{alert.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent">
                  View All Alerts
                </Button>
              </CardContent>
            </Card>

            {/* Barrier Status Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Barrier Status
                </CardTitle>
                <CardDescription>Current health of safety barrier systems</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {barrierStatus.map((barrier, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{barrier.name}</span>
                      <Badge variant="outline" className={getStatusColor(barrier.status)}>
                        {barrier.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{barrier.count} total</span>
                      <span className={barrier.impaired > 0 ? "text-destructive" : "text-chart-1"}>
                        {barrier.impaired} impaired
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          barrier.status === "healthy"
                            ? "bg-chart-1"
                            : barrier.status === "degraded"
                              ? "bg-secondary"
                              : "bg-destructive"
                        }`}
                        style={{ width: `${((barrier.count - barrier.impaired) / barrier.count) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common RTSB management tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col gap-2 bg-transparent"
                  onClick={() => setActiveTab("sce")}
                >
                  <Settings className="w-6 h-6" />
                  <span className="text-sm">Manage SCE</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col gap-2 bg-transparent"
                  onClick={() => setActiveTab("barriers")}
                >
                  <Shield className="w-6 h-6" />
                  <span className="text-sm">Barrier Health</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col gap-2 bg-transparent"
                  onClick={() => setActiveTab("soe")}
                >
                  <Activity className="w-6 h-6" />
                  <span className="text-sm">SOE Monitor</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col gap-2 bg-transparent"
                  onClick={() => setActiveTab("risk")}
                >
                  <BarChart3 className="w-6 h-6" />
                  <span className="text-sm">Risk Register</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
