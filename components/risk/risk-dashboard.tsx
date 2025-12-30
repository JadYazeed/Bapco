"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Shield, TrendingUp } from "lucide-react"

export function RiskDashboard() {
  const stats = [
    {
      title: "Total Risks",
      value: "87",
      change: "+5 this month",
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Critical Risks",
      value: "8",
      change: "2 require action",
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Mitigated",
      value: "45",
      change: "+12 this quarter",
      icon: Shield,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Risk Score",
      value: "3.2",
      change: "-0.5 from last month",
      icon: TrendingUp,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ]

  const topRisks = [
    {
      id: "RISK-2024-034",
      title: "High Pressure System Failure",
      category: "Process Safety",
      likelihood: "Medium",
      severity: "High",
      riskLevel: "High",
      owner: "Operations Manager",
      status: "Active",
    },
    {
      id: "RISK-2024-033",
      title: "Chemical Storage Tank Corrosion",
      category: "Asset Integrity",
      likelihood: "Low",
      severity: "High",
      riskLevel: "Medium",
      owner: "Maintenance Lead",
      status: "Mitigating",
    },
    {
      id: "RISK-2024-032",
      title: "Inadequate Emergency Response Training",
      category: "People",
      likelihood: "Medium",
      severity: "Medium",
      riskLevel: "Medium",
      owner: "HSE Manager",
      status: "Active",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pt-8">
        <div>
          <h2 className="text-2xl font-bold">Risk Management</h2>
          <p className="text-muted-foreground">Identify, assess, and mitigate operational risks</p>
        </div>
        <Button className="gap-2">
          <AlertTriangle className="w-4 h-4" />
          Add Risk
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
          <CardTitle>Top Risks</CardTitle>
          <CardDescription>Highest priority risks requiring attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topRisks.map((risk) => (
              <div key={risk.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{risk.id}</span>
                    <Badge variant="outline">{risk.category}</Badge>
                    <Badge
                      variant={
                        risk.riskLevel === "High"
                          ? "destructive"
                          : risk.riskLevel === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {risk.riskLevel} Risk
                    </Badge>
                  </div>
                  <p className="text-sm font-medium">{risk.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Likelihood: {risk.likelihood} • Severity: {risk.severity} • Owner: {risk.owner}
                  </p>
                </div>
                <Badge variant={risk.status === "Mitigating" ? "default" : "secondary"}>{risk.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
