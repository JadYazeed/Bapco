"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Bell, Activity, Zap, Shield, TrendingUp } from "lucide-react"

function RealtimeMonitoring() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUnit, setSelectedUnit] = useState("all")
  const [selectedSeverity, setSelectedSeverity] = useState("all")

  // Mock data for real-time alerts
  const activeAlerts = [
    {
      id: "ALT-001",
      timestamp: "2024-01-15 14:30:25",
      severity: "Critical",
      type: "Barrier Failure",
      unit: "Unit 1",
      equipment: "PSV-101",
      message: "Safety valve failed to operate within required time",
      status: "Active",
    },
    {
      id: "ALT-002",
      timestamp: "2024-01-15 14:28:15",
      severity: "High",
      type: "SOE Deviation",
      unit: "Unit 2",
      equipment: "T-201",
      message: "Temperature exceeded upper operating limit",
      status: "Acknowledged",
    },
    {
      id: "ALT-003",
      timestamp: "2024-01-15 14:25:10",
      severity: "Medium",
      type: "Maintenance Due",
      unit: "Unit 1",
      equipment: "P-102",
      message: "Preventive maintenance overdue by 5 days",
      status: "Active",
    },
  ]

  // Mock data for system status
  const systemStatus = [
    { system: "Oracle EAM", status: "Connected", lastSync: "2024-01-15 14:30:00", health: "Good" },
    { system: "GE APM", status: "Connected", lastSync: "2024-01-15 14:29:45", health: "Good" },
    { system: "OSIsoft PI", status: "Connected", lastSync: "2024-01-15 14:30:15", health: "Good" },
    { system: "Maximo", status: "Disconnected", lastSync: "2024-01-15 13:45:20", health: "Poor" },
    { system: "SAP", status: "Connected", lastSync: "2024-01-15 14:29:30", health: "Good" },
  ]

  // Mock data for performance metrics
  const performanceMetrics = [
    { metric: "Alert Response Time", value: "2.3 min", target: "< 5 min", status: "Good" },
    { metric: "System Availability", value: "99.8%", target: "> 99%", status: "Good" },
    { metric: "Data Accuracy", value: "98.5%", target: "> 95%", status: "Good" },
    { metric: "Integration Health", value: "95%", target: "> 90%", status: "Good" },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-red-500"
      case "High":
        return "bg-orange-500"
      case "Medium":
        return "bg-yellow-500"
      case "Low":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Connected":
        return "bg-green-500"
      case "Disconnected":
        return "bg-red-500"
      case "Warning":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  const filteredAlerts = activeAlerts.filter((alert) => {
    const matchesSearch =
      alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.equipment.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesUnit = selectedUnit === "all" || alert.unit === selectedUnit
    const matchesSeverity = selectedSeverity === "all" || alert.severity === selectedSeverity
    return matchesSearch && matchesUnit && matchesSeverity
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Real-time Monitoring & Alerting</h1>
          <p className="text-muted-foreground">Monitor safety barriers and system health in real-time</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Bell className="h-4 w-4 mr-2" />
            Alert Settings
          </Button>
          <Button>
            <Activity className="h-4 w-4 mr-2" />
            System Health
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold text-red-600">12</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">System Health</p>
                <p className="text-2xl font-bold text-green-600">98.5%</p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Response Time</p>
                <p className="text-2xl font-bold text-blue-600">2.3m</p>
              </div>
              <Zap className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Uptime</p>
                <p className="text-2xl font-bold text-green-600">99.8%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
          <TabsTrigger value="systems">System Status</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search alerts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Unit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Units</SelectItem>
                    <SelectItem value="Unit 1">Unit 1</SelectItem>
                    <SelectItem value="Unit 2">Unit 2</SelectItem>
                    <SelectItem value="Unit 3">Unit 3</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severities</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Active Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Active Alerts ({filteredAlerts.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredAlerts.map((alert) => (
                  <div key={alert.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge className={`${getSeverityColor(alert.severity)} text-white`}>{alert.severity}</Badge>
                          <Badge variant="outline">{alert.type}</Badge>
                          <span className="text-sm text-muted-foreground">{alert.timestamp}</span>
                        </div>
                        <div>
                          <p className="font-medium">{alert.message}</p>
                          <p className="text-sm text-muted-foreground">
                            {alert.unit} - {alert.equipment}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Acknowledge
                        </Button>
                        <Button size="sm">View Details</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="systems" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Integration Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemStatus.map((system) => (
                  <div key={system.system} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(system.status)}`} />
                      <div>
                        <p className="font-medium">{system.system}</p>
                        <p className="text-sm text-muted-foreground">Last sync: {system.lastSync}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={system.health === "Good" ? "default" : "destructive"}>{system.health}</Badge>
                      <Badge variant={system.status === "Connected" ? "default" : "destructive"}>{system.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {performanceMetrics.map((metric) => (
                  <div key={metric.metric} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{metric.metric}</p>
                      <Badge variant={metric.status === "Good" ? "default" : "destructive"}>{metric.status}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold">{metric.value}</p>
                      <p className="text-sm text-muted-foreground">Target: {metric.target}</p>
                    </div>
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

export { RealtimeMonitoring }
export default RealtimeMonitoring
