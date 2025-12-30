"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { TrendingUp, TrendingDown, Clock, CheckCircle, AlertTriangle, Users } from "lucide-react"

const drillPerformanceData = [
  { month: "Jan", completed: 12, planned: 15, avgTime: 8.5 },
  { month: "Feb", completed: 14, planned: 16, avgTime: 7.8 },
  { month: "Mar", completed: 16, planned: 18, avgTime: 7.2 },
  { month: "Apr", completed: 15, planned: 17, avgTime: 8.1 },
  { month: "May", completed: 18, planned: 20, avgTime: 6.9 },
  { month: "Jun", completed: 17, planned: 19, avgTime: 7.4 },
]

const responseTimeData = [
  { scenario: "Fire Emergency", target: 5, actual: 4.2, status: "good" },
  { scenario: "Chemical Spill", target: 8, actual: 9.1, status: "warning" },
  { scenario: "Medical Emergency", target: 3, actual: 2.8, status: "good" },
  { scenario: "Evacuation", target: 10, actual: 8.5, status: "good" },
  { scenario: "Security Breach", target: 6, actual: 7.2, status: "warning" },
]

const teamReadinessData = [
  { name: "Fully Ready", value: 65, color: "#22c55e" },
  { name: "Partially Ready", value: 25, color: "#f59e0b" },
  { name: "Not Ready", value: 10, color: "#ef4444" },
]

export function KpiDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">CERP KPI Dashboard</h2>
          <p className="text-gray-600">Monitor emergency response performance and readiness metrics</p>
        </div>
        <Badge variant="outline" className="text-sm">
          Last Updated: {new Date().toLocaleDateString()}
        </Badge>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Drill Completion Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">89.5%</div>
            <div className="flex items-center text-xs text-gray-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.3% from last month
            </div>
            <Progress value={89.5} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">6.4 min</div>
            <div className="flex items-center text-xs text-gray-600">
              <TrendingDown className="h-3 w-3 mr-1" />
              -0.8 min improvement
            </div>
            <Progress value={75} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Readiness</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">65%</div>
            <div className="flex items-center text-xs text-gray-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5% from last quarter
            </div>
            <Progress value={65} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">3</div>
            <div className="flex items-center text-xs text-gray-600">
              <TrendingDown className="h-3 w-3 mr-1" />
              -2 from last week
            </div>
            <Progress value={15} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="performance">Drill Performance</TabsTrigger>
          <TabsTrigger value="response">Response Times</TabsTrigger>
          <TabsTrigger value="readiness">Team Readiness</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Drill Performance</CardTitle>
              <CardDescription>Planned vs completed drills and average response times</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={drillPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="planned" fill="#e5e7eb" name="Planned" />
                  <Bar dataKey="completed" fill="#22c55e" name="Completed" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="response" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Response Time Analysis</CardTitle>
              <CardDescription>Target vs actual response times by emergency scenario</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {responseTimeData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{item.scenario}</div>
                      <div className="text-sm text-gray-600">
                        Target: {item.target} min | Actual: {item.actual} min
                      </div>
                    </div>
                    <Badge
                      variant={item.status === "good" ? "default" : "destructive"}
                      className={item.status === "good" ? "bg-green-100 text-green-800" : ""}
                    >
                      {item.status === "good" ? "On Target" : "Needs Improvement"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="readiness" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Readiness Distribution</CardTitle>
                <CardDescription>Current readiness status across all emergency response teams</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={teamReadinessData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                      {teamReadinessData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center space-x-4 mt-4">
                  {teamReadinessData.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                      <span className="text-sm">
                        {item.name}: {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Training Compliance</CardTitle>
                <CardDescription>Emergency response training completion rates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Fire Safety Training</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>First Aid Certification</span>
                      <span>78%</span>
                    </div>
                    <Progress value={78} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Chemical Response</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Evacuation Procedures</span>
                      <span>96%</span>
                    </div>
                    <Progress value={96} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Response Time Trends</CardTitle>
              <CardDescription>Average response times over the past 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={drillPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="avgTime"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Avg Response Time (min)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
