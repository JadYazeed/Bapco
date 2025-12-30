"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { SDSForm } from "./sds-form"

export function PSDSDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showSDSForm, setShowSDSForm] = useState(false)

  const kpiCards = [
    {
      title: "Total SDS Documents",
      value: "2,847",
      change: "+23",
      trend: "up",
      color: "text-blue-600",
    },
    {
      title: "Pending Reviews",
      value: "47",
      change: "-12",
      trend: "down",
      color: "text-orange-600",
    },
    {
      title: "Compliance Rate",
      value: "98.5%",
      change: "+1.2%",
      trend: "up",
      color: "text-green-600",
    },
    {
      title: "Multi-language",
      value: "12",
      change: "+2",
      trend: "up",
      color: "text-purple-600",
    },
  ]

  const recentSDS = [
    {
      id: "SDS-2024-001",
      product: "Industrial Solvent XR-450",
      version: "v3.2",
      status: "approved",
      lastUpdated: "2024-01-15",
      compliance: "GHS, REACH",
    },
    {
      id: "SDS-2024-002",
      product: "Cleaning Agent Pro-Clean",
      version: "v2.1",
      status: "pending_review",
      lastUpdated: "2024-01-14",
      compliance: "OSHA, GHS",
    },
    {
      id: "SDS-2024-003",
      product: "Lubricant Heavy Duty",
      version: "v1.8",
      status: "draft",
      lastUpdated: "2024-01-13",
      compliance: "GHS",
    },
  ]

  const reviewsData = [
    {
      id: "REV-2024-001",
      product: "Industrial Solvent XR-450",
      reviewer: "Dr. Sarah Chen",
      status: "in_review",
      dueDate: "2024-01-25",
      priority: "high",
      changes: "Updated hazard classification",
    },
    {
      id: "REV-2024-002",
      product: "Cleaning Agent Pro-Clean",
      reviewer: "Mike Johnson",
      status: "approved",
      dueDate: "2024-01-20",
      priority: "medium",
      changes: "Language translation updates",
    },
    {
      id: "REV-2024-003",
      product: "Lubricant Heavy Duty",
      reviewer: "Lisa Wang",
      status: "pending",
      dueDate: "2024-01-30",
      priority: "low",
      changes: "Regulatory compliance check",
    },
  ]

  const complianceData = [
    {
      regulation: "GHS (Globally Harmonized System)",
      status: "compliant",
      documents: 2847,
      lastAudit: "2024-01-10",
      nextReview: "2024-04-10",
    },
    {
      regulation: "REACH (EU Chemical Regulation)",
      status: "compliant",
      documents: 1245,
      lastAudit: "2024-01-05",
      nextReview: "2024-07-05",
    },
    {
      regulation: "OSHA Hazard Communication",
      status: "minor_issues",
      documents: 2156,
      lastAudit: "2023-12-15",
      nextReview: "2024-03-15",
    },
    {
      regulation: "WHMIS (Canada)",
      status: "compliant",
      documents: 892,
      lastAudit: "2024-01-08",
      nextReview: "2024-06-08",
    },
  ]

  const handleSaveNewSDS = (sdsData: any) => {
    console.log("[v0] New SDS created:", sdsData)
    // Here you would typically save to database
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end items-center gap-2">
        <Button className="gap-2">📤 Upload SDS</Button>
        <Button variant="outline" className="gap-2 bg-transparent" onClick={() => setShowSDSForm(true)}>
          📄 New SDS
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {kpiCards.map((kpi, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className={kpi.trend === "up" ? "text-green-600" : "text-red-600"}>{kpi.change}</span>
                <span>this month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs defaultValue="management" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="management">SDS Management</TabsTrigger>
          <TabsTrigger value="reviews">Reviews & Updates</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="management" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">📄 SDS Repository</CardTitle>
              <CardDescription>Search and manage safety data sheets</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    placeholder="Search by product name, SDS ID, or chemical..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">Filter</Button>
              </div>

              <div className="space-y-3">
                {recentSDS.map((sds) => (
                  <div
                    key={sds.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{sds.product}</h4>
                        <Badge variant="outline">{sds.version}</Badge>
                        <Badge
                          variant={
                            sds.status === "approved"
                              ? "default"
                              : sds.status === "pending_review"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {sds.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        ID: {sds.id} • Updated: {sds.lastUpdated} • Compliance: {sds.compliance}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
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
        </TabsContent>

        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">👁️ Review Workflow</CardTitle>
              <CardDescription>Manage SDS reviews and approval process</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {reviewsData.map((review) => (
                <div
                  key={review.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{review.product}</h4>
                      <Badge
                        variant={
                          review.priority === "high"
                            ? "destructive"
                            : review.priority === "medium"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {review.priority}
                      </Badge>
                      <Badge
                        variant={
                          review.status === "approved"
                            ? "default"
                            : review.status === "in_review"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {review.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Reviewer: {review.reviewer} • Due: {review.dueDate} • Changes: {review.changes}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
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

        <TabsContent value="compliance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">🛡️ Regulatory Compliance</CardTitle>
              <CardDescription>Track compliance with GHS, REACH, OSHA standards</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {complianceData.map((compliance, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{compliance.regulation}</h4>
                      <Badge variant={compliance.status === "compliant" ? "default" : "secondary"}>
                        {compliance.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Documents: {compliance.documents} • Last Audit: {compliance.lastAudit} • Next Review:{" "}
                      {compliance.nextReview}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      📊 Details
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {showSDSForm && <SDSForm onClose={() => setShowSDSForm(false)} onSave={handleSaveNewSDS} />}
    </div>
  )
}
