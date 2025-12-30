"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Settings, Plus, Search, Filter, Edit, Trash2, Eye } from "lucide-react"

export function SCEManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCriticality, setSelectedCriticality] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  // Sample SCE data
  const sceData = [
    {
      id: "SCE-001",
      equipmentId: "PSV-101",
      name: "Pressure Safety Valve",
      description: "Primary pressure relief for reactor R-101",
      location: "Unit 1 - Reactor Area",
      criticality: "High",
      status: "Active",
      lastInspection: "2024-01-15",
      nextInspection: "2024-07-15",
      barrierGroup: "Pressure Relief",
      hharRegister: "HHAR-001",
      integrityStatus: "Demonstrated",
      failureModes: 3,
      consequences: 2,
    },
    {
      id: "SCE-002",
      equipmentId: "ESD-205",
      name: "Emergency Shutdown Valve",
      description: "Main feed isolation valve",
      location: "Unit 2 - Feed System",
      criticality: "Critical",
      status: "Impaired",
      lastInspection: "2024-02-01",
      nextInspection: "2024-08-01",
      barrierGroup: "Emergency Shutdown",
      hharRegister: "HHAR-003",
      integrityStatus: "Not Demonstrated",
      failureModes: 4,
      consequences: 3,
    },
    {
      id: "SCE-003",
      equipmentId: "FGD-301",
      name: "Fire & Gas Detector",
      description: "Hydrocarbon detection system",
      location: "Unit 3 - Process Area",
      criticality: "High",
      status: "Active",
      lastInspection: "2024-01-20",
      nextInspection: "2024-04-20",
      barrierGroup: "Fire & Gas Detection",
      hharRegister: "HHAR-002",
      integrityStatus: "Demonstrated",
      failureModes: 2,
      consequences: 2,
    },
  ]

  const getCriticalityColor = (criticality: string) => {
    switch (criticality) {
      case "Critical":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "High":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "Medium":
        return "text-chart-3 bg-chart-3/10 border-chart-3/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "Impaired":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "Maintenance":
        return "text-secondary bg-secondary/10 border-secondary/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const getIntegrityColor = (status: string) => {
    switch (status) {
      case "Demonstrated":
        return "text-chart-1 bg-chart-1/10 border-chart-1/20"
      case "Not Demonstrated":
        return "text-destructive bg-destructive/10 border-destructive/20"
      case "Under Review":
        return "text-secondary bg-secondary/10 border-secondary/20"
      default:
        return "text-muted-foreground bg-muted/10 border-muted/20"
    }
  }

  const filteredData = sceData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.equipmentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCriticality = selectedCriticality === "all" || item.criticality === selectedCriticality
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus
    return matchesSearch && matchesCriticality && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-balance">Safety Critical Equipment Management</h1>
          <p className="text-muted-foreground">Manage and monitor safety critical equipment and components</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add SCE
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add Safety Critical Equipment</DialogTitle>
                <DialogDescription>Create a new safety critical equipment record</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="equipmentId">Equipment ID</Label>
                  <Input id="equipmentId" placeholder="e.g., PSV-101" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Equipment name" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Equipment description and function" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Unit and area" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="criticality">Criticality</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select criticality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="barrierGroup">Barrier Group</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select barrier group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pressure-relief">Pressure Relief</SelectItem>
                      <SelectItem value="emergency-shutdown">Emergency Shutdown</SelectItem>
                      <SelectItem value="fire-gas-detection">Fire & Gas Detection</SelectItem>
                      <SelectItem value="process-containment">Process Containment</SelectItem>
                      <SelectItem value="ignition-control">Ignition Control</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hharRegister">HHAR Register</Label>
                  <Input id="hharRegister" placeholder="e.g., HHAR-001" />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>Create SCE</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search SCE..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="criticality">Criticality</Label>
              <Select value={selectedCriticality} onValueChange={setSelectedCriticality}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Criticalities</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Impaired">Impaired</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button variant="outline" className="w-full bg-transparent">
                <Filter className="w-4 h-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SCE Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Safety Critical Equipment ({filteredData.length})
          </CardTitle>
          <CardDescription>Complete list of safety critical equipment and their current status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipment ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Criticality</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Integrity Status</TableHead>
                  <TableHead>Next Inspection</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((sce) => (
                  <TableRow key={sce.id}>
                    <TableCell className="font-medium">{sce.equipmentId}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{sce.name}</div>
                        <div className="text-sm text-muted-foreground">{sce.description}</div>
                      </div>
                    </TableCell>
                    <TableCell>{sce.location}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getCriticalityColor(sce.criticality)}>
                        {sce.criticality}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(sce.status)}>
                        {sce.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getIntegrityColor(sce.integrityStatus)}>
                        {sce.integrityStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>{sce.nextInspection}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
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
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
