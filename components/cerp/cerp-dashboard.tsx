"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  AlertTriangle,
  Shield,
  Users,
  MapPin,
  Clock,
  CheckCircle,
  TrendingUp,
  FileText,
  Phone,
  Radio,
  Zap,
  Flame,
  Droplets,
  Wind,
  Plus,
  Filter,
  Download,
  Eye,
} from "lucide-react"
import { EmergencyScenarioForm } from "./emergency-scenario-form"
import { EmergencyResponsePlan } from "./emergency-response-plan"
import { IncidentManagement } from "./incident-management"

const emergencyData = [
  { month: "Jan", drills: 4, incidents: 2, responses: 6 },
  { month: "Feb", drills: 3, incidents: 1, responses: 4 },
  { month: "Mar", drills: 5, incidents: 3, responses: 8 },
  { month: "Apr", drills: 4, incidents: 1, responses: 5 },
  { month: "May", drills: 6, incidents: 2, responses: 8 },
  { month: "Jun", drills: 5, incidents: 1, responses: 6 },
]

const scenarioTypes = [
  { name: "Fire Incidents", value: 35, color: "#dc2626" },
  { name: "Chemical Spills", value: 28, color: "#d97706" },
  { name: "Gas Leaks", value: 22, color: "#0891b2" },
  { name: "Medical Emergency", value: 15, color: "#16a34a" },
]

const SimpleBarChart = ({ data }: { data: any[] }) => (
  <div className="h-[300px] flex items-end justify-center gap-4 p-4">
    {data.map((item, index) => (
      <div key={index} className="flex flex-col items-center gap-2">
        <div className="flex gap-1">
          <div className="w-4 bg-blue-500 rounded-t" style={{ height: `${item.drills * 10}px` }} />
          <div className="w-4 bg-red-500 rounded-t" style={{ height: `${item.incidents * 10}px` }} />
          <div className="w-4 bg-green-500 rounded-t" style={{ height: `${item.responses * 10}px` }} />
        </div>
        <span className="text-xs text-muted-foreground">{item.month}</span>
      </div>
    ))}
  </div>
)

const SimplePieChart = ({ data }: { data: any[] }) => (
  <div className="h-[300px] flex items-center justify-center">
    <div className="space-y-2">
      {data.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
          <span className="text-sm">
            {item.name}: {item.value}%
          </span>
        </div>
      ))}
    </div>
  </div>
)

export function CERPDashboard() {
  const [currentView, setCurrentView] = useState("dashboard")
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [isViewPlanOpen, setIsViewPlanOpen] = useState(false)

  const handleViewPlan = (scenario) => {
    setSelectedScenario(scenario)
    setIsViewPlanOpen(true)
  }

  const renderView = () => {
    switch (currentView) {
      case "new-scenario":
        return <EmergencyScenarioForm onClose={() => setCurrentView("dashboard")} />
      case "response-plan":
        return <EmergencyResponsePlan />
      case "incidents":
        return <IncidentManagement />
      default:
        return <CERPDashboardContent />
    }
  }

  const CERPDashboardContent = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-end gap-4 pt-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="gap-2" onClick={() => setCurrentView("new-scenario")}>
            <Plus className="w-4 h-4" />
            New Scenario
          </Button>
        </div>
      </div>

      {/* Emergency Status Alert */}
      <Card className="border-chart-1 bg-chart-1/5">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-chart-1 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-chart-1">Emergency Response Status: NORMAL</h3>
              <p className="text-sm text-muted-foreground">All systems operational • Last updated: 5 minutes ago</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
                Level 1
              </Badge>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Phone className="w-4 h-4" />
                Emergency Contacts
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 bg-transparent border-destructive/20 hover:bg-destructive/5"
        >
          <AlertTriangle className="w-6 h-6 text-destructive" />
          <span>Report Emergency</span>
        </Button>
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 bg-transparent"
          onClick={() => setCurrentView("response-plan")}
        >
          <FileText className="w-6 h-6" />
          <span>Response Plans</span>
        </Button>
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 bg-transparent"
          onClick={() => setCurrentView("incidents")}
        >
          <Radio className="w-6 h-6" />
          <span>Incident Management</span>
        </Button>
        <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
          <Users className="w-6 h-6" />
          <span>Emergency Team</span>
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Emergency Scenarios</CardTitle>
            <AlertTriangle className="w-5 h-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 text-chart-1" />
              <span className="text-chart-1">3 new</span>
              <span>this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Response Readiness</CardTitle>
            <Shield className="w-5 h-5 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">91%</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <CheckCircle className="w-3 h-3 text-chart-1" />
              <span className="text-chart-1">+2%</span>
              <span>from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Drills</CardTitle>
            <Users className="w-5 h-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3 text-secondary" />
              <span className="text-secondary">2 scheduled</span>
              <span>this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open Actions</CardTitle>
            <Clock className="w-5 h-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span className="text-secondary">8 due</span>
              <span>•</span>
              <span className="text-chart-1">4 overdue</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
          <TabsTrigger value="readiness">Readiness</TabsTrigger>
          <TabsTrigger value="incidents">Incidents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Emergency Activity Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Emergency Activity Trends
                </CardTitle>
                <CardDescription>Monthly drills, incidents, and response activities</CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleBarChart data={emergencyData} />
              </CardContent>
            </Card>

            {/* Scenario Types */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Emergency Scenario Types
                </CardTitle>
                <CardDescription>Distribution of emergency scenarios by type</CardDescription>
              </CardHeader>
              <CardContent>
                <SimplePieChart data={scenarioTypes} />
              </CardContent>
            </Card>
          </div>

          {/* Recent Emergency Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Recent Emergency Activities
              </CardTitle>
              <CardDescription>Latest emergency drills, incidents, and response activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: "DRILL-2024-001",
                    type: "Fire Drill",
                    location: "Building A - Operations",
                    status: "completed",
                    time: "2 hours ago",
                    participants: 45,
                    icon: Flame,
                  },
                  {
                    id: "INC-2024-003",
                    type: "Chemical Spill",
                    location: "Lab 2 - Contained",
                    status: "resolved",
                    time: "6 hours ago",
                    participants: 8,
                    icon: Droplets,
                  },
                  {
                    id: "DRILL-2024-002",
                    type: "Evacuation Drill",
                    location: "Unit 3 - Distillation",
                    status: "in-progress",
                    time: "1 day ago",
                    participants: 32,
                    icon: Users,
                  },
                ].map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-2 rounded-lg ${
                          activity.status === "completed" || activity.status === "resolved"
                            ? "bg-chart-1/10 text-chart-1"
                            : activity.status === "in-progress"
                              ? "bg-secondary/10 text-secondary"
                              : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        <activity.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{activity.id}</span>
                          <Badge
                            variant={
                              activity.status === "completed" || activity.status === "resolved"
                                ? "secondary"
                                : activity.status === "in-progress"
                                  ? "default"
                                  : "destructive"
                            }
                          >
                            {activity.type}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          {activity.location} • {activity.participants} participants
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">{activity.time}</div>
                      <Badge
                        variant={
                          activity.status === "completed" || activity.status === "resolved"
                            ? "outline"
                            : activity.status === "in-progress"
                              ? "secondary"
                              : "destructive"
                        }
                        className="text-xs"
                      >
                        {activity.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Emergency Scenarios
              </CardTitle>
              <CardDescription>Predefined emergency scenarios and response plans</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    scenario: "Major Fire - Process Unit",
                    risk: "high",
                    lastReview: "2 weeks ago",
                    nextReview: "6 months",
                    icon: Flame,
                    color: "text-destructive",
                    plan: {
                      description: "Comprehensive fire response plan for process unit emergencies",
                      steps: [
                        "Immediate evacuation of affected area",
                        "Activate fire suppression systems",
                        "Contact emergency services",
                        "Isolate fuel sources",
                        "Deploy emergency response team",
                      ],
                      contacts: ["Fire Chief: +1-555-0101", "Plant Manager: +1-555-0102"],
                      equipment: ["Fire extinguishers", "Foam systems", "Emergency breathing apparatus"],
                      assemblyPoint: "Parking Lot A - North Side",
                    },
                  },
                  {
                    scenario: "Toxic Gas Release",
                    risk: "critical",
                    lastReview: "1 month ago",
                    nextReview: "3 months",
                    icon: Wind,
                    color: "text-destructive",
                    plan: {
                      description: "Emergency response protocol for toxic gas release incidents",
                      steps: [
                        "Sound gas leak alarm",
                        "Evacuate upwind areas immediately",
                        "Don respiratory protection equipment",
                        "Isolate gas source if safe to do so",
                        "Monitor air quality continuously",
                      ],
                      contacts: ["Hazmat Team: +1-555-0201", "Environmental Officer: +1-555-0202"],
                      equipment: ["Gas detectors", "SCBA equipment", "Wind direction indicators"],
                      assemblyPoint: "Parking Lot B - South Side (Upwind)",
                    },
                  },
                  {
                    scenario: "Chemical Spill - Tank Farm",
                    risk: "medium",
                    lastReview: "3 weeks ago",
                    nextReview: "6 months",
                    icon: Droplets,
                    color: "text-secondary",
                    plan: {
                      description: "Containment and cleanup procedures for chemical spills",
                      steps: [
                        "Assess spill size and chemical type",
                        "Establish safety perimeter",
                        "Deploy spill containment materials",
                        "Begin cleanup procedures",
                        "Document incident details",
                      ],
                      contacts: ["Spill Response Team: +1-555-0301", "Safety Officer: +1-555-0302"],
                      equipment: ["Absorbent materials", "Containment booms", "PPE suits"],
                      assemblyPoint: "Administration Building - Main Entrance",
                    },
                  },
                  {
                    scenario: "Power Outage - Critical Systems",
                    risk: "medium",
                    lastReview: "1 week ago",
                    nextReview: "1 year",
                    icon: Zap,
                    color: "text-secondary",
                    plan: {
                      description: "Emergency power restoration and system backup procedures",
                      steps: [
                        "Activate backup generators",
                        "Check critical system status",
                        "Prioritize power restoration",
                        "Monitor system stability",
                        "Coordinate with utility company",
                      ],
                      contacts: ["Electrical Supervisor: +1-555-0401", "Utility Company: +1-555-0402"],
                      equipment: ["Backup generators", "UPS systems", "Emergency lighting"],
                      assemblyPoint: "Control Room - Emergency Station",
                    },
                  },
                  {
                    scenario: "Medical Emergency",
                    risk: "low",
                    lastReview: "2 days ago",
                    nextReview: "1 year",
                    icon: Users,
                    color: "text-chart-1",
                    plan: {
                      description: "First aid and medical emergency response procedures",
                      steps: [
                        "Assess patient condition",
                        "Provide immediate first aid",
                        "Call emergency medical services",
                        "Clear access routes for ambulance",
                        "Document incident and treatment",
                      ],
                      contacts: ["First Aid Team: +1-555-0501", "Emergency Services: 911"],
                      equipment: ["First aid kits", "AED units", "Stretchers"],
                      assemblyPoint: "Main Gate - Ambulance Access",
                    },
                  },
                  {
                    scenario: "Security Threat",
                    risk: "medium",
                    lastReview: "1 month ago",
                    nextReview: "6 months",
                    icon: Shield,
                    color: "text-secondary",
                    plan: {
                      description: "Security incident response and facility lockdown procedures",
                      steps: [
                        "Activate security alert system",
                        "Implement lockdown procedures",
                        "Contact law enforcement",
                        "Account for all personnel",
                        "Coordinate with security team",
                      ],
                      contacts: ["Security Chief: +1-555-0601", "Local Police: +1-555-0602"],
                      equipment: ["Security cameras", "Communication radios", "Access control systems"],
                      assemblyPoint: "Secure Area - Conference Room B",
                    },
                  },
                ].map((scenario, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <scenario.icon className={`w-5 h-5 ${scenario.color}`} />
                        <CardTitle className="text-sm">{scenario.scenario}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Badge
                        variant={
                          scenario.risk === "critical"
                            ? "destructive"
                            : scenario.risk === "high"
                              ? "destructive"
                              : scenario.risk === "medium"
                                ? "secondary"
                                : "outline"
                        }
                        className="w-full justify-center"
                      >
                        {scenario.risk.toUpperCase()} RISK
                      </Badge>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div>Last Review: {scenario.lastReview}</div>
                        <div>Next Review: {scenario.nextReview}</div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full bg-transparent gap-2"
                        onClick={() => handleViewPlan(scenario)}
                      >
                        <Eye className="w-4 h-4" />
                        View Plan
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="readiness" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Emergency Response Readiness
              </CardTitle>
              <CardDescription>Current readiness status across all emergency response areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { area: "Fire Response", readiness: 95, lastDrill: "2 days ago", nextDrill: "Next week" },
                  { area: "Chemical Response", readiness: 88, lastDrill: "1 week ago", nextDrill: "2 weeks" },
                  { area: "Evacuation", readiness: 92, lastDrill: "3 days ago", nextDrill: "Next month" },
                  { area: "Medical Response", readiness: 97, lastDrill: "1 day ago", nextDrill: "2 weeks" },
                  { area: "Security Response", readiness: 85, lastDrill: "2 weeks ago", nextDrill: "1 week" },
                ].map((area) => (
                  <div key={area.area} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{area.area}</h4>
                        <div className="text-sm text-muted-foreground">
                          Last drill: {area.lastDrill} • Next drill: {area.nextDrill}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{area.readiness}%</div>
                        <Badge
                          variant={
                            area.readiness >= 95 ? "outline" : area.readiness >= 85 ? "secondary" : "destructive"
                          }
                          className="text-xs"
                        >
                          {area.readiness >= 95 ? "EXCELLENT" : area.readiness >= 85 ? "GOOD" : "NEEDS IMPROVEMENT"}
                        </Badge>
                      </div>
                    </div>
                    <Progress value={area.readiness} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Radio className="w-5 h-5" />
                Recent Incidents & Responses
              </CardTitle>
              <CardDescription>Track and manage emergency incidents and response activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: "INC-2024-001",
                    type: "Fire Incident",
                    severity: "Medium",
                    location: "Unit 2 - Reforming",
                    status: "Resolved",
                    responseTime: "8 minutes",
                    date: "2024-01-15",
                  },
                  {
                    id: "INC-2024-002",
                    type: "Chemical Spill",
                    severity: "Low",
                    location: "Laboratory",
                    status: "Resolved",
                    responseTime: "5 minutes",
                    date: "2024-01-14",
                  },
                  {
                    id: "INC-2024-003",
                    type: "Gas Leak",
                    severity: "High",
                    location: "Tank Farm",
                    status: "In Progress",
                    responseTime: "3 minutes",
                    date: "2024-01-13",
                  },
                ].map((incident) => (
                  <div
                    key={incident.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-2 rounded-lg ${
                          incident.severity === "High"
                            ? "bg-destructive/10 text-destructive"
                            : incident.severity === "Medium"
                              ? "bg-secondary/10 text-secondary"
                              : "bg-chart-1/10 text-chart-1"
                        }`}
                      >
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{incident.id}</span>
                          <Badge variant="outline">{incident.type}</Badge>
                          <Badge
                            variant={
                              incident.severity === "High"
                                ? "destructive"
                                : incident.severity === "Medium"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {incident.severity}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          {incident.location} • Response: {incident.responseTime}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">{incident.date}</div>
                      <Badge variant={incident.status === "Resolved" ? "outline" : "secondary"} className="text-xs">
                        {incident.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* View Plan Dialog */}
      <Dialog open={isViewPlanOpen} onOpenChange={setIsViewPlanOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedScenario?.icon && <selectedScenario.icon className={`w-5 h-5 ${selectedScenario.color}`} />}
              Emergency Response Plan: {selectedScenario?.scenario}
            </DialogTitle>
            <DialogDescription>{selectedScenario?.plan?.description}</DialogDescription>
          </DialogHeader>

          {selectedScenario && (
            <div className="space-y-6">
              {/* Risk Level and Review Info */}
              <div className="flex items-center justify-between">
                <Badge
                  variant={
                    selectedScenario.risk === "critical"
                      ? "destructive"
                      : selectedScenario.risk === "high"
                        ? "destructive"
                        : selectedScenario.risk === "medium"
                          ? "secondary"
                          : "outline"
                  }
                >
                  {selectedScenario.risk.toUpperCase()} RISK
                </Badge>
                <div className="text-sm text-muted-foreground">
                  Last Review: {selectedScenario.lastReview} • Next Review: {selectedScenario.nextReview}
                </div>
              </div>

              {/* Response Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Response Steps</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2">
                    {selectedScenario.plan?.steps?.map((step, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              {/* Emergency Contacts */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Emergency Contacts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {selectedScenario.plan?.contacts?.map((contact, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{contact}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Required Equipment */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Required Equipment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {selectedScenario.plan?.equipment?.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                        <CheckCircle className="w-4 h-4 text-chart-1" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Assembly Point */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Assembly Point
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 p-3 bg-chart-1/10 border border-chart-1/20 rounded-lg">
                    <MapPin className="w-5 h-5 text-chart-1" />
                    <span className="font-medium">{selectedScenario.plan?.assemblyPoint}</span>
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
