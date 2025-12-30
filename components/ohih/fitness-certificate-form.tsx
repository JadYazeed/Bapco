"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, User, FileText, AlertTriangle, Save, Send, X } from "lucide-react"

interface FitnessCertificateFormProps {
  onClose: () => void
  onSubmit: (data: any) => void
  editData?: any
}

export function FitnessCertificateForm({ onClose, onSubmit, editData }: FitnessCertificateFormProps) {
  const [formData, setFormData] = useState({
    // Employee Information
    employeeId: editData?.employeeId || "",
    employeeName: editData?.employeeName || "",
    department: editData?.department || "",
    jobTitle: editData?.jobTitle || "",

    // Certificate Details
    workType: editData?.workType || "",
    certificateType: editData?.certificateType || "",
    issueDate: editData?.issueDate || "",
    expiryDate: editData?.expiryDate || "",
    medicalProvider: editData?.medicalProvider || "",

    // Medical Assessment
    medicalHistory: editData?.medicalHistory || "",
    currentMedications: editData?.currentMedications || "",
    allergies: editData?.allergies || "",
    physicalLimitations: editData?.physicalLimitations || "",

    // Fitness Assessment
    fitnessTests: [] as string[],
    cardiovascularFitness: editData?.cardiovascularFitness || "",
    respiratoryFitness: editData?.respiratoryFitness || "",
    musculoskeletalFitness: editData?.musculoskeletalFitness || "",
    psychologicalFitness: editData?.psychologicalFitness || "",

    // Work Restrictions
    hasRestrictions: editData?.hasRestrictions || false,
    restrictions: editData?.restrictions || "",
    accommodations: editData?.accommodations || "",

    // Certificate Status
    status: editData?.status || "Active",
    renewalDate: editData?.renewalDate || "",
    notes: editData?.notes || "",
  })

  const workTypes = [
    "Confined Space Entry",
    "Height Work",
    "Respiratory Protection",
    "Chemical Handling",
    "Heavy Machinery Operation",
    "Diving Operations",
    "Radiation Work",
    "Emergency Response",
    "Hot Work",
    "Electrical Work",
  ]

  const certificateTypes = [
    "Fitness for Duty",
    "Medical Fitness Certificate",
    "Occupational Health Certificate",
    "Safety Critical Work Certificate",
    "Specialized Work Permit",
  ]

  const fitnessTestOptions = [
    "Cardiovascular Stress Test",
    "Pulmonary Function Test",
    "Vision Test",
    "Hearing Test",
    "Balance and Coordination Test",
    "Strength Assessment",
    "Flexibility Test",
    "Psychological Assessment",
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

  const calculateExpiryDate = () => {
    if (formData.issueDate) {
      const issueDate = new Date(formData.issueDate)
      const expiryDate = new Date(issueDate)
      expiryDate.setFullYear(expiryDate.getFullYear() + 1) // Default 1 year validity
      return expiryDate.toISOString().split("T")[0]
    }
    return ""
  }

  const handleSubmit = (status: "Active" | "Pending" | "Expired") => {
    const submissionData = {
      ...formData,
      status,
      expiryDate: formData.expiryDate || calculateExpiryDate(),
      submittedAt: new Date().toISOString(),
      id: editData?.id || `FC-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
    }
    onSubmit(submissionData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold">Fitness Certificate</h2>
            <p className="text-sm text-muted-foreground">
              {editData ? "Update fitness certificate" : "Issue new fitness certificate"}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)] p-6 space-y-6">
          {/* Employee Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Employee Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="employeeId">Employee ID</Label>
                  <Input
                    id="employeeId"
                    value={formData.employeeId}
                    onChange={(e) => handleInputChange("employeeId", e.target.value)}
                    placeholder="Enter employee ID"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employeeName">Employee Name</Label>
                  <Input
                    id="employeeName"
                    value={formData.employeeName}
                    onChange={(e) => handleInputChange("employeeName", e.target.value)}
                    placeholder="Enter employee name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    value={formData.department}
                    onChange={(e) => handleInputChange("department", e.target.value)}
                    placeholder="Enter department"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input
                    id="jobTitle"
                    value={formData.jobTitle}
                    onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                    placeholder="Enter job title"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Certificate Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Certificate Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="workType">Work Type</Label>
                  <Select value={formData.workType} onValueChange={(value) => handleInputChange("workType", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select work type" />
                    </SelectTrigger>
                    <SelectContent>
                      {workTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="certificateType">Certificate Type</Label>
                  <Select
                    value={formData.certificateType}
                    onValueChange={(value) => handleInputChange("certificateType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select certificate type" />
                    </SelectTrigger>
                    <SelectContent>
                      {certificateTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="issueDate">Issue Date</Label>
                  <Input
                    id="issueDate"
                    type="date"
                    value={formData.issueDate}
                    onChange={(e) => handleInputChange("issueDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiryDate">Expiry Date</Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={formData.expiryDate || calculateExpiryDate()}
                    onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="medicalProvider">Medical Provider</Label>
                  <Input
                    id="medicalProvider"
                    value={formData.medicalProvider}
                    onChange={(e) => handleInputChange("medicalProvider", e.target.value)}
                    placeholder="Enter medical provider name"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Assessment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Medical Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="medicalHistory">Medical History</Label>
                  <Textarea
                    id="medicalHistory"
                    value={formData.medicalHistory}
                    onChange={(e) => handleInputChange("medicalHistory", e.target.value)}
                    placeholder="Enter relevant medical history"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currentMedications">Current Medications</Label>
                  <Textarea
                    id="currentMedications"
                    value={formData.currentMedications}
                    onChange={(e) => handleInputChange("currentMedications", e.target.value)}
                    placeholder="Enter current medications"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="allergies">Allergies</Label>
                  <Textarea
                    id="allergies"
                    value={formData.allergies}
                    onChange={(e) => handleInputChange("allergies", e.target.value)}
                    placeholder="Enter known allergies"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="physicalLimitations">Physical Limitations</Label>
                  <Textarea
                    id="physicalLimitations"
                    value={formData.physicalLimitations}
                    onChange={(e) => handleInputChange("physicalLimitations", e.target.value)}
                    placeholder="Enter any physical limitations"
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fitness Assessment */}
          <Card>
            <CardHeader>
              <CardTitle>Fitness Assessment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Fitness Tests Conducted</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {fitnessTestOptions.map((test) => (
                    <div key={test} className="flex items-center space-x-2">
                      <Checkbox
                        id={test}
                        checked={formData.fitnessTests.includes(test)}
                        onCheckedChange={(checked) => handleArrayChange("fitnessTests", test, checked as boolean)}
                      />
                      <Label htmlFor={test} className="text-sm">
                        {test}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cardiovascularFitness">Cardiovascular Fitness</Label>
                  <Select
                    value={formData.cardiovascularFitness}
                    onValueChange={(value) => handleInputChange("cardiovascularFitness", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select fitness level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="poor">Poor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="respiratoryFitness">Respiratory Fitness</Label>
                  <Select
                    value={formData.respiratoryFitness}
                    onValueChange={(value) => handleInputChange("respiratoryFitness", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select fitness level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="poor">Poor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Work Restrictions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Work Restrictions and Accommodations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasRestrictions"
                  checked={formData.hasRestrictions}
                  onCheckedChange={(checked) => handleInputChange("hasRestrictions", checked)}
                />
                <Label htmlFor="hasRestrictions">Employee has work restrictions</Label>
              </div>

              {formData.hasRestrictions && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="restrictions">Work Restrictions</Label>
                    <Textarea
                      id="restrictions"
                      value={formData.restrictions}
                      onChange={(e) => handleInputChange("restrictions", e.target.value)}
                      placeholder="Enter work restrictions"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accommodations">Required Accommodations</Label>
                    <Textarea
                      id="accommodations"
                      value={formData.accommodations}
                      onChange={(e) => handleInputChange("accommodations", e.target.value)}
                      placeholder="Enter required accommodations"
                      rows={3}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  placeholder="Enter additional notes or comments"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center justify-between p-6 border-t bg-muted/50">
          <div className="flex items-center gap-2">
            <Badge variant="outline">Status: {formData.status}</Badge>
            {formData.workType && (
              <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
                {formData.workType}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="outline" onClick={() => handleSubmit("Pending")}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button onClick={() => handleSubmit("Active")}>
              <Send className="w-4 h-4 mr-2" />
              Issue Certificate
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
