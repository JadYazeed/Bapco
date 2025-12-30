"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Stethoscope,
  Shield,
  Calendar,
  AlertTriangle,
  Users,
  FileText,
  Activity,
  Clock,
  Search,
  Plus,
} from "lucide-react"
import { MedicalSurveillanceForm } from "./medical-surveillance-form"
import { FitnessCertificateForm } from "./fitness-certificate-form"

export function OccupationalHealthDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showMedicalForm, setShowMedicalForm] = useState(false)
  const [showFitnessForm, setShowFitnessForm] = useState(false)

  const kpiCards = [
    {
      title: "Active Medical Surveillance",
      value: "234",
      change: "12 due this week",
      icon: Stethoscope,
      color: "text-chart-1",
    },
    {
      title: "Overdue Medical Exams",
      value: "12",
      change: "-5 from last week",
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      title: "Fitness Certificates",
      value: "189",
      change: "Active certificates",
      icon: Shield,
      color: "text-secondary",
    },
    {
      title: "Health Alerts",
      value: "3",
      change: "Requiring attention",
      icon: Activity,
      color: "text-destructive",
    },
  ]

  const [medicalSurveillance, setMedicalSurveillance] = useState([
    {
      id: "MS-2024-001",
      employeeName: "John Smith",
      employeeId: "EMP-001",
      department: "Chemical Operations",
      surveillanceType: "Respiratory Health",
      lastExam: "2023-06-15",
      nextDue: "2024-06-15",
      status: "Due Soon",
      riskLevel: "High",
      medicalProvider: "Dr. Sarah Johnson",
      restrictions: "None",
    },
    {
      id: "MS-2024-002",
      employeeName: "Maria Garcia",
      employeeId: "EMP-002",
      department: "Laboratory",
      surveillanceType: "Biological Exposure",
      lastExam: "2023-12-10",
      nextDue: "2024-12-10",
      status: "Current",
      riskLevel: "Medium",
      medicalProvider: "Dr. Ahmed Hassan",
      restrictions: "None",
    },
    {
      id: "MS-2024-003",
      employeeName: "David Chen",
      employeeId: "EMP-003",
      department: "Maintenance",
      surveillanceType: "Hearing Conservation",
      lastExam: "2023-03-20",
      nextDue: "2024-03-20",
      status: "Overdue",
      riskLevel: "High",
      medicalProvider: "Dr. Lisa Wong",
      restrictions: "Noise exposure limited",
    },
    {
      id: "MS-2024-004",
      employeeName: "Sarah Wilson",
      employeeId: "EMP-004",
      department: "Production",
      surveillanceType: "Dermatological",
      lastExam: "2024-01-05",
      nextDue: "2025-01-05",
      status: "Current",
      riskLevel: "Low",
      medicalProvider: "Dr. Michael Brown",
      restrictions: "None",
    },
  ])

  const [fitnessCertificates, setFitnessCertificates] = useState([
    {
      id: "FC-2024-001",
      employeeName: "Robert Taylor",
      employeeId: "EMP-005",
      workType: "Confined Space Entry",
      issueDate: "2024-01-10",
      expiryDate: "2025-01-10",
      status: "Active",
      medicalProvider: "Dr. Sarah Johnson",
      restrictions: "None",
      renewalDue: "2024-12-10",
    },
    {
      id: "FC-2024-002",
      employeeName: "Jennifer Lee",
      employeeId: "EMP-006",
      workType: "Height Work",
      issueDate: "2023-08-15",
      expiryDate: "2024-08-15",
      status: "Expiring Soon",
      medicalProvider: "Dr. Ahmed Hassan",
      restrictions: "None",
      renewalDue: "2024-07-15",
    },
    {
      id: "FC-2024-003",
      employeeName: "Michael Johnson",
      employeeId: "EMP-007",
      workType: "Respiratory Protection",
      issueDate: "2023-11-20",
      expiryDate: "2024-11-20",
      status: "Active",
      medicalProvider: "Dr. Lisa Wong",
      restrictions: "None",
      renewalDue: "2024-10-20",
    },
    {
      id: "FC-2024-004",
      employeeName: "Lisa Anderson",
      employeeId: "EMP-008",
      workType: "Chemical Handling",
      issueDate: "2023-05-10",
      expiryDate: "2024-05-10",
      status: "Expired",
      medicalProvider: "Dr. Michael Brown",
      restrictions: "Work suspended",
      renewalDue: "Immediate",
    },
  ])

  const healthAlerts = [
    {
      id: "HA-2024-001",
      type: "Medical Restriction",
      employeeName: "David Chen",
      description: "Noise exposure limitation due to hearing assessment results",
      severity: "High",
      dateRaised: "2024-01-08",
      status: "Active",
      actionRequired: "Reassign to low-noise area",
    },
    {
      id: "HA-2024-002",
      type: "Overdue Examination",
      employeeName: "Lisa Anderson",
      description: "Fitness certificate expired - work authorization suspended",
      severity: "Critical",
      dateRaised: "2024-01-07",
      status: "Active",
      actionRequired: "Schedule immediate medical examination",
    },
    {
      id: "HA-2024-003",
      type: "Surveillance Due",
      employeeName: "John Smith",
      description: "Respiratory health surveillance due within 7 days",
      severity: "Medium",
      dateRaised: "2024-01-06",
      status: "Pending",
      actionRequired: "Schedule appointment with occupational physician",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "current":
      case "active":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20"
      case "due soon":
      case "expiring soon":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "overdue":
      case "expired":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "pending":
        return "bg-chart-2/10 text-chart-2 border-chart-2/20"
      default:
        return "bg-muted text-muted-foreground border-muted/20"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "high":
      case "critical":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "medium":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "low":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20"
      default:
        return "bg-muted text-muted-foreground border-muted/20"
    }
  }

  const filteredSurveillance = medicalSurveillance.filter((item) => {
    const matchesSearch =
      item.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const filteredCertificates = fitnessCertificates.filter((item) => {
    const matchesSearch =
      item.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.workType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const handleMedicalSubmit = (data: any) => {
    if (data.id && medicalSurveillance.find((item) => item.id === data.id)) {
      setMedicalSurveillance((prev) => prev.map((item) => (item.id === data.id ? { ...item, ...data } : item)))
    } else {
      setMedicalSurveillance((prev) => [data, ...prev])
    }
    setShowMedicalForm(false)
  }

  const handleFitnessSubmit = (data: any) => {
    if (data.id && fitnessCertificates.find((item) => item.id === data.id)) {
      setFitnessCertificates((prev) => prev.map((item) => (item.id === data.id ? { ...item, ...data } : item)))
    } else {
      setFitnessCertificates((prev) => [data, ...prev])
    }
    setShowFitnessForm(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-balance">Occupational Health</h1>
          <p className="text-muted-foreground mt-1">
            Medical surveillance, fitness certificates, and health monitoring
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
            234 Active Surveillance
          </Badge>
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
            12 Overdue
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
          <TabsTrigger value="surveillance">Medical Surveillance</TabsTrigger>
          <TabsTrigger value="fitness">Fitness Certificates</TabsTrigger>
          <TabsTrigger value="alerts">Health Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Health Alerts Summary */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Active Health Alerts
                </CardTitle>
                <CardDescription>Critical health and safety alerts requiring attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {healthAlerts.slice(0, 3).map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-4 p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        alert.severity === "Critical"
                          ? "bg-destructive/10 text-destructive"
                          : alert.severity === "High"
                            ? "bg-secondary/10 text-secondary"
                            : "bg-chart-2/10 text-chart-2"
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="font-medium text-sm">
                          {alert.type} - {alert.employeeName}
                        </h4>
                        <Badge variant="outline" className={getRiskColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground text-pretty">{alert.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Action: {alert.actionRequired} • {alert.dateRaised}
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
                <CardDescription>Common occupational health tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  className="w-full justify-start gap-2 bg-transparent"
                  variant="outline"
                  onClick={() => setShowMedicalForm(true)}
                >
                  <Calendar className="w-4 h-4" />
                  Schedule Medical Exam
                </Button>
                <Button
                  className="w-full justify-start gap-2 bg-transparent"
                  variant="outline"
                  onClick={() => setShowFitnessForm(true)}
                >
                  <Shield className="w-4 h-4" />
                  Issue Fitness Certificate
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <Stethoscope className="w-4 h-4" />
                  Medical Surveillance
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <FileText className="w-4 h-4" />
                  Health Reports
                </Button>
                <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
                  <Users className="w-4 h-4" />
                  Employee Health Records
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Exams */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Upcoming Medical Examinations
              </CardTitle>
              <CardDescription>Medical surveillance and fitness assessments due soon</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {medicalSurveillance
                  .filter((item) => item.status === "Due Soon" || item.status === "Overdue")
                  .map((exam) => (
                    <div
                      key={exam.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/50"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${exam.status === "Overdue" ? "bg-destructive/10 text-destructive" : "bg-secondary/10 text-secondary"}`}
                        >
                          <Stethoscope className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">{exam.employeeName}</div>
                          <div className="text-xs text-muted-foreground">
                            {exam.surveillanceType} • Due: {exam.nextDue}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={getStatusColor(exam.status)}>
                          {exam.status}
                        </Badge>
                        <Button size="sm" variant="outline">
                          Schedule
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="surveillance" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Medical Surveillance</h2>
            <Button onClick={() => setShowMedicalForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              New Surveillance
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
                      placeholder="Search by employee name, ID, or department..."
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
                    <SelectItem value="current">Current</SelectItem>
                    <SelectItem value="due soon">Due Soon</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Medical Surveillance Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left">
                      <th className="p-4 font-medium">Employee</th>
                      <th className="p-4 font-medium">Department</th>
                      <th className="p-4 font-medium">Surveillance Type</th>
                      <th className="p-4 font-medium">Last Exam</th>
                      <th className="p-4 font-medium">Next Due</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Risk Level</th>
                      <th className="p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSurveillance.map((item) => (
                      <tr key={item.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">
                          <div>
                            <div className="font-medium">{item.employeeName}</div>
                            <div className="text-sm text-muted-foreground">{item.employeeId}</div>
                          </div>
                        </td>
                        <td className="p-4 text-sm">{item.department}</td>
                        <td className="p-4 text-sm">{item.surveillanceType}</td>
                        <td className="p-4 text-sm">{item.lastExam}</td>
                        <td className="p-4 text-sm">{item.nextDue}</td>
                        <td className="p-4">
                          <Badge variant="outline" className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className={getRiskColor(item.riskLevel)}>
                            {item.riskLevel}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                            <Button variant="ghost" size="sm">
                              Schedule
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

        <TabsContent value="fitness" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Fitness Certificates</h2>
            <Button onClick={() => setShowFitnessForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Issue Certificate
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
                      placeholder="Search by employee name, ID, or work type..."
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
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="expiring soon">Expiring Soon</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Fitness Certificates Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left">
                      <th className="p-4 font-medium">Employee</th>
                      <th className="p-4 font-medium">Work Type</th>
                      <th className="p-4 font-medium">Issue Date</th>
                      <th className="p-4 font-medium">Expiry Date</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Medical Provider</th>
                      <th className="p-4 font-medium">Restrictions</th>
                      <th className="p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCertificates.map((cert) => (
                      <tr key={cert.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">
                          <div>
                            <div className="font-medium">{cert.employeeName}</div>
                            <div className="text-sm text-muted-foreground">{cert.employeeId}</div>
                          </div>
                        </td>
                        <td className="p-4 text-sm">{cert.workType}</td>
                        <td className="p-4 text-sm">{cert.issueDate}</td>
                        <td className="p-4 text-sm">{cert.expiryDate}</td>
                        <td className="p-4">
                          <Badge variant="outline" className={getStatusColor(cert.status)}>
                            {cert.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-sm">{cert.medicalProvider}</td>
                        <td className="p-4 text-sm">{cert.restrictions}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                            <Button variant="ghost" size="sm">
                              Renew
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

        <TabsContent value="alerts" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Health Alerts</h2>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                {healthAlerts.filter((a) => a.severity === "Critical").length} Critical
              </Badge>
              <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                {healthAlerts.filter((a) => a.severity === "High").length} High
              </Badge>
            </div>
          </div>

          <div className="space-y-4">
            {healthAlerts.map((alert) => (
              <Card key={alert.id}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-lg ${
                        alert.severity === "Critical"
                          ? "bg-destructive/10 text-destructive"
                          : alert.severity === "High"
                            ? "bg-secondary/10 text-secondary"
                            : "bg-chart-2/10 text-chart-2"
                      }`}
                    >
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-lg">{alert.type}</h3>
                          <p className="text-sm text-muted-foreground">Employee: {alert.employeeName}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={getRiskColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(alert.status)}>
                            {alert.status}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm mt-2 text-pretty">{alert.description}</p>
                      <div className="mt-4 p-3 bg-muted rounded-lg">
                        <p className="text-sm font-medium">Required Action:</p>
                        <p className="text-sm text-muted-foreground">{alert.actionRequired}</p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <p className="text-xs text-muted-foreground">Raised: {alert.dateRaised}</p>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            Assign
                          </Button>
                          <Button size="sm">Take Action</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Forms */}
      {showMedicalForm && (
        <MedicalSurveillanceForm onClose={() => setShowMedicalForm(false)} onSubmit={handleMedicalSubmit} />
      )}

      {showFitnessForm && (
        <FitnessCertificateForm onClose={() => setShowFitnessForm(false)} onSubmit={handleFitnessSubmit} />
      )}
    </div>
  )
}
