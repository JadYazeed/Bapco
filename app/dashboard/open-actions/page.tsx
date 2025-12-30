"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Search } from "lucide-react"
import Link from "next/link"
import { mockActionItems } from "@/lib/mock-data/observations"

export default function ActionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const filteredActions = mockActionItems.filter((action) => {
    const matchesSearch =
      action.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.assigned_to.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || action.status === statusFilter
    const matchesPriority = priorityFilter === "all" || action.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  const stats = {
    total: mockActionItems.length,
    open: mockActionItems.filter((a) => a.status === "Open").length,
    closed: mockActionItems.filter((a) => a.status === "Closed").length,
    critical: mockActionItems.filter((a) => a.priority === "Critical").length,
    high: mockActionItems.filter((a) => a.priority === "High").length,
    medium: mockActionItems.filter((a) => a.priority === "Medium").length,
    low: mockActionItems.filter((a) => a.priority === "Low").length,
  }

  const getDaysOverdue = (dueDate: string) => {
    const now = new Date()
    const due = new Date(dueDate)
    const diffTime = now.getTime() - due.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  }

  const overdue = mockActionItems.filter((a) => a.status === "Open" && getDaysOverdue(a.due_date) > 0).length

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
            <h1 className="text-3xl font-bold">Action Items</h1>
            <p className="text-muted-foreground">Track and manage all safety action items</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-2 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
              <div className="flex gap-2 mt-2 text-xs">
                <span className="text-warning font-medium">{stats.open} Open</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-success font-medium">{stats.closed} Closed</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-warning/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Open Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{stats.open}</div>
              <p className="text-xs text-muted-foreground mt-1">{overdue} overdue</p>
            </CardContent>
          </Card>
          <Card className="border-2 border-success/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Closed Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{stats.closed}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.total > 0 ? Math.round((stats.closed / stats.total) * 100) : 0}% completion rate
              </p>
            </CardContent>
          </Card>
          <Card className="border-2 border-destructive/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">By Priority</CardTitle>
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
              <div className="flex justify-between">
                <span className="text-muted-foreground">Low:</span>
                <Badge variant="outline">{stats.low}</Badge>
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
                  placeholder="Search actions..."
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
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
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
                      <th className="text-left p-3 font-medium">Title</th>
                      <th className="text-left p-3 font-medium">Description</th>
                      <th className="text-left p-3 font-medium">Assigned To</th>
                      <th className="text-left p-3 font-medium">Due Date</th>
                      <th className="text-left p-3 font-medium">Priority</th>
                      <th className="text-left p-3 font-medium">Status</th>
                      <th className="text-left p-3 font-medium">Days Overdue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredActions.length > 0 ? (
                      filteredActions.map((action) => (
                        <tr key={action.id} className="border-b hover:bg-muted/30">
                          <td className="p-3 font-mono text-xs">{action.id}</td>
                          <td className="p-3 font-medium">{action.title}</td>
                          <td className="p-3 max-w-xs">
                            <div className="line-clamp-2">{action.description}</div>
                          </td>
                          <td className="p-3">{action.assigned_to}</td>
                          <td className="p-3">{new Date(action.due_date).toLocaleDateString()}</td>
                          <td className="p-3">
                            <Badge
                              variant={
                                action.priority === "Critical" || action.priority === "High"
                                  ? "destructive"
                                  : action.priority === "Medium"
                                    ? "secondary"
                                    : "outline"
                              }
                              className={
                                action.priority === "Medium" ? "bg-warning/10 text-warning border-warning/20" : ""
                              }
                            >
                              {action.priority}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Badge
                              variant={action.status === "Closed" ? "outline" : "secondary"}
                              className={
                                action.status === "Closed"
                                  ? "bg-success/10 text-success border-success/20"
                                  : "bg-warning/10 text-warning border-warning/20"
                              }
                            >
                              {action.status}
                            </Badge>
                          </td>
                          <td className="p-3">
                            {action.status === "Open" && getDaysOverdue(action.due_date) > 0 ? (
                              <span className="text-destructive font-medium">
                                {getDaysOverdue(action.due_date)} days
                              </span>
                            ) : action.status === "Closed" ? (
                              <span className="text-success">Completed</span>
                            ) : (
                              <span className="text-muted-foreground">On time</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-muted-foreground">
                          No actions found matching your filters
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
