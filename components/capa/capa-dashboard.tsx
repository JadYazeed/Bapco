"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, CheckCircle, Activity } from "lucide-react"

export function CAPADashboard() {
  const stats = [
    {
      title: "Open Actions",
      value: "24",
      change: "+4 this week",
      icon: Activity,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Corrective Actions",
      value: "15",
      change: "8 overdue",
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Preventive Actions",
      value: "9",
      change: "All on track",
      icon: Shield,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Completed",
      value: "156",
      change: "+18 this month",
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ]

  const recentActions = [
    {
      id: "CAPA-2024-067",
      title: "Improve PPE Compliance Training",
      type: "Preventive",
      status: "In Progress",
      priority: "High",
      assignedTo: "Training Team",
      dueDate: "2024-02-01",
    },
    {
      id: "CAPA-2024-066",
      title: "Fix Emergency Shower in Area C",
      type: "Corrective",
      status: "Overdue",
      priority: "High",
      assignedTo: "Maintenance",
      dueDate: "2024-01-10",
    },
    {
      id: "CAPA-2024-065",
      title: "Update Chemical Handling Procedures",
      type: "Preventive",
      status: "Completed",
      priority: "Medium",
      assignedTo: "HSE Team",
      dueDate: "2024-01-15",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pt-8">
        <div>
          <h2 className="text-2xl font-bold">Corrective & Preventive Actions (CAPA)</h2>
          <p className="text-muted-foreground">Manage corrective and preventive action plans</p>
        </div>
        <Button className="gap-2">
          <Shield className="w-4 h-4" />
          New Action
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
          <CardTitle>Recent Actions</CardTitle>
          <CardDescription>Latest corrective and preventive actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActions.map((action) => (
              <div key={action.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{action.id}</span>
                    <Badge variant={action.type === "Corrective" ? "destructive" : "default"}>{action.type}</Badge>
                    <Badge
                      variant={
                        action.priority === "High"
                          ? "destructive"
                          : action.priority === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {action.priority}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium">{action.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Assigned to {action.assignedTo} • Due: {action.dueDate}
                  </p>
                </div>
                <Badge
                  variant={
                    action.status === "Completed"
                      ? "default"
                      : action.status === "Overdue"
                        ? "destructive"
                        : "secondary"
                  }
                >
                  {action.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
