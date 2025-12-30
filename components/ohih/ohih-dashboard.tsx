"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, FileText, TrendingUp, Activity, Shield, Stethoscope, FlaskConical } from "lucide-react"
import { IndustrialHygieneDashboard } from "./industrial-hygiene-dashboard"
import { OccupationalHealthDashboard } from "./occupational-health-dashboard"

export function OHIHDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const kpiCards = [
    {
      title: "Active HRAs",
      value: "47",
      change: "+3 this month",
      icon: FileText,
      color: "text-chart-1",
    },
    {
      title: "Overdue Medical Exams",
      value: "12",
      change: "-5 from last week",
      icon: Stethoscope,
      color: "text-destructive",
    },
    {
      title: "Exposure Monitoring",
      value: "89%",
      change: "Compliance rate",
      icon: Activity,
      color: "text-chart-1",
    },
    {
      title: "Fitness Certificates",
      value: "234",
      change: "Active certificates",
      icon: Shield,
      color: "text-secondary",
    },
  ]

  const recentActivities = [
    {
      type: "hra",
      title: "Chemical Risk Assessment completed",
      description: "Benzene exposure assessment - Unit 4",
      time: "2 hours ago",
      priority: "high",
      icon: FlaskConical,
    },
    {
      type: "medical",
      title: "Medical surveillance scheduled",
      description: "Respiratory fitness - 15 employees",
      time: "4 hours ago",
      priority: "medium",
      icon: Stethoscope,
    },
    {
      type: "exposure",
      title: "Exposure monitoring alert",
      description: "Noise levels exceeded in Workshop B",
      time: "6 hours ago",
      priority: "high",
      icon: AlertTriangle,
    },
    {
      type: "fitness",
      title: "Fitness certificates issued",
      description: "8 employees cleared for confined space work",
      time: "1 day ago",
      priority: "low",
      icon: Shield,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-end items-center gap-2">
        <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
          System Active
        </Badge>
        <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
          12 Overdue
        </Badge>
      </div>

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
              <p className="text-xs text-muted-foreground mt-1">{kpi.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="industrial-hygiene">Industrial Hygiene</TabsTrigger>
          <TabsTrigger value="occupational-health">Occupational Health</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activities */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Activities
                </CardTitle>
                <CardDescription>Latest health assessments and monitoring activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        activity.priority === "high"
                          ? "bg-destructive/10 text-destructive"
                          : activity.priority === "medium"
                            ? "bg-secondary/10 text-secondary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <activity.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="font-medium text-sm">{activity.title}</h4>
                        <Badge
                          variant={activity.priority === "high" ? "destructive" : "secondary"}
                          className="text-xs w-fit"
                        >
                          {activity.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground text-pretty">{activity.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common OHIH tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <FileText className="w-4 h-4" />
                  New Risk Assessment
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <Stethoscope className="w-4 h-4" />
                  Schedule Medical Exam
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <Activity className="w-4 h-4" />
                  Exposure Monitoring
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <Shield className="w-4 h-4" />
                  Fitness Certificates
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <TrendingUp className="w-4 h-4" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="industrial-hygiene">
          <IndustrialHygieneDashboard />
        </TabsContent>

        <TabsContent value="occupational-health">
          <OccupationalHealthDashboard />
        </TabsContent>

        <TabsContent value="reports">
          <div className="text-center py-12 text-muted-foreground">OHIH Reports - Coming Next</div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
