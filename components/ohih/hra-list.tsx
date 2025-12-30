"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Download, Eye, Edit, Trash2, Plus } from "lucide-react"
import { HRAForm } from "./hra-form"

interface HRA {
  id: string
  title: string
  type: "HRA" | "CRA"
  status: string
  assignee: string
  dueDate: string
  priority: string
  location: string
  riskRating: string
  createdDate: string
  lastModified: string
}

export function HRAList() {
  const [showForm, setShowForm] = useState(false)
  const [formType, setFormType] = useState<"HRA" | "CRA">("HRA")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const [hraList, setHraList] = useState<HRA[]>([
    {
      id: "HRA-2024-001",
      title: "Chemical Exposure Assessment - Unit 4",
      type: "CRA",
      status: "In Progress",
      assignee: "Dr. Sarah Johnson",
      dueDate: "2024-01-15",
      priority: "High",
      location: "Production Unit 4",
      riskRating: "High",
      createdDate: "2024-01-01",
      lastModified: "2024-01-08",
    },
    {
      id: "HRA-2024-002",
      title: "Noise Level Assessment - Workshop B",
      type: "HRA",
      status: "Under Review",
      assignee: "Mark Thompson",
      dueDate: "2024-01-20",
      priority: "Medium",
      location: "Workshop B",
      riskRating: "Medium",
      createdDate: "2024-01-02",
      lastModified: "2024-01-07",
    },
    {
      id: "HRA-2024-003",
      title: "Ergonomic Assessment - Control Room",
      type: "HRA",
      status: "Completed",
      assignee: "Lisa Chen",
      dueDate: "2024-01-10",
      priority: "Low",
      location: "Control Room A",
      riskRating: "Low",
      createdDate: "2023-12-28",
      lastModified: "2024-01-10",
    },
    {
      id: "HRA-2024-004",
      title: "Biological Hazard Assessment - Lab 3",
      type: "HRA",
      status: "Draft",
      assignee: "Dr. Ahmed Hassan",
      dueDate: "2024-01-25",
      priority: "High",
      location: "Laboratory 3",
      riskRating: "High",
      createdDate: "2024-01-05",
      lastModified: "2024-01-06",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20"
      case "in progress":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "under review":
        return "bg-chart-2/10 text-chart-2 border-chart-2/20"
      case "draft":
        return "bg-muted text-muted-foreground border-muted/20"
      default:
        return "bg-muted text-muted-foreground border-muted/20"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "medium":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "low":
        return "bg-chart-1/10 text-chart-1 border-chart-1/20"
      default:
        return "bg-muted text-muted-foreground border-muted/20"
    }
  }

  const filteredHRAs = hraList.filter((hra) => {
    const matchesSearch =
      hra.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hra.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hra.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || hra.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesType = typeFilter === "all" || hra.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  const handleNewHRA = (type: "HRA" | "CRA") => {
    setFormType(type)
    setShowForm(true)
  }

  const handleSubmitHRA = (data: any) => {
    const newHRA: HRA = {
      id: `${data.assessmentType}-${new Date().getFullYear()}-${String(hraList.length + 1).padStart(3, "0")}`,
      title: data.title,
      type: data.assessmentType,
      status: data.status,
      assignee: data.assessor,
      dueDate: data.implementationDate || "TBD",
      priority:
        data.riskRating === "Very High" || data.riskRating === "High"
          ? "High"
          : data.riskRating === "Medium"
            ? "Medium"
            : "Low",
      location: data.location,
      riskRating: data.riskRating,
      createdDate: new Date().toISOString().split("T")[0],
      lastModified: new Date().toISOString().split("T")[0],
    }

    setHraList((prev) => [newHRA, ...prev])
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Health Risk Assessments</h2>
          <p className="text-sm text-muted-foreground">Manage HRAs and Chemical Risk Assessments</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => handleNewHRA("HRA")}>
            <Plus className="w-4 h-4 mr-2" />
            New HRA
          </Button>
          <Button onClick={() => handleNewHRA("CRA")}>
            <Plus className="w-4 h-4 mr-2" />
            New CRA
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by title, ID, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="in progress">In Progress</SelectItem>
                <SelectItem value="under review">Under Review</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="HRA">HRA</SelectItem>
                <SelectItem value="CRA">CRA</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* HRA List */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr className="text-left">
                  <th className="p-4 font-medium">ID</th>
                  <th className="p-4 font-medium">Assessment Title</th>
                  <th className="p-4 font-medium">Type</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Risk Rating</th>
                  <th className="p-4 font-medium">Assignee</th>
                  <th className="p-4 font-medium">Due Date</th>
                  <th className="p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHRAs.map((hra) => (
                  <tr key={hra.id} className="border-b hover:bg-muted/50">
                    <td className="p-4 font-mono text-sm">{hra.id}</td>
                    <td className="p-4">
                      <div>
                        <div className="font-medium">{hra.title}</div>
                        <div className="text-sm text-muted-foreground">{hra.location}</div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge
                        variant="outline"
                        className={
                          hra.type === "CRA"
                            ? "bg-chart-2/10 text-chart-2 border-chart-2/20"
                            : "bg-chart-1/10 text-chart-1 border-chart-1/20"
                        }
                      >
                        {hra.type}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline" className={getStatusColor(hra.status)}>
                        {hra.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline" className={getRiskColor(hra.riskRating)}>
                        {hra.riskRating}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm">{hra.assignee}</td>
                    <td className="p-4 text-sm">{hra.dueDate}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{hraList.length}</div>
            <div className="text-sm text-muted-foreground">Total Assessments</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{hraList.filter((h) => h.status === "In Progress").length}</div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{hraList.filter((h) => h.status === "Under Review").length}</div>
            <div className="text-sm text-muted-foreground">Under Review</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{hraList.filter((h) => h.riskRating === "High").length}</div>
            <div className="text-sm text-muted-foreground">High Risk</div>
          </CardContent>
        </Card>
      </div>

      {/* HRA Form Modal */}
      {showForm && <HRAForm type={formType} onClose={() => setShowForm(false)} onSubmit={handleSubmitHRA} />}
    </div>
  )
}
