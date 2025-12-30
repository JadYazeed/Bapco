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
import {
  AlertTriangle,
  Plus,
  Search,
  Filter,
  Edit,
  Eye,
  FileText,
  Target,
  Clock,
  Users,
  Shield,
  BarChart3,
  MapPin,
} from "lucide-react"

export function RiskRegister() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUnit, setSelectedUnit] = useState("all")
  const [selectedRiskLevel, setSelectedRiskLevel] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Sample risk register data
  const riskData = [
    {
      id: "RISK-001",
      hazardId: "HHAR-001",
      riskEvent: "Loss of Containment - Fire",
      description: "Hydrocarbon release leading to fire in process area",
      unit: "Unit 1",
      area: "Process Area",
      likelihood: "Possible",
      severity: "Major",
      riskScore: 15,
      riskLevel: "High",
      status: "Open",
      owner: "Process Safety Engineer",
      barriers: ["Fire Detection", "Emergency Shutdown", "Deluge System"],
      controls: 3,
      recommendations: 2,
      residualRisk: 9,
      tolerability: "ALARP",
      lastReview: "2024-01-15",
      nextReview: "2024-04-15",
    },
    {
      id: "RISK-002",
      hazardId: "HHAR-002",
      riskEvent: "Pressure Vessel Failure",
      description: "Catastrophic failure of reactor vessel due to overpressure",
      unit: "Unit 2",
      area: "Reactor Area",
      likelihood: "Unlikely",
      severity: "Catastrophic",
      riskScore: 20,
      riskLevel: "Critical",
      status: "Open",
      owner: "Mechanical Engineer",
      barriers: ["Pressure Relief", "High Pressure Alarm", "Emergency Shutdown"],
      controls: 4,
      recommendations: 3,
      residualRisk: 8,
      tolerability: "ALARP",
      lastReview: "2024-02-01",
      nextReview: "2024-05-01",
    },
    {
      id: "RISK-003",
      hazardId: "HHAR-003",
      riskEvent: "Toxic Gas Release",
      description: "H2S release during maintenance activities",
      unit: "Unit 3",
      area: "Maintenance Area",
      likelihood: "Rare",
      severity: "Major",
      riskScore: 10,
      riskLevel: "Medium",
      status: "Closed",
      owner: "Safety Engineer",
      barriers: ["Gas Detection", "Ventilation", "PPE"],
      controls: 3,
      recommendations: 1,
      residualRisk: 4,
      tolerability: "Acceptable",
      lastReview: "2024-01-20",
      nextReview: "2024-07-20",
    },
  ]

  // Sample HHAR (High Hazard Risk) data
  const hharData = [
    {
      id: "HHAR-001",
      name: "Loss of Containment",
      description: "Release of hydrocarbons to atmosphere",
      majorHazards: ["Fire", "Explosion", "Environmental Impact"],
      units: ["Unit 1", "Unit 2"],
      riskCount: 8,
      highRisks: 3,
      sceCount: 15,
    },
    {
      id: "HHAR-002",
      name: "Structural Integrity Loss",
      description: "Failure of pressure containing equipment",
      majorHazards: ["Explosion", "Personnel Injury"],
      units: ["Unit 2", "Unit 3"],
      riskCount: 5,
      highRisks: 2,
      sceCount: 12,
    },
  ]

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "Critical":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "High":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Medium":
        return "text-chart-3 bg-chart-3/10 border-chart-3/20"
      case "Low":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "Closed":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "Under Review":
        return "text-secondary bg-secondary/10 border-secondary/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getTolerabilityColor = (tolerability: string) => {
    switch (tolerability) {
      case "Acceptable":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "ALARP":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Unacceptable":
        return "text-destructive bg-destructive/10 border-destructive/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const filteredRisks = riskData.filter((risk) => {
    const matchesSearch =
      risk.riskEvent.toLowerCase().includes(searchTerm.toLowerCase()) ||
      risk.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      risk.hazardId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesUnit = selectedUnit === "all" || risk.unit === selectedUnit
    const matchesRiskLevel = selectedRiskLevel === "all" || risk.riskLevel === selectedRiskLevel
    const matchesStatus = selectedStatus === "all" || risk.status === selectedStatus
    return matchesSearch && matchesUnit && matchesRiskLevel && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-balance">Risk Register & Assessment</h1>
          <p className="text-muted-foreground">Manage risks, hazards, and assessment tools</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Risk
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Add Risk Event</DialogTitle>
                <DialogDescription>Create a new risk event in the register</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hazardId">HHAR ID</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select HHAR" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hhar-001">HHAR-001 - Loss of Containment</SelectItem>
                      <SelectItem value="hhar-002">HHAR-002 - Structural Integrity</SelectItem>
                      <SelectItem value="hhar-003">HHAR-003 - Toxic Release</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="riskEvent">Risk Event</Label>
                  <Input id="riskEvent" placeholder="e.g., Loss of Containment - Fire" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Detailed description of the risk event" />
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
                  <Label htmlFor="area">Area</Label>
                  <Input id="area" placeholder="Process area or location" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="likelihood">Likelihood</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select likelihood" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rare">Rare</SelectItem>
                      <SelectItem value="unlikely">Unlikely</SelectItem>
                      <SelectItem value="possible">Possible</SelectItem>
                      <SelectItem value="likely">Likely</SelectItem>
                      <SelectItem value="almost-certain">Almost Certain</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="severity">Severity</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="negligible">Negligible</SelectItem>
                      <SelectItem value="minor">Minor</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="major">Major</SelectItem>
                      <SelectItem value="catastrophic">Catastrophic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner">Risk Owner</Label>
                  <Input id="owner" placeholder="Responsible person/role" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tolerability">Tolerability</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tolerability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acceptable">Acceptable</SelectItem>
                      <SelectItem value="alarp">ALARP</SelectItem>
                      <SelectItem value="unacceptable">Unacceptable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>Create Risk</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="risks">Risk Register</TabsTrigger>
          <TabsTrigger value="hhar">HHAR Register</TabsTrigger>
          <TabsTrigger value="assessment">Risk Assessment</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Risks</CardTitle>
                <AlertTriangle className="w-5 h-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">127</div>
                <p className="text-xs text-muted-foreground">Across all units</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Critical Risks</CardTitle>
                <Target className="w-5 h-5 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Open Actions</CardTitle>
                <Clock className="w-5 h-5 text-secondary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">34</div>
                <p className="text-xs text-muted-foreground">Risk mitigation actions</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">HHAR Items</CardTitle>
                <Shield className="w-5 h-5 text-chart-3" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">High hazard risk categories</p>
              </CardContent>
            </Card>
          </div>

          {/* Risk Heat Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Risk Heat Map
                </CardTitle>
                <CardDescription>Risk distribution by likelihood and severity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2 text-center text-xs">
                  {/* Heat map headers */}
                  <div></div>
                  <div className="font-medium">Rare</div>
                  <div className="font-medium">Unlikely</div>
                  <div className="font-medium">Possible</div>
                  <div className="font-medium">Likely</div>

                  <div className="font-medium">Catastrophic</div>
                  <div className="h-8 bg-secondary/20 border border-secondary/40 flex items-center justify-center">
                    2
                  </div>
                  <div className="h-8 bg-destructive/20 border border-destructive/40 flex items-center justify-center">
                    3
                  </div>
                  <div className="h-8 bg-destructive/30 border border-destructive/50 flex items-center justify-center">
                    5
                  </div>
                  <div className="h-8 bg-destructive/40 border border-destructive/60 flex items-center justify-center">
                    1
                  </div>

                  <div className="font-medium">Major</div>
                  <div className="h-8 bg-chart-1/20 border border-chart-1/40 flex items-center justify-center">4</div>
                  <div className="h-8 bg-secondary/20 border border-secondary/40 flex items-center justify-center">
                    8
                  </div>
                  <div className="h-8 bg-secondary/30 border border-secondary/50 flex items-center justify-center">
                    12
                  </div>
                  <div className="h-8 bg-destructive/20 border border-destructive/40 flex items-center justify-center">
                    6
                  </div>

                  <div className="font-medium">Moderate</div>
                  <div className="h-8 bg-chart-1/10 border border-chart-1/30 flex items-center justify-center">15</div>
                  <div className="h-8 bg-chart-1/20 border border-chart-1/40 flex items-center justify-center">18</div>
                  <div className="h-8 bg-secondary/20 border border-secondary/40 flex items-center justify-center">
                    22
                  </div>
                  <div className="h-8 bg-secondary/30 border border-secondary/50 flex items-center justify-center">
                    8
                  </div>

                  <div className="font-medium">Minor</div>
                  <div className="h-8 bg-muted/20 border border-muted/40 flex items-center justify-center">25</div>
                  <div className="h-8 bg-chart-1/10 border border-chart-1/30 flex items-center justify-center">12</div>
                  <div className="h-8 bg-chart-1/20 border border-chart-1/40 flex items-center justify-center">6</div>
                  <div className="h-8 bg-secondary/20 border border-secondary/40 flex items-center justify-center">
                    2
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-chart-1/20 border border-chart-1/40"></div>
                    <span>Low</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-secondary/20 border border-secondary/40"></div>
                    <span>Medium</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-destructive/20 border border-destructive/40"></div>
                    <span>High</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-destructive/40 border border-destructive/60"></div>
                    <span>Critical</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Risk Distribution by Unit
                </CardTitle>
                <CardDescription>Risk count and levels across operational units</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {["Unit 1", "Unit 2", "Unit 3"].map((unit, index) => {
                  const unitRisks = riskData.filter((r) => r.unit === unit)
                  const criticalCount = unitRisks.filter((r) => r.riskLevel === "Critical").length
                  const highCount = unitRisks.filter((r) => r.riskLevel === "High").length
                  const mediumCount = unitRisks.filter((r) => r.riskLevel === "Medium").length
                  const lowCount = unitRisks.filter((r) => r.riskLevel === "Low").length
                  const totalCount = unitRisks.length

                  return (
                    <div key={unit} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{unit}</span>
                        <span className="text-sm text-muted-foreground">{totalCount} risks</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center text-xs">
                        <div className="p-2 rounded bg-destructive/10 border border-destructive/20">
                          <div className="font-bold text-destructive">{criticalCount}</div>
                          <div className="text-muted-foreground">Critical</div>
                        </div>
                        <div className="p-2 rounded bg-secondary/10 border border-secondary/20">
                          <div className="font-bold text-secondary">{highCount}</div>
                          <div className="text-muted-foreground">High</div>
                        </div>
                        <div className="p-2 rounded bg-chart-3/10 border border-chart-3/20">
                          <div className="font-bold text-chart-3">{mediumCount}</div>
                          <div className="text-muted-foreground">Medium</div>
                        </div>
                        <div className="p-2 rounded bg-chart-1/10 border border-chart-1/20">
                          <div className="font-bold text-chart-1">{lowCount}</div>
                          <div className="text-muted-foreground">Low</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="risks" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters & Search
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="search">Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Search risks..."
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
                  <Label htmlFor="riskLevel">Risk Level</Label>
                  <Select value={selectedRiskLevel} onValueChange={setSelectedRiskLevel}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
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
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                      <SelectItem value="Under Review">Under Review</SelectItem>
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

          {/* Risk Register Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Risk Register ({filteredRisks.length})
              </CardTitle>
              <CardDescription>Complete register of identified risks and their assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Risk ID</TableHead>
                      <TableHead>Risk Event</TableHead>
                      <TableHead>Unit/Area</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead>Risk Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead>Tolerability</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRisks.map((risk) => (
                      <TableRow key={risk.id}>
                        <TableCell className="font-medium">{risk.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{risk.riskEvent}</div>
                            <div className="text-sm text-muted-foreground">{risk.hazardId}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{risk.unit}</div>
                            <div className="text-sm text-muted-foreground">{risk.area}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getRiskLevelColor(risk.riskLevel)}>
                            {risk.riskLevel}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-center">
                            <div className="font-bold">{risk.riskScore}</div>
                            <div className="text-xs text-muted-foreground">
                              {risk.likelihood} × {risk.severity}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(risk.status)}>
                            {risk.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{risk.owner}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getTolerabilityColor(risk.tolerability)}>
                            {risk.tolerability}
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

        <TabsContent value="hhar" className="space-y-6">
          {/* HHAR Register */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {hharData.map((hhar) => (
              <Card key={hhar.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    {hhar.id} - {hhar.name}
                  </CardTitle>
                  <CardDescription>{hhar.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Major Hazards</Label>
                      <div className="space-y-1">
                        {hhar.majorHazards.map((hazard, index) => (
                          <Badge key={index} variant="outline" className="text-xs mr-1">
                            {hazard}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Affected Units</Label>
                      <div className="space-y-1">
                        {hhar.units.map((unit, index) => (
                          <Badge key={index} variant="outline" className="text-xs mr-1">
                            {unit}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 rounded-lg bg-chart-1/10 border border-chart-1/20">
                      <div className="font-bold text-chart-1">{hhar.riskCount}</div>
                      <div className="text-xs text-muted-foreground">Total Risks</div>
                    </div>
                    <div className="p-2 rounded-lg bg-destructive/10 border border-destructive/20">
                      <div className="font-bold text-destructive">{hhar.highRisks}</div>
                      <div className="text-xs text-muted-foreground">High Risks</div>
                    </div>
                    <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/20">
                      <div className="font-bold text-secondary">{hhar.sceCount}</div>
                      <div className="text-xs text-muted-foreground">SCE Items</div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit HHAR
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
                <Target className="w-5 h-5" />
                Risk Assessment Tools
              </CardTitle>
              <CardDescription>Tools and templates for conducting risk assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                  <FileText className="w-8 h-8" />
                  <span className="font-medium">HAZOP Study</span>
                  <span className="text-sm text-muted-foreground">Hazard and Operability Study</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                  <Target className="w-8 h-8" />
                  <span className="font-medium">LOPA</span>
                  <span className="text-sm text-muted-foreground">Layer of Protection Analysis</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                  <BarChart3 className="w-8 h-8" />
                  <span className="font-medium">QRA</span>
                  <span className="text-sm text-muted-foreground">Quantitative Risk Assessment</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                  <AlertTriangle className="w-8 h-8" />
                  <span className="font-medium">HAZID</span>
                  <span className="text-sm text-muted-foreground">Hazard Identification</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                  <Shield className="w-8 h-8" />
                  <span className="font-medium">SIL Assessment</span>
                  <span className="text-sm text-muted-foreground">Safety Integrity Level</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                  <Users className="w-8 h-8" />
                  <span className="font-medium">Bow-Tie Analysis</span>
                  <span className="text-sm text-muted-foreground">Barrier Analysis</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
