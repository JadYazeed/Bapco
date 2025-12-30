"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Activity, Clock, CheckCircle, AlertTriangle } from "lucide-react"

export function EMOCDashboard() {
  const stats = [
    {
      title: "Active Changes",
      value: "18",
      change: "+3 this week",
      icon: Activity,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Pending Approvals",
      value: "7",
      change: "2 urgent",
      icon: Clock,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Completed",
      value: "142",
      change: "+12 this month",
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "High Risk",
      value: "3",
      change: "Requires review",
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
  ]

  const recentChanges = [
    {
      id: "MOC-2024-045",
      title: "Process Temperature Increase",
      type: "Process Change",
      status: "Under Review",
      priority: "High",
      submittedBy: "John Smith",
      date: "2024-01-15",
    },
    {
      id: "MOC-2024-044",
      title: "Equipment Replacement - Pump P-101",
      type: "Equipment Change",
      status: "Approved",
      priority: "Medium",
      submittedBy: "Sarah Johnson",
      date: "2024-01-14",
    },
    {
      id: "MOC-2024-043",
      title: "Operating Procedure Update",
      type: "Procedure Change",
      status: "Implementation",
      priority: "Low",
      submittedBy: "Mike Davis",
      date: "2024-01-13",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pt-8">
        <div>
          <h2 className="text-2xl font-bold">Management of Change (eMOC)</h2>
          <p className="text-muted-foreground">Track and manage organizational changes</p>
        </div>
        <Button className="gap-2">
          <FileText className="w-4 h-4" />
          New Change Request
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
          <CardTitle>Recent Change Requests</CardTitle>
          <CardDescription>Latest management of change submissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentChanges.map((change) => (
              <div key={change.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{change.id}</span>
                    <Badge variant="outline">{change.type}</Badge>
                    <Badge
                      variant={
                        change.priority === "High"
                          ? "destructive"
                          : change.priority === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {change.priority}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium">{change.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Submitted by {change.submittedBy} on {change.date}
                  </p>
                </div>
                <Badge
                  variant={
                    change.status === "Approved"
                      ? "default"
                      : change.status === "Under Review"
                        ? "secondary"
                        : "outline"
                  }
                >
                  {change.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
