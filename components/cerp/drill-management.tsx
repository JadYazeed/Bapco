"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Users,
  CalendarIcon,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Plus,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Edit,
  Play,
  MapPin,
  Timer,
  Target,
  Award,
  Search,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { DrillForm } from "./drill-form"
import { DrillExecution } from "./drill-execution"

const drillPerformanceData = [
  { month: "Jan", completed: 8, scheduled: 10, avgScore: 85 },
  { month: "Feb", completed: 7, scheduled: 8, avgScore: 88 },
  { month: "Mar", completed: 12, scheduled: 12, avgScore: 92 },
  { month: "Apr", completed: 9, scheduled: 11, avgScore: 87 },
  { month: "May", completed: 11, scheduled: 12, avgScore: 90 },
  { month: "Jun", completed: 10, scheduled: 10, avgScore: 94 },
]

const drillTypeData = [
  { name: "Fire Drills", value: 35, color: "#dc2626" },
  { name: "Evacuation", value: 28, color: "#0891b2" },
  { name: "Chemical Response", value: 22, color: "#d97706" },
  { name: "Medical Emergency", value: 15, color: "#16a34a" },
]

const mockDrills = [
  {
    id: "DRILL-2024-001",
    name: "Fire Evacuation - Building A",
    type: "Fire Drill",
    scheduledDate: new Date("2024-01-20T09:00:00"),
    duration: "45 minutes",
    location: "Building A - Operations",
    participants: 45,
    status: "Scheduled",
    coordinator: "John Smith",
    objectives: ["Test evacuation procedures", "Verify alarm systems", "Assess response time"],
    lastScore: null,
  },
  {
    id: "DRILL-2024-002",
    name: "Chemical Spill Response",
    type: "Chemical Response",
    scheduledDate: new Date("2024-01-18T14:00:00"),
    duration: "60 minutes",
    location: "Laboratory Complex",
    participants: 12,
    status: "Completed",
    coordinator: "Sarah Johnson",
    objectives: ["Test containment procedures", "Verify PPE protocols", "Practice decontamination"],
    lastScore: 92,
  },
  {
    id: "DRILL-2024-003",
    name: "Medical Emergency Response",
    type: "Medical Emergency",
    scheduledDate: new Date("2024-01-15T10:30:00"),
    duration: "30 minutes",
    location: "Unit 3 - Distillation",
    participants: 8,
    status: "In Progress",
    coordinator: "Dr. Mike Davis",
    objectives: ["Test first aid response", "Verify medical equipment", "Practice patient transport"],
    lastScore: null,
  },
]

export function DrillManagement() {
  const [currentView, setCurrentView] = useState("dashboard")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")

  const renderView = () => {
    switch (currentView) {
      case "new-drill":
        return <DrillForm onClose={() => setCurrentView("dashboard")} />
      case "execute-drill":
        return <DrillExecution onClose={() => setCurrentView("dashboard")} />
      default:
        return <DrillDashboardContent />
    }
  }

  const DrillDashboardContent = () => {
    const getStatusIcon = (status: string) => {
      switch (status) {
        case "Completed":
          return <CheckCircle className="w-4 h-4 text-chart-1" />
        case "In Progress":
          return <Play className="w-4 h-4 text-secondary" />
        case "Scheduled":
          return <Clock className="w-4 h-4 text-chart-1" />
        case "Cancelled":
          return <AlertTriangle className="w-4 h-4 text-destructive" />
        default:
          return <Clock className="w-4 h-4" />
      }
    }

    const getStatusColor = (status: string) => {
      switch (status) {
        case "Completed":
          return "outline"
        case "In Progress":
          return "secondary"
        case "Scheduled":
          return "default"
        case "Cancelled":
          return "destructive"
        default:
          return "outline"
      }
    }

    const filteredDrills = mockDrills.filter((drill) => {
      const matchesSearch =
        drill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        drill.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        drill.coordinator.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = filterStatus === "all" || drill.status.toLowerCase().replace(" ", "-") === filterStatus
      const matchesType = filterType === "all" || drill.type.toLowerCase().replace(" ", "-") === filterType

      return matchesSearch && matchesStatus && matchesType
    })

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Drill Management & KPI Tracking</h1>
            <p className="text-muted-foreground text-pretty">
              Schedule, execute, and track emergency drill performance and metrics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Export
            </Button>
            <Button className="gap-2" onClick={() => setCurrentView("new-drill")}>
              <Plus className="w-4 h-4" />
              Schedule Drill
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Button
            variant="outline"
            className="h-20 flex-col gap-2 bg-transparent"
            onClick={() => setCurrentView("new-drill")}
          >
            <Plus className="w-6 h-6" />
            <span>Schedule Drill</span>
          </Button>
          <Button
            variant="outline"
            className="h-20 flex-col gap-2 bg-transparent"
            onClick={() => setCurrentView("execute-drill")}
          >
            <Play className="w-6 h-6" />
            <span>Execute Drill</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <BarChart3 className="w-6 h-6" />
            <span>Performance Analytics</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <Award className="w-6 h-6" />
            <span>KPI Dashboard</span>
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Scheduled Drills</CardTitle>
              <CalendarIcon className="w-5 h-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">28</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="w-3 h-3 text-chart-1" />
                <span className="text-chart-1">+3</span>
                <span>this month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completion Rate</CardTitle>
              <CheckCircle className="w-5 h-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="w-3 h-3 text-chart-1" />
                <span className="text-chart-1">+2%</span>
                <span>from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average Score</CardTitle>
              <Target className="w-5 h-5 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89.2</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="w-3 h-3 text-chart-1" />
                <span className="text-chart-1">+1.5</span>
                <span>points</span>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Drills</CardTitle>
              <Play className="w-5 h-5 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3 text-secondary" />
                <span className="text-secondary">2 today</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="kpis">KPIs</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Drill Performance Trends */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Drill Performance Trends
                  </CardTitle>
                  <CardDescription>Monthly drill completion rates and average scores</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={drillPerformanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="completed" fill="#0891b2" name="Completed" />
                      <Bar dataKey="scheduled" fill="#e5e7eb" name="Scheduled" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Drill Types Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Drill Types Distribution
                  </CardTitle>
                  <CardDescription>Distribution of drills by emergency type</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={drillTypeData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {drillTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Drills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent & Upcoming Drills
                </CardTitle>
                <CardDescription>Latest drill activities and scheduled exercises</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDrills.slice(0, 3).map((drill) => (
                    <div
                      key={drill.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-2 rounded-lg ${
                            drill.status === "Completed"
                              ? "bg-chart-1/10 text-chart-1"
                              : drill.status === "In Progress"
                                ? "bg-secondary/10 text-secondary"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {getStatusIcon(drill.status)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{drill.id}</span>
                            <Badge variant="outline">{drill.type}</Badge>
                            {drill.lastScore && (
                              <Badge variant="secondary" className="text-xs">
                                Score: {drill.lastScore}
                              </Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            <MapPin className="w-3 h-3 inline mr-1" />
                            {drill.location} • {drill.participants} participants
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">
                          {drill.scheduledDate.toLocaleDateString("en-US", {
                            month: "short",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                          })}
                        </div>
                        <Badge variant={getStatusColor(drill.status)} className="text-xs">
                          {drill.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Calendar */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5" />
                    Drill Calendar
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>

              {/* Drill List */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Scheduled Drills</CardTitle>
                  <CardDescription>Manage and track all scheduled emergency drills</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Filters */}
                  <div className="flex gap-4 mb-6">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          placeholder="Search drills..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="fire-drill">Fire Drill</SelectItem>
                        <SelectItem value="chemical-response">Chemical Response</SelectItem>
                        <SelectItem value="medical-emergency">Medical Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    {filteredDrills.map((drill) => (
                      <Card key={drill.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="p-2 bg-primary/10 rounded-lg">{getStatusIcon(drill.status)}</div>
                              <div>
                                <h4 className="font-semibold text-sm">{drill.name}</h4>
                                <div className="text-xs text-muted-foreground">
                                  {drill.scheduledDate.toLocaleDateString("en-US", {
                                    weekday: "long",
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}{" "}
                                  • {drill.duration}
                                </div>
                                <div className="text-xs text-muted-foreground mt-1">
                                  Coordinator: {drill.coordinator}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant={getStatusColor(drill.status)}>{drill.status}</Badge>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreHorizontal className="w-4 h-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Eye className="w-4 h-4 mr-2" />
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit Drill
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Play className="w-4 h-4 mr-2" />
                                    Start Drill
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Performance Analytics
                </CardTitle>
                <CardDescription>Detailed performance metrics and trend analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={drillPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="avgScore" stroke="#0891b2" strokeWidth={2} name="Average Score" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Performance by Department */}
            <Card>
              <CardHeader>
                <CardTitle>Performance by Department</CardTitle>
                <CardDescription>Drill performance metrics across different departments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { department: "Operations", drills: 12, avgScore: 92, improvement: "+3%" },
                    { department: "Maintenance", drills: 8, avgScore: 88, improvement: "+1%" },
                    { department: "Laboratory", drills: 6, avgScore: 95, improvement: "+2%" },
                    { department: "Engineering", drills: 4, avgScore: 87, improvement: "-1%" },
                  ].map((dept) => (
                    <div key={dept.department} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <h4 className="font-medium">{dept.department}</h4>
                          <Badge variant="outline">{dept.drills} drills</Badge>
                          <Badge
                            variant={dept.improvement.startsWith("+") ? "secondary" : "destructive"}
                            className="text-xs"
                          >
                            {dept.improvement}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">Score: {dept.avgScore}</div>
                      </div>
                      <Progress value={dept.avgScore} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="kpis" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Response Time KPI */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Timer className="w-5 h-5" />
                    Response Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">4.2 min</div>
                  <div className="text-sm text-muted-foreground">Average response time</div>
                  <Progress value={85} className="mt-3" />
                  <div className="text-xs text-muted-foreground mt-1">Target: 5 min</div>
                </CardContent>
              </Card>

              {/* Participation Rate KPI */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Participation Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">96%</div>
                  <div className="text-sm text-muted-foreground">Employee participation</div>
                  <Progress value={96} className="mt-3" />
                  <div className="text-xs text-muted-foreground mt-1">Target: 95%</div>
                </CardContent>
              </Card>

              {/* Equipment Readiness KPI */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Equipment Readiness
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">98%</div>
                  <div className="text-sm text-muted-foreground">Equipment availability</div>
                  <Progress value={98} className="mt-3" />
                  <div className="text-xs text-muted-foreground mt-1">Target: 95%</div>
                </CardContent>
              </Card>

              {/* Training Compliance KPI */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Training Compliance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">94%</div>
                  <div className="text-sm text-muted-foreground">Staff training current</div>
                  <Progress value={94} className="mt-3" />
                  <div className="text-xs text-muted-foreground mt-1">Target: 100%</div>
                </CardContent>
              </Card>

              {/* Drill Frequency KPI */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5" />
                    Drill Frequency
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">2.3</div>
                  <div className="text-sm text-muted-foreground">Drills per month</div>
                  <Progress value={92} className="mt-3" />
                  <div className="text-xs text-muted-foreground mt-1">Target: 2.5/month</div>
                </CardContent>
              </Card>

              {/* Overall Readiness KPI */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Overall Readiness
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">91%</div>
                  <div className="text-sm text-muted-foreground">Emergency readiness score</div>
                  <Progress value={91} className="mt-3" />
                  <div className="text-xs text-muted-foreground mt-1">Target: 90%</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    )
  }

  return renderView()
}
