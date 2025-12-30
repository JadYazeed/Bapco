"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import {
  Eye,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  MapPin,
  BarChart3,
  Plus,
  Filter,
  Download,
  FileText,
  ArrowLeft,
  X,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { ObservationForm } from "./observation-form"
import { ObservationList } from "./observation-list"
import Link from "next/link"

const initialObservations = [
  {
    id: "OBS-2024-001",
    type: "At-Risk",
    category: "PPE Usage",
    location: "Unit 3 - Distillation",
    department: "Operations",
    observer: "John Smith",
    observedPerson: "Mike Johnson",
    date: new Date("2024-01-15"),
    priority: "high",
    status: "open",
    description: "Worker not wearing safety glasses while operating equipment",
    assignedTo: "Safety Manager",
    dueDate: new Date("2024-01-22"),
  },
  {
    id: "OBS-2024-002",
    type: "Safe",
    category: "Housekeeping",
    location: "Lab 2 - Quality Control",
    department: "Laboratory",
    observer: "Sarah Johnson",
    observedPerson: "Lisa Chen",
    date: new Date("2024-01-14"),
    priority: "low",
    status: "closed",
    description: "Excellent housekeeping practices observed in laboratory",
    assignedTo: null,
    dueDate: null,
  },
  {
    id: "OBS-2024-003",
    type: "At-Risk",
    category: "Procedures",
    location: "Maintenance Shop",
    department: "Maintenance",
    observer: "Mike Davis",
    observedPerson: "Tom Wilson",
    date: new Date("2024-01-13"),
    priority: "medium",
    status: "in-progress",
    description: "Procedure not followed during equipment maintenance",
    assignedTo: "Maintenance Supervisor",
    dueDate: new Date("2024-01-20"),
  },
]

const observationData = [
  { month: "Jan", safe: 45, atRisk: 12, total: 57 },
  { month: "Feb", safe: 52, atRisk: 8, total: 60 },
  { month: "Mar", safe: 48, atRisk: 15, total: 63 },
  { month: "Apr", safe: 61, atRisk: 9, total: 70 },
  { month: "May", safe: 58, atRisk: 11, total: 69 },
  { month: "Jun", safe: 65, atRisk: 7, total: 72 },
]

const categoryData = [
  { name: "PPE Usage", value: 35, color: "#0891b2" },
  { name: "Housekeeping", value: 28, color: "#d97706" },
  { name: "Procedures", value: 22, color: "#164e63" },
  { name: "Equipment", value: 15, color: "#4b5563" },
]

const departmentData = [
  { department: "Operations", observations: 145, atRisk: 12, completion: 92 },
  { department: "Maintenance", observations: 98, atRisk: 8, completion: 88 },
  { department: "Laboratory", observations: 67, atRisk: 5, completion: 95 },
  { department: "Engineering", observations: 54, atRisk: 3, completion: 97 },
  { department: "Administration", observations: 23, atRisk: 1, completion: 98 },
]

const categoryObservations = {
  "PPE Usage": [
    {
      id: "OBS-2024-101",
      type: "At-Risk",
      description: "Worker not wearing safety glasses while operating grinder",
      location: "Unit 3 - Distillation",
      observer: "John Smith",
      date: "2024-01-15",
      priority: "high",
      status: "open",
    },
    {
      id: "OBS-2024-102",
      type: "Safe",
      description: "Full PPE compliance observed during confined space entry",
      location: "Tank Farm",
      observer: "Sarah Johnson",
      date: "2024-01-14",
      priority: "low",
      status: "closed",
    },
    {
      id: "OBS-2024-103",
      type: "At-Risk",
      description: "Hard hat not worn in designated area",
      location: "Unit 2 - Reforming",
      observer: "Mike Davis",
      date: "2024-01-13",
      priority: "medium",
      status: "in-progress",
    },
    {
      id: "OBS-2024-104",
      type: "Safe",
      description: "Proper use of fall protection equipment on elevated platform",
      location: "Unit 1 - Crude Distillation",
      observer: "Lisa Chen",
      date: "2024-01-12",
      priority: "low",
      status: "closed",
    },
    {
      id: "OBS-2024-105",
      type: "At-Risk",
      description: "Gloves not worn while handling chemicals",
      location: "Laboratory",
      observer: "Tom Wilson",
      date: "2024-01-11",
      priority: "high",
      status: "open",
    },
  ],
  Housekeeping: [
    {
      id: "OBS-2024-201",
      type: "Safe",
      description: "Excellent housekeeping practices in control room",
      location: "Control Room A",
      observer: "Sarah Johnson",
      date: "2024-01-15",
      priority: "low",
      status: "closed",
    },
    {
      id: "OBS-2024-202",
      type: "At-Risk",
      description: "Tools left on walkway creating trip hazard",
      location: "Maintenance Shop",
      observer: "Mike Davis",
      date: "2024-01-14",
      priority: "high",
      status: "open",
    },
    {
      id: "OBS-2024-203",
      type: "Safe",
      description: "Work area properly cleaned after maintenance activity",
      location: "Unit 3 - Distillation",
      observer: "John Smith",
      date: "2024-01-13",
      priority: "low",
      status: "closed",
    },
    {
      id: "OBS-2024-204",
      type: "At-Risk",
      description: "Spill not cleaned up immediately",
      location: "Laboratory",
      observer: "Lisa Chen",
      date: "2024-01-12",
      priority: "medium",
      status: "in-progress",
    },
  ],
  Procedures: [
    {
      id: "OBS-2024-301",
      type: "At-Risk",
      description: "Procedure not followed during equipment startup",
      location: "Unit 2 - Reforming",
      observer: "Mike Davis",
      date: "2024-01-15",
      priority: "high",
      status: "open",
    },
    {
      id: "OBS-2024-302",
      type: "Safe",
      description: "Proper lockout/tagout procedure followed",
      location: "Unit 1 - Crude Distillation",
      observer: "Tom Wilson",
      date: "2024-01-14",
      priority: "low",
      status: "closed",
    },
    {
      id: "OBS-2024-303",
      type: "At-Risk",
      description: "Work permit not obtained before hot work",
      location: "Tank Farm",
      observer: "John Smith",
      date: "2024-01-13",
      priority: "high",
      status: "open",
    },
    {
      id: "OBS-2024-304",
      type: "Safe",
      description: "Pre-job safety briefing conducted properly",
      location: "Unit 3 - Distillation",
      observer: "Sarah Johnson",
      date: "2024-01-12",
      priority: "low",
      status: "closed",
    },
  ],
  Equipment: [
    {
      id: "OBS-2024-401",
      type: "At-Risk",
      description: "Equipment guard removed during operation",
      location: "Maintenance Shop",
      observer: "Lisa Chen",
      date: "2024-01-15",
      priority: "high",
      status: "open",
    },
    {
      id: "OBS-2024-402",
      type: "Safe",
      description: "Equipment inspection completed before use",
      location: "Unit 2 - Reforming",
      observer: "Mike Davis",
      date: "2024-01-14",
      priority: "low",
      status: "closed",
    },
    {
      id: "OBS-2024-403",
      type: "At-Risk",
      description: "Damaged equipment still in service",
      location: "Utilities",
      observer: "Tom Wilson",
      date: "2024-01-13",
      priority: "medium",
      status: "in-progress",
    },
  ],
}

export function BBSMDashboard() {
  const [currentView, setCurrentView] = useState("dashboard")
  const [observations, setObservations] = useState(initialObservations)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)
  const [isAnalyticsReportsOpen, setIsAnalyticsReportsOpen] = useState(false)

  const [selectedRegion, setSelectedRegion] = useState<string>("all")
  const [selectedCountry, setSelectedCountry] = useState<string>("all")
  const [selectedSite, setSelectedSite] = useState<string>("all")
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)

  const regions = ["all", "North America", "Europe", "Asia Pacific", "Middle East", "Latin America"]
  const countries = ["all", "USA", "Canada", "UK", "Germany", "UAE", "Saudi Arabia", "Singapore", "China", "Brazil"]
  const sites = [
    "all",
    "Houston Refinery",
    "Rotterdam Plant",
    "Singapore Terminal",
    "Dubai Operations",
    "São Paulo Facility",
  ]
  const departments = ["all", "Operations", "Maintenance", "Laboratory", "Engineering", "Administration"]

  const totalActions = observations.filter((o) => o.type === "At-Risk").length
  const openActions = observations.filter((o) => o.status === "open").length
  const completedActions = observations.filter((o) => o.status === "closed" && o.type === "At-Risk").length
  const openPercentage = totalActions > 0 ? Math.round((openActions / totalActions) * 100) : 0
  const completedPercentage = totalActions > 0 ? Math.round((completedActions / totalActions) * 100) : 0

  const handleNewObservation = (newObservationData: any) => {
    console.log("[v0] Adding new observation:", newObservationData)

    const newObservation = {
      id: `OBS-${Date.now()}`,
      ...newObservationData,
      date: new Date(),
      status: newObservationData.isDraft ? "draft" : "open",
    }

    setObservations((prev) => [newObservation, ...prev])
    console.log("[v0] New observation added to state")
    setCurrentView("dashboard")
  }

  const handleUpdateObservation = (updatedObservation: any) => {
    console.log("[v0] Updating observation:", updatedObservation.id)
    setObservations((prev) => prev.map((obs) => (obs.id === updatedObservation.id ? updatedObservation : obs)))
    console.log("[v0] Observation updated in state")
  }

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName)
    setIsCategoryModalOpen(true)
  }

  const clearFilters = () => {
    setSelectedRegion("all")
    setSelectedCountry("all")
    setSelectedSite("all")
    setSelectedDepartment("all")
  }

  const renderView = () => {
    switch (currentView) {
      case "new-observation":
        return <ObservationForm onClose={() => setCurrentView("dashboard")} onSubmit={handleNewObservation} />
      case "observations":
        return (
          <ObservationList
            observations={observations}
            setObservations={setObservations}
            onUpdateObservation={handleUpdateObservation}
          />
        )
      default:
        return <BBSMDashboardContent />
    }
  }

  const BBSMDashboardContent = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 ml-auto">
          <Button
            variant={showFilters ? "default" : "outline"}
            className="gap-2 bg-transparent"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="gap-2" onClick={() => setCurrentView("new-observation")}>
            <Plus className="w-4 h-4" />
            New Observation
          </Button>
        </div>
      </div>

      {showFilters && (
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filter by Location & Department
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear All
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Region</label>
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map((region) => (
                      <SelectItem key={region} value={region}>
                        {region === "all" ? "All Regions" : region}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Country</label>
                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country === "all" ? "All Countries" : country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Site</label>
                <Select value={selectedSite} onValueChange={setSelectedSite}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select site" />
                  </SelectTrigger>
                  <SelectContent>
                    {sites.map((site) => (
                      <SelectItem key={site} value={site}>
                        {site === "all" ? "All Sites" : site}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Department</label>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept === "all" ? "All Departments" : dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium invisible">Apply</label>
                <Button className="w-full">Apply Filters</Button>
              </div>
            </div>

            {/* Active Filters Display */}
            {(selectedRegion !== "all" ||
              selectedCountry !== "all" ||
              selectedSite !== "all" ||
              selectedDepartment !== "all") && (
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t">
                <span className="text-sm font-medium">Active Filters:</span>
                {selectedRegion !== "all" && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedRegion}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedRegion("all")} />
                  </Badge>
                )}
                {selectedCountry !== "all" && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedCountry}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCountry("all")} />
                  </Badge>
                )}
                {selectedSite !== "all" && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedSite}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedSite("all")} />
                  </Badge>
                )}
                {selectedDepartment !== "all" && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedDepartment}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedDepartment("all")} />
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 bg-transparent"
          onClick={() => setCurrentView("new-observation")}
        >
          <Plus className="w-6 h-6" />
          <span>Submit Observation</span>
        </Button>
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 bg-transparent"
          onClick={() => setCurrentView("observations")}
        >
          <Eye className="w-6 h-6" />
          <span>View All Observations</span>
        </Button>
        <Link href="/bbsm/analytics-reports" className="md:col-span-2">
          <Button variant="outline" className="h-20 w-full flex-col gap-2 bg-transparent">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-6 h-6" />
              <FileText className="w-6 h-6" />
            </div>
            <span>Analytics & Reports</span>
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Observations</CardTitle>
            <Eye className="w-5 h-5 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{observations.length}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 text-chart-1" />
              <span className="text-chart-1">+12%</span>
              <span>from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Safe Behaviors</CardTitle>
            <CheckCircle className="w-5 h-5 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{observations.filter((o) => o.type === "Safe").length}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 text-chart-1" />
              <span className="text-chart-1">
                {Math.round((observations.filter((o) => o.type === "Safe").length / observations.length) * 100)}%
              </span>
              <span>of total observations</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">At-Risk Behaviors</CardTitle>
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{observations.filter((o) => o.type === "At-Risk").length}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingDown className="w-3 h-3 text-chart-1" />
              <span className="text-chart-1">-8%</span>
              <span>from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Action Items</CardTitle>
            <Clock className="w-5 h-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalActions}</div>
            <div className="space-y-2 mt-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: `${openPercentage}%` }} />
                </div>
                <span className="text-xs font-medium text-orange-500 min-w-[40px]">{openPercentage}%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: `${completedPercentage}%` }} />
                </div>
                <span className="text-xs font-medium text-green-500 min-w-[40px]">{completedPercentage}%</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                <span className="text-orange-500">{openActions} open</span>
                <span className="text-green-500">{completedActions} completed</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="locations">Locations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Observation Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Monthly Observation Trends
                </CardTitle>
                <CardDescription>Safe vs At-Risk behavior observations over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={observationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="safe" fill="#0891b2" name="Safe Behaviors" />
                    <Bar dataKey="atRisk" fill="#b91c1c" name="At-Risk Behaviors" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Category Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Observation Categories
                </CardTitle>
                <CardDescription>Distribution of observations by category (click to view details)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      onClick={(data) => handleCategoryClick(data.name)}
                      style={{ cursor: "pointer" }}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {categoryData.map((category) => (
                    <Button
                      key={category.name}
                      variant="outline"
                      className="justify-start gap-2 h-auto py-2 bg-transparent"
                      onClick={() => handleCategoryClick(category.name)}
                    >
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                      <span className="text-sm">{category.name}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{category.value}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Observations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Recent Observations
              </CardTitle>
              <CardDescription>Latest safety behavior observations submitted</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: "OBS-2024-001",
                    type: "At-Risk",
                    category: "PPE Usage",
                    location: "Unit 3 - Distillation",
                    observer: "John Smith",
                    time: "2 hours ago",
                    priority: "high",
                  },
                  {
                    id: "OBS-2024-002",
                    type: "Safe",
                    category: "Housekeeping",
                    location: "Lab 2 - Quality Control",
                    observer: "Sarah Johnson",
                    time: "4 hours ago",
                    priority: "low",
                  },
                  {
                    id: "OBS-2024-003",
                    type: "At-Risk",
                    category: "Procedures",
                    location: "Maintenance Shop",
                    observer: "Mike Davis",
                    time: "6 hours ago",
                    priority: "medium",
                  },
                ].map((obs) => (
                  <div
                    key={obs.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-2 rounded-lg ${
                          obs.type === "At-Risk" ? "bg-destructive/10 text-destructive" : "bg-chart-1/10 text-chart-1"
                        }`}
                      >
                        {obs.type === "At-Risk" ? (
                          <AlertTriangle className="w-4 h-4" />
                        ) : (
                          <CheckCircle className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{obs.id}</span>
                          <Badge variant={obs.type === "At-Risk" ? "destructive" : "secondary"}>{obs.type}</Badge>
                          <Badge variant="outline">{obs.category}</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          {obs.location} • by {obs.observer}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">{obs.time}</div>
                      <Badge variant={obs.priority === "high" ? "destructive" : "secondary"} className="text-xs">
                        {obs.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Department Performance
              </CardTitle>
              <CardDescription>Safety observation metrics by department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentData.map((dept) => (
                  <div key={dept.department} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <h4 className="font-medium">{dept.department}</h4>
                        <Badge variant="outline">{dept.observations} observations</Badge>
                        {dept.atRisk > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {dept.atRisk} at-risk
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">{dept.completion}% completion</div>
                    </div>
                    <Progress value={dept.completion} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Safety Performance Trends
              </CardTitle>
              <CardDescription>Long-term trends in safety behavior observations</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={observationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="total" stroke="#0891b2" strokeWidth={2} name="Total Observations" />
                  <Line type="monotone" dataKey="safe" stroke="#16a34a" strokeWidth={2} name="Safe Behaviors" />
                  <Line type="monotone" dataKey="atRisk" stroke="#dc2626" strokeWidth={2} name="At-Risk Behaviors" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="locations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location-Based Analysis
              </CardTitle>
              <CardDescription>Safety observations by operational location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { location: "Unit 1 - Crude Distillation", observations: 89, atRisk: 7, risk: "medium" },
                  { location: "Unit 2 - Reforming", observations: 76, atRisk: 3, risk: "low" },
                  { location: "Unit 3 - Hydrotreating", observations: 92, atRisk: 12, risk: "high" },
                  { location: "Tank Farm", observations: 54, atRisk: 4, risk: "medium" },
                  { location: "Utilities", observations: 43, atRisk: 2, risk: "low" },
                  { location: "Laboratory", observations: 67, atRisk: 5, risk: "medium" },
                ].map((loc) => (
                  <Card key={loc.location} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">{loc.location}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Total Observations</span>
                        <span className="font-medium">{loc.observations}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>At-Risk Behaviors</span>
                        <span className="font-medium text-destructive">{loc.atRisk}</span>
                      </div>
                      <Badge
                        variant={loc.risk === "high" ? "destructive" : loc.risk === "medium" ? "secondary" : "outline"}
                        className="w-full justify-center"
                      >
                        {loc.risk.toUpperCase()} RISK
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Category Drill-down Modal */}
      <Dialog open={isCategoryModalOpen} onOpenChange={setIsCategoryModalOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setIsCategoryModalOpen(false)} className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </div>
            <DialogTitle className="text-2xl">{selectedCategory} Observations</DialogTitle>
            <DialogDescription>Detailed view of all observations in the {selectedCategory} category</DialogDescription>
          </DialogHeader>

          {selectedCategory && (
            <div className="space-y-6">
              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Observations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {categoryObservations[selectedCategory as keyof typeof categoryObservations]?.length || 0}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Safe Behaviors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-chart-1">
                      {categoryObservations[selectedCategory as keyof typeof categoryObservations]?.filter(
                        (o) => o.type === "Safe",
                      ).length || 0}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">At-Risk Behaviors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-destructive">
                      {categoryObservations[selectedCategory as keyof typeof categoryObservations]?.filter(
                        (o) => o.type === "At-Risk",
                      ).length || 0}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Open Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-secondary">
                      {categoryObservations[selectedCategory as keyof typeof categoryObservations]?.filter(
                        (o) => o.status === "open",
                      ).length || 0}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Observations Table */}
              <Card>
                <CardHeader>
                  <CardTitle>All Observations</CardTitle>
                  <CardDescription>Complete list of observations in this category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {categoryObservations[selectedCategory as keyof typeof categoryObservations]?.map((obs) => (
                      <div
                        key={obs.id}
                        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-start gap-4 flex-1">
                          <div
                            className={`p-2 rounded-lg ${
                              obs.type === "At-Risk"
                                ? "bg-destructive/10 text-destructive"
                                : "bg-chart-1/10 text-chart-1"
                            }`}
                          >
                            {obs.type === "At-Risk" ? (
                              <AlertTriangle className="w-4 h-4" />
                            ) : (
                              <CheckCircle className="w-4 h-4" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="font-medium text-sm">{obs.id}</span>
                              <Badge variant={obs.type === "At-Risk" ? "destructive" : "secondary"}>{obs.type}</Badge>
                              <Badge
                                variant={
                                  obs.status === "open"
                                    ? "destructive"
                                    : obs.status === "in-progress"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {obs.status}
                              </Badge>
                              <Badge
                                variant={
                                  obs.priority === "high"
                                    ? "destructive"
                                    : obs.priority === "medium"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {obs.priority}
                              </Badge>
                            </div>
                            <p className="text-sm mb-2">{obs.description}</p>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {obs.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {obs.observer}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {obs.date}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )

  return renderView()
}
