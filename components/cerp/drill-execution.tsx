"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, StopCircle, CheckCircle, Clock, Users, MapPin, Target } from "lucide-react"

interface DrillExecutionProps {
  onClose?: () => void
  drillId?: string
}

export function DrillExecution({ onClose, drillId = "DRILL-2024-001" }: DrillExecutionProps) {
  const [drillStatus, setDrillStatus] = useState<"not-started" | "in-progress" | "paused" | "completed">("not-started")
  const [startTime, setStartTime] = useState<Date | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [evaluationData, setEvaluationData] = useState({
    responseTime: "",
    participationRate: "",
    objectivesCompleted: [] as string[],
    observations: "",
    improvements: "",
    overallScore: "",
    strengths: "",
    weaknesses: "",
  })

  const mockDrill = {
    id: drillId,
    name: "Fire Evacuation - Building A",
    type: "Fire Drill",
    scheduledDate: new Date(),
    duration: "45 minutes",
    location: "Building A - Operations",
    coordinator: "John Smith",
    participants: 45,
    objectives: [
      "Test fire alarm system functionality",
      "Evacuate all personnel within 5 minutes",
      "Account for all employees at assembly points",
      "Test emergency communication procedures",
      "Evaluate response team readiness",
    ],
  }

  useEffect(() => {
    if (drillStatus === "in-progress") {
      const timer = setInterval(() => {
        setCurrentTime(new Date())
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [drillStatus])

  const getElapsedTime = () => {
    if (!startTime) return "00:00:00"
    const diff = Math.floor((currentTime.getTime() - startTime.getTime()) / 1000)
    const hours = Math.floor(diff / 3600)
    const minutes = Math.floor((diff % 3600) / 60)
    const seconds = diff % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }

  const handleStart = () => {
    setDrillStatus("in-progress")
    setStartTime(new Date())
  }

  const handlePause = () => {
    setDrillStatus("paused")
  }

  const handleStop = () => {
    setDrillStatus("completed")
  }

  const handleComplete = () => {
    // Save evaluation data
    console.log("[v0] Drill evaluation completed:", evaluationData)
    if (onClose) onClose()
  }

  return (
    <div className="space-y-6">
      {/* Drill Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{mockDrill.name}</CardTitle>
              <CardDescription>Drill ID: {mockDrill.id}</CardDescription>
            </div>
            <Badge
              variant={
                drillStatus === "completed"
                  ? "default"
                  : drillStatus === "in-progress"
                    ? "secondary"
                    : drillStatus === "paused"
                      ? "outline"
                      : "outline"
              }
            >
              {drillStatus === "not-started"
                ? "Not Started"
                : drillStatus === "in-progress"
                  ? "In Progress"
                  : drillStatus === "paused"
                    ? "Paused"
                    : "Completed"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-medium">{mockDrill.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">{mockDrill.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Participants</p>
                <p className="font-medium">{mockDrill.participants}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Coordinator</p>
                <p className="font-medium">{mockDrill.coordinator}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timer and Controls */}
      {drillStatus !== "completed" && (
        <Card>
          <CardHeader>
            <CardTitle>Drill Timer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-4">
              <div className="text-4xl font-bold tabular-nums">{getElapsedTime()}</div>
              <div className="flex gap-2">
                {drillStatus === "not-started" && (
                  <Button onClick={handleStart}>
                    <Play className="mr-2 h-4 w-4" />
                    Start Drill
                  </Button>
                )}
                {drillStatus === "in-progress" && (
                  <>
                    <Button variant="outline" onClick={handlePause}>
                      <Pause className="mr-2 h-4 w-4" />
                      Pause
                    </Button>
                    <Button variant="destructive" onClick={handleStop}>
                      <StopCircle className="mr-2 h-4 w-4" />
                      Stop & Evaluate
                    </Button>
                  </>
                )}
                {drillStatus === "paused" && (
                  <>
                    <Button onClick={() => setDrillStatus("in-progress")}>
                      <Play className="mr-2 h-4 w-4" />
                      Resume
                    </Button>
                    <Button variant="destructive" onClick={handleStop}>
                      <StopCircle className="mr-2 h-4 w-4" />
                      Stop & Evaluate
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Objectives */}
      {drillStatus !== "not-started" && (
        <Card>
          <CardHeader>
            <CardTitle>Drill Objectives</CardTitle>
            <CardDescription>Track completion of each objective during the drill</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockDrill.objectives.map((objective, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Checkbox
                    id={`objective-${index}`}
                    checked={evaluationData.objectivesCompleted.includes(objective)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setEvaluationData({
                          ...evaluationData,
                          objectivesCompleted: [...evaluationData.objectivesCompleted, objective],
                        })
                      } else {
                        setEvaluationData({
                          ...evaluationData,
                          objectivesCompleted: evaluationData.objectivesCompleted.filter((obj) => obj !== objective),
                        })
                      }
                    }}
                  />
                  <label htmlFor={`objective-${index}`} className="text-sm leading-relaxed cursor-pointer">
                    {objective}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Evaluation Form */}
      {drillStatus === "completed" && (
        <Card>
          <CardHeader>
            <CardTitle>Drill Evaluation</CardTitle>
            <CardDescription>Complete the evaluation form for this drill</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="responseTime">Response Time (minutes)</Label>
                <Input
                  id="responseTime"
                  type="number"
                  value={evaluationData.responseTime}
                  onChange={(e) => setEvaluationData({ ...evaluationData, responseTime: e.target.value })}
                  placeholder="Enter response time"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="participationRate">Participation Rate (%)</Label>
                <Input
                  id="participationRate"
                  type="number"
                  value={evaluationData.participationRate}
                  onChange={(e) => setEvaluationData({ ...evaluationData, participationRate: e.target.value })}
                  placeholder="Enter participation rate"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="observations">Observations</Label>
              <Textarea
                id="observations"
                value={evaluationData.observations}
                onChange={(e) => setEvaluationData({ ...evaluationData, observations: e.target.value })}
                placeholder="Record observations during the drill"
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="strengths">Strengths</Label>
              <Textarea
                id="strengths"
                value={evaluationData.strengths}
                onChange={(e) => setEvaluationData({ ...evaluationData, strengths: e.target.value })}
                placeholder="What went well?"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weaknesses">Areas for Improvement</Label>
              <Textarea
                id="weaknesses"
                value={evaluationData.weaknesses}
                onChange={(e) => setEvaluationData({ ...evaluationData, weaknesses: e.target.value })}
                placeholder="What needs improvement?"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="improvements">Recommended Actions</Label>
              <Textarea
                id="improvements"
                value={evaluationData.improvements}
                onChange={(e) => setEvaluationData({ ...evaluationData, improvements: e.target.value })}
                placeholder="List recommended improvement actions"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="overallScore">Overall Score (0-100)</Label>
              <Input
                id="overallScore"
                type="number"
                value={evaluationData.overallScore}
                onChange={(e) => setEvaluationData({ ...evaluationData, overallScore: e.target.value })}
                placeholder="Enter overall score"
                min="0"
                max="100"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={handleComplete} className="flex-1">
                <CheckCircle className="mr-2 h-4 w-4" />
                Complete Evaluation
              </Button>
              {onClose && (
                <Button variant="outline" onClick={onClose}>
                  Cancel
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
