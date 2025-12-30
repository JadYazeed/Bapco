"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  MapPin,
  Download,
  FileText,
  Eye,
  Plus,
} from "lucide-react"
import Link from "next/link"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

const observationData = [
  { month: "Jan", safe: 45, atRisk: 12, total: 57 },
  { month: "Feb", safe: 52, atRisk: 8, total: 60 },
  { month: "Mar", safe: 48, atRisk: 15, total: 63 },
  { month: "Apr", safe: 61, atRisk: 9, total: 70 },
  { month: "May", safe: 58, atRisk: 11, total: 69 },
  { month: "Jun", safe: 65, atRisk: 7, total: 72 },
]

const categoryData = [
  { name: "PPE Usage", value: 35 },
  { name: "Housekeeping", value: 28 },
  { name: "Procedures", value: 22 },
  { name: "Equipment", value: 15 },
]

const departmentData = [
  { department: "Operations", observations: 145, atRisk: 12, completion: 92 },
  { department: "Maintenance", observations: 98, atRisk: 8, completion: 88 },
  { department: "Laboratory", observations: 67, atRisk: 5, completion: 95 },
  { department: "Engineering", observations: 54, atRisk: 3, completion: 97 },
  { department: "Administration", observations: 23, atRisk: 1, completion: 98 },
]

export default function AnalyticsReportsPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to BBSM
          </Button>
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-balance">Analytics & Reports</h1>
        <p className="text-muted-foreground text-pretty">
          View comprehensive analytics and generate custom reports for safety observations
        </p>
      </div>

      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="analytics">Analytics Dashboard</TabsTrigger>
          <TabsTrigger value="reports">Report Generation</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          {/* Key Metrics Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Observation Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.2</div>
                <p className="text-xs text-muted-foreground">per employee/month</p>
                <div className="flex items-center gap-1 text-xs mt-2">
                  <TrendingUp className="w-3 h-3 text-chart-1" />
                  <span className="text-chart-1">+15%</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Safe Behavior %</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-1">87%</div>
                <Progress value={87} className="h-2 mt-2" />
                <div className="flex items-center gap-1 text-xs mt-2">
                  <TrendingUp className="w-3 h-3 text-chart-1" />
                  <span className="text-chart-1">+3%</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Action Closure Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-1">92%</div>
                <Progress value={92} className="h-2 mt-2" />
                <div className="flex items-center gap-1 text-xs mt-2">
                  <TrendingUp className="w-3 h-3 text-chart-1" />
                  <span className="text-chart-1">+5%</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Closure Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5.3</div>
                <p className="text-xs text-muted-foreground">days</p>
                <div className="flex items-center gap-1 text-xs mt-2">
                  <TrendingDown className="w-3 h-3 text-chart-1" />
                  <span className="text-chart-1">-1.2 days</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Observation Trends (6 Months)</CardTitle>
                <CardDescription>Monthly breakdown of safe vs at-risk behaviors</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={observationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="safe" stroke="#16a34a" strokeWidth={2} name="Safe" />
                    <Line type="monotone" dataKey="atRisk" stroke="#dc2626" strokeWidth={2} name="At-Risk" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Distribution</CardTitle>
                <CardDescription>Observations by category type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#0891b2" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>Observation activity by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentData.map((dept) => (
                    <div key={dept.department} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{dept.department}</span>
                        <span className="text-muted-foreground">{dept.observations} obs</span>
                      </div>
                      <Progress value={dept.completion} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Priority Breakdown</CardTitle>
                <CardDescription>At-risk observations by priority level</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { priority: "High", count: 12, percentage: 35, color: "bg-red-500" },
                    { priority: "Medium", count: 15, percentage: 44, color: "bg-orange-500" },
                    { priority: "Low", count: 7, percentage: 21, color: "bg-yellow-500" },
                  ].map((item) => (
                    <div key={item.priority} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{item.priority} Priority</span>
                        <span className="text-muted-foreground">
                          {item.count} ({item.percentage}%)
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Observers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Observers</CardTitle>
              <CardDescription>Most active safety observers this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: "John Smith", observations: 23, safe: 18, atRisk: 5 },
                  { name: "Sarah Johnson", observations: 19, safe: 17, atRisk: 2 },
                  { name: "Mike Davis", observations: 17, safe: 14, atRisk: 3 },
                  { name: "Lisa Chen", observations: 15, safe: 13, atRisk: 2 },
                  { name: "Tom Wilson", observations: 14, safe: 11, atRisk: 3 },
                ].map((observer, index) => (
                  <div
                    key={observer.name}
                    className="flex items-center justify-between p-3 rounded-lg border border-border/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium">{observer.name}</div>
                        <div className="text-xs text-muted-foreground">{observer.observations} total observations</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-chart-1">
                        <CheckCircle className="w-4 h-4 inline mr-1" />
                        {observer.safe}
                      </div>
                      <div className="text-destructive">
                        <AlertTriangle className="w-4 h-4 inline mr-1" />
                        {observer.atRisk}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          {/* Report Templates */}
          <Card>
            <CardHeader>
              <CardTitle>Report Templates</CardTitle>
              <CardDescription>Select a template to generate a custom report</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    name: "Monthly Summary Report",
                    description: "Comprehensive monthly overview of all observations and trends",
                    icon: FileText,
                  },
                  {
                    name: "Department Performance",
                    description: "Detailed analysis of safety performance by department",
                    icon: Users,
                  },
                  {
                    name: "At-Risk Behavior Analysis",
                    description: "Focus on at-risk behaviors and corrective actions",
                    icon: AlertTriangle,
                  },
                  {
                    name: "Location-Based Report",
                    description: "Safety observations grouped by operational location",
                    icon: MapPin,
                  },
                  {
                    name: "Trend Analysis Report",
                    description: "Long-term trends and statistical analysis",
                    icon: TrendingUp,
                  },
                  {
                    name: "Action Items Report",
                    description: "Status and tracking of all open action items",
                    icon: Clock,
                  },
                ].map((template) => (
                  <Card key={template.name} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <template.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-sm">{template.name}</CardTitle>
                          <CardDescription className="text-xs mt-1">{template.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Generate Report
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Custom Report Builder */}
          <Card>
            <CardHeader>
              <CardTitle>Custom Report Builder</CardTitle>
              <CardDescription>Create a custom report with specific parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Report Type</label>
                    <Select defaultValue="summary">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="summary">Summary Report</SelectItem>
                        <SelectItem value="detailed">Detailed Report</SelectItem>
                        <SelectItem value="executive">Executive Summary</SelectItem>
                        <SelectItem value="compliance">Compliance Report</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date Range</label>
                    <Select defaultValue="month">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="week">Last 7 Days</SelectItem>
                        <SelectItem value="month">Last 30 Days</SelectItem>
                        <SelectItem value="quarter">Last Quarter</SelectItem>
                        <SelectItem value="year">Last Year</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Department</label>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        <SelectItem value="operations">Operations</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="laboratory">Laboratory</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Location</label>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Locations</SelectItem>
                        <SelectItem value="unit1">Unit 1 - Crude Distillation</SelectItem>
                        <SelectItem value="unit2">Unit 2 - Reforming</SelectItem>
                        <SelectItem value="unit3">Unit 3 - Hydrotreating</SelectItem>
                        <SelectItem value="tankfarm">Tank Farm</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Include Sections</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      "Executive Summary",
                      "Observation Statistics",
                      "Trend Analysis",
                      "Category Breakdown",
                      "Department Performance",
                      "Action Items Status",
                      "Top Observers",
                      "Recommendations",
                    ].map((section) => (
                      <label key={section} className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span>{section}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Export Format</label>
                  <div className="flex gap-3">
                    {[
                      { format: "PDF", icon: FileText },
                      { format: "Excel", icon: Download },
                      { format: "PowerPoint", icon: FileText },
                    ].map((option) => (
                      <Button key={option.format} variant="outline" className="gap-2 bg-transparent">
                        <option.icon className="w-4 h-4" />
                        {option.format}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button className="gap-2">
                    <Download className="w-4 h-4" />
                    Generate Report
                  </Button>
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Eye className="w-4 h-4" />
                    Preview
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Scheduled Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Automatically generated reports sent to stakeholders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  {
                    name: "Weekly Safety Summary",
                    frequency: "Every Monday at 8:00 AM",
                    recipients: "Safety Team",
                    status: "active",
                  },
                  {
                    name: "Monthly Executive Report",
                    frequency: "1st of each month",
                    recipients: "Management",
                    status: "active",
                  },
                  {
                    name: "Quarterly Compliance Report",
                    frequency: "End of each quarter",
                    recipients: "Compliance Team",
                    status: "active",
                  },
                ].map((schedule) => (
                  <div
                    key={schedule.name}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/50"
                  >
                    <div>
                      <div className="font-medium">{schedule.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {schedule.frequency} • {schedule.recipients}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-chart-1">
                        {schedule.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 gap-2 bg-transparent">
                <Plus className="w-4 h-4" />
                Add Scheduled Report
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
