"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
  Shield,
  Plus,
  Search,
  Filter,
  Edit,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  Layers,
  Target,
  Clock,
  Settings,
} from "lucide-react"

export function BarrierManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUnit, setSelectedUnit] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Sample barrier data
  const barrierData = [
    {
      id: "BAR-001",
      name: "Fire & Gas Detection System",
      type: "Hard Barrier",
      unit: "Unit 1",
      area: "Process Area",
      status: "Healthy",
      health: 95,
      sceCount: 12,
      impairedSce: 1,
      lastAssessment: "2024-01-15",
      nextAssessment: "2024-04-15",
      riskLevel: "Low",
      description: "Comprehensive fire and gas detection system covering all process areas",
    },
    {
      id: "BAR-002",
      name: "Emergency Shutdown System",
      type: "Hard Barrier",
      unit: "Unit 2",
      area: "Feed System",
      status: "Degraded",
      health: 72,
      sceCount: 8,
      impairedSce: 3,
      lastAssessment: "2024-02-01",
      nextAssessment: "2024-05-01",
      riskLevel: "Medium",
      description: "Automated emergency shutdown system for process isolation",
    },
    {
      id: "BAR-003",
      name: "Pressure Relief System",
      type: "Hard Barrier",
      unit: "Unit 1",
      area: "Reactor Area",
      status: "Critical",
      health: 45,
      sceCount: 15,
      impairedSce: 8,
      lastAssessment: "2024-01-20",
      nextAssessment: "2024-03-20",
      riskLevel: "High",
      description: "Primary and secondary pressure relief systems",
    },
    {
      id: "BAR-004",
      name: "Operating Procedures",
      type: "Soft Barrier",
      unit: "All Units",
      area: "Operations",
      status: "Healthy",
      health: 88,
      sceCount: 0,
      impairedSce: 0,
      lastAssessment: "2024-02-10",
      nextAssessment: "2024-05-10",
      riskLevel: "Low",
      description: "Standard operating procedures and work permits",
    },
  ]

  const barrierModels = [
    {
      id: "MODEL-001",
      name: "Unit 1 Barrier Model",
      unit: "Unit 1",
      hazards: ["Loss of Containment", "Fire", "Explosion"],
      barriers: 5,
      healthyBarriers: 3,
      degradedBarriers: 1,
      criticalBarriers: 1,
      overallHealth: 68,
    },
    {
      id: "MODEL-002",
      name: "Unit 2 Barrier Model",
      unit: "Unit 2",
      hazards: ["Loss of Containment", "Toxic Release"],
      barriers: 4,
      healthyBarriers: 3,
      degradedBarriers: 1,
      criticalBarriers: 0,
      overallHealth: 82,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Healthy":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "Degraded":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Critical":
        return "text-destructive bg-destructive/10 border-destructive/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "Medium":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "High":
        return "text-destructive bg-destructive/10 border-destructive/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getHealthColor = (health: number) => {
    if (health >= 80) return "bg-chart-1"
    if (health >= 60) return "bg-secondary"
    return "bg-destructive"
  }

  const filteredData = barrierData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.area.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesUnit = selectedUnit === "all" || item.unit === selectedUnit
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus
    return matchesSearch && matchesUnit && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-balance">Safety Barrier Management</h1>
          <p className="text-muted-foreground">Monitor and manage safety barriers and protection layers</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Barrier
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add Safety Barrier</DialogTitle>
                <DialogDescription>Create a new safety barrier definition</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="barrierName">Barrier Name</Label>
                  <Input id="barrierName" placeholder="e.g., Fire Detection System" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="barrierType">Barrier Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hard">Hard Barrier</SelectItem>
                      <SelectItem value="soft">Soft Barrier</SelectItem>
                    </SelectContent>
                  </Select>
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
                      <SelectItem value="all">All Units</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="area">Area</Label>
                  <Input id="area" placeholder="Process area or location" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="barrierDescription">Description</Label>
                  <Textarea id="barrierDescription" placeholder="Barrier function and purpose" />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>Create Barrier</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="barriers">Barriers</TabsTrigger>
          <TabsTrigger value="models">Barrier Models</TabsTrigger>
          <TabsTrigger value="assessment">Assessment</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Barriers</CardTitle>
                <Shield className="w-5 h-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground">Across all units</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Healthy Barriers</CardTitle>
                <CheckCircle className="w-5 h-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18</div>
                <p className="text-xs text-muted-foreground">75% of total</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Degraded Barriers</CardTitle>
                <AlertTriangle className="w-5 h-5 text-secondary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4</div>
                <p className="text-xs text-muted-foreground">17% of total</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Critical Barriers</CardTitle>
                <XCircle className="w-5 h-5 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2</div>
                <p className="text-xs text-muted-foreground">8% of total</p>
              </CardContent>
            </Card>
          </div>

          {/* Barrier Health Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Barrier Health by Unit
                </CardTitle>
                <CardDescription>Overall health status of barriers across units</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {barrierModels.map((model) => (
                  <div key={model.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{model.unit}</span>
                      <span className="text-sm text-muted-foreground">{model.overallHealth}%</span>
                    </div>
                    <Progress value={model.overallHealth} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{model.barriers} barriers</span>
                      <span>
                        {model.healthyBarriers} healthy, {model.degradedBarriers} degraded, {model.criticalBarriers}{" "}
                        critical
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Critical Barriers Requiring Attention
                </CardTitle>
                <CardDescription>Barriers with health below acceptable thresholds</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {barrierData
                  .filter((b) => b.status === "Critical" || b.status === "Degraded")
                  .map((barrier) => (
                    <div key={barrier.id} className="flex items-start gap-4 p-3 rounded-lg border border-border/50">
                      <div className={`p-2 rounded-lg ${getStatusColor(barrier.status)}`}>
                        <Shield className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm">{barrier.name}</h4>
                          <Badge variant="outline" className={getStatusColor(barrier.status)}>
                            {barrier.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {barrier.unit} - {barrier.area}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Progress value={barrier.health} className="flex-1 h-1" />
                          <span className="text-xs text-muted-foreground">{barrier.health}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="barriers" className="space-y-6">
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
                      placeholder="Search barriers..."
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
                  <Label htmlFor="status">Status</Label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="Healthy">Healthy</SelectItem>
                      <SelectItem value="Degraded">Degraded</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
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

          {/* Barriers Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Safety Barriers ({filteredData.length})
              </CardTitle>
              <CardDescription>Complete list of safety barriers and their health status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Barrier Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Unit/Area</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Health</TableHead>
                      <TableHead>SCE Count</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.map((barrier) => (
                      <TableRow key={barrier.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{barrier.name}</div>
                            <div className="text-sm text-muted-foreground">{barrier.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{barrier.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{barrier.unit}</div>
                            <div className="text-sm text-muted-foreground">{barrier.area}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(barrier.status)}>
                            {barrier.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={barrier.health} className="w-16 h-2" />
                            <span className="text-sm font-medium">{barrier.health}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-center">
                            <div className="font-medium">{barrier.sceCount}</div>
                            {barrier.impairedSce > 0 && (
                              <div className="text-xs text-destructive">{barrier.impairedSce} impaired</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getRiskColor(barrier.riskLevel)}>
                            {barrier.riskLevel}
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
                            <Button variant="ghost" size="sm">
                              <Settings className="w-4 h-4" />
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

        <TabsContent value="models" className="space-y-6">
          {/* Barrier Models */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {barrierModels.map((model) => (
              <Card key={model.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="w-5 h-5" />
                    {model.name}
                  </CardTitle>
                  <CardDescription>Barrier model for {model.unit} showing protection layers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Major Hazards</Label>
                      <div className="space-y-1">
                        {model.hazards.map((hazard, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {hazard}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Overall Health</Label>
                      <div className="flex items-center gap-2">
                        <Progress value={model.overallHealth} className="flex-1" />
                        <span className="font-medium">{model.overallHealth}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Barrier Status Distribution</Label>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2 rounded-lg bg-chart-1/10 border border-chart-1/20">
                        <div className="font-bold text-chart-1">{model.healthyBarriers}</div>
                        <div className="text-xs text-muted-foreground">Healthy</div>
                      </div>
                      <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/20">
                        <div className="font-bold text-secondary">{model.degradedBarriers}</div>
                        <div className="text-xs text-muted-foreground">Degraded</div>
                      </div>
                      <div className="p-2 rounded-lg bg-destructive/10 border border-destructive/20">
                        <div className="font-bold text-destructive">{model.criticalBarriers}</div>
                        <div className="text-xs text-muted-foreground">Critical</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Model
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Model
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="assessment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Barrier Assessment Schedule
              </CardTitle>
              <CardDescription>Upcoming and overdue barrier assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {barrierData.map((barrier) => (
                  <div
                    key={barrier.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${getStatusColor(barrier.status)}`}>
                        <Shield className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-medium">{barrier.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {barrier.unit} - {barrier.area}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">Next Assessment</div>
                      <div className="text-sm text-muted-foreground">{barrier.nextAssessment}</div>
                    </div>
                    <Button variant="outline" size="sm">
                      Schedule Assessment
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
