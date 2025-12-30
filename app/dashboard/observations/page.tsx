"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Search } from "lucide-react"
import Link from "next/link"
import { mockObservations } from "@/lib/mock-data/observations"

export default function ObservationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [severityFilter, setSeverityFilter] = useState("all")

  const filteredObservations = mockObservations.filter((obs) => {
    const matchesSearch =
      obs.observation_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obs.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obs.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || obs.status === statusFilter
    const matchesType = typeFilter === "all" || obs.type === typeFilter
    const matchesSeverity = severityFilter === "all" || obs.severity === severityFilter

    return matchesSearch && matchesStatus && matchesType && matchesSeverity
  })

  const stats = {
    total: mockObservations.length,
    safe: mockObservations.filter((o) => o.type === "Safe").length,
    atRisk: mockObservations.filter((o) => o.type === "At-Risk").length,
    open: mockObservations.filter((o) => o.status === "Open").length,
    inProgress: mockObservations.filter((o) => o.status === "In Progress").length,
    closed: mockObservations.filter((o) => o.status === "Closed").length,
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Total Observations</h1>
            <p className="text-muted-foreground">All safety observations across the facility</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-2 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Observations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-success/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Safe Behaviors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{stats.safe}</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-destructive/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">At-Risk Behaviors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{stats.atRisk}</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-warning/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Status Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Open:</span>
                <span className="font-medium">{stats.open}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">In Progress:</span>
                <span className="font-medium">{stats.inProgress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Closed:</span>
                <span className="font-medium">{stats.closed}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search observations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Safe">Safe</SelectItem>
                    <SelectItem value="At-Risk">At-Risk</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={severityFilter} onValueChange={setSeverityFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 border-b">
                    <tr>
                      <th className="text-left p-3 font-medium">ID</th>
                      <th className="text-left p-3 font-medium">Date</th>
                      <th className="text-left p-3 font-medium">Location</th>
                      <th className="text-left p-3 font-medium">Category</th>
                      <th className="text-left p-3 font-medium">Type</th>
                      <th className="text-left p-3 font-medium">Severity</th>
                      <th className="text-left p-3 font-medium">Status</th>
                      <th className="text-left p-3 font-medium">Observer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredObservations.length > 0 ? (
                      filteredObservations.map((obs) => (
                        <tr key={obs.id} className="border-b hover:bg-muted/30">
                          <td className="p-3 font-mono text-xs">{obs.observation_number}</td>
                          <td className="p-3">{new Date(obs.date).toLocaleDateString()}</td>
                          <td className="p-3">{obs.location}</td>
                          <td className="p-3">{obs.category}</td>
                          <td className="p-3">
                            <Badge
                              variant={obs.type === "Safe" ? "outline" : "destructive"}
                              className={obs.type === "Safe" ? "bg-success/10 text-success border-success/20" : ""}
                            >
                              {obs.type}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Badge
                              variant={
                                obs.severity === "Critical"
                                  ? "destructive"
                                  : obs.severity === "High"
                                    ? "destructive"
                                    : obs.severity === "Medium"
                                      ? "secondary"
                                      : "outline"
                              }
                              className={
                                obs.severity === "Medium" ? "bg-warning/10 text-warning border-warning/20" : ""
                              }
                            >
                              {obs.severity}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Badge
                              variant={
                                obs.status === "Closed"
                                  ? "outline"
                                  : obs.status === "In Progress"
                                    ? "secondary"
                                    : "outline"
                              }
                              className={
                                obs.status === "Closed"
                                  ? "bg-success/10 text-success border-success/20"
                                  : obs.status === "In Progress"
                                    ? "bg-warning/10 text-warning border-warning/20"
                                    : ""
                              }
                            >
                              {obs.status}
                            </Badge>
                          </td>
                          <td className="p-3">{obs.observer_name}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-muted-foreground">
                          No observations found matching your filters
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
