"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarIcon, Users, Clock, Save, Send, X, Plus, Target } from "lucide-react"
import { cn } from "@/lib/utils"

interface DrillFormProps {
  onClose?: () => void
  editMode?: boolean
  drillData?: any
}

export function DrillForm({ onClose, editMode = false, drillData }: DrillFormProps) {
  const [formData, setFormData] = useState({
    drillName: "",
    drillType: "",
    scheduledDate: new Date(),
    scheduledTime: "09:00",
    duration: "60",
    location: "",
    coordinator: "",
    participants: [] as string[],
    objectives: [] as string[],
    scenarios: "",
    requiredEquipment: "",
    safetyPrecautions: "",
    evaluationCriteria: "",
    notificationRequired: true,
    externalAgencies: false,
    weatherDependent: false,
    frequency: "one-time",
    priority: "medium",
  })

  const [currentTab, setCurrentTab] = useState("basic")
  const [newObjective, setNewObjective] = useState("")
  const [newParticipant, setNewParticipant] = useState("")

  const drillTypes = [
    "Fire Drill",
    "Evacuation Drill",
    "Chemical Spill Response",
    "Medical Emergency",
    "Gas Leak Response",
    "Security Threat",
    "Natural Disaster",
    "Power Outage",
  ]

  const locations = [
    "Building A - Operations",
    "Building B - Administration",
    "Unit 1 - Crude Distillation",
    "Unit 2 - Reforming",
    "Unit 3 - Hydrotreating",
    "Tank Farm",
    "Laboratory Complex",
    "Maintenance Shop",
    "Control Room",
    "Entire Facility",
  ]

  const coordinators = [
    "John Smith - Emergency Coordinator",
    "Sarah Johnson - Fire Chief",
    "Dr. Mike Davis - Medical Officer",
    "Lisa Garcia - Safety Manager",
    "Tom Wilson - Security Chief",
  ]

  const handleSubmit = (isDraft = false) => {
    console.log("Submitting drill:", { ...formData, isDraft })
    if (onClose) onClose()
  }

  const addObjective = () => {
    if (newObjective.trim() && !formData.objectives.includes(newObjective.trim())) {
      setFormData((prev) => ({
        ...prev,
        objectives: [...prev.objectives, newObjective.trim()],
      }))
      setNewObjective("")
    }
  }

  const removeObjective = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      objectives: prev.objectives.filter((_, i) => i !== index),
    }))
  }

  const addParticipant = () => {
    if (newParticipant.trim() && !formData.participants.includes(newParticipant.trim())) {
      setFormData((prev) => ({
        ...prev,
        participants: [...prev.participants, newParticipant.trim()],
      }))
      setNewParticipant("")
    }
  }

  const removeParticipant = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      participants: prev.participants.filter((_, i) => i !== index),
    }))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-balance">
            {editMode ? "Edit Emergency Drill" : "Schedule New Emergency Drill"}
          </h1>
          <p className="text-muted-foreground text-pretty">
            Plan and schedule emergency response drills for comprehensive preparedness training
          </p>
        </div>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="participants">Participants</TabsTrigger>
          <TabsTrigger value="objectives">Objectives</TabsTrigger>
          <TabsTrigger value="logistics">Logistics</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Drill Information
              </CardTitle>
              <CardDescription>Basic information about the emergency drill</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="drillName">Drill Name *</Label>
                  <Input
                    id="drillName"
                    value={formData.drillName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, drillName: e.target.value }))}
                    placeholder="e.g., Fire Evacuation - Building A"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="drillType">Drill Type *</Label>
                  <Select
                    value={formData.drillType}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, drillType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select drill type" />
                    </SelectTrigger>
                    <SelectContent>
                      {drillTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Select
                    value={formData.location}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, location: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coordinator">Drill Coordinator *</Label>
                  <Select
                    value={formData.coordinator}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, coordinator: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select coordinator" />
                    </SelectTrigger>
                    <SelectContent>
                      {coordinators.map((coordinator) => (
                        <SelectItem key={coordinator} value={coordinator}>
                          {coordinator}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Scheduled Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !formData.scheduledDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.scheduledDate
                          ? formData.scheduledDate.toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.scheduledDate}
                        onSelect={(date) => date && setFormData((prev) => ({ ...prev, scheduledDate: date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scheduledTime">Time *</Label>
                  <Input
                    id="scheduledTime"
                    type="time"
                    value={formData.scheduledTime}
                    onChange={(e) => setFormData((prev) => ({ ...prev, scheduledTime: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                    placeholder="60"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="scenarios">Drill Scenarios</Label>
                <Textarea
                  id="scenarios"
                  value={formData.scenarios}
                  onChange={(e) => setFormData((prev) => ({ ...prev, scenarios: e.target.value }))}
                  placeholder="Describe the emergency scenarios to be simulated during the drill..."
                  className="min-h-24"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select
                    value={formData.frequency}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, frequency: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="one-time">One-time</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, priority: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="participants" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Participants & Teams
              </CardTitle>
              <CardDescription>Define who will participate in the emergency drill</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Participants</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add participant or team"
                    value={newParticipant}
                    onChange={(e) => setNewParticipant(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addParticipant()
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={addParticipant}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {formData.participants.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.participants.map((participant, index) => (
                      <Badge key={index} variant="secondary" className="gap-1">
                        <Users className="w-3 h-3" />
                        {participant}
                        <button
                          type="button"
                          onClick={() => removeParticipant(index)}
                          className="ml-1 hover:text-destructive"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Drill Settings */}
              <div className="space-y-3">
                <Label className="text-base font-medium">Drill Settings</Label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="notificationRequired"
                      checked={formData.notificationRequired}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, notificationRequired: checked as boolean }))
                      }
                    />
                    <Label htmlFor="notificationRequired">Advance notification required</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="externalAgencies"
                      checked={formData.externalAgencies}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, externalAgencies: checked as boolean }))
                      }
                    />
                    <Label htmlFor="externalAgencies">External agencies involvement</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="weatherDependent"
                      checked={formData.weatherDependent}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, weatherDependent: checked as boolean }))
                      }
                    />
                    <Label htmlFor="weatherDependent">Weather dependent drill</Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="objectives" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Drill Objectives & Evaluation
              </CardTitle>
              <CardDescription>Define objectives and evaluation criteria for the drill</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Drill Objectives</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add drill objective"
                    value={newObjective}
                    onChange={(e) => setNewObjective(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addObjective()
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={addObjective}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {formData.objectives.length > 0 && (
                  <div className="space-y-2">
                    {formData.objectives.map((objective, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-muted/50">
                        <span className="text-sm">{objective}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeObjective(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="evaluationCriteria">Evaluation Criteria</Label>
                <Textarea
                  id="evaluationCriteria"
                  value={formData.evaluationCriteria}
                  onChange={(e) => setFormData((prev) => ({ ...prev, evaluationCriteria: e.target.value }))}
                  placeholder="Define how the drill performance will be evaluated..."
                  className="min-h-24"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logistics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Logistics & Resources
              </CardTitle>
              <CardDescription>Equipment, safety precautions, and logistical requirements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="requiredEquipment">Required Equipment & Resources</Label>
                <Textarea
                  id="requiredEquipment"
                  value={formData.requiredEquipment}
                  onChange={(e) => setFormData((prev) => ({ ...prev, requiredEquipment: e.target.value }))}
                  placeholder="List all equipment and resources needed for the drill..."
                  className="min-h-24"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="safetyPrecautions">Safety Precautions</Label>
                <Textarea
                  id="safetyPrecautions"
                  value={formData.safetyPrecautions}
                  onChange={(e) => setFormData((prev) => ({ ...prev, safetyPrecautions: e.target.value }))}
                  placeholder="Describe safety measures and precautions for the drill..."
                  className="min-h-24"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-6 border-t">
        <div className="text-sm text-muted-foreground">* Required fields must be completed before submission</div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => handleSubmit(true)} className="gap-2">
            <Save className="w-4 h-4" />
            Save Draft
          </Button>
          <Button onClick={() => handleSubmit(false)} className="gap-2">
            <Send className="w-4 h-4" />
            Schedule Drill
          </Button>
        </div>
      </div>
    </div>
  )
}
