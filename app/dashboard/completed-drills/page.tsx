"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CompletedDrillsPage() {
  const data = {
    title: "Completed Drills Details",
    description: "Emergency response drills completed this quarter",
    data: [
      {
        id: "DRILL-2024-001",
        type: "Fire Evacuation",
        location: "Building A",
        team: "Operations",
        date: "2024-01-15",
        duration: "12 min",
        participants: 145,
        score: 92,
        status: "Passed",
      },
      {
        id: "DRILL-2024-002",
        type: "Chemical Spill",
        location: "Lab 2",
        team: "Laboratory",
        date: "2024-01-12",
        duration: "8 min",
        participants: 23,
        score: 88,
        status: "Passed",
      },
      {
        id: "DRILL-2024-003",
        type: "Medical Emergency",
        location: "Unit 3",
        team: "Production",
        date: "2024-01-10",
        duration: "5 min",
        participants: 67,
        score: 95,
        status: "Passed",
      },
      {
        id: "DRILL-2024-004",
        type: "Fire Evacuation",
        location: "Building B",
        team: "Administration",
        date: "2024-01-08",
        duration: "14 min",
        participants: 132,
        score: 85,
        status: "Passed",
      },
      {
        id: "DRILL-2024-005",
        type: "Lockdown",
        location: "Office Complex",
        team: "Corporate",
        date: "2024-01-05",
        duration: "10 min",
        participants: 198,
        score: 90,
        status: "Passed",
      },
      {
        id: "DRILL-2024-006",
        type: "Gas Leak",
        location: "Unit 1",
        team: "Engineering",
        date: "2024-01-03",
        duration: "7 min",
        participants: 45,
        score: 87,
        status: "Passed",
      },
    ],
    summary: {
      byType: [
        { type: "Fire Evacuation", completed: 8, total: 10, percentage: 80 },
        { type: "Chemical Spill", completed: 6, total: 7, percentage: 86 },
        { type: "Medical Emergency", completed: 5, total: 5, percentage: 100 },
        { type: "Lockdown", completed: 3, total: 4, percentage: 75 },
        { type: "Gas Leak", completed: 2, total: 2, percentage: 100 },
      ],
      avgScore: 89.5,
      avgDuration: "9.3 min",
      totalParticipants: 610,
    },
  }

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
            <h1 className="text-3xl font-bold">{data.title}</h1>
            <p className="text-muted-foreground">{data.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Drill Completion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {data.summary.byType.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{item.type}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs">
                      {item.completed}/{item.total}
                    </span>
                    <Badge variant={item.percentage === 100 ? "default" : "secondary"}>{item.percentage}%</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Avg Score</span>
                <span className="font-medium">{data.summary.avgScore}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Avg Duration</span>
                <span className="font-medium">{data.summary.avgDuration}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Participants</span>
                <span className="font-medium">{data.summary.totalParticipants}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="text-left p-3 font-medium">ID</th>
                  <th className="text-left p-3 font-medium">Type</th>
                  <th className="text-left p-3 font-medium">Location</th>
                  <th className="text-left p-3 font-medium">Team/Department</th>
                  <th className="text-left p-3 font-medium">Date</th>
                  <th className="text-left p-3 font-medium">Duration</th>
                  <th className="text-left p-3 font-medium">Participants</th>
                  <th className="text-left p-3 font-medium">Score</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((row, idx) => (
                  <tr key={idx} className="border-b hover:bg-muted/30">
                    <td className="p-3 font-mono text-xs">{row.id}</td>
                    <td className="p-3">{row.type}</td>
                    <td className="p-3">{row.location}</td>
                    <td className="p-3">{row.team}</td>
                    <td className="p-3">{row.date}</td>
                    <td className="p-3">{row.duration}</td>
                    <td className="p-3">{row.participants}</td>
                    <td className="p-3">
                      <Badge variant={row.score >= 90 ? "default" : "secondary"}>{row.score}%</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
