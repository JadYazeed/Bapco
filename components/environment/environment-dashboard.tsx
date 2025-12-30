"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Activity, FileText, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"

export function EnvironmentDashboard() {
  const stats = [
    {
      title: "Active Monitoring",
      value: "32",
      change: "All systems operational",
      icon: Activity,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Compliance Issues",
      value: "3",
      change: "2 resolved this week",
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Emissions Reduction",
      value: "18%",
      change: "vs. last year",
      icon: TrendingUp,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Waste Recycled",
      value: "76%",
      change: "+4% this quarter",
      icon: CheckCircle,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ]

  const monitoringPoints = [
    {
      id: "ENV-MP-001",
      location: "Stack Emissions - Unit A",
      parameter: "NOx Levels",
      status: "Normal",
      value: "45 ppm",
      limit: "50 ppm",
      lastReading: "2024-01-15 14:30",
    },
    {
      id: "ENV-MP-002",
      location: "Wastewater Discharge",
      parameter: "pH Level",
      status: "Warning",
      value: "8.8",
      limit: "6.0-9.0",
      lastReading: "2024-01-15 14:25",
    },
    {
      id: "ENV-MP-003",
      location: "Ambient Air Quality",
      parameter: "PM2.5",
      status: "Normal",
      value: "12 µg/m³",
      limit: "35 µg/m³",
      lastReading: "2024-01-15 14:20",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pt-8">
        <div>
          <h2 className="text-2xl font-bold">Environment Management</h2>
          <p className="text-muted-foreground">Monitor environmental compliance and performance</p>
        </div>
        <Button className="gap-2">
          <FileText className="w-4 h-4" />
          Generate Report
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="border-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Environmental Monitoring Points</CardTitle>
          <CardDescription>Real-time environmental parameter monitoring</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {monitoringPoints.map((point) => (
              <div key={point.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{point.id}</span>
                    <Badge variant="outline">{point.parameter}</Badge>
                  </div>
                  <p className="text-sm font-medium">{point.location}</p>
                  <p className="text-xs text-muted-foreground">
                    Current: {point.value} • Limit: {point.limit} • {point.lastReading}
                  </p>
                </div>
                <Badge variant={point.status === "Normal" ? "default" : "destructive"}>{point.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
