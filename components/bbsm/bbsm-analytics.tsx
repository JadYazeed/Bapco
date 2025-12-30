"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Users, MapPin } from "lucide-react"
import { Progress } from "@/components/ui/progress"

const observationData = [
  { month: "Jan", safe: 45, atRisk: 12, total: 57 },
  { month: "Feb", safe: 52, atRisk: 8, total: 60 },
  { month: "Mar", safe: 48, atRisk: 15, total: 63 },
  { month: "Apr", safe: 61, atRisk: 9, total: 70 },
  { month: "May", safe: 58, atRisk: 11, total: 69 },
  { month: "Jun", safe: 65, atRisk: 7, total: 72 },
]

const departmentData = [
  { department: "Operations", observations: 145, atRisk: 12, completion: 92 },
  { department: "Maintenance", observations: 98, atRisk: 8, completion: 88 },
  { department: "Laboratory", observations: 67, atRisk: 5, completion: 95 },
  { department: "Engineering", observations: 54, atRisk: 3, completion: 97 },
  { department: "Administration", observations: 23, atRisk: 1, completion: 98 },
]

export function BBSMAnalytics() {
  return (
    <div className="space-y-6 pt-4">
      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="locations">Locations</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Safety Performance Trends
              </CardTitle>
              <CardDescription>Long-term trends in safety behavior observations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {observationData.map((data) => (
                  <div key={data.month} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{data.month}</span>
                      <Badge variant="outline">{data.total} total</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground">Safe: {data.safe}</div>
                        <Progress value={(data.safe / data.total) * 100} className="h-2" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground">At-Risk: {data.atRisk}</div>
                        <Progress value={(data.atRisk / data.total) * 100} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Department Performance
              </CardTitle>
              <CardDescription>Safety observation metrics by department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentData.map((dept) => (
                  <div key={dept.department} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <h4 className="font-medium">{dept.department}</h4>
                        <Badge variant="outline">{dept.observations} observations</Badge>
                        {dept.atRisk > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {dept.atRisk} at-risk
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">{dept.completion}% completion</div>
                    </div>
                    <Progress value={dept.completion} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="locations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location-Based Analysis
              </CardTitle>
              <CardDescription>Safety observations by operational location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { location: "Unit 1 - Crude Distillation", observations: 89, atRisk: 7, risk: "medium" },
                  { location: "Unit 2 - Reforming", observations: 76, atRisk: 3, risk: "low" },
                  { location: "Unit 3 - Hydrotreating", observations: 92, atRisk: 12, risk: "high" },
                  { location: "Tank Farm", observations: 54, atRisk: 4, risk: "medium" },
                  { location: "Utilities", observations: 43, atRisk: 2, risk: "low" },
                  { location: "Laboratory", observations: 67, atRisk: 5, risk: "medium" },
                ].map((loc) => (
                  <Card key={loc.location} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">{loc.location}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Total Observations</span>
                        <span className="font-medium">{loc.observations}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>At-Risk Behaviors</span>
                        <span className="font-medium text-destructive">{loc.atRisk}</span>
                      </div>
                      <Badge
                        variant={loc.risk === "high" ? "destructive" : loc.risk === "medium" ? "secondary" : "outline"}
                        className="w-full justify-center"
                      >
                        {loc.risk.toUpperCase()} RISK
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
