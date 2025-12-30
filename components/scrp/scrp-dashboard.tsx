"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Settings, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"

export function SCRPDashboard() {
  const kpiCards = [
    {
      title: "Active Reports",
      value: "24",
      change: "+6",
      trend: "up",
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "Compliance Score",
      value: "96.8%",
      change: "+1.5%",
      trend: "up",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Overdue Reports",
      value: "2",
      change: "-3",
      trend: "down",
      icon: AlertTriangle,
      color: "text-red-600",
    },
    {
      title: "Templates",
      value: "18",
      change: "+2",
      trend: "up",
      icon: Settings,
      color: "text-purple-600",
    },
  ]

  const recentReports = [
    {
      id: "SCRP-2024-001",
      title: "Monthly HSSE Compliance Report",
      type: "Monthly",
      status: "completed",
      dueDate: "2024-01-31",
      submittedDate: "2024-01-28",
      compliance: "100%",
    },
    {
      id: "SCRP-2024-002",
      title: "Quarterly Environmental Impact",
      type: "Quarterly",
      status: "in_progress",
      dueDate: "2024-02-15",
      submittedDate: null,
      compliance: "85%",
    },
    {
      id: "SCRP-2024-003",
      title: "Annual Safety Performance",
      type: "Annual",
      status: "draft",
      dueDate: "2024-03-01",
      submittedDate: null,
      compliance: "45%",
    },
  ]

  const templatesData = [
    {
      id: "TPL-001",
      name: "Monthly HSSE Compliance Template",
      category: "HSSE",
      frequency: "Monthly",
      sections: 12,
      lastUpdated: "2024-01-10",
      status: "active",
      usage: 24,
    },
    {
      id: "TPL-002",
      name: "Environmental Impact Assessment",
      category: "Environmental",
      frequency: "Quarterly",
      sections: 8,
      lastUpdated: "2024-01-05",
      status: "active",
      usage: 16,
    },
    {
      id: "TPL-003",
      name: "Safety Performance Report",
      category: "Safety",
      frequency: "Annual",
      sections: 15,
      lastUpdated: "2023-12-20",
      status: "draft",
      usage: 4,
    },
    {
      id: "TPL-004",
      name: "Incident Investigation Report",
      category: "Safety",
      frequency: "As Required",
      sections: 6,
      lastUpdated: "2024-01-08",
      status: "active",
      usage: 8,
    },
  ]

  const complianceDashboardData = [
    {
      regulation: "OSHA 1910 Standards",
      status: "compliant",
      score: 98.5,
      lastAudit: "2024-01-10",
      nextDue: "2024-04-10",
      findings: 2,
    },
    {
      regulation: "EPA Environmental Reporting",
      status: "compliant",
      score: 96.2,
      lastAudit: "2024-01-05",
      nextDue: "2024-07-05",
      findings: 1,
    },
    {
      regulation: "DOT Hazmat Transportation",
      status: "minor_issues",
      score: 89.8,
      lastAudit: "2023-12-15",
      nextDue: "2024-03-15",
      findings: 5,
    },
    {
      regulation: "ISO 14001 Environmental",
      status: "compliant",
      score: 97.1,
      lastAudit: "2024-01-12",
      nextDue: "2024-06-12",
      findings: 0,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-end items-center gap-2">
        <Button className="gap-2">📄 New Report</Button>
        <Button variant="outline" className="gap-2 bg-transparent">
          📥 Export
        </Button>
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
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className={`w-3 h-3 ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`} />
                <span className={kpi.trend === "up" ? "text-green-600" : "text-red-600"}>{kpi.change}</span>
                <span>this month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs defaultValue="reports" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="reports">Compliance Reports</TabsTrigger>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="dashboard">Compliance Dashboard</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">📄 Statutory Reports</CardTitle>
              <CardDescription>Track and manage regulatory compliance reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{report.title}</h4>
                      <Badge variant="outline">{report.type}</Badge>
                      <Badge
                        variant={
                          report.status === "completed"
                            ? "default"
                            : report.status === "in_progress"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {report.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Due: {report.dueDate}</span>
                      {report.submittedDate && <span>Submitted: {report.submittedDate}</span>}
                      <span>Compliance: {report.compliance}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      👁️ View
                    </Button>
                    <Button variant="ghost" size="sm">
                      📥 Download
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">⚙️ Report Templates</CardTitle>
              <CardDescription>Pre-configured regulatory templates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {templatesData.map((template) => (
                <div
                  key={template.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{template.name}</h4>
                      <Badge variant="outline">{template.category}</Badge>
                      <Badge variant={template.status === "active" ? "default" : "secondary"}>{template.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Frequency: {template.frequency} • Sections: {template.sections} • Used: {template.usage} times
                    </p>
                    <p className="text-sm text-muted-foreground">Last Updated: {template.lastUpdated}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      👁️ View
                    </Button>
                    <Button variant="ghost" size="sm">
                      ✏️ Edit
                    </Button>
                    <Button variant="ghost" size="sm">
                      📋 Use
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dashboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">📊 Compliance Dashboard</CardTitle>
              <CardDescription>KPIs, trends, and compliance analytics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {complianceDashboardData.map((compliance, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{compliance.regulation}</h4>
                      <Badge variant={compliance.status === "compliant" ? "default" : "secondary"}>
                        {compliance.status.replace("_", " ")}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              compliance.score >= 95
                                ? "bg-green-600"
                                : compliance.score >= 85
                                  ? "bg-yellow-600"
                                  : "bg-red-600"
                            }`}
                            style={{ width: `${compliance.score}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium">{compliance.score}%</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Last Audit: {compliance.lastAudit} • Next Due: {compliance.nextDue} • Findings:{" "}
                      {compliance.findings}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      📊 Details
                    </Button>
                    <Button variant="ghost" size="sm">
                      📄 Report
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
