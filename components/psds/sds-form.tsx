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

interface SDSFormProps {
  onClose: () => void
  onSave: (data: any) => void
}

export function SDSForm({ onClose, onSave }: SDSFormProps) {
  const [formData, setFormData] = useState({
    // Section 1: Product Identification
    productName: "",
    productCode: "",
    manufacturer: "",
    supplierName: "",
    emergencyPhone: "",
    recommendedUse: "",

    // Section 2: Hazard Identification
    hazardClassification: [],
    signalWord: "",
    hazardStatements: "",
    precautionaryStatements: "",

    // Section 3: Composition
    chemicalName: "",
    casNumber: "",
    concentration: "",

    // Section 4: First Aid
    eyeContact: "",
    skinContact: "",
    inhalation: "",
    ingestion: "",

    // Section 5: Fire Fighting
    extinguishingMedia: "",
    specificHazards: "",
    protectiveEquipment: "",

    // Section 6: Accidental Release
    personalPrecautions: "",
    environmentalPrecautions: "",
    cleanupMethods: "",

    // Section 7: Handling & Storage
    handlingPrecautions: "",
    storageConditions: "",

    // Section 8: Exposure Controls
    exposureLimits: "",
    engineeringControls: "",
    personalProtection: "",

    // Additional fields
    language: "en",
    region: "",
    version: "1.0",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    onSave(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg shadow-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold">Create New Safety Data Sheet</h2>
            <p className="text-muted-foreground">Complete all required sections for GHS compliance</p>
          </div>
          <Button variant="ghost" onClick={onClose}>
            ✕
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <Tabs defaultValue="identification" className="p-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="identification">Identification</TabsTrigger>
              <TabsTrigger value="hazards">Hazards</TabsTrigger>
              <TabsTrigger value="composition">Composition</TabsTrigger>
              <TabsTrigger value="safety">Safety</TabsTrigger>
            </TabsList>

            <TabsContent value="identification" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Section 1: Product Identification</CardTitle>
                  <CardDescription>Basic product information and supplier details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="productName">Product Name *</Label>
                      <Input
                        id="productName"
                        value={formData.productName}
                        onChange={(e) => handleInputChange("productName", e.target.value)}
                        placeholder="Enter product name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="productCode">Product Code</Label>
                      <Input
                        id="productCode"
                        value={formData.productCode}
                        onChange={(e) => handleInputChange("productCode", e.target.value)}
                        placeholder="Enter product code"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="manufacturer">Manufacturer *</Label>
                      <Input
                        id="manufacturer"
                        value={formData.manufacturer}
                        onChange={(e) => handleInputChange("manufacturer", e.target.value)}
                        placeholder="Enter manufacturer name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supplierName">Supplier Name</Label>
                      <Input
                        id="supplierName"
                        value={formData.supplierName}
                        onChange={(e) => handleInputChange("supplierName", e.target.value)}
                        placeholder="Enter supplier name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyPhone">Emergency Phone *</Label>
                      <Input
                        id="emergencyPhone"
                        value={formData.emergencyPhone}
                        onChange={(e) => handleInputChange("emergencyPhone", e.target.value)}
                        placeholder="24-hour emergency contact"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recommendedUse">Recommended Use</Label>
                      <Input
                        id="recommendedUse"
                        value={formData.recommendedUse}
                        onChange={(e) => handleInputChange("recommendedUse", e.target.value)}
                        placeholder="Intended use of product"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hazards" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Section 2: Hazard Identification</CardTitle>
                  <CardDescription>GHS classification and hazard communication</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Hazard Classification</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        "Flammable Liquid",
                        "Skin Corrosion",
                        "Eye Damage",
                        "Acute Toxicity",
                        "Environmental Hazard",
                        "Carcinogenic",
                      ].map((hazard) => (
                        <div key={hazard} className="flex items-center space-x-2">
                          <Checkbox id={hazard} />
                          <Label htmlFor={hazard} className="text-sm">
                            {hazard}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="signalWord">Signal Word</Label>
                      <Select
                        value={formData.signalWord}
                        onValueChange={(value) => handleInputChange("signalWord", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select signal word" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="danger">DANGER</SelectItem>
                          <SelectItem value="warning">WARNING</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hazardStatements">Hazard Statements</Label>
                    <Textarea
                      id="hazardStatements"
                      value={formData.hazardStatements}
                      onChange={(e) => handleInputChange("hazardStatements", e.target.value)}
                      placeholder="H-statements (e.g., H225: Highly flammable liquid and vapor)"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="precautionaryStatements">Precautionary Statements</Label>
                    <Textarea
                      id="precautionaryStatements"
                      value={formData.precautionaryStatements}
                      onChange={(e) => handleInputChange("precautionaryStatements", e.target.value)}
                      placeholder="P-statements (e.g., P210: Keep away from heat/sparks/open flames)"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="composition" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Section 3: Composition/Information on Ingredients</CardTitle>
                  <CardDescription>Chemical composition and ingredient information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="chemicalName">Chemical Name *</Label>
                      <Input
                        id="chemicalName"
                        value={formData.chemicalName}
                        onChange={(e) => handleInputChange("chemicalName", e.target.value)}
                        placeholder="Chemical/common name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="casNumber">CAS Number</Label>
                      <Input
                        id="casNumber"
                        value={formData.casNumber}
                        onChange={(e) => handleInputChange("casNumber", e.target.value)}
                        placeholder="XXX-XX-X"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="concentration">Concentration (%)</Label>
                      <Input
                        id="concentration"
                        value={formData.concentration}
                        onChange={(e) => handleInputChange("concentration", e.target.value)}
                        placeholder="0-100"
                      />
                    </div>
                  </div>

                  <Button variant="outline" className="w-full bg-transparent">
                    + Add Another Ingredient
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="safety" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Section 4: First Aid Measures</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="eyeContact">Eye Contact</Label>
                      <Textarea
                        id="eyeContact"
                        value={formData.eyeContact}
                        onChange={(e) => handleInputChange("eyeContact", e.target.value)}
                        placeholder="First aid measures for eye contact"
                        rows={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="skinContact">Skin Contact</Label>
                      <Textarea
                        id="skinContact"
                        value={formData.skinContact}
                        onChange={(e) => handleInputChange("skinContact", e.target.value)}
                        placeholder="First aid measures for skin contact"
                        rows={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inhalation">Inhalation</Label>
                      <Textarea
                        id="inhalation"
                        value={formData.inhalation}
                        onChange={(e) => handleInputChange("inhalation", e.target.value)}
                        placeholder="First aid measures for inhalation"
                        rows={2}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Section 5: Fire Fighting Measures</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="extinguishingMedia">Extinguishing Media</Label>
                      <Textarea
                        id="extinguishingMedia"
                        value={formData.extinguishingMedia}
                        onChange={(e) => handleInputChange("extinguishingMedia", e.target.value)}
                        placeholder="Suitable extinguishing media"
                        rows={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="specificHazards">Specific Hazards</Label>
                      <Textarea
                        id="specificHazards"
                        value={formData.specificHazards}
                        onChange={(e) => handleInputChange("specificHazards", e.target.value)}
                        placeholder="Hazards arising from combustion"
                        rows={2}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex items-center justify-between p-6 border-t bg-muted/50">
          <div className="flex items-center gap-4">
            <div className="space-y-1">
              <Label htmlFor="language">Language</Label>
              <Select value={formData.language} onValueChange={(value) => handleInputChange("language", value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="de">German</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="version">Version</Label>
              <Input
                id="version"
                value={formData.version}
                onChange={(e) => handleInputChange("version", e.target.value)}
                className="w-20"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="outline">Save Draft</Button>
            <Button onClick={handleSave}>Create SDS</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
