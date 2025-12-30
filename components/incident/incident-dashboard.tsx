"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Search, Clock, Activity } from "lucide-react"

export function IncidentDashboard() {
  const stats = [
    {
      title: "Open Incidents",
      value: "12",
      change: "-3 from last month",
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Under Investigation",
      value: "5",
      change: "2 high severity",
      icon: Search,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Closed This Month",
      value: "28",
      change: "+5 from last month",
      icon: Activity,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Avg. Resolution Time",
      value: "4.2 days",
      change: "-0.8 days",
      icon: Clock,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ]

  const recentIncidents = [
    {
      id: "INC-2024-089",
      title: "Minor Chemical Spill - Area B",
      severity: "Medium",
      status: "Under Investigation",
      reportedBy: "Jane Wilson",
      date: "2024-01-15",
      category: "Environmental",
    },
    {
      id: "INC-2024-088",
      title: "Near Miss - Forklift Operation",
      severity: "Low",
      status: "Closed",
      reportedBy: "Tom Brown",
      date: "2024-01-14",
      category: "Safety",
    },
    {
      id: "INC-2024-087",
      title: "Equipment Failure - Compressor C-201",
      severity: "High",
      status: "Open",
      reportedBy: "Sarah Lee",
      date: "2024-01-13",
      category: "Equipment",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pt-8">
        <div>
          <h2 className="text-2xl font-bold">Incident Management</h2>
          <p className="text-muted-foreground">Track and investigate safety incidents</p>
        </div>
        <Button className="gap-2">
          <AlertTriangle className="w-4 h-4" />
          Report Incident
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
          <CardTitle>Recent Incidents</CardTitle>
          <CardDescription>Latest incident reports and investigations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentIncidents.map((incident) => (
              <div key={incident.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{incident.id}</span>
                    <Badge variant="outline">{incident.category}</Badge>
                    <Badge
                      variant={
                        incident.severity === "High"
                          ? "destructive"
                          : incident.severity === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {incident.severity}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium">{incident.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Reported by {incident.reportedBy} on {incident.date}
                  </p>
                </div>
                <Badge
                  variant={
                    incident.status === "Closed"
                      ? "default"
                      : incident.status === "Under Investigation"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {incident.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
