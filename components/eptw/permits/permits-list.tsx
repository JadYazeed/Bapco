"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Eye, Calendar, MapPin } from "lucide-react"
import { PermitDetailsDialog } from "./permit-details-dialog"

type PermitsListProps = {
  onNewPermit?: () => void
}

export function PermitsList({ onNewPermit }: PermitsListProps) {
  const [permits, setPermits] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [detailsPermitId, setDetailsPermitId] = useState<string | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  useEffect(() => {
    fetchPermits()
  }, [statusFilter, typeFilter])

  const fetchPermits = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      params.set("page", "1")
      params.set("pageSize", "200")
      if (statusFilter !== "all") params.set("status", statusFilter)
      if (typeFilter !== "all") params.set("permitType", typeFilter)

      const res = await fetch(`/api/eptw/permits?${params.toString()}`)
      const payload = await res.json().catch(() => null)
      if (!res.ok || !payload) throw new Error(payload?.message || "Failed to load permits")

      setPermits(Array.isArray(payload.data) ? payload.data : [])
    } catch (error) {
      console.error("[v0] Error fetching permits:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredPermits = permits.filter((permit) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      permit.permitNumber.toLowerCase().includes(searchLower) ||
      permit.workTitle.toLowerCase().includes(searchLower) ||
      permit.location.toLowerCase().includes(searchLower)
    )
  })

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Issued":
      case "In Progress":
        return "default"
      case "Approved":
        return "secondary"
      case "Under Review":
        return "outline"
      case "Closed":
        return "outline"
      case "Cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getRiskBadgeColor = (risk: string) => {
    switch (risk?.toLowerCase()) {
      case "extreme":
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
      case "very low":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <PermitDetailsDialog
        permitId={detailsPermitId}
        open={detailsOpen}
        onOpenChange={(open) => {
          setDetailsOpen(open)
          if (!open) setDetailsPermitId(null)
        }}
      />
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Safe Work Permits</h2>
          <p className="text-muted-foreground">Manage and track all work permits</p>
        </div>
        <Button onClick={onNewPermit}>
          <Plus className="w-4 h-4 mr-2" />
          New Permit
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search permits..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Under Review">Under Review</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Issued">Issued</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Cold Work">Cold Work</SelectItem>
                <SelectItem value="Hot Work">Hot Work</SelectItem>
                <SelectItem value="Confined Space">Confined Space</SelectItem>
                <SelectItem value="Line Break">Line Break</SelectItem>
                <SelectItem value="Extended">Extended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Permits Table */}
      <Card>
        <CardHeader>
          <CardTitle>Permits ({filteredPermits.length})</CardTitle>
          <CardDescription>
            {statusFilter !== "all" && `Filtered by status: ${statusFilter}`}
            {typeFilter !== "all" && ` | Type: ${typeFilter}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading permits...</div>
          ) : filteredPermits.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No permits found</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Permit #</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Work Title</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Risk</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPermits.map((permit) => (
                    <TableRow key={permit.id}>
                      <TableCell className="font-medium">{permit.permitNumber}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{permit.permitType}</Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{permit.workTitle}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <MapPin className="w-3 h-3" />
                          {permit.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeColor(permit.status)}>{permit.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getRiskBadgeColor(permit.riskLevel)}>{permit.riskLevel || "N/A"}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="w-3 h-3" />
                          {new Date(permit.plannedStartDate).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setDetailsPermitId(permit.id)
                              setDetailsOpen(true)
                            }}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
