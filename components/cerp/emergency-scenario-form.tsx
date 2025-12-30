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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Users, Clock, Save, Send, X, Flame, Droplets, Wind, Zap, Shield } from "lucide-react"

interface EmergencyScenarioFormProps {
  onClose?: () => void
  editMode?: boolean
  scenarioData?: any
}

export function EmergencyScenarioForm({ onClose, editMode = false, scenarioData }: EmergencyScenarioFormProps) {
  const [formData, setFormData] = useState({
    scenarioName: "",
    scenarioType: "",
    riskLevel: "medium",
    location: "",
    description: "",
    potentialCauses: "",
    consequences: "",
    likelihood: "medium",
    impact: "medium",
    responseTeam: [] as string[],
    emergencyContacts: [] as string[],
    requiredResources: "",
    evacuationRequired: false,
    externalAgencies: false,
    weatherDependency: false,
    reviewFrequency: "annual",
    lastReviewed: new Date(),
    nextReview: new Date(),
  })

  const [currentTab, setCurrentTab] = useState("basic")

  const scenarioTypes = [
    { value: "fire", label: "Fire Incident", icon: Flame, color: "text-destructive" },
    { value: "chemical", label: "Chemical Spill", icon: Droplets, color: "text-secondary" },
    { value: "gas", label: "Gas Leak", icon: Wind, color: "text-chart-1" },
    { value: "power", label: "Power Outage", icon: Zap, color: "text-secondary" },
    { value: "security", label: "Security Threat", icon: Shield, color: "text-destructive" },
    { value: "medical", label: "Medical Emergency", icon: Users, color: "text-chart-1" },
  ]

  const locations = [
    "Unit 1 - Crude Distillation",
    "Unit 2 - Reforming",
    "Unit 3 - Hydrotreating",
    "Tank Farm",
    "Utilities",
    "Laboratory",
    "Maintenance Shop",
    "Control Room",
    "Administration Building",
    "Entire Facility",
  ]

  const responseTeams = [
    "Emergency Response Team",
    "Fire Brigade",
    "Medical Team",
    "Security Team",
    "Maintenance Team",
    "Operations Team",
    "Environmental Team",
    "Management Team",
  ]

  const handleSubmit = (isDraft = false) => {
    console.log("Submitting scenario:", { ...formData, isDraft })
    if (onClose) onClose()
  }

  const addResponseTeam = (team: string) => {
    if (!formData.responseTeam.includes(team)) {
      setFormData((prev) => ({
        ...prev,
        responseTeam: [...prev.responseTeam, team],
      }))
    }
  }

  const removeResponseTeam = (team: string) => {
    setFormData((prev) => ({
      ...prev,
      responseTeam: prev.responseTeam.filter((t) => t !== team),
    }))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-balance">
            {editMode ? "Edit Emergency Scenario" : "New Emergency Scenario"}
          </h1>
          <p className="text-muted-foreground text-pretty">
            Define emergency scenarios and response procedures for comprehensive preparedness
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
          <TabsTrigger value="assessment">Risk Assessment</TabsTrigger>
          <TabsTrigger value="response">Response Plan</TabsTrigger>
          <TabsTrigger value="review">Review & Approval</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Scenario Information
              </CardTitle>
              <CardDescription>Basic information about the emergency scenario</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="scenarioName">Scenario Name *</Label>
                  <Input
                    id="scenarioName"
                    value={formData.scenarioName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, scenarioName: e.target.value }))}
                    placeholder="e.g., Major Fire - Process Unit"
                  />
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
              </div>

              {/* Scenario Type */}
              <div className="space-y-3">
                <Label className="text-base font-medium">Scenario Type *</Label>
                <RadioGroup
                  value={formData.scenarioType}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, scenarioType: value }))}
                  className="grid grid-cols-2 md:grid-cols-3 gap-4"
                >
                  {scenarioTypes.map((type) => (
                    <div key={type.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={type.value} id={type.value} />
                      <Label htmlFor={type.value} className="flex items-center gap-2 cursor-pointer font-normal">
                        <type.icon className={`w-4 h-4 ${type.color}`} />
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Scenario Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Detailed description of the emergency scenario..."
                  className="min-h-32"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="potentialCauses">Potential Causes</Label>
                <Textarea
                  id="potentialCauses"
                  value={formData.potentialCauses}
                  onChange={(e) => setFormData((prev) => ({ ...prev, potentialCauses: e.target.value }))}
                  placeholder="List potential causes that could trigger this scenario..."
                  className="min-h-24"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assessment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Risk Assessment
              </CardTitle>
              <CardDescription>Evaluate the likelihood and impact of this emergency scenario</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="likelihood">Likelihood</Label>
                  <Select
                    value={formData.likelihood}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, likelihood: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="very-low">Very Low</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="very-high">Very High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="impact">Impact Severity</Label>
                  <Select
                    value={formData.impact}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, impact: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="very-low">Very Low</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="riskLevel">Overall Risk Level</Label>
                  <Select
                    value={formData.riskLevel}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, riskLevel: value }))}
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

              <div className="space-y-2">
                <Label htmlFor="consequences">Potential Consequences</Label>
                <Textarea
                  id="consequences"
                  value={formData.consequences}
                  onChange={(e) => setFormData((prev) => ({ ...prev, consequences: e.target.value }))}
                  placeholder="Describe potential consequences to personnel, environment, and assets..."
                  className="min-h-32"
                />
              </div>

              {/* Risk Factors */}
              <div className="space-y-3">
                <Label className="text-base font-medium">Risk Factors</Label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="evacuationRequired"
                      checked={formData.evacuationRequired}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, evacuationRequired: checked as boolean }))
                      }
                    />
                    <Label htmlFor="evacuationRequired">Evacuation may be required</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="externalAgencies"
                      checked={formData.externalAgencies}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, externalAgencies: checked as boolean }))
                      }
                    />
                    <Label htmlFor="externalAgencies">External agencies involvement needed</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="weatherDependency"
                      checked={formData.weatherDependency}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({ ...prev, weatherDependency: checked as boolean }))
                      }
                    />
                    <Label htmlFor="weatherDependency">Weather conditions affect response</Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="response" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Response Plan
              </CardTitle>
              <CardDescription>Define response teams, resources, and procedures</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Response Teams */}
              <div className="space-y-3">
                <Label>Response Teams</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {responseTeams.map((team) => (
                    <Button
                      key={team}
                      type="button"
                      variant={formData.responseTeam.includes(team) ? "default" : "outline"}
                      size="sm"
                      onClick={() =>
                        formData.responseTeam.includes(team) ? removeResponseTeam(team) : addResponseTeam(team)
                      }
                      className="justify-start"
                    >
                      {formData.responseTeam.includes(team) && <X className="w-3 h-3 mr-1" />}
                      {team}
                    </Button>
                  ))}
                </div>
                {formData.responseTeam.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.responseTeam.map((team) => (
                      <Badge key={team} variant="secondary" className="gap-1">
                        <Users className="w-3 h-3" />
                        {team}
                        <button
                          type="button"
                          onClick={() => removeResponseTeam(team)}
                          className="ml-1 hover:text-destructive"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="requiredResources">Required Resources & Equipment</Label>
                <Textarea
                  id="requiredResources"
                  value={formData.requiredResources}
                  onChange={(e) => setFormData((prev) => ({ ...prev, requiredResources: e.target.value }))}
                  placeholder="List required resources, equipment, and materials for response..."
                  className="min-h-24"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="review" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Review & Approval
              </CardTitle>
              <CardDescription>Set review schedule and approval workflow</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="reviewFrequency">Review Frequency</Label>
                  <Select
                    value={formData.reviewFrequency}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, reviewFrequency: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                      <SelectItem value="biennial">Every 2 Years</SelectItem>
                      <SelectItem value="triennial">Every 3 Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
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
            Submit for Review
          </Button>
        </div>
      </div>
    </div>
  )
}
