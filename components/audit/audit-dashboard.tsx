"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, BarChart3, CheckCircle, AlertTriangle } from "lucide-react"

export function AuditDashboard() {
  const stats = [
    {
      title: "Scheduled Audits",
      value: "8",
      change: "Next: Jan 20",
      icon: Calendar,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Open Findings",
      value: "23",
      change: "5 critical",
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Completed Audits",
      value: "45",
      change: "This year",
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Compliance Rate",
      value: "94%",
      change: "+2% from last quarter",
      icon: BarChart3,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ]

  const upcomingAudits = [
    {
      id: "AUD-2024-012",
      title: "ISO 45001 Internal Audit",
      type: "Internal",
      date: "2024-01-20",
      auditor: "Jane Smith",
      area: "Manufacturing",
      status: "Scheduled",
    },
    {
      id: "AUD-2024-013",
      title: "Environmental Compliance Inspection",
      type: "External",
      date: "2024-01-25",
      auditor: "EPA Inspector",
      area: "Waste Management",
      status: "Scheduled",
    },
    {
      id: "AUD-2024-014",
      title: "Safety Equipment Inspection",
      type: "Internal",
      date: "2024-02-01",
      auditor: "Mike Johnson",
      area: "All Areas",
      status: "Scheduled",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pt-8">
        <div>
          <h2 className="text-2xl font-bold">Audit & Inspections</h2>
          <p className="text-muted-foreground">Schedule and track audits and inspections</p>
        </div>
        <Button className="gap-2">
          <Calendar className="w-4 h-4" />
          Schedule Audit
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
          <CardTitle>Upcoming Audits</CardTitle>
          <CardDescription>Scheduled audits and inspections</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingAudits.map((audit) => (
              <div key={audit.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{audit.id}</span>
                    <Badge variant={audit.type === "External" ? "destructive" : "default"}>{audit.type}</Badge>
                  </div>
                  <p className="text-sm font-medium">{audit.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {audit.auditor} • {audit.area} • {audit.date}
                  </p>
                </div>
                <Badge variant="secondary">{audit.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
