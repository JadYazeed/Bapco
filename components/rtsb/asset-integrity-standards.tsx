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
  Settings,
  Plus,
  Search,
  Filter,
  Edit,
  Eye,
  FileText,
  CheckCircle,
  AlertTriangle,
  Clock,
  BookOpen,
  Calendar,
  TrendingUp,
  BarChart3,
} from "lucide-react"

export function AssetIntegrityStandards() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Sample asset integrity standards data
  const standardsData = [
    {
      id: "AIS-001",
      title: "Pressure Vessel Inspection Standard",
      category: "Mechanical",
      description: "Standard for inspection and testing of pressure vessels",
      version: "2.1",
      status: "Active",
      effectiveDate: "2024-01-01",
      reviewDate: "2024-12-31",
      owner: "Mechanical Engineer",
      applicableEquipment: ["Pressure Vessels", "Heat Exchangers"],
      complianceRate: 95,
      nonCompliances: 3,
      lastAudit: "2024-01-15",
      nextAudit: "2024-07-15",
    },
    {
      id: "AIS-002",
      title: "Piping Integrity Management",
      category: "Piping",
      description: "Standard for piping system integrity assessment and maintenance",
      version: "1.8",
      status: "Under Review",
      effectiveDate: "2023-06-01",
      reviewDate: "2024-06-01",
      owner: "Piping Engineer",
      applicableEquipment: ["Process Piping", "Utility Piping"],
      complianceRate: 88,
      nonCompliances: 8,
      lastAudit: "2024-02-01",
      nextAudit: "2024-08-01",
    },
    {
      id: "AIS-003",
      title: "Rotating Equipment Maintenance",
      category: "Rotating",
      description: "Standard for maintenance of pumps, compressors, and turbines",
      version: "3.0",
      status: "Active",
      effectiveDate: "2024-03-01",
      reviewDate: "2025-03-01",
      owner: "Rotating Equipment Engineer",
      applicableEquipment: ["Pumps", "Compressors", "Turbines"],
      complianceRate: 92,
      nonCompliances: 5,
      lastAudit: "2024-01-20",
      nextAudit: "2024-07-20",
    },
    {
      id: "AIS-004",
      title: "Electrical Equipment Safety",
      category: "Electrical",
      description: "Standard for electrical equipment inspection and maintenance",
      version: "1.5",
      status: "Draft",
      effectiveDate: "2024-06-01",
      reviewDate: "2025-06-01",
      owner: "Electrical Engineer",
      applicableEquipment: ["Motors", "Switchgear", "Transformers"],
      complianceRate: 0,
      nonCompliances: 0,
      lastAudit: null,
      nextAudit: "2024-09-01",
    },
  ]

  // Sample compliance tracking data
  const complianceData = [
    {
      id: "COMP-001",
      standardId: "AIS-001",
      equipment: "V-101",
      requirement: "Annual pressure test",
      dueDate: "2024-03-15",
      status: "Overdue",
      responsible: "Maintenance Team A",
      priority: "High",
    },
    {
      id: "COMP-002",
      standardId: "AIS-002",
      equipment: "P-205-A",
      requirement: "Ultrasonic thickness measurement",
      dueDate: "2024-02-28",
      status: "Completed",
      responsible: "Inspection Team",
      priority: "Medium",
    },
    {
      id: "COMP-003",
      standardId: "AIS-003",
      equipment: "C-301",
      requirement: "Vibration analysis",
      dueDate: "2024-02-20",
      status: "In Progress",
      responsible: "Rotating Equipment Team",
      priority: "Medium",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "Under Review":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Draft":
        return "text-chart-3 bg-chart-3/10 border-chart-3/20"
      case "Archived":
        return "text-muted-foreground bg-muted/10 border-muted/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getComplianceStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "In Progress":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Overdue":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "Scheduled":
        return "text-chart-3 bg-chart-3/10 border-chart-3/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "Medium":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Low":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getComplianceColor = (rate: number) => {
    if (rate >= 95) return "bg-chart-1"
    if (rate >= 85) return "bg-secondary"
    return "bg-destructive"
  }

  const filteredStandards = standardsData.filter((standard) => {
    const matchesSearch =
      standard.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      standard.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      standard.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || standard.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || standard.status === selectedStatus
    return matchesSearch && matchesCategory && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-balance">Asset Integrity Standards</h1>
          <p className="text-muted-foreground">Manage standards, compliance, and asset integrity requirements</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Standard
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Add Asset Integrity Standard</DialogTitle>
                <DialogDescription>Create a new asset integrity standard or requirement</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="standardTitle">Standard Title</Label>
                  <Input id="standardTitle" placeholder="e.g., Pressure Vessel Inspection Standard" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mechanical">Mechanical</SelectItem>
                      <SelectItem value="piping">Piping</SelectItem>
                      <SelectItem value="rotating">Rotating Equipment</SelectItem>
                      <SelectItem value="electrical">Electrical</SelectItem>
                      <SelectItem value="instrumentation">Instrumentation</SelectItem>
                      <SelectItem value="structural">Structural</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Standard description and purpose" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="version">Version</Label>
                  <Input id="version" placeholder="e.g., 1.0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner">Standard Owner</Label>
                  <Input id="owner" placeholder="Responsible person/role" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="effectiveDate">Effective Date</Label>
                  <Input id="effectiveDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reviewDate">Review Date</Label>
                  <Input id="reviewDate" type="date" />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>Create Standard</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="standards">Standards</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="audits">Audits</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Standards</CardTitle>
                <BookOpen className="w-5 h-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground">Across all categories</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Standards</CardTitle>
                <CheckCircle className="w-5 h-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18</div>
                <p className="text-xs text-muted-foreground">75% of total</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Overdue Items</CardTitle>
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Compliance</CardTitle>
                <TrendingUp className="w-5 h-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">91%</div>
                <p className="text-xs text-muted-foreground">+3% from last quarter</p>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Standards by Category
                </CardTitle>
                <CardDescription>Distribution of standards across equipment categories</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {["Mechanical", "Piping", "Rotating", "Electrical", "Instrumentation", "Structural"].map(
                  (category, index) => {
                    const categoryStandards = standardsData.filter((s) => s.category === category)
                    const activeCount = categoryStandards.filter((s) => s.status === "Active").length
                    const totalCount = categoryStandards.length
                    const percentage = totalCount > 0 ? (activeCount / totalCount) * 100 : 0

                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{category}</span>
                          <span className="text-sm text-muted-foreground">
                            {activeCount}/{totalCount} active
                          </span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    )
                  },
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Overdue Compliance Items
                </CardTitle>
                <CardDescription>Items requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {complianceData
                  .filter((item) => item.status === "Overdue")
                  .map((item) => (
                    <div key={item.id} className="flex items-start gap-4 p-3 rounded-lg border border-border/50">
                      <div className={`p-2 rounded-lg ${getComplianceStatusColor(item.status)}`}>
                        <Clock className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm">{item.requirement}</h4>
                          <Badge variant="outline" className={getPriorityColor(item.priority)}>
                            {item.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {item.equipment} - Due: {item.dueDate}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">Assigned to: {item.responsible}</p>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>

          {/* Standards Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Standards Compliance Performance
              </CardTitle>
              <CardDescription>Compliance rates for active standards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {standardsData
                  .filter((s) => s.status === "Active")
                  .map((standard) => (
                    <div key={standard.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-medium">{standard.title}</span>
                          <span className="text-sm text-muted-foreground ml-2">({standard.id})</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium">{standard.complianceRate}%</span>
                          {standard.nonCompliances > 0 && (
                            <span className="text-xs text-destructive ml-2">
                              {standard.nonCompliances} non-compliances
                            </span>
                          )}
                        </div>
                      </div>
                      <Progress value={standard.complianceRate} className="h-2" />
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="standards" className="space-y-6">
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
                      placeholder="Search standards..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Mechanical">Mechanical</SelectItem>
                      <SelectItem value="Piping">Piping</SelectItem>
                      <SelectItem value="Rotating">Rotating Equipment</SelectItem>
                      <SelectItem value="Electrical">Electrical</SelectItem>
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
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Under Review">Under Review</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Archived">Archived</SelectItem>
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

          {/* Standards Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Asset Integrity Standards ({filteredStandards.length})
              </CardTitle>
              <CardDescription>Complete list of asset integrity standards and requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Standard ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Version</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Compliance</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead>Review Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStandards.map((standard) => (
                      <TableRow key={standard.id}>
                        <TableCell className="font-medium">{standard.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{standard.title}</div>
                            <div className="text-sm text-muted-foreground">{standard.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{standard.category}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{standard.version}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(standard.status)}>
                            {standard.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {standard.status === "Active" ? (
                            <div className="flex items-center gap-2">
                              <Progress value={standard.complianceRate} className="w-16 h-2" />
                              <span className="text-sm font-medium">{standard.complianceRate}%</span>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">N/A</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{standard.owner}</div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{standard.reviewDate}</div>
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
                              <FileText className="w-4 h-4" />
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

        <TabsContent value="compliance" className="space-y-6">
          {/* Compliance Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Compliance Tracking
              </CardTitle>
              <CardDescription>Track compliance with asset integrity standards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Compliance ID</TableHead>
                      <TableHead>Standard</TableHead>
                      <TableHead>Equipment</TableHead>
                      <TableHead>Requirement</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Responsible</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {complianceData.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.id}</TableCell>
                        <TableCell>{item.standardId}</TableCell>
                        <TableCell className="font-medium">{item.equipment}</TableCell>
                        <TableCell>{item.requirement}</TableCell>
                        <TableCell>{item.dueDate}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getComplianceStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getPriorityColor(item.priority)}>
                            {item.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{item.responsible}</div>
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

        <TabsContent value="audits" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Audit Schedule
              </CardTitle>
              <CardDescription>Scheduled audits for asset integrity standards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {standardsData
                  .filter((s) => s.nextAudit)
                  .map((standard) => (
                    <div
                      key={standard.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${getStatusColor(standard.status)}`}>
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-medium">{standard.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {standard.id} - {standard.category}
                          </p>
                          {standard.lastAudit && (
                            <p className="text-xs text-muted-foreground">Last audit: {standard.lastAudit}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">Next Audit</div>
                        <div className="text-sm text-muted-foreground">{standard.nextAudit}</div>
                      </div>
                      <Button variant="outline" size="sm">
                        Schedule Audit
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
