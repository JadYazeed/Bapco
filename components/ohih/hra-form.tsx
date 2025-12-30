"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertTriangle, FileText, Users, Save, Send, X } from "lucide-react"

interface HRAFormProps {
  onClose: () => void
  onSubmit: (data: any) => void
  type?: "HRA" | "CRA"
}

export function HRAForm({ onClose, onSubmit, type = "HRA" }: HRAFormProps) {
  const [activeTab, setActiveTab] = useState("basic")
  const [formData, setFormData] = useState({
    // Basic Information
    assessmentType: type,
    title: "",
    location: "",
    department: "",
    workUnit: "",
    assessmentDate: "",
    assessor: "",
    reviewDate: "",

    // Hazard Identification
    hazardTypes: [] as string[],
    chemicalName: "",
    facilityType: "",
    hazardDescription: "",
    exposureRoute: [] as string[],

    // Risk Assessment
    likelihood: "",
    severity: "",
    riskRating: "",
    existingControls: [] as string[],
    controlEffectiveness: "",

    // Additional Controls
    recommendedControls: [] as string[],
    implementationDate: "",
    responsiblePerson: "",
    reviewFrequency: "",

    // Approval Workflow
    status: "Draft",
    reviewers: [] as string[],
    approvers: [] as string[],
    comments: "",
  })

  const hazardTypes = [
    "Chemical",
    "Physical (Noise)",
    "Physical (Radiation)",
    "Physical (Thermal Stress)",
    "Physical (Vibration)",
    "Physical (Pressure)",
    "Ergonomic (Manual Handling)",
    "Ergonomic (Office Ergonomics)",
    "Biological",
    "Psychosocial",
  ]

  const exposureRoutes = ["Inhalation", "Dermal Contact", "Ingestion", "Eye Contact"]

  const existingControlsList = [
    "Engineering Controls",
    "Administrative Controls",
    "Personal Protective Equipment",
    "Ventilation Systems",
    "Isolation/Containment",
    "Training Programs",
    "Standard Operating Procedures",
    "Emergency Procedures",
  ]

  const recommendedControlsList = [
    "Improved Ventilation",
    "Enhanced PPE",
    "Additional Training",
    "Process Modification",
    "Substitution of Materials",
    "Regular Monitoring",
    "Medical Surveillance",
    "Emergency Response Plan",
  ]

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter((item) => item !== value),
    }))
  }

  const calculateRiskRating = () => {
    const likelihoodScore = { "Very Low": 1, Low: 2, Medium: 3, High: 4, "Very High": 5 }[formData.likelihood] || 0
    const severityScore = { "Very Low": 1, Low: 2, Medium: 3, High: 4, "Very High": 5 }[formData.severity] || 0
    const score = likelihoodScore * severityScore

    if (score <= 4) return "Low"
    if (score <= 9) return "Medium"
    if (score <= 16) return "High"
    return "Very High"
  }

  const handleSubmit = (status: "Draft" | "Under Review" | "Submitted") => {
    const submissionData = {
      ...formData,
      status,
      riskRating: calculateRiskRating(),
      submittedAt: new Date().toISOString(),
    }
    onSubmit(submissionData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold">
              {type === "CRA" ? "Chemical Risk Assessment" : "Health Risk Assessment"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {type === "CRA" ? "Assess chemical exposure risks and controls" : "Comprehensive health risk evaluation"}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="p-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">Basic Info</TabsTrigger>
              <TabsTrigger value="hazards">Hazard ID</TabsTrigger>
              <TabsTrigger value="assessment">Risk Assessment</TabsTrigger>
              <TabsTrigger value="controls">Controls & Actions</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Assessment Title</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        placeholder="Enter assessment title"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="assessmentDate">Assessment Date</Label>
                      <Input
                        id="assessmentDate"
                        type="date"
                        value={formData.assessmentDate}
                        onChange={(e) => handleInputChange("assessmentDate", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        placeholder="Work location"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select
                        value={formData.department}
                        onValueChange={(value) => handleInputChange("department", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="production">Production</SelectItem>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                          <SelectItem value="laboratory">Laboratory</SelectItem>
                          <SelectItem value="warehouse">Warehouse</SelectItem>
                          <SelectItem value="administration">Administration</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="workUnit">Work Unit</Label>
                      <Input
                        id="workUnit"
                        value={formData.workUnit}
                        onChange={(e) => handleInputChange("workUnit", e.target.value)}
                        placeholder="Specific work unit"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="assessor">Lead Assessor</Label>
                      <Input
                        id="assessor"
                        value={formData.assessor}
                        onChange={(e) => handleInputChange("assessor", e.target.value)}
                        placeholder="Name of lead assessor"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hazards" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Hazard Identification
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {type === "CRA" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="chemicalName">Chemical Name</Label>
                        <Input
                          id="chemicalName"
                          value={formData.chemicalName}
                          onChange={(e) => handleInputChange("chemicalName", e.target.value)}
                          placeholder="Enter chemical name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="facilityType">Facility Type</Label>
                        <Select
                          value={formData.facilityType}
                          onValueChange={(value) => handleInputChange("facilityType", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select facility type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="storage">Storage</SelectItem>
                            <SelectItem value="dosing">Dosing</SelectItem>
                            <SelectItem value="processing">Processing</SelectItem>
                            <SelectItem value="handling">Handling</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label>Hazard Types</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {hazardTypes.map((hazard) => (
                        <div key={hazard} className="flex items-center space-x-2">
                          <Checkbox
                            id={hazard}
                            checked={formData.hazardTypes.includes(hazard)}
                            onCheckedChange={(checked) => handleArrayChange("hazardTypes", hazard, checked as boolean)}
                          />
                          <Label htmlFor={hazard} className="text-sm">
                            {hazard}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Exposure Routes</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {exposureRoutes.map((route) => (
                        <div key={route} className="flex items-center space-x-2">
                          <Checkbox
                            id={route}
                            checked={formData.exposureRoute.includes(route)}
                            onCheckedChange={(checked) => handleArrayChange("exposureRoute", route, checked as boolean)}
                          />
                          <Label htmlFor={route} className="text-sm">
                            {route}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hazardDescription">Hazard Description</Label>
                    <Textarea
                      id="hazardDescription"
                      value={formData.hazardDescription}
                      onChange={(e) => handleInputChange("hazardDescription", e.target.value)}
                      placeholder="Detailed description of identified hazards"
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="assessment" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="likelihood">Likelihood</Label>
                      <Select
                        value={formData.likelihood}
                        onValueChange={(value) => handleInputChange("likelihood", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select likelihood" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Very Low">Very Low (1)</SelectItem>
                          <SelectItem value="Low">Low (2)</SelectItem>
                          <SelectItem value="Medium">Medium (3)</SelectItem>
                          <SelectItem value="High">High (4)</SelectItem>
                          <SelectItem value="Very High">Very High (5)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="severity">Severity</Label>
                      <Select value={formData.severity} onValueChange={(value) => handleInputChange("severity", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select severity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Very Low">Very Low (1)</SelectItem>
                          <SelectItem value="Low">Low (2)</SelectItem>
                          <SelectItem value="Medium">Medium (3)</SelectItem>
                          <SelectItem value="High">High (4)</SelectItem>
                          <SelectItem value="Very High">Very High (5)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Risk Rating</Label>
                      <div className="p-3 border rounded-md bg-muted">
                        <Badge
                          variant="outline"
                          className={
                            calculateRiskRating() === "Very High"
                              ? "bg-destructive/10 text-destructive border-destructive/20"
                              : calculateRiskRating() === "High"
                                ? "bg-secondary/10 text-secondary border-secondary/20"
                                : calculateRiskRating() === "Medium"
                                  ? "bg-chart-2/10 text-chart-2 border-chart-2/20"
                                  : "bg-chart-1/10 text-chart-1 border-chart-1/20"
                          }
                        >
                          {calculateRiskRating() || "Not Calculated"}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Existing Controls</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {existingControlsList.map((control) => (
                        <div key={control} className="flex items-center space-x-2">
                          <Checkbox
                            id={control}
                            checked={formData.existingControls.includes(control)}
                            onCheckedChange={(checked) =>
                              handleArrayChange("existingControls", control, checked as boolean)
                            }
                          />
                          <Label htmlFor={control} className="text-sm">
                            {control}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="controlEffectiveness">Control Effectiveness</Label>
                    <Select
                      value={formData.controlEffectiveness}
                      onValueChange={(value) => handleInputChange("controlEffectiveness", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Rate control effectiveness" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Very Effective">Very Effective</SelectItem>
                        <SelectItem value="Effective">Effective</SelectItem>
                        <SelectItem value="Moderately Effective">Moderately Effective</SelectItem>
                        <SelectItem value="Minimally Effective">Minimally Effective</SelectItem>
                        <SelectItem value="Ineffective">Ineffective</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="controls" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Additional Controls & Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Recommended Controls</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {recommendedControlsList.map((control) => (
                        <div key={control} className="flex items-center space-x-2">
                          <Checkbox
                            id={`rec-${control}`}
                            checked={formData.recommendedControls.includes(control)}
                            onCheckedChange={(checked) =>
                              handleArrayChange("recommendedControls", control, checked as boolean)
                            }
                          />
                          <Label htmlFor={`rec-${control}`} className="text-sm">
                            {control}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="implementationDate">Implementation Date</Label>
                      <Input
                        id="implementationDate"
                        type="date"
                        value={formData.implementationDate}
                        onChange={(e) => handleInputChange("implementationDate", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="responsiblePerson">Responsible Person</Label>
                      <Input
                        id="responsiblePerson"
                        value={formData.responsiblePerson}
                        onChange={(e) => handleInputChange("responsiblePerson", e.target.value)}
                        placeholder="Person responsible for implementation"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reviewFrequency">Review Frequency</Label>
                    <Select
                      value={formData.reviewFrequency}
                      onValueChange={(value) => handleInputChange("reviewFrequency", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select review frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6 months">6 Months</SelectItem>
                        <SelectItem value="1 year">1 Year</SelectItem>
                        <SelectItem value="2 years">2 Years</SelectItem>
                        <SelectItem value="3 years">3 Years</SelectItem>
                        <SelectItem value="5 years">5 Years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="comments">Additional Comments</Label>
                    <Textarea
                      id="comments"
                      value={formData.comments}
                      onChange={(e) => handleInputChange("comments", e.target.value)}
                      placeholder="Additional comments or notes"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex items-center justify-between p-6 border-t bg-muted/50">
          <div className="flex items-center gap-2">
            <Badge variant="outline">Status: {formData.status}</Badge>
            {formData.likelihood && formData.severity && (
              <Badge
                variant="outline"
                className={
                  calculateRiskRating() === "Very High"
                    ? "bg-destructive/10 text-destructive border-destructive/20"
                    : calculateRiskRating() === "High"
                      ? "bg-secondary/10 text-secondary border-secondary/20"
                      : calculateRiskRating() === "Medium"
                        ? "bg-chart-2/10 text-chart-2 border-chart-2/20"
                        : "bg-chart-1/10 text-chart-1 border-chart-1/20"
                }
              >
                Risk: {calculateRiskRating()}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="outline" onClick={() => handleSubmit("Draft")}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button onClick={() => handleSubmit("Under Review")}>
              <Send className="w-4 h-4 mr-2" />
              Submit for Review
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
