"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Activity, AlertTriangle, TrendingUp, BarChart3, Search, Plus, Download, Calendar } from "lucide-react"
import { ExposureMonitoringForm } from "./exposure-monitoring-form"

export function ExposureMonitoringDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showForm, setShowForm] = useState(false)

  const kpiCards = [
    {
      title: "Active Monitoring Programs",
      value: "45",
      change: "+3 this month",
      icon: Activity,
      color: "text-chart-1",
    },
    {
      title: "Overexposure Cases",
      value: "4",
      change: "-2 from last month",
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      title: "Compliance Rate",
      value: "89%",
      change: "+5% improvement",
      icon: TrendingUp,
      color: "text-chart-1",
    },
    {
      title: "Pending Analysis",
      value: "12",
      change: "Lab results due",
      icon: BarChart3,
      color: "text-secondary",
    },
  ]

  const [exposureMonitoring, setExposureMonitoring] = useState([
    {
      id: "EM-2024-001",
      monitoringDate: "2024-01-08",
      substanceName: "Benzene",
      location: "Production Unit 4",
      department: "Chemical Operations",
      monitoringType: "Personal Air Sampling",
      measurementResults: "0.8",
      units: "ppm",
      oel: "1.0",
      complianceStatus: "Within Limits",
      status: "Completed",
      riskLevel: "Low",
    },
    {
      id: "EM-2024-002",
      monitoringDate: "2024-01-07",
      substanceName: "Noise",
      location: "Workshop B",
      department: "Maintenance",
      monitoringType: "Noise Monitoring",
      measurementResults: "92",
      units: "dB",
      oel: "85",
      complianceStatus: "Overexposure",
      status: "Under Review",
      riskLevel: "High",
    },
    {
      id: "EM-2024-003",
      monitoringDate: "2024-01-06",
      substanceName: "Silica Dust",
      location: "Grinding Area",
      department: "Production",
      monitoringType: "Area Air Sampling",
      measurementResults: "0.08",
      units: "mg/m³",
      oel: "0.1",
      complianceStatus: "Within Limits",
      status: "Completed",
      riskLevel: "Medium",
    },
    {
      id: "EM-2024-004",
      monitoringDate: "2024-01-05",
      substanceName: "Toluene",
      location: "Paint Shop",
      department: "Production",
      monitoringType: "Personal Air Sampling",
      measurementResults: "45",
      units: "ppm",
      oel: "50",
      complianceStatus: "Near Limit",
      status: "Completed",
      riskLevel: "Medium",
    },
    {
      id: "EM-2024-005",
      monitoringDate: "2024-01-04",
      substanceName: "Formaldehyde",
      location: "Laboratory 2",
      department: "Laboratory",
      monitoringType: "Area Air Sampling",
      measurementResults: "Pending",
      units: "ppm",
      oel: "0.75",
      complianceStatus: "Pending Analysis",
      status: "In Progress",
      riskLevel: "Medium",
    },
  ])

  const trendData = [
    { month: "Jul", overexposures: 8, compliance: 82 },
    { month: "Aug", overexposures: 6, compliance: 85 },
    { month: "Sep", overexposures: 5, compliance: 87 },
    { month: "Oct", overexposures: 7, compliance: 84 },
    { month: "Nov", overexposures: 6, compliance: 86 },
    { month: "Dec", overexposures: 4, compliance: 89 },
  ]

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20"
      case "in progress":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "under review":
        return "bg-chart-2/10 text-chart-2 border-chart-2/20"
      case "planned":
        return "bg-muted text-muted-foreground border-muted/20"
      default:
        return "bg-muted text-muted-foreground border-muted/20"
    }
  }

  const getComplianceColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "overexposure":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "near limit":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "within limits":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20"
      case "pending analysis":
        return "bg-muted text-muted-foreground border-muted/20"
      default:
        return "bg-muted text-muted-foreground border-muted/20"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "medium":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "low":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20"
      default:
        return "bg-muted text-muted-foreground border-muted/20"
    }
  }

  const filteredMonitoring = exposureMonitoring.filter((item) => {
    const matchesSearch =
      item.substanceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const handleSubmit = (data: any) => {
    if (data.id && exposureMonitoring.find((item) => item.id === data.id)) {
      setExposureMonitoring((prev) => prev.map((item) => (item.id === data.id ? { ...item, ...data } : item)))
    } else {
      setExposureMonitoring((prev) => [data, ...prev])
    }
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-balance">Exposure Monitoring & Reporting</h1>
          <p className="text-muted-foreground mt-1">
            Workplace exposure monitoring, compliance tracking, and reporting
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
            45 Active Programs
          </Badge>
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
            4 Overexposures
          </Badge>
        </div>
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
          <TabsTrigger value="monitoring">Monitoring Records</TabsTrigger>
          <TabsTrigger value="trends">Trends & Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Monitoring */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Exposure Monitoring
                </CardTitle>
                <CardDescription>Latest monitoring activities and results</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {exposureMonitoring.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        item.complianceStatus === "Overexposure"
                          ? "bg-destructive/10 text-destructive"
                          : item.complianceStatus === "Near Limit"
                            ? "bg-secondary/10 text-secondary"
                            : item.complianceStatus === "Within Limits"
                              ? "bg-chart-1/10 text-chart-1"
                              : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Activity className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="font-medium text-sm">
                          {item.substanceName} - {item.location}
                        </h4>
                        <Badge variant="outline" className={getComplianceColor(item.complianceStatus)}>
                          {item.complianceStatus}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Result: {item.measurementResults} {item.units} (OEL: {item.oel} {item.units})
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {item.monitoringType} • {item.monitoringDate}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common monitoring tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  className="w-full justify-start gap-2 bg-transparent"
                  variant="outline"
                  onClick={() => setShowForm(true)}
                >
                  <Plus className="w-4 h-4" />
                  New Monitoring
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <Calendar className="w-4 h-4" />
                  Schedule Monitoring
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <BarChart3 className="w-4 h-4" />
                  View Analytics
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <Download className="w-4 h-4" />
                  Export Reports
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <AlertTriangle className="w-4 h-4" />
                  Compliance Alerts
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Compliance Summary
              </CardTitle>
              <CardDescription>Current compliance status across all monitoring programs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg border border-border/50">
                  <div className="text-2xl font-bold text-chart-1">
                    {exposureMonitoring.filter((item) => item.complianceStatus === "Within Limits").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Within Limits</div>
                </div>
                <div className="text-center p-4 rounded-lg border border-border/50">
                  <div className="text-2xl font-bold text-secondary">
                    {exposureMonitoring.filter((item) => item.complianceStatus === "Near Limit").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Near Limit</div>
                </div>
                <div className="text-center p-4 rounded-lg border border-border/50">
                  <div className="text-2xl font-bold text-destructive">
                    {exposureMonitoring.filter((item) => item.complianceStatus === "Overexposure").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Overexposure</div>
                </div>
                <div className="text-center p-4 rounded-lg border border-border/50">
                  <div className="text-2xl font-bold text-muted-foreground">
                    {exposureMonitoring.filter((item) => item.complianceStatus === "Pending Analysis").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Pending Analysis</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Monitoring Records</h2>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              New Monitoring
            </Button>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by substance, location, or department..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full lg:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="in progress">In Progress</SelectItem>
                    <SelectItem value="under review">Under Review</SelectItem>
                    <SelectItem value="planned">Planned</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Monitoring Records Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left">
                      <th className="p-4 font-medium">ID</th>
                      <th className="p-4 font-medium">Date</th>
                      <th className="p-4 font-medium">Substance</th>
                      <th className="p-4 font-medium">Location</th>
                      <th className="p-4 font-medium">Type</th>
                      <th className="p-4 font-medium">Result</th>
                      <th className="p-4 font-medium">OEL</th>
                      <th className="p-4 font-medium">Compliance</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMonitoring.map((item) => (
                      <tr key={item.id} className="border-b hover:bg-muted/50">
                        <td className="p-4 font-mono text-sm">{item.id}</td>
                        <td className="p-4 text-sm">{item.monitoringDate}</td>
                        <td className="p-4 font-medium">{item.substanceName}</td>
                        <td className="p-4 text-sm">{item.location}</td>
                        <td className="p-4 text-sm">{item.monitoringType}</td>
                        <td className="p-4 font-mono text-sm">
                          {item.measurementResults} {item.units}
                        </td>
                        <td className="p-4 font-mono text-sm">
                          {item.oel} {item.units}
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className={getComplianceColor(item.complianceStatus)}>
                            {item.complianceStatus}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                            <Button variant="ghost" size="sm">
                              Edit
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Overexposure Trends</CardTitle>
                <CardDescription>Monthly overexposure cases over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trendData.map((data, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="text-sm font-medium">{data.month}</div>
                      <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">{data.overexposures} cases</div>
                        <div className="w-32 bg-muted rounded-full h-2">
                          <div
                            className="bg-destructive h-2 rounded-full"
                            style={{ width: `${(data.overexposures / 10) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compliance Rate Trends</CardTitle>
                <CardDescription>Monthly compliance rates over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trendData.map((data, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="text-sm font-medium">{data.month}</div>
                      <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">{data.compliance}%</div>
                        <div className="w-32 bg-muted rounded-full h-2">
                          <div className="bg-chart-1 h-2 rounded-full" style={{ width: `${data.compliance}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="text-center py-12 text-muted-foreground">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">Exposure Monitoring Reports</h3>
            <p>Comprehensive reporting features coming soon</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Form Modal */}
      {showForm && <ExposureMonitoringForm onClose={() => setShowForm(false)} onSubmit={handleSubmit} />}
    </div>
  )
}
