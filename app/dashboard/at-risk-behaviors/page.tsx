"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Search, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { mockObservations } from "@/lib/mock-data/observations"

export default function AtRiskBehaviorsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  // Filter only at-risk behaviors
  const atRiskObservations = mockObservations.filter((obs) => obs.type === "At-Risk")

  const filteredObservations = atRiskObservations.filter((obs) => {
    const matchesSearch =
      obs.observation_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obs.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obs.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || obs.status === statusFilter
    const matchesSeverity = severityFilter === "all" || obs.severity === severityFilter
    const matchesCategory = categoryFilter === "all" || obs.category === categoryFilter

    return matchesSearch && matchesStatus && matchesSeverity && matchesCategory
  })

  const stats = {
    total: atRiskObservations.length,
    critical: atRiskObservations.filter((o) => o.severity === "Critical").length,
    high: atRiskObservations.filter((o) => o.severity === "High").length,
    medium: atRiskObservations.filter((o) => o.severity === "Medium").length,
    open: atRiskObservations.filter((o) => o.status === "Open").length,
    inProgress: atRiskObservations.filter((o) => o.status === "In Progress").length,
    closed: atRiskObservations.filter((o) => o.status === "Closed").length,
  }

  const categories = Array.from(new Set(atRiskObservations.map((o) => o.category)))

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
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <AlertTriangle className="w-8 h-8 text-destructive" />
              At-Risk Behaviors
            </h1>
            <p className="text-muted-foreground">
              Unsafe behaviors requiring immediate attention and corrective action
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-2 border-destructive/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total At-Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{stats.total}</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-destructive/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">By Severity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Critical:</span>
                <Badge variant="destructive">{stats.critical}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">High:</span>
                <Badge variant="destructive">{stats.high}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Medium:</span>
                <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20">
                  {stats.medium}
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-warning/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Status Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Open:</span>
                <span className="font-medium text-destructive">{stats.open}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">In Progress:</span>
                <span className="font-medium text-warning">{stats.inProgress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Closed:</span>
                <span className="font-medium text-success">{stats.closed}</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {stats.total > 0 ? Math.round((stats.closed / stats.total) * 100) : 0}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.closed} of {stats.total} resolved
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search at-risk behaviors..."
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
                <Select value={severityFilter} onValueChange={setSeverityFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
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
                      <th className="text-left p-3 font-medium">Description</th>
                      <th className="text-left p-3 font-medium">Severity</th>
                      <th className="text-left p-3 font-medium">Status</th>
                      <th className="text-left p-3 font-medium">Immediate Action</th>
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
                          <td className="p-3 max-w-xs">
                            <div className="line-clamp-2">{obs.description}</div>
                          </td>
                          <td className="p-3">
                            <Badge
                              variant={
                                obs.severity === "Critical" || obs.severity === "High" ? "destructive" : "secondary"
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
                                    : "destructive"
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
                          <td className="p-3 max-w-xs">
                            <div className="line-clamp-2">{obs.immediate_action}</div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-muted-foreground">
                          No at-risk behaviors found matching your filters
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
