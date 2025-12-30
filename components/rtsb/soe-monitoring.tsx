"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Activity,
  Plus,
  Search,
  Filter,
  Edit,
  Eye,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Clock,
  Settings,
  Zap,
  Thermometer,
  Gauge,
  BarChart3,
} from "lucide-react"

export function SOEMonitoring() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUnit, setSelectedUnit] = useState("all")
  const [selectedSeverity, setSelectedSeverity] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Sample SOE parameter data
  const soeParameters = [
    {
      id: "SOE-001",
      name: "Reactor Temperature",
      unit: "Unit 1",
      equipment: "R-101",
      type: "Temperature",
      currentValue: 285.5,
      safeLimit: 300,
      criticalLimit: 320,
      unitOfMeasure: "°C",
      status: "Normal",
      deviation: false,
      lastUpdate: "2024-01-15 14:30:00",
      owner: "Process Engineer",
      priority: "High",
    },
    {
      id: "SOE-002",
      name: "Feed Pressure",
      unit: "Unit 2",
      equipment: "P-205",
      type: "Pressure",
      currentValue: 45.2,
      safeLimit: 50,
      criticalLimit: 55,
      unitOfMeasure: "bar",
      status: "Excursion",
      deviation: true,
      lastUpdate: "2024-01-15 14:32:00",
      owner: "Operations Supervisor",
      priority: "Critical",
    },
    {
      id: "SOE-003",
      name: "H2S Concentration",
      unit: "Unit 3",
      equipment: "GC-301",
      type: "Chemical",
      currentValue: 8.5,
      safeLimit: 10,
      criticalLimit: 15,
      unitOfMeasure: "ppm",
      status: "Warning",
      deviation: false,
      lastUpdate: "2024-01-15 14:28:00",
      owner: "Safety Engineer",
      priority: "Medium",
    },
    {
      id: "SOE-004",
      name: "Flow Rate",
      unit: "Unit 1",
      equipment: "FT-105",
      type: "Flow",
      currentValue: 125.8,
      safeLimit: 150,
      criticalLimit: 180,
      unitOfMeasure: "m³/h",
      status: "Normal",
      deviation: false,
      lastUpdate: "2024-01-15 14:31:00",
      owner: "Process Engineer",
      priority: "Medium",
    },
  ]

  // Sample deviation data
  const activeDeviations = [
    {
      id: "DEV-001",
      parameter: "Feed Pressure",
      equipment: "P-205",
      startTime: "2024-01-15 12:15:00",
      duration: "2h 17m",
      maxValue: 52.3,
      severity: "Critical",
      reason: "Process upset during startup",
      actions: "Reduce feed rate, monitor closely",
      owner: "Operations Supervisor",
      status: "Active",
    },
    {
      id: "DEV-002",
      parameter: "Reactor Temperature",
      equipment: "R-103",
      startTime: "2024-01-15 10:30:00",
      duration: "4h 2m",
      maxValue: 305.2,
      severity: "High",
      reason: "Cooling system maintenance",
      actions: "Temporary cooling bypass activated",
      owner: "Maintenance Engineer",
      status: "Resolved",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "Warning":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Excursion":
        return "text-destructive bg-destructive/10 border-destructive/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "High":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Medium":
        return "text-chart-3 bg-chart-3/10 border-chart-3/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getParameterIcon = (type: string) => {
    switch (type) {
      case "Temperature":
        return Thermometer
      case "Pressure":
        return Gauge
      case "Flow":
        return Activity
      case "Chemical":
        return Zap
      default:
        return BarChart3
    }
  }

  const getUtilization = (current: number, limit: number) => {
    return Math.min((current / limit) * 100, 100)
  }

  const filteredParameters = soeParameters.filter((param) => {
    const matchesSearch =
      param.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      param.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      param.unit.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesUnit = selectedUnit === "all" || param.unit === selectedUnit
    const matchesSeverity = selectedSeverity === "all" || param.priority === selectedSeverity
    return matchesSearch && matchesUnit && matchesSeverity
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-balance">Safe Operating Envelope Monitoring</h1>
          <p className="text-muted-foreground">Monitor process parameters and manage operating limit deviations</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Parameter
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add SOE Parameter</DialogTitle>
                <DialogDescription>Create a new safe operating envelope parameter</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="paramName">Parameter Name</Label>
                  <Input id="paramName" placeholder="e.g., Reactor Temperature" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paramType">Parameter Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="temperature">Temperature</SelectItem>
                      <SelectItem value="pressure">Pressure</SelectItem>
                      <SelectItem value="flow">Flow</SelectItem>
                      <SelectItem value="chemical">Chemical</SelectItem>
                      <SelectItem value="level">Level</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="equipment">Equipment</Label>
                  <Input id="equipment" placeholder="Equipment tag" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unit1">Unit 1</SelectItem>
                      <SelectItem value="unit2">Unit 2</SelectItem>
                      <SelectItem value="unit3">Unit 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="safeLimit">Safe Operating Limit</Label>
                  <Input id="safeLimit" type="number" placeholder="Safe limit value" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="criticalLimit">Critical Limit</Label>
                  <Input id="criticalLimit" type="number" placeholder="Critical limit value" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unitMeasure">Unit of Measure</Label>
                  <Input id="unitMeasure" placeholder="e.g., °C, bar, ppm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner">Parameter Owner</Label>
                  <Input id="owner" placeholder="Responsible person/role" />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>Create Parameter</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="parameters">Parameters</TabsTrigger>
          <TabsTrigger value="deviations">Deviations</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Parameters</CardTitle>
                <Activity className="w-5 h-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">Across all units</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Deviations</CardTitle>
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-destructive">8 critical</span>, 15 others
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Parameters in Warning</CardTitle>
                <Clock className="w-5 h-5 text-secondary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">Approaching limits</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Deviation Time</CardTitle>
                <TrendingDown className="w-5 h-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.4h</div>
                <p className="text-xs text-muted-foreground">-15% from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Current Status Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Critical Parameters
                </CardTitle>
                <CardDescription>Parameters currently exceeding safe operating limits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {soeParameters
                  .filter((p) => p.status === "Excursion" || p.priority === "Critical")
                  .map((param) => {
                    const Icon = getParameterIcon(param.type)
                    const utilization = getUtilization(param.currentValue, param.safeLimit)
                    return (
                      <div key={param.id} className="flex items-start gap-4 p-3 rounded-lg border border-border/50">
                        <div className={`p-2 rounded-lg ${getStatusColor(param.status)}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm">{param.name}</h4>
                            <Badge variant="outline" className={getStatusColor(param.status)}>
                              {param.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {param.equipment} - {param.unit}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-sm font-medium">
                              {param.currentValue} {param.unitOfMeasure}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              / {param.safeLimit} {param.unitOfMeasure}
                            </span>
                          </div>
                          <Progress value={utilization} className="mt-1 h-1" />
                        </div>
                      </div>
                    )
                  })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent Deviations
                </CardTitle>
                <CardDescription>Latest parameter deviations and their status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeDeviations.map((deviation) => (
                  <div key={deviation.id} className="flex items-start gap-4 p-3 rounded-lg border border-border/50">
                    <div className={`p-2 rounded-lg ${getSeverityColor(deviation.severity)}`}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm">{deviation.parameter}</h4>
                        <Badge
                          variant="outline"
                          className={
                            deviation.status === "Active" ? getSeverityColor("Critical") : getStatusColor("Normal")
                          }
                        >
                          {deviation.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{deviation.equipment}</p>
                      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                        <span>Duration: {deviation.duration}</span>
                        <span>Max: {deviation.maxValue}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{deviation.reason}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="parameters" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters & Search
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="search">Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Search parameters..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Units</SelectItem>
                      <SelectItem value="Unit 1">Unit 1</SelectItem>
                      <SelectItem value="Unit 2">Unit 2</SelectItem>
                      <SelectItem value="Unit 3">Unit 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="severity">Priority</Label>
                  <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button variant="outline" className="w-full bg-transparent">
                    <Filter className="w-4 h-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Parameters Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                SOE Parameters ({filteredParameters.length})
              </CardTitle>
              <CardDescription>Complete list of safe operating envelope parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Parameter</TableHead>
                      <TableHead>Equipment</TableHead>
                      <TableHead>Current Value</TableHead>
                      <TableHead>Safe Limit</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Utilization</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredParameters.map((param) => {
                      const Icon = getParameterIcon(param.type)
                      const utilization = getUtilization(param.currentValue, param.safeLimit)
                      return (
                        <TableRow key={param.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4 text-muted-foreground" />
                              <div>
                                <div className="font-medium">{param.name}</div>
                                <div className="text-sm text-muted-foreground">{param.type}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{param.equipment}</div>
                              <div className="text-sm text-muted-foreground">{param.unit}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">
                              {param.currentValue} {param.unitOfMeasure}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">
                                {param.safeLimit} {param.unitOfMeasure}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Critical: {param.criticalLimit} {param.unitOfMeasure}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className={getStatusColor(param.status)}>
                              {param.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={utilization} className="w-16 h-2" />
                              <span className="text-sm font-medium">{utilization.toFixed(0)}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">{param.owner}</div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Settings className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deviations" className="space-y-6">
          {/* Deviations Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                Active Deviations
              </CardTitle>
              <CardDescription>Current parameter deviations requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Parameter</TableHead>
                      <TableHead>Equipment</TableHead>
                      <TableHead>Start Time</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Max Value</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activeDeviations.map((deviation) => (
                      <TableRow key={deviation.id}>
                        <TableCell className="font-medium">{deviation.parameter}</TableCell>
                        <TableCell>{deviation.equipment}</TableCell>
                        <TableCell>{deviation.startTime}</TableCell>
                        <TableCell>{deviation.duration}</TableCell>
                        <TableCell className="font-medium">{deviation.maxValue}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getSeverityColor(deviation.severity)}>
                            {deviation.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              deviation.status === "Active" ? getSeverityColor("Critical") : getStatusColor("Normal")
                            }
                          >
                            {deviation.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Parameter Trends
              </CardTitle>
              <CardDescription>Historical trends and analysis of SOE parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Trend analysis charts will be displayed here</p>
                <p className="text-sm">Integration with process historian required</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
