"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"

interface PSSRFormProps {
  onClose: () => void
  onSave: (data: any) => void
}

export function PSSRForm({ onClose, onSave }: PSSRFormProps) {
  const [formData, setFormData] = useState({
    // Basic Information
    reviewId: "",
    equipment: "",
    project: "",
    location: "",
    description: "",
    priority: "medium",

    // Equipment Details
    equipmentType: "",
    manufacturer: "",
    model: "",
    serialNumber: "",
    installationDate: "",
    operatingConditions: "",

    // Safety Systems
    safetyInterlocks: [],
    emergencyShutdown: false,
    pressureRelief: false,
    fireProtection: false,
    gasDetection: false,

    // Documentation
    pAndIds: false,
    operatingProcedures: false,
    maintenanceProcedures: false,
    emergencyProcedures: false,
    trainingRecords: false,

    // Approvals
    processEngineer: "",
    safetyManager: "",
    operationsManager: "",
    maintenanceManager: "",

    // Comments
    comments: "",
    recommendations: "",
  })

  const [activeTab, setActiveTab] = useState("basic")

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    onSave(formData)
    onClose()
  }

  const safetySystemOptions = [
    "Emergency Shutdown System (ESD)",
    "Pressure Relief Valves",
    "Fire & Gas Detection",
    "Deluge System",
    "Isolation Valves",
    "Backup Power Systems",
    "Communication Systems",
    "Alarm Systems",
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">New PSSR Review</h2>
          <p className="text-muted-foreground">Create a new Pre Start-up Safety Review</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save PSSR</Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="equipment">Equipment</TabsTrigger>
          <TabsTrigger value="safety">Safety Systems</TabsTrigger>
          <TabsTrigger value="documentation">Documentation</TabsTrigger>
          <TabsTrigger value="approvals">Approvals</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>General details about the PSSR review</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reviewId">Review ID</Label>
                  <Input
                    id="reviewId"
                    placeholder="PSSR-2024-XXX"
                    value={formData.reviewId}
                    onChange={(e) => handleInputChange("reviewId", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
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

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="equipment">Equipment/Unit</Label>
                  <Input
                    id="equipment"
                    placeholder="e.g., Reactor Unit R-301"
                    value={formData.equipment}
                    onChange={(e) => handleInputChange("equipment", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project">Project Name</Label>
                  <Input
                    id="project"
                    placeholder="e.g., Process Upgrade Phase 2"
                    value={formData.project}
                    onChange={(e) => handleInputChange("project", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="Plant area, building, or unit location"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the scope and purpose of this PSSR review..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="equipment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Equipment Details</CardTitle>
              <CardDescription>Technical specifications and operating conditions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="equipmentType">Equipment Type</Label>
                  <Select
                    value={formData.equipmentType}
                    onValueChange={(value) => handleInputChange("equipmentType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select equipment type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reactor">Reactor</SelectItem>
                      <SelectItem value="column">Distillation Column</SelectItem>
                      <SelectItem value="heat_exchanger">Heat Exchanger</SelectItem>
                      <SelectItem value="pump">Pump</SelectItem>
                      <SelectItem value="compressor">Compressor</SelectItem>
                      <SelectItem value="vessel">Pressure Vessel</SelectItem>
                      <SelectItem value="piping">Piping System</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manufacturer">Manufacturer</Label>
                  <Input
                    id="manufacturer"
                    placeholder="Equipment manufacturer"
                    value={formData.manufacturer}
                    onChange={(e) => handleInputChange("manufacturer", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="model">Model/Part Number</Label>
                  <Input
                    id="model"
                    placeholder="Model or part number"
                    value={formData.model}
                    onChange={(e) => handleInputChange("model", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serialNumber">Serial Number</Label>
                  <Input
                    id="serialNumber"
                    placeholder="Serial number"
                    value={formData.serialNumber}
                    onChange={(e) => handleInputChange("serialNumber", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="installationDate">Installation Date</Label>
                <Input
                  id="installationDate"
                  type="date"
                  value={formData.installationDate}
                  onChange={(e) => handleInputChange("installationDate", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="operatingConditions">Operating Conditions</Label>
                <Textarea
                  id="operatingConditions"
                  placeholder="Temperature, pressure, flow rates, materials handled, etc."
                  value={formData.operatingConditions}
                  onChange={(e) => handleInputChange("operatingConditions", e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="safety" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Safety Systems</CardTitle>
              <CardDescription>Safety interlocks and protection systems</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Safety Systems Present</Label>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="emergencyShutdown"
                        checked={formData.emergencyShutdown}
                        onCheckedChange={(checked) => handleInputChange("emergencyShutdown", checked)}
                      />
                      <Label htmlFor="emergencyShutdown">Emergency Shutdown System</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="pressureRelief"
                        checked={formData.pressureRelief}
                        onCheckedChange={(checked) => handleInputChange("pressureRelief", checked)}
                      />
                      <Label htmlFor="pressureRelief">Pressure Relief Systems</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="fireProtection"
                        checked={formData.fireProtection}
                        onCheckedChange={(checked) => handleInputChange("fireProtection", checked)}
                      />
                      <Label htmlFor="fireProtection">Fire Protection Systems</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="gasDetection"
                        checked={formData.gasDetection}
                        onCheckedChange={(checked) => handleInputChange("gasDetection", checked)}
                      />
                      <Label htmlFor="gasDetection">Gas Detection Systems</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Safety Interlocks</Label>
                  <div className="space-y-2">
                    {safetySystemOptions.map((system, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">{system}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Required</Badge>
                          <Checkbox />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documentation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Required Documentation</CardTitle>
              <CardDescription>Verify all required documents are available and current</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">P&IDs (Piping & Instrumentation Diagrams)</div>
                    <div className="text-sm text-muted-foreground">Current and approved drawings</div>
                  </div>
                  <Checkbox
                    checked={formData.pAndIds}
                    onCheckedChange={(checked) => handleInputChange("pAndIds", checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Operating Procedures</div>
                    <div className="text-sm text-muted-foreground">Standard operating procedures</div>
                  </div>
                  <Checkbox
                    checked={formData.operatingProcedures}
                    onCheckedChange={(checked) => handleInputChange("operatingProcedures", checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Maintenance Procedures</div>
                    <div className="text-sm text-muted-foreground">Preventive and corrective maintenance</div>
                  </div>
                  <Checkbox
                    checked={formData.maintenanceProcedures}
                    onCheckedChange={(checked) => handleInputChange("maintenanceProcedures", checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Emergency Procedures</div>
                    <div className="text-sm text-muted-foreground">Emergency response and shutdown procedures</div>
                  </div>
                  <Checkbox
                    checked={formData.emergencyProcedures}
                    onCheckedChange={(checked) => handleInputChange("emergencyProcedures", checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Training Records</div>
                    <div className="text-sm text-muted-foreground">Operator training and competency records</div>
                  </div>
                  <Checkbox
                    checked={formData.trainingRecords}
                    onCheckedChange={(checked) => handleInputChange("trainingRecords", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approvals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflow</CardTitle>
              <CardDescription>Assign reviewers and approvers for this PSSR</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="processEngineer">Process Engineer</Label>
                  <Select
                    value={formData.processEngineer}
                    onValueChange={(value) => handleInputChange("processEngineer", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select process engineer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="john.smith">John Smith</SelectItem>
                      <SelectItem value="sarah.johnson">Sarah Johnson</SelectItem>
                      <SelectItem value="mike.wilson">Mike Wilson</SelectItem>
                      <SelectItem value="dr.james.wilson">Dr. James Wilson</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="safetyManager">Safety Manager</Label>
                  <Select
                    value={formData.safetyManager}
                    onValueChange={(value) => handleInputChange("safetyManager", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select safety manager" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah.chen">Sarah Chen</SelectItem>
                      <SelectItem value="david.brown">David Brown</SelectItem>
                      <SelectItem value="lisa.garcia">Lisa Garcia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="operationsManager">Operations Manager</Label>
                  <Select
                    value={formData.operationsManager}
                    onValueChange={(value) => handleInputChange("operationsManager", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select operations manager" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mike.rodriguez">Mike Rodriguez</SelectItem>
                      <SelectItem value="jennifer.lee">Jennifer Lee</SelectItem>
                      <SelectItem value="robert.taylor">Robert Taylor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maintenanceManager">Maintenance Manager</Label>
                  <Select
                    value={formData.maintenanceManager}
                    onValueChange={(value) => handleInputChange("maintenanceManager", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select maintenance manager" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tom.anderson">Tom Anderson</SelectItem>
                      <SelectItem value="maria.gonzalez">Maria Gonzalez</SelectItem>
                      <SelectItem value="kevin.white">Kevin White</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comments">Comments</Label>
                <Textarea
                  id="comments"
                  placeholder="Additional comments or special instructions..."
                  value={formData.comments}
                  onChange={(e) => handleInputChange("comments", e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="recommendations">Recommendations</Label>
                <Textarea
                  id="recommendations"
                  placeholder="Safety recommendations or action items..."
                  value={formData.recommendations}
                  onChange={(e) => handleInputChange("recommendations", e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
