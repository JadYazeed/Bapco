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
import { Activity, MapPin, FlaskConical, Calendar, FileText, AlertTriangle, Save, Send, X } from "lucide-react"

interface ExposureMonitoringFormProps {
  onClose: () => void
  onSubmit: (data: any) => void
  editData?: any
}

export function ExposureMonitoringForm({ onClose, onSubmit, editData }: ExposureMonitoringFormProps) {
  const [activeTab, setActiveTab] = useState("basic")
  const [formData, setFormData] = useState({
    // Basic Information
    monitoringId: editData?.monitoringId || "",
    monitoringDate: editData?.monitoringDate || "",
    location: editData?.location || "",
    department: editData?.department || "",
    workArea: editData?.workArea || "",
    monitoringType: editData?.monitoringType || "",

    // Substance/Hazard Details
    substanceName: editData?.substanceName || "",
    casNumber: editData?.casNumber || "",
    hazardType: editData?.hazardType || "",
    exposureRoute: editData?.exposureRoute || [],
    oel: editData?.oel || "",
    oelType: editData?.oelType || "",

    // Monitoring Details
    samplingMethod: editData?.samplingMethod || "",
    samplingDuration: editData?.samplingDuration || "",
    samplingVolume: editData?.samplingVolume || "",
    numberOfSamples: editData?.numberOfSamples || "",
    weatherConditions: editData?.weatherConditions || "",
    temperature: editData?.temperature || "",
    humidity: editData?.humidity || "",

    // Personnel Information
    monitoredPersonnel: editData?.monitoredPersonnel || [],
    jobTasks: editData?.jobTasks || "",
    workDuration: editData?.workDuration || "",
    ppeUsed: editData?.ppeUsed || [],

    // Results
    measurementResults: editData?.measurementResults || "",
    units: editData?.units || "",
    detectionLimit: editData?.detectionLimit || "",
    uncertainty: editData?.uncertainty || "",
    complianceStatus: editData?.complianceStatus || "",

    // Analysis
    laboratoryName: editData?.laboratoryName || "",
    analysisMethod: editData?.analysisMethod || "",
    analysisDate: editData?.analysisDate || "",
    qualityControl: editData?.qualityControl || "",

    // Actions and Recommendations
    immediateActions: editData?.immediateActions || "",
    recommendations: editData?.recommendations || "",
    followUpRequired: editData?.followUpRequired || false,
    followUpDate: editData?.followUpDate || "",

    // Status
    status: editData?.status || "Planned",
    notes: editData?.notes || "",
  })

  const monitoringTypes = [
    "Personal Air Sampling",
    "Area Air Sampling",
    "Biological Monitoring",
    "Noise Monitoring",
    "Vibration Monitoring",
    "Thermal Stress Monitoring",
    "Radiation Monitoring",
    "Dermal Exposure Assessment",
  ]

  const hazardTypes = [
    "Chemical Vapor",
    "Chemical Dust",
    "Chemical Fume",
    "Biological Agent",
    "Physical - Noise",
    "Physical - Vibration",
    "Physical - Heat",
    "Physical - Radiation",
  ]

  const exposureRoutes = ["Inhalation", "Dermal Contact", "Ingestion", "Eye Contact"]

  const samplingMethods = [
    "Active Air Sampling",
    "Passive Air Sampling",
    "Direct Reading Instruments",
    "Biological Sampling",
    "Surface Sampling",
    "Bulk Sampling",
  ]

  const ppeOptions = [
    "Respiratory Protection",
    "Chemical Gloves",
    "Safety Goggles",
    "Face Shield",
    "Chemical Suit",
    "Safety Boots",
    "Hard Hat",
    "Hearing Protection",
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

  const calculateComplianceStatus = () => {
    if (formData.measurementResults && formData.oel) {
      const result = Number.parseFloat(formData.measurementResults)
      const limit = Number.parseFloat(formData.oel)

      if (result > limit) return "Overexposure"
      if (result > limit * 0.8) return "Near Limit"
      return "Within Limits"
    }
    return "Pending Analysis"
  }

  const handleSubmit = (status: "Planned" | "In Progress" | "Completed" | "Under Review") => {
    const submissionData = {
      ...formData,
      status,
      complianceStatus: calculateComplianceStatus(),
      submittedAt: new Date().toISOString(),
      id: editData?.id || `EM-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
    }
    onSubmit(submissionData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold">Exposure Monitoring</h2>
            <p className="text-sm text-muted-foreground">
              {editData ? "Update exposure monitoring record" : "Create new exposure monitoring record"}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="p-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="basic">Basic Info</TabsTrigger>
              <TabsTrigger value="substance">Substance</TabsTrigger>
              <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
              <TabsTrigger value="personnel">Personnel</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
              <TabsTrigger value="actions">Actions</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="monitoringId">Monitoring ID</Label>
                      <Input
                        id="monitoringId"
                        value={formData.monitoringId}
                        onChange={(e) => handleInputChange("monitoringId", e.target.value)}
                        placeholder="Auto-generated if empty"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="monitoringDate">Monitoring Date</Label>
                      <Input
                        id="monitoringDate"
                        type="date"
                        value={formData.monitoringDate}
                        onChange={(e) => handleInputChange("monitoringDate", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        placeholder="Enter monitoring location"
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
                          <SelectItem value="chemical-operations">Chemical Operations</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="workArea">Work Area</Label>
                      <Input
                        id="workArea"
                        value={formData.workArea}
                        onChange={(e) => handleInputChange("workArea", e.target.value)}
                        placeholder="Specific work area"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="monitoringType">Monitoring Type</Label>
                      <Select
                        value={formData.monitoringType}
                        onValueChange={(value) => handleInputChange("monitoringType", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select monitoring type" />
                        </SelectTrigger>
                        <SelectContent>
                          {monitoringTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="substance" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FlaskConical className="w-5 h-5" />
                    Substance/Hazard Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="substanceName">Substance Name</Label>
                      <Input
                        id="substanceName"
                        value={formData.substanceName}
                        onChange={(e) => handleInputChange("substanceName", e.target.value)}
                        placeholder="Enter substance name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="casNumber">CAS Number</Label>
                      <Input
                        id="casNumber"
                        value={formData.casNumber}
                        onChange={(e) => handleInputChange("casNumber", e.target.value)}
                        placeholder="Enter CAS number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hazardType">Hazard Type</Label>
                      <Select
                        value={formData.hazardType}
                        onValueChange={(value) => handleInputChange("hazardType", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select hazard type" />
                        </SelectTrigger>
                        <SelectContent>
                          {hazardTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="oel">Occupational Exposure Limit (OEL)</Label>
                      <Input
                        id="oel"
                        value={formData.oel}
                        onChange={(e) => handleInputChange("oel", e.target.value)}
                        placeholder="Enter OEL value"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="oelType">OEL Type</Label>
                      <Select value={formData.oelType} onValueChange={(value) => handleInputChange("oelType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select OEL type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="twa">Time Weighted Average (TWA)</SelectItem>
                          <SelectItem value="stel">Short Term Exposure Limit (STEL)</SelectItem>
                          <SelectItem value="ceiling">Ceiling Limit</SelectItem>
                          <SelectItem value="peak">Peak Exposure Limit</SelectItem>
                        </SelectContent>
                      </Select>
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
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="monitoring" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Monitoring Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="samplingMethod">Sampling Method</Label>
                      <Select
                        value={formData.samplingMethod}
                        onValueChange={(value) => handleInputChange("samplingMethod", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select sampling method" />
                        </SelectTrigger>
                        <SelectContent>
                          {samplingMethods.map((method) => (
                            <SelectItem key={method} value={method}>
                              {method}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="samplingDuration">Sampling Duration (minutes)</Label>
                      <Input
                        id="samplingDuration"
                        value={formData.samplingDuration}
                        onChange={(e) => handleInputChange("samplingDuration", e.target.value)}
                        placeholder="Enter duration in minutes"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="samplingVolume">Sampling Volume (L)</Label>
                      <Input
                        id="samplingVolume"
                        value={formData.samplingVolume}
                        onChange={(e) => handleInputChange("samplingVolume", e.target.value)}
                        placeholder="Enter volume in liters"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="numberOfSamples">Number of Samples</Label>
                      <Input
                        id="numberOfSamples"
                        value={formData.numberOfSamples}
                        onChange={(e) => handleInputChange("numberOfSamples", e.target.value)}
                        placeholder="Enter number of samples"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="temperature">Temperature (°C)</Label>
                      <Input
                        id="temperature"
                        value={formData.temperature}
                        onChange={(e) => handleInputChange("temperature", e.target.value)}
                        placeholder="Enter temperature"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="humidity">Humidity (%)</Label>
                      <Input
                        id="humidity"
                        value={formData.humidity}
                        onChange={(e) => handleInputChange("humidity", e.target.value)}
                        placeholder="Enter humidity percentage"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weatherConditions">Weather Conditions</Label>
                    <Textarea
                      id="weatherConditions"
                      value={formData.weatherConditions}
                      onChange={(e) => handleInputChange("weatherConditions", e.target.value)}
                      placeholder="Describe weather conditions during monitoring"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="personnel" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Personnel and Work Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="monitoredPersonnel">Monitored Personnel</Label>
                    <Textarea
                      id="monitoredPersonnel"
                      value={formData.monitoredPersonnel.join(", ")}
                      onChange={(e) =>
                        handleInputChange("monitoredPersonnel", e.target.value.split(", ").filter(Boolean))
                      }
                      placeholder="Enter employee names/IDs (comma separated)"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="workDuration">Work Duration (hours)</Label>
                      <Input
                        id="workDuration"
                        value={formData.workDuration}
                        onChange={(e) => handleInputChange("workDuration", e.target.value)}
                        placeholder="Enter work duration"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="jobTasks">Job Tasks</Label>
                      <Textarea
                        id="jobTasks"
                        value={formData.jobTasks}
                        onChange={(e) => handleInputChange("jobTasks", e.target.value)}
                        placeholder="Describe job tasks performed"
                        rows={3}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Personal Protective Equipment Used</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {ppeOptions.map((ppe) => (
                        <div key={ppe} className="flex items-center space-x-2">
                          <Checkbox
                            id={ppe}
                            checked={formData.ppeUsed.includes(ppe)}
                            onCheckedChange={(checked) => handleArrayChange("ppeUsed", ppe, checked as boolean)}
                          />
                          <Label htmlFor={ppe} className="text-sm">
                            {ppe}
                          </Label>
                        </div>
                      ))}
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
                    Results and Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="measurementResults">Measurement Results</Label>
                      <Input
                        id="measurementResults"
                        value={formData.measurementResults}
                        onChange={(e) => handleInputChange("measurementResults", e.target.value)}
                        placeholder="Enter measurement value"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="units">Units</Label>
                      <Select value={formData.units} onValueChange={(value) => handleInputChange("units", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select units" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ppm">ppm</SelectItem>
                          <SelectItem value="mg/m³">mg/m³</SelectItem>
                          <SelectItem value="µg/m³">µg/m³</SelectItem>
                          <SelectItem value="dB">dB</SelectItem>
                          <SelectItem value="m/s²">m/s²</SelectItem>
                          <SelectItem value="°C">°C</SelectItem>
                          <SelectItem value="lux">lux</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="detectionLimit">Detection Limit</Label>
                      <Input
                        id="detectionLimit"
                        value={formData.detectionLimit}
                        onChange={(e) => handleInputChange("detectionLimit", e.target.value)}
                        placeholder="Enter detection limit"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="uncertainty">Measurement Uncertainty (%)</Label>
                      <Input
                        id="uncertainty"
                        value={formData.uncertainty}
                        onChange={(e) => handleInputChange("uncertainty", e.target.value)}
                        placeholder="Enter uncertainty percentage"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Compliance Status</Label>
                    <div className="p-3 border rounded-md bg-muted">
                      <Badge
                        variant="outline"
                        className={
                          calculateComplianceStatus() === "Overexposure"
                            ? "bg-destructive/10 text-destructive border-destructive/20"
                            : calculateComplianceStatus() === "Near Limit"
                              ? "bg-secondary/10 text-secondary border-secondary/20"
                              : calculateComplianceStatus() === "Within Limits"
                                ? "bg-chart-1/10 text-chart-1 border-chart-1/20"
                                : "bg-muted text-muted-foreground border-muted/20"
                        }
                      >
                        {calculateComplianceStatus()}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="laboratoryName">Laboratory Name</Label>
                      <Input
                        id="laboratoryName"
                        value={formData.laboratoryName}
                        onChange={(e) => handleInputChange("laboratoryName", e.target.value)}
                        placeholder="Enter laboratory name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="analysisDate">Analysis Date</Label>
                      <Input
                        id="analysisDate"
                        type="date"
                        value={formData.analysisDate}
                        onChange={(e) => handleInputChange("analysisDate", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="analysisMethod">Analysis Method</Label>
                    <Textarea
                      id="analysisMethod"
                      value={formData.analysisMethod}
                      onChange={(e) => handleInputChange("analysisMethod", e.target.value)}
                      placeholder="Describe analysis method used"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="qualityControl">Quality Control</Label>
                    <Textarea
                      id="qualityControl"
                      value={formData.qualityControl}
                      onChange={(e) => handleInputChange("qualityControl", e.target.value)}
                      placeholder="Describe quality control measures"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="actions" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Actions and Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="immediateActions">Immediate Actions Taken</Label>
                    <Textarea
                      id="immediateActions"
                      value={formData.immediateActions}
                      onChange={(e) => handleInputChange("immediateActions", e.target.value)}
                      placeholder="Describe any immediate actions taken"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recommendations">Recommendations</Label>
                    <Textarea
                      id="recommendations"
                      value={formData.recommendations}
                      onChange={(e) => handleInputChange("recommendations", e.target.value)}
                      placeholder="Enter recommendations for exposure control"
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="followUpRequired"
                          checked={formData.followUpRequired}
                          onCheckedChange={(checked) => handleInputChange("followUpRequired", checked)}
                        />
                        <Label htmlFor="followUpRequired">Follow-up Monitoring Required</Label>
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
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      placeholder="Enter additional notes or observations"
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
            {formData.measurementResults && formData.oel && (
              <Badge
                variant="outline"
                className={
                  calculateComplianceStatus() === "Overexposure"
                    ? "bg-destructive/10 text-destructive border-destructive/20"
                    : calculateComplianceStatus() === "Near Limit"
                      ? "bg-secondary/10 text-secondary border-secondary/20"
                      : calculateComplianceStatus() === "Within Limits"
                        ? "bg-chart-1/10 text-chart-1 border-chart-1/20"
                        : "bg-muted text-muted-foreground border-muted/20"
                }
              >
                {calculateComplianceStatus()}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="outline" onClick={() => handleSubmit("Planned")}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button onClick={() => handleSubmit("Completed")}>
              <Send className="w-4 h-4 mr-2" />
              Complete Monitoring
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
