"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Calendar, Filter } from "lucide-react"

export function BBSMReports() {
  return (
    <div className="space-y-6 pt-4">
      {/* Report Templates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Report Templates
          </CardTitle>
          <CardDescription>Pre-configured safety behavior reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: "Monthly Safety Summary",
                description: "Comprehensive monthly overview of all safety observations",
                frequency: "Monthly",
              },
              {
                name: "At-Risk Behavior Analysis",
                description: "Detailed analysis of at-risk behaviors and trends",
                frequency: "Weekly",
              },
              {
                name: "Department Performance",
                description: "Safety performance metrics by department",
                frequency: "Quarterly",
              },
              {
                name: "Location Risk Assessment",
                description: "Risk analysis by operational location",
                frequency: "Monthly",
              },
            ].map((template) => (
              <Card key={template.name} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-sm">{template.name}</CardTitle>
                    <Badge variant="outline">{template.frequency}</Badge>
                  </div>
                  <CardDescription className="text-xs">{template.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
                    <Download className="w-3 h-3" />
                    Generate
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
                    <Calendar className="w-3 h-3" />
                    Schedule
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Custom Report Builder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Custom Report Builder
          </CardTitle>
          <CardDescription>Create custom reports with specific filters and date ranges</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="w-4 h-4 mr-2" />
                  Select dates
                </Button>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Department</label>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  All Departments
                </Button>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Observation Type</label>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  All Types
                </Button>
              </div>
            </div>
            <Button className="w-full gap-2">
              <Download className="w-4 h-4" />
              Generate Custom Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
