"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Eye, Edit, Calendar, MapPin } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export function PermitsList() {
  const [permits, setPermits] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  useEffect(() => {
    fetchPermits()
  }, [statusFilter, typeFilter])

  const fetchPermits = async () => {
    try {
      setLoading(true)
      const supabase = createClient()

      let query = supabase.from("eptw_permits").select("*").order("created_at", { ascending: false })

      if (statusFilter !== "all") {
        query = query.eq("status", statusFilter)
      }

      if (typeFilter !== "all") {
        query = query.eq("permit_type", typeFilter)
      }

      const { data, error } = await query

      if (error) throw error
      setPermits(data || [])
    } catch (error) {
      console.error("[v0] Error fetching permits:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredPermits = permits.filter((permit) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      permit.permit_number.toLowerCase().includes(searchLower) ||
      permit.work_title.toLowerCase().includes(searchLower) ||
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
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Safe Work Permits</h2>
          <p className="text-muted-foreground">Manage and track all work permits</p>
        </div>
        <Button>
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
                      <TableCell className="font-medium">{permit.permit_number}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{permit.permit_type}</Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{permit.work_title}</TableCell>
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
                        <Badge variant={getRiskBadgeColor(permit.risk_level)}>{permit.risk_level || "N/A"}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="w-3 h-3" />
                          {new Date(permit.planned_start_date).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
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
