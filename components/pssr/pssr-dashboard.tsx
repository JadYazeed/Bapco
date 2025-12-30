"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Settings, CheckCircle, Calendar, User, FileText } from "lucide-react"
import { PSSRForm } from "./pssr-form"

export function PSSRDashboard() {
  const router = useRouter()
  const [showNewPSSRModal, setShowNewPSSRModal] = useState(false)
  const [viewingPSSR, setViewingPSSR] = useState<any>(null)
  const [showActiveReviewsModal, setShowActiveReviewsModal] = useState(false)
  const [showPendingPermitsModal, setShowPendingPermitsModal] = useState(false)

  const kpiCards = [
    {
      title: "Active Reviews",
      value: "18",
      change: "+3",
      trend: "up",
      color: "text-blue-600",
      onClick: () => setShowActiveReviewsModal(true),
    },
    {
      title: "Pending Permits",
      value: "7",
      change: "-2",
      trend: "down",
      color: "text-orange-600",
      onClick: () => setShowPendingPermitsModal(true),
    },
    {
      title: "Completion Rate",
      value: "94.2%",
      change: "+2.1%",
      trend: "up",
      color: "text-green-600",
    },
    {
      title: "Overdue Reviews",
      value: "3",
      change: "-1",
      trend: "down",
      color: "text-red-600",
    },
  ]

  const recentReviews = [
    {
      id: "PSSR-2024-001",
      equipment: "Reactor Unit R-301",
      project: "Process Upgrade Phase 2",
      status: "in_progress",
      assignee: "John Smith",
      dueDate: "2024-01-20",
      completion: 75,
      details: {
        location: "Building A, Floor 3",
        department: "Process Engineering",
        startDate: "2024-01-10",
        equipmentType: "Pressure Vessel",
        manufacturer: "ABC Industries",
        model: "RV-301-2024",
        serialNumber: "SN-45678-2024",
        operatingPressure: "150 PSI",
        operatingTemperature: "250°C",
        safetySystemsChecklist: [
          { item: "Pressure Relief Valves", status: "completed", inspector: "Mike Wilson", date: "2024-01-12" },
          { item: "Emergency Shutdown System", status: "completed", inspector: "Sarah Chen", date: "2024-01-13" },
          { item: "Fire Detection System", status: "completed", inspector: "John Smith", date: "2024-01-14" },
          { item: "Gas Detection System", status: "in_progress", inspector: "Mike Wilson", date: null },
          { item: "Ventilation System", status: "pending", inspector: null, date: null },
        ],
        documentation: [
          { name: "P&ID Drawings", status: "approved", uploadDate: "2024-01-11" },
          { name: "Operating Procedures", status: "approved", uploadDate: "2024-01-12" },
          { name: "Maintenance Procedures", status: "approved", uploadDate: "2024-01-13" },
          { name: "Emergency Response Plan", status: "pending", uploadDate: null },
          { name: "Training Records", status: "in_review", uploadDate: "2024-01-14" },
        ],
        approvals: [
          {
            role: "Process Engineer",
            name: "Dr. James Wilson",
            status: "approved",
            date: "2024-01-15",
            signature: "JW",
          },
          { role: "Safety Manager", name: "Sarah Chen", status: "approved", date: "2024-01-16", signature: "SC" },
          { role: "Operations Manager", name: "Mike Rodriguez", status: "pending", date: null, signature: null },
          { role: "Plant Manager", name: "Lisa Anderson", status: "pending", date: null, signature: null },
        ],
        comments: [
          {
            author: "John Smith",
            date: "2024-01-15",
            text: "Initial inspection completed. Minor issues identified and resolved.",
          },
          {
            author: "Sarah Chen",
            date: "2024-01-16",
            text: "Safety systems verification in progress. Gas detection system requires calibration.",
          },
        ],
      },
    },
    {
      id: "PSSR-2024-002",
      equipment: "Distillation Column C-205",
      project: "Maintenance Shutdown",
      status: "pending_approval",
      assignee: "Sarah Johnson",
      dueDate: "2024-01-18",
      completion: 100,
      details: {
        location: "Building B, Floor 2",
        department: "Separation Unit",
        startDate: "2024-01-08",
        equipmentType: "Distillation Column",
        manufacturer: "XYZ Engineering",
        model: "DC-205-2023",
        serialNumber: "SN-12345-2023",
        operatingPressure: "75 PSI",
        operatingTemperature: "180°C",
        safetySystemsChecklist: [
          { item: "Pressure Relief Valves", status: "completed", inspector: "Sarah Johnson", date: "2024-01-10" },
          { item: "Emergency Shutdown System", status: "completed", inspector: "Mike Wilson", date: "2024-01-11" },
          { item: "Fire Detection System", status: "completed", inspector: "Sarah Johnson", date: "2024-01-12" },
          { item: "Level Control System", status: "completed", inspector: "John Smith", date: "2024-01-13" },
          { item: "Temperature Monitoring", status: "completed", inspector: "Sarah Johnson", date: "2024-01-14" },
        ],
        documentation: [
          { name: "P&ID Drawings", status: "approved", uploadDate: "2024-01-09" },
          { name: "Operating Procedures", status: "approved", uploadDate: "2024-01-10" },
          { name: "Maintenance Procedures", status: "approved", uploadDate: "2024-01-11" },
          { name: "Emergency Response Plan", status: "approved", uploadDate: "2024-01-12" },
          { name: "Training Records", status: "approved", uploadDate: "2024-01-13" },
        ],
        approvals: [
          {
            role: "Process Engineer",
            name: "Dr. James Wilson",
            status: "approved",
            date: "2024-01-14",
            signature: "JW",
          },
          { role: "Safety Manager", name: "Sarah Chen", status: "approved", date: "2024-01-15", signature: "SC" },
          {
            role: "Operations Manager",
            name: "Mike Rodriguez",
            status: "approved",
            date: "2024-01-16",
            signature: "MR",
          },
          { role: "Plant Manager", name: "Lisa Anderson", status: "pending", date: null, signature: null },
        ],
        comments: [
          { author: "Sarah Johnson", date: "2024-01-14", text: "All safety systems verified and operational." },
          {
            author: "Mike Rodriguez",
            date: "2024-01-16",
            text: "Ready for final approval. All documentation complete.",
          },
        ],
      },
    },
    {
      id: "PSSR-2024-003",
      equipment: "Heat Exchanger HX-401",
      project: "Safety System Upgrade",
      status: "draft",
      assignee: "Mike Wilson",
      dueDate: "2024-01-25",
      completion: 45,
      details: {
        location: "Building C, Floor 1",
        department: "Utilities",
        startDate: "2024-01-12",
        equipmentType: "Shell & Tube Heat Exchanger",
        manufacturer: "Heat Transfer Inc.",
        model: "HX-401-2024",
        serialNumber: "SN-98765-2024",
        operatingPressure: "200 PSI",
        operatingTemperature: "300°C",
        safetySystemsChecklist: [
          { item: "Pressure Relief Valves", status: "completed", inspector: "Mike Wilson", date: "2024-01-14" },
          { item: "Emergency Shutdown System", status: "completed", inspector: "John Smith", date: "2024-01-15" },
          { item: "Temperature Monitoring", status: "in_progress", inspector: "Mike Wilson", date: null },
          { item: "Leak Detection System", status: "pending", inspector: null, date: null },
          { item: "Isolation Valves", status: "pending", inspector: null, date: null },
        ],
        documentation: [
          { name: "P&ID Drawings", status: "approved", uploadDate: "2024-01-13" },
          { name: "Operating Procedures", status: "in_review", uploadDate: "2024-01-14" },
          { name: "Maintenance Procedures", status: "pending", uploadDate: null },
          { name: "Emergency Response Plan", status: "pending", uploadDate: null },
          { name: "Training Records", status: "pending", uploadDate: null },
        ],
        approvals: [
          { role: "Process Engineer", name: "Dr. James Wilson", status: "pending", date: null, signature: null },
          { role: "Safety Manager", name: "Sarah Chen", status: "pending", date: null, signature: null },
          { role: "Operations Manager", name: "Mike Rodriguez", status: "pending", date: null, signature: null },
          { role: "Plant Manager", name: "Lisa Anderson", status: "pending", date: null, signature: null },
        ],
        comments: [
          {
            author: "Mike Wilson",
            date: "2024-01-15",
            text: "Initial setup in progress. Temperature monitoring system installation scheduled for next week.",
          },
        ],
      },
    },
  ]

  const checklistData = [
    {
      id: "CHK-001",
      name: "Process Equipment Checklist",
      category: "Equipment",
      items: 45,
      completed: 38,
      lastUsed: "2024-01-15",
      status: "active",
    },
    {
      id: "CHK-002",
      name: "Safety Systems Verification",
      category: "Safety",
      items: 32,
      completed: 32,
      lastUsed: "2024-01-12",
      status: "active",
    },
    {
      id: "CHK-003",
      name: "Environmental Controls Check",
      category: "Environmental",
      items: 28,
      completed: 25,
      lastUsed: "2024-01-10",
      status: "draft",
    },
  ]

  const approvalsData = [
    {
      id: "APP-2024-001",
      equipment: "Reactor Unit R-301",
      reviewer: "Dr. James Wilson",
      role: "Process Engineer",
      status: "approved",
      approvedDate: "2024-01-16",
      comments: "All safety requirements met",
    },
    {
      id: "APP-2024-002",
      equipment: "Distillation Column C-205",
      reviewer: "Sarah Chen",
      role: "Safety Manager",
      status: "pending",
      approvedDate: null,
      comments: "Awaiting final documentation",
    },
    {
      id: "APP-2024-003",
      equipment: "Heat Exchanger HX-401",
      reviewer: "Mike Rodriguez",
      role: "Operations Manager",
      status: "rejected",
      approvedDate: "2024-01-14",
      comments: "Requires additional safety measures",
    },
  ]

  const pendingPermitsData = [
    {
      id: "PERMIT-2024-001",
      equipment: "Reactor Unit R-301",
      permitType: "Hot Work Permit",
      requestedBy: "John Smith",
      requestDate: "2024-01-15",
      status: "pending_review",
      priority: "high",
      location: "Building A, Floor 3",
    },
    {
      id: "PERMIT-2024-002",
      equipment: "Distillation Column C-205",
      permitType: "Confined Space Entry",
      requestedBy: "Sarah Johnson",
      requestDate: "2024-01-16",
      status: "pending_approval",
      priority: "medium",
      location: "Building B, Floor 2",
    },
    {
      id: "PERMIT-2024-003",
      equipment: "Heat Exchanger HX-401",
      permitType: "Electrical Work Permit",
      requestedBy: "Mike Wilson",
      requestDate: "2024-01-17",
      status: "pending_review",
      priority: "high",
      location: "Building C, Floor 1",
    },
    {
      id: "PERMIT-2024-004",
      equipment: "Pump P-102",
      permitType: "Excavation Permit",
      requestedBy: "Lisa Anderson",
      requestDate: "2024-01-17",
      status: "pending_safety_review",
      priority: "low",
      location: "Building A, Ground Floor",
    },
    {
      id: "PERMIT-2024-005",
      equipment: "Tank T-501",
      permitType: "Hot Work Permit",
      requestedBy: "David Chen",
      requestDate: "2024-01-18",
      status: "pending_approval",
      priority: "high",
      location: "Building D, Floor 2",
    },
    {
      id: "PERMIT-2024-006",
      equipment: "Compressor K-201",
      permitType: "Lock Out Tag Out",
      requestedBy: "Emily Rodriguez",
      requestDate: "2024-01-18",
      status: "pending_review",
      priority: "medium",
      location: "Building B, Floor 3",
    },
    {
      id: "PERMIT-2024-007",
      equipment: "Valve V-305",
      permitType: "Confined Space Entry",
      requestedBy: "Robert Taylor",
      requestDate: "2024-01-19",
      status: "pending_safety_review",
      priority: "high",
      location: "Building C, Floor 2",
    },
  ]

  const handleSaveNewPSSR = (data: any) => {
    console.log("New PSSR saved:", data)
    // Here you would typically save to your backend
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-end items-center gap-2 mt-12">
        <Button className="gap-2" onClick={() => router.push("/pssr/new")}>
          ⚙️ New PSSR
        </Button>
        <Button variant="outline" className="gap-2 bg-transparent" onClick={() => router.push("/pssr/templates")}>
          📄 Templates
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {kpiCards.map((kpi, index) => (
          <Card
            key={index}
            className={`hover:shadow-md transition-shadow ${kpi.onClick ? "cursor-pointer hover:scale-[1.02]" : ""}`}
            onClick={kpi.onClick}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              <Settings className={`w-5 h-5 ${kpi.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <CheckCircle className={`w-3 h-3 ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`} />
                <span className={kpi.trend === "up" ? "text-green-600" : "text-red-600"}>{kpi.change}</span>
                <span>this month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs defaultValue="reviews" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reviews">Safety Reviews</TabsTrigger>
          <TabsTrigger value="approvals">Approvals</TabsTrigger>
        </TabsList>

        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">⚙️ Active PSSR Reviews</CardTitle>
              <CardDescription>Monitor ongoing pre-startup safety reviews</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentReviews.map((review) => (
                <div
                  key={review.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{review.equipment}</h4>
                      <Badge
                        variant={
                          review.status === "pending_approval"
                            ? "secondary"
                            : review.status === "in_progress"
                              ? "default"
                              : "outline"
                        }
                      >
                        {review.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Project: {review.project} • Assignee: {review.assignee}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-600 transition-all"
                            style={{ width: `${review.completion}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{review.completion}%</span>
                      </div>
                      <span className="text-xs text-muted-foreground">Due: {review.dueDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setViewingPSSR(review)}>
                      👁️ View
                    </Button>
                    <Button variant="ghost" size="sm">
                      ✏️ Edit
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approvals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">👥 Approval Workflow</CardTitle>
              <CardDescription>Manage sign-offs and escalations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {approvalsData.map((approval) => (
                <div
                  key={approval.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{approval.equipment}</h4>
                      <Badge
                        variant={
                          approval.status === "approved"
                            ? "default"
                            : approval.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {approval.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Reviewer: {approval.reviewer} ({approval.role})
                      {approval.approvedDate && ` • Date: ${approval.approvedDate}`}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Comments: {approval.comments}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      👁️ View
                    </Button>
                    {approval.status === "pending" && (
                      <Button variant="ghost" size="sm">
                        ✅ Approve
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* New PSSR Modal */}
      <Dialog open={showNewPSSRModal} onOpenChange={setShowNewPSSRModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New PSSR Review</DialogTitle>
          </DialogHeader>
          <PSSRForm onClose={() => setShowNewPSSRModal(false)} onSave={handleSaveNewPSSR} />
        </DialogContent>
      </Dialog>

      {/* View PSSR Details Modal */}
      <Dialog open={!!viewingPSSR} onOpenChange={() => setViewingPSSR(null)}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>PSSR Review Details - {viewingPSSR?.id}</DialogTitle>
          </DialogHeader>
          {viewingPSSR && (
            <div className="space-y-6">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid lg:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Equipment Name</label>
                      <p className="text-base font-medium">{viewingPSSR.equipment}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">PSSR ID</label>
                      <p className="text-base font-medium">{viewingPSSR.id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Project</label>
                      <p className="text-base">{viewingPSSR.project}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Status</label>
                      <div className="mt-1">
                        <Badge
                          variant={
                            viewingPSSR.status === "pending_approval"
                              ? "secondary"
                              : viewingPSSR.status === "in_progress"
                                ? "default"
                                : "outline"
                          }
                        >
                          {viewingPSSR.status.replace("_", " ")}
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Location</label>
                      <p className="text-base">{viewingPSSR.details.location}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Department</label>
                      <p className="text-base">{viewingPSSR.details.department}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Assignee</label>
                      <p className="text-base flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {viewingPSSR.assignee}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Due Date</label>
                      <p className="text-base flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {viewingPSSR.dueDate}
                      </p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Overall Progress</label>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 transition-all"
                          style={{ width: `${viewingPSSR.completion}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{viewingPSSR.completion}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Equipment Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Equipment Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid lg:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Equipment Type</label>
                      <p className="text-base">{viewingPSSR.details.equipmentType}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Manufacturer</label>
                      <p className="text-base">{viewingPSSR.details.manufacturer}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Model</label>
                      <p className="text-base">{viewingPSSR.details.model}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Serial Number</label>
                      <p className="text-base">{viewingPSSR.details.serialNumber}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Operating Pressure</label>
                      <p className="text-base">{viewingPSSR.details.operatingPressure}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Operating Temperature</label>
                      <p className="text-base">{viewingPSSR.details.operatingTemperature}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Safety Systems Checklist */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Safety Systems Checklist</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {viewingPSSR.details.safetySystemsChecklist.map((item: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{item.item}</p>
                          {item.inspector && (
                            <p className="text-sm text-muted-foreground">
                              Inspector: {item.inspector} {item.date && `• ${item.date}`}
                            </p>
                          )}
                        </div>
                        <Badge
                          variant={
                            item.status === "completed"
                              ? "default"
                              : item.status === "in_progress"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {item.status.replace("_", " ")}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Required Documentation */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Required Documentation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {viewingPSSR.details.documentation.map((doc: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3 flex-1">
                          <FileText className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            {doc.uploadDate && (
                              <p className="text-sm text-muted-foreground">Uploaded: {doc.uploadDate}</p>
                            )}
                          </div>
                        </div>
                        <Badge
                          variant={
                            doc.status === "approved" ? "default" : doc.status === "in_review" ? "secondary" : "outline"
                          }
                        >
                          {doc.status.replace("_", " ")}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Approval Workflow */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Approval Workflow</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {viewingPSSR.details.approvals.map((approval: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{approval.role}</p>
                          <p className="text-sm text-muted-foreground">
                            {approval.name}
                            {approval.date && ` • ${approval.date}`}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          {approval.signature && (
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                              <span className="text-sm font-bold text-blue-600">{approval.signature}</span>
                            </div>
                          )}
                          <Badge
                            variant={
                              approval.status === "approved"
                                ? "default"
                                : approval.status === "rejected"
                                  ? "destructive"
                                  : "outline"
                            }
                          >
                            {approval.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Comments & Notes */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Comments & Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {viewingPSSR.details.comments.map((comment: any, index: number) => (
                      <div key={index} className="p-4 border rounded-lg bg-muted/30">
                        <div className="flex items-center gap-2 mb-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{comment.author}</span>
                          <span className="text-sm text-muted-foreground">• {comment.date}</span>
                        </div>
                        <p className="text-sm">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setViewingPSSR(null)}>
                  Close
                </Button>
                <Button variant="outline">✏️ Edit</Button>
                <Button>📄 Export PDF</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Active Reviews Drill-down Modal */}
      <Dialog open={showActiveReviewsModal} onOpenChange={setShowActiveReviewsModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Active PSSR Reviews</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">18</div>
                  <p className="text-sm text-muted-foreground">Total Active</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">6</div>
                  <p className="text-sm text-muted-foreground">Pending Approval</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>All Active Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentReviews.map((review) => (
                    <div
                      key={review.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{review.equipment}</h4>
                          <Badge
                            variant={
                              review.status === "pending_approval"
                                ? "secondary"
                                : review.status === "in_progress"
                                  ? "default"
                                  : "outline"
                            }
                          >
                            {review.status.replace("_", " ")}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Project: {review.project} • Assignee: {review.assignee}
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-600 transition-all"
                                style={{ width: `${review.completion}%` }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground">{review.completion}%</span>
                          </div>
                          <span className="text-xs text-muted-foreground">Due: {review.dueDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setShowActiveReviewsModal(false)
                            setViewingPSSR(review)
                          }}
                        >
                          👁️ View
                        </Button>
                        <Button variant="ghost" size="sm">
                          ✏️ Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button variant="outline" onClick={() => setShowActiveReviewsModal(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Pending Permits Drill-down Modal */}
      <Dialog open={showPendingPermitsModal} onOpenChange={setShowPendingPermitsModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Pending Permits</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">7</div>
                  <p className="text-sm text-muted-foreground">Total Pending</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-sm text-muted-foreground">High Priority</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-sm text-muted-foreground">Pending Review</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">2</div>
                  <p className="text-sm text-muted-foreground">Safety Review</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>All Pending Permits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pendingPermitsData.map((permit) => (
                    <div
                      key={permit.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{permit.equipment}</h4>
                          <Badge variant="outline">{permit.permitType}</Badge>
                          <Badge
                            variant={
                              permit.priority === "high"
                                ? "destructive"
                                : permit.priority === "medium"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {permit.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Requested by: {permit.requestedBy} • {permit.requestDate}
                        </p>
                        <p className="text-sm text-muted-foreground">Location: {permit.location}</p>
                        <div className="mt-2">
                          <Badge
                            variant={
                              permit.status === "pending_approval"
                                ? "secondary"
                                : permit.status === "pending_review"
                                  ? "default"
                                  : "outline"
                            }
                          >
                            {permit.status.replace("_", " ")}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          👁️ View
                        </Button>
                        <Button variant="ghost" size="sm">
                          ✅ Approve
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button variant="outline" onClick={() => setShowPendingPermitsModal(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
