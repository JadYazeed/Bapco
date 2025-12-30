"use client"

import { useState } from "react"
import { AlertTriangle, FileText, Activity, FlaskConical, Plus, Search, Filter, Eye, Edit, Trash2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"

export function IndustrialHygieneDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const kpiCards = [
    {
      title: "Active HRAs",
      value: "47",
      change: "+3 this month",
      icon: FileText,
      color: "text-chart-1",
      trend: "up",
    },
    {
      title: "Chemical Risk Assessments",
      value: "23",
      change: "5 pending review",
      icon: FlaskConical,
      color: "text-secondary",
      trend: "stable",
    },
    {
      title: "Exposure Monitoring",
      value: "89%",
      change: "Compliance rate",
      icon: Activity,
      color: "text-chart-1",
      trend: "up",
    },
    {
      title: "Overexposure Cases",
      value: "4",
      change: "-2 from last month",
      icon: AlertTriangle,
      color: "text-destructive",
      trend: "down",
    },
  ]

  const hraList = [
    {
      id: "HRA-2024-001",
      title: "Chemical Exposure Assessment - Unit 4",
      type: "Chemical",
      status: "In Progress",
      assignee: "Dr. Sarah Johnson",
      dueDate: "2024-01-15",
      priority: "High",
      location: "Production Unit 4",
    },
    {
      id: "HRA-2024-002",
      title: "Noise Exposure Assessment - Workshop",
      type: "Physical",
      status: "Completed",
      assignee: "Dr. Michael Chen",
      dueDate: "2024-01-10",
      priority: "Medium",
      location: "Workshop Area",
    },
    {
      id: "HRA-2024-003",
      title: "Ergonomic Risk Assessment - Office",
      type: "Ergonomic",
      status: "Draft",
      assignee: "Sarah Wilson",
      dueDate: "2024-01-20",
      priority: "Low",
      location: "Administrative Office",
    },
  ]

  const exposureMonitoring = [
    {
      id: "EM-2024-001",
      substance: "Benzene",
      location: "Unit 4",
      lastSampling: "2024-01-05",
      result: "0.8 ppm",
      limit: "1.0 ppm",
      status: "Compliant",
      nextDue: "2024-04-05",
    },
    {
      id: "EM-2024-002",
      substance: "Toluene",
      location: "Unit 2",
      lastSampling: "2024-01-03",
      result: "45 ppm",
      limit: "50 ppm",
      status: "Compliant",
      nextDue: "2024-04-03",
    },
    {
      id: "EM-2024-003",
      substance: "Noise Level",
      location: "Workshop",
      lastSampling: "2024-01-02",
      result: "92 dB",
      limit: "85 dB",
      status: "Exceeds",
      nextDue: "2024-02-02",
    },
  ]

  const segData = [
    {
      id: "SEG-001",
      name: "Chemical Operators",
      employees: 24,
      exposures: ["Benzene", "Toluene", "Xylene"],
      lastAssessment: "2023-12-15",
      riskLevel: "Medium",
      status: "Active",
    },
    {
      id: "SEG-002",
      name: "Maintenance Workers",
      employees: 18,
      exposures: ["Noise", "Vibration", "Dust"],
      lastAssessment: "2023-11-20",
      riskLevel: "High",
      status: "Review Required",
    },
    {
      id: "SEG-003",
      name: "Laboratory Technicians",
      employees: 12,
      exposures: ["Chemical Vapors", "Biological Agents"],
      lastAssessment: "2024-01-08",
      riskLevel: "Low",
      status: "Active",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "compliant":
      case "active":
        return "bg-green-100 text-green-800"
      case "in progress":
        return "bg-blue-100 text-blue-800"
      case "draft":
        return "bg-gray-100 text-gray-800"
      case "exceeds":
      case "review required":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, index) => {
          const Icon = card.icon
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground">{card.change}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="hra">Health Risk Assessments</TabsTrigger>
          <TabsTrigger value="exposure">Exposure Monitoring</TabsTrigger>
          <TabsTrigger value="seg">Similar Exposure Groups</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent HRA Activities</CardTitle>
                <CardDescription>Latest health risk assessment updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hraList.slice(0, 3).map((hra) => (
                    <div key={hra.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{hra.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {hra.assignee} • {hra.location}
                        </p>
                      </div>
                      <Badge className={getStatusColor(hra.status)}>{hra.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Exposure Compliance</CardTitle>
                <CardDescription>Current monitoring status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exposureMonitoring.slice(0, 3).map((exposure) => (
                    <div key={exposure.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{exposure.substance}</span>
                        <Badge className={getStatusColor(exposure.status)}>{exposure.status}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {exposure.result} / {exposure.limit} • {exposure.location}
                      </div>
                      <Progress value={exposure.status === "Compliant" ? 75 : 95} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="hra" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Health Risk Assessments</h3>
              <p className="text-sm text-muted-foreground">Manage and track HRA progress</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New HRA
            </Button>
          </div>

          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search HRAs..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {hraList.map((hra) => (
                  <TableRow key={hra.id}>
                    <TableCell className="font-medium">{hra.id}</TableCell>
                    <TableCell>{hra.title}</TableCell>
                    <TableCell>{hra.type}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(hra.status)}>{hra.status}</Badge>
                    </TableCell>
                    <TableCell>{hra.assignee}</TableCell>
                    <TableCell>{hra.dueDate}</TableCell>
                    <TableCell>
                      <Badge className={getRiskLevelColor(hra.priority)}>{hra.priority}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="exposure" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Exposure Monitoring</h3>
              <p className="text-sm text-muted-foreground">Track workplace exposure levels</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Monitoring
            </Button>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Substance</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Last Sampling</TableHead>
                  <TableHead>Result</TableHead>
                  <TableHead>Limit</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Next Due</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exposureMonitoring.map((exposure) => (
                  <TableRow key={exposure.id}>
                    <TableCell className="font-medium">{exposure.id}</TableCell>
                    <TableCell>{exposure.substance}</TableCell>
                    <TableCell>{exposure.location}</TableCell>
                    <TableCell>{exposure.lastSampling}</TableCell>
                    <TableCell>{exposure.result}</TableCell>
                    <TableCell>{exposure.limit}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(exposure.status)}>{exposure.status}</Badge>
                    </TableCell>
                    <TableCell>{exposure.nextDue}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="seg" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Similar Exposure Groups</h3>
              <p className="text-sm text-muted-foreground">Manage employee exposure groups</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New SEG
            </Button>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Group Name</TableHead>
                  <TableHead>Employees</TableHead>
                  <TableHead>Exposures</TableHead>
                  <TableHead>Last Assessment</TableHead>
                  <TableHead>Risk Level</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {segData.map((seg) => (
                  <TableRow key={seg.id}>
                    <TableCell className="font-medium">{seg.id}</TableCell>
                    <TableCell>{seg.name}</TableCell>
                    <TableCell>{seg.employees}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {seg.exposures.slice(0, 2).map((exposure, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {exposure}
                          </Badge>
                        ))}
                        {seg.exposures.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{seg.exposures.length - 2}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{seg.lastAssessment}</TableCell>
                    <TableCell>
                      <Badge className={getRiskLevelColor(seg.riskLevel)}>{seg.riskLevel}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(seg.status)}>{seg.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
