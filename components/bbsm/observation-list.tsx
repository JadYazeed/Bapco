"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Eye,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Edit,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Clock,
  MapPin,
  User,
  Calendar,
} from "lucide-react"
import { ObservationForm } from "./observation-form"

interface ObservationListProps {
  observations?: any[]
  setObservations?: (observations: any[]) => void
  onUpdateObservation?: (observation: any) => void
  reloadKey?: number
}

export function ObservationList({
  observations: propObservations,
  setObservations: propSetObservations,
  onUpdateObservation,
  reloadKey,
}: ObservationListProps = {}) {
  const router = useRouter()
  const [observations, setObservations] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterPriority, setFilterPriority] = useState("all")
  const [selectedObservation, setSelectedObservation] = useState<any>(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showNewDialog, setShowNewDialog] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const itemsPerPage = 50

  useEffect(() => {
    loadObservations()
  }, [currentPage, reloadKey])

  const loadObservations = async () => {
    setIsLoading(true)

    try {
      const res = await fetch(`/api/bbsm/observations?page=${currentPage}&pageSize=${itemsPerPage}`)
      if (!res.ok) {
        console.error("[v0] Error loading observations:", await res.text())
        return
      }

      const json = await res.json()
      setTotalCount(json.totalCount || 0)
      setObservations(json.data || [])
    } catch (error) {
      console.error("[v0] Error in loadObservations:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return <Clock className="w-4 h-4 text-secondary" />
      case "in-progress":
        return <Eye className="w-4 h-4 text-chart-1" />
      case "closed":
        return <CheckCircle className="w-4 h-4 text-chart-1" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Safe":
        return <CheckCircle className="w-4 h-4 text-chart-1" />
      case "At-Risk":
        return <AlertTriangle className="w-4 h-4 text-destructive" />
      default:
        return <Eye className="w-4 h-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "destructive"
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "secondary"
      case "in-progress":
        return "default"
      case "closed":
        return "outline"
      default:
        return "outline"
    }
  }

  const filteredObservations = observations.filter((obs) => {
    const matchesSearch =
      obs.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obs.observationNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obs.id?.toString().includes(searchTerm.toLowerCase())

    const matchesType = filterType === "all" || obs.type?.toLowerCase() === filterType.toLowerCase()
    const matchesStatus = filterStatus === "all" || obs.status === filterStatus
    const matchesPriority = filterPriority === "all" || obs.severity === filterPriority

    return matchesSearch && matchesType && matchesStatus && matchesPriority
  })

  const handleViewDetails = (observation: any) => {
    router.push(`/bbsm/observations/${observation.id}`)
  }

  const handleEdit = (observation: any) => {
    router.push(`/bbsm/observations/${observation.id}/edit`)
  }

  const handleDelete = (observation: any) => {
    setSelectedObservation(observation)
    setShowDeleteDialog(true)
  }

  const confirmDelete = async () => {
    if (!selectedObservation) return

    console.log("[v0] Starting delete for observation:", selectedObservation.id)
    setIsDeleting(true)

    try {
      const res = await fetch(`/api/bbsm/observations/${selectedObservation.id}`, { method: "DELETE" })
      if (!res.ok) {
        console.error("[v0] Error deleting observation:", await res.text())
        alert("Failed to delete observation. Please try again.")
        return
      }

      console.log("[v0] Delete operation completed successfully")

      await loadObservations()

      console.log("[v0] Observations reloaded")
    } catch (error) {
      console.error("[v0] Error deleting observation:", error)
      alert("Failed to delete observation. Please try again.")
      return
    } finally {
      console.log("[v0] Cleaning up delete operation")
      setIsDeleting(false)
      setShowDeleteDialog(false)
      setSelectedObservation(null)
    }
  }

  const handleObservationSubmit = async (observationData: any) => {
    console.log("[v0] Observation submitted, reloading list")
    await loadObservations()
    setShowNewDialog(false)
  }

  const totalPages = Math.ceil(totalCount / itemsPerPage)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search observations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="safe">Safe Behavior</SelectItem>
                <SelectItem value="at-risk">At-Risk Behavior</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger>
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-chart-1" />
              <div>
                <p className="text-2xl font-bold">{totalCount}</p>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">{observations.filter((o) => o.status === "open").length}</p>
                <p className="text-sm text-muted-foreground">Open</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <div>
                <p className="text-2xl font-bold">{observations.filter((o) => o.type === "At-Risk").length}</p>
                <p className="text-sm text-muted-foreground">At-Risk</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-chart-1" />
              <div>
                <p className="text-2xl font-bold">{observations.filter((o) => o.status === "closed").length}</p>
                <p className="text-sm text-muted-foreground">Closed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Observations</CardTitle>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading observations...</div>
          ) : filteredObservations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No observations found</div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredObservations.map((observation) => (
                    <TableRow key={observation.id}>
                      <TableCell className="font-medium">{observation.observationNumber ?? `OBS-${observation.id}`}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTypeIcon(observation.type)}
                          <span className={observation.type === "At-Risk" ? "text-destructive" : "text-chart-1"}>
                            {observation.type}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{observation.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <MapPin className="w-3 h-3 text-muted-foreground" />
                          {observation.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="w-3 h-3 text-muted-foreground" />
                          {new Date(observation.observationDate ?? observation.observation_date).toLocaleDateString(
                            "en-US",
                            {
                            month: "short",
                            day: "2-digit",
                            year: "numeric",
                            },
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPriorityColor(observation.severity)}>
                          {observation.severity?.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(observation.status)}
                          <Badge variant={getStatusColor(observation.status)}>
                            {observation.status?.replace("-", " ").toUpperCase()}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewDetails(observation)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(observation)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(observation)}>
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-4">
                  <p className="text-sm text-muted-foreground">
                    Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, totalCount)}{" "}
                    of {totalCount} observations
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const page = i + 1
                        return (
                          <Button
                            key={page}
                            variant={currentPage === page ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </Button>
                        )
                      })}
                      {totalPages > 5 && <span className="px-2">...</span>}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {showNewDialog && <ObservationForm onClose={() => setShowNewDialog(false)} onSubmit={handleObservationSubmit} />}

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Observation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete observation OBS-{selectedObservation?.id}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedObservation(null)} disabled={isDeleting}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
