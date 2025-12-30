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
import { Stethoscope, User, Calendar, FileText, AlertTriangle, Save, Send, X } from "lucide-react"

interface MedicalSurveillanceFormProps {
  onClose: () => void
  onSubmit: (data: any) => void
  editData?: any
}

export function MedicalSurveillanceForm({ onClose, onSubmit, editData }: MedicalSurveillanceFormProps) {
  const [activeTab, setActiveTab] = useState("employee")
  const [formData, setFormData] = useState({
    // Employee Information
    employeeId: editData?.employeeId || "",
    employeeName: editData?.employeeName || "",
    department: editData?.department || "",
    jobTitle: editData?.jobTitle || "",
    workLocation: editData?.workLocation || "",
    dateOfBirth: editData?.dateOfBirth || "",
    gender: editData?.gender || "",

    // Surveillance Program
    surveillanceType: editData?.surveillanceType || "",
    riskCategory: editData?.riskCategory || "",
    exposureHistory: editData?.exposureHistory || "",
    surveillanceFrequency: editData?.surveillanceFrequency || "",
    lastExamDate: editData?.lastExamDate || "",
    nextDueDate: editData?.nextDueDate || "",

    // Medical Examination
    examType: editData?.examType || "",
    medicalProvider: editData?.medicalProvider || "",
    examDate: editData?.examDate || "",
    examLocation: editData?.examLocation || "",
    examResults: editData?.examResults || "",
    medicalRestrictions: editData?.medicalRestrictions || "",

    // Health Monitoring
    vitalSigns: {
      bloodPressure: editData?.vitalSigns?.bloodPressure || "",
      heartRate: editData?.vitalSigns?.heartRate || "",
      temperature: editData?.vitalSigns?.temperature || "",
      weight: editData?.vitalSigns?.weight || "",
      height: editData?.vitalSigns?.height || "",
    },

    // Test Results
    testResults: [] as string[],
    laboratoryTests: editData?.laboratoryTests || "",
    imagingResults: editData?.imagingResults || "",
    pulmonaryFunction: editData?.pulmonaryFunction || "",
    audiometry: editData?.audiometry || "",

    // Follow-up Actions
    followUpRequired: editData?.followUpRequired || false,
    followUpDate: editData?.followUpDate || "",
    referralRequired: editData?.referralRequired || false,
    referralSpecialist: editData?.referralSpecialist || "",
    workRestrictions: editData?.workRestrictions || "",

    // Status and Notes
    status: editData?.status || "Scheduled",
    notes: editData?.notes || "",
    recommendations: editData?.recommendations || "",
  })

  const surveillanceTypes = [
    "Respiratory Health Surveillance",
    "Hearing Conservation Program",
    "Biological Exposure Monitoring",
    "Chemical Exposure Surveillance",
    "Dermatological Surveillance",
    "Ergonomic Health Monitoring",
    "Radiation Health Surveillance",
    "General Health Surveillance",
  ]

  const examTypes = [
    "Pre-employment Medical",
    "Periodic Health Examination",
    "Post-incident Medical",
    "Return to Work Medical",
    "Exit Medical Examination",
    "Fitness for Duty Assessment",
  ]

  const testResultsOptions = [
    "Blood Tests - Complete Blood Count",
    "Blood Tests - Liver Function",
    "Blood Tests - Kidney Function",
    "Urine Analysis",
    "Chest X-Ray",
    "Pulmonary Function Test",
    "Audiometry Test",
    "Vision Test",
    "Dermatological Examination",
    "Neurological Assessment",
  ]

  const handleInputChange = (field: string, value: any) => {
    if (field.includes(".")) {
      const [parent, child] = field.split(".")
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as any),
          [child]: value,
        },
      }))
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }))
    }
  }

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter((item) => item !== value),
    }))
  }

  const calculateNextDueDate = () => {
    if (formData.examDate && formData.surveillanceFrequency) {
      const examDate = new Date(formData.examDate)
      const frequency = Number.parseInt(formData.surveillanceFrequency)
      const nextDate = new Date(examDate)
      nextDate.setMonth(nextDate.getMonth() + frequency)
      return nextDate.toISOString().split("T")[0]
    }
    return ""
  }

  const handleSubmit = (status: "Scheduled" | "Completed" | "Pending Review") => {
    const submissionData = {
      ...formData,
      status,
      nextDueDate: calculateNextDueDate(),
      submittedAt: new Date().toISOString(),
      id: editData?.id || `MS-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
    }
    onSubmit(submissionData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold">Medical Surveillance</h2>
            <p className="text-sm text-muted-foreground">
              {editData ? "Update medical surveillance record" : "Create new medical surveillance record"}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="p-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="employee">Employee</TabsTrigger>
              <TabsTrigger value="program">Program</TabsTrigger>
              <TabsTrigger value="examination">Examination</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
              <TabsTrigger value="followup">Follow-up</TabsTrigger>
            </TabsList>

            <TabsContent value="employee" className="space-y-6 mt-6">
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
                          <SelectItem value="chemical-operations">Chemical Operations</SelectItem>
                        </SelectContent>
                      </Select>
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
                    <div className="space-y-2">
                      <Label htmlFor="workLocation">Work Location</Label>
                      <Input
                        id="workLocation"
                        value={formData.workLocation}
                        onChange={(e) => handleInputChange("workLocation", e.target.value)}
                        placeholder="Enter work location"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="program" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Stethoscope className="w-5 h-5" />
                    Surveillance Program Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="surveillanceType">Surveillance Type</Label>
                      <Select
                        value={formData.surveillanceType}
                        onValueChange={(value) => handleInputChange("surveillanceType", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select surveillance type" />
                        </SelectTrigger>
                        <SelectContent>
                          {surveillanceTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="riskCategory">Risk Category</Label>
                      <Select
                        value={formData.riskCategory}
                        onValueChange={(value) => handleInputChange("riskCategory", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select risk category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High Risk</SelectItem>
                          <SelectItem value="medium">Medium Risk</SelectItem>
                          <SelectItem value="low">Low Risk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="surveillanceFrequency">Surveillance Frequency (months)</Label>
                      <Select
                        value={formData.surveillanceFrequency}
                        onValueChange={(value) => handleInputChange("surveillanceFrequency", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="6">6 Months</SelectItem>
                          <SelectItem value="12">12 Months</SelectItem>
                          <SelectItem value="24">24 Months</SelectItem>
                          <SelectItem value="36">36 Months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastExamDate">Last Examination Date</Label>
                      <Input
                        id="lastExamDate"
                        type="date"
                        value={formData.lastExamDate}
                        onChange={(e) => handleInputChange("lastExamDate", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exposureHistory">Exposure History</Label>
                    <Textarea
                      id="exposureHistory"
                      value={formData.exposureHistory}
                      onChange={(e) => handleInputChange("exposureHistory", e.target.value)}
                      placeholder="Describe exposure history and risk factors"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="examination" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Medical Examination Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="examType">Examination Type</Label>
                      <Select value={formData.examType} onValueChange={(value) => handleInputChange("examType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select examination type" />
                        </SelectTrigger>
                        <SelectContent>
                          {examTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="examDate">Examination Date</Label>
                      <Input
                        id="examDate"
                        type="date"
                        value={formData.examDate}
                        onChange={(e) => handleInputChange("examDate", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="medicalProvider">Medical Provider</Label>
                      <Input
                        id="medicalProvider"
                        value={formData.medicalProvider}
                        onChange={(e) => handleInputChange("medicalProvider", e.target.value)}
                        placeholder="Enter medical provider name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="examLocation">Examination Location</Label>
                      <Input
                        id="examLocation"
                        value={formData.examLocation}
                        onChange={(e) => handleInputChange("examLocation", e.target.value)}
                        placeholder="Enter examination location"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Vital Signs</h4>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="bloodPressure">Blood Pressure</Label>
                        <Input
                          id="bloodPressure"
                          value={formData.vitalSigns.bloodPressure}
                          onChange={(e) => handleInputChange("vitalSigns.bloodPressure", e.target.value)}
                          placeholder="120/80"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="heartRate">Heart Rate</Label>
                        <Input
                          id="heartRate"
                          value={formData.vitalSigns.heartRate}
                          onChange={(e) => handleInputChange("vitalSigns.heartRate", e.target.value)}
                          placeholder="72 bpm"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="temperature">Temperature</Label>
                        <Input
                          id="temperature"
                          value={formData.vitalSigns.temperature}
                          onChange={(e) => handleInputChange("vitalSigns.temperature", e.target.value)}
                          placeholder="36.5°C"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input
                          id="weight"
                          value={formData.vitalSigns.weight}
                          onChange={(e) => handleInputChange("vitalSigns.weight", e.target.value)}
                          placeholder="70"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="height">Height (cm)</Label>
                        <Input
                          id="height"
                          value={formData.vitalSigns.height}
                          onChange={(e) => handleInputChange("vitalSigns.height", e.target.value)}
                          placeholder="175"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="results" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Test Results and Findings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Test Results</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {testResultsOptions.map((test) => (
                        <div key={test} className="flex items-center space-x-2">
                          <Checkbox
                            id={test}
                            checked={formData.testResults.includes(test)}
                            onCheckedChange={(checked) => handleArrayChange("testResults", test, checked as boolean)}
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
                      <Label htmlFor="laboratoryTests">Laboratory Test Results</Label>
                      <Textarea
                        id="laboratoryTests"
                        value={formData.laboratoryTests}
                        onChange={(e) => handleInputChange("laboratoryTests", e.target.value)}
                        placeholder="Enter laboratory test results"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="imagingResults">Imaging Results</Label>
                      <Textarea
                        id="imagingResults"
                        value={formData.imagingResults}
                        onChange={(e) => handleInputChange("imagingResults", e.target.value)}
                        placeholder="Enter imaging results (X-ray, etc.)"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pulmonaryFunction">Pulmonary Function Test</Label>
                      <Textarea
                        id="pulmonaryFunction"
                        value={formData.pulmonaryFunction}
                        onChange={(e) => handleInputChange("pulmonaryFunction", e.target.value)}
                        placeholder="Enter pulmonary function test results"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="audiometry">Audiometry Results</Label>
                      <Textarea
                        id="audiometry"
                        value={formData.audiometry}
                        onChange={(e) => handleInputChange("audiometry", e.target.value)}
                        placeholder="Enter audiometry test results"
                        rows={3}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="examResults">Overall Examination Results</Label>
                    <Textarea
                      id="examResults"
                      value={formData.examResults}
                      onChange={(e) => handleInputChange("examResults", e.target.value)}
                      placeholder="Enter overall examination findings and results"
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="followup" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Follow-up Actions and Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="followUpRequired"
                          checked={formData.followUpRequired}
                          onCheckedChange={(checked) => handleInputChange("followUpRequired", checked)}
                        />
                        <Label htmlFor="followUpRequired">Follow-up Required</Label>
                      </div>
                      {formData.followUpRequired && (
                        <div className="space-y-2">
                          <Label htmlFor="followUpDate">Follow-up Date</Label>
                          <Input
                            id="followUpDate"
                            type="date"
                            value={formData.followUpDate}
                            onChange={(e) => handleInputChange("followUpDate", e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="referralRequired"
                          checked={formData.referralRequired}
                          onCheckedChange={(checked) => handleInputChange("referralRequired", checked)}
                        />
                        <Label htmlFor="referralRequired">Specialist Referral Required</Label>
                      </div>
                      {formData.referralRequired && (
                        <div className="space-y-2">
                          <Label htmlFor="referralSpecialist">Specialist Type</Label>
                          <Input
                            id="referralSpecialist"
                            value={formData.referralSpecialist}
                            onChange={(e) => handleInputChange("referralSpecialist", e.target.value)}
                            placeholder="Enter specialist type"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="workRestrictions">Work Restrictions</Label>
                    <Textarea
                      id="workRestrictions"
                      value={formData.workRestrictions}
                      onChange={(e) => handleInputChange("workRestrictions", e.target.value)}
                      placeholder="Enter any work restrictions or limitations"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recommendations">Medical Recommendations</Label>
                    <Textarea
                      id="recommendations"
                      value={formData.recommendations}
                      onChange={(e) => handleInputChange("recommendations", e.target.value)}
                      placeholder="Enter medical recommendations"
                      rows={3}
                    />
                  </div>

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
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex items-center justify-between p-6 border-t bg-muted/50">
          <div className="flex items-center gap-2">
            <Badge variant="outline">Status: {formData.status}</Badge>
            {formData.riskCategory && (
              <Badge
                variant="outline"
                className={
                  formData.riskCategory === "high"
                    ? "bg-destructive/10 text-destructive border-destructive/20"
                    : formData.riskCategory === "medium"
                      ? "bg-secondary/10 text-secondary border-secondary/20"
                      : "bg-chart-1/10 text-chart-1 border-chart-1/20"
                }
              >
                {formData.riskCategory} Risk
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="outline" onClick={() => handleSubmit("Scheduled")}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button onClick={() => handleSubmit("Completed")}>
              <Send className="w-4 h-4 mr-2" />
              Complete Record
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
