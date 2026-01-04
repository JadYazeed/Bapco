"use client"

import type React from "react"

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
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Eye,
  MapPin,
  Camera,
  Paperclip,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Save,
  Send,
  CalendarIcon,
  X,
  Plus,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ObservationFormProps {
  onClose?: () => void
  editMode?: boolean
  observationData?: any
  onSubmit?: (observationData: any) => void
}

export function ObservationForm({ onClose, editMode = false, observationData, onSubmit }: ObservationFormProps) {
  const [formData, setFormData] = useState({
    observationType: observationData?.observationType || observationData?.observation_type || "",
    category: observationData?.category || "",
    location: observationData?.location || "",
    department: observationData?.department || "",
    observedPerson: observationData?.observedPerson || observationData?.observed_person || "",
    observerName: observationData?.observerName || observationData?.observer_name || "",
    observationDate: observationData?.observationDate
      ? new Date(observationData.observationDate)
      : observationData?.observation_date
        ? new Date(observationData.observation_date)
        : new Date(),
    description: observationData?.description || "",
    immediateActions: observationData?.immediateAction || observationData?.immediate_actions || "",
    recommendedActions: observationData?.recommendedActions || observationData?.recommended_actions || "",
    priority: observationData?.priority || "medium",
    attachments: [] as File[],
    witnesses: observationData?.witnesses || ([] as string[]),
    followUpRequired: observationData?.followUpRequired || observationData?.follow_up_required || false,
    assignedTo: observationData?.assignedTo || observationData?.assigned_to || "",
    dueDate: observationData?.dueDate
      ? new Date(observationData.dueDate)
      : observationData?.due_date
        ? new Date(observationData.due_date)
        : (null as Date | null),
  })

  const [currentTab, setCurrentTab] = useState("basic")
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (isDraft = false) => {
    setIsSubmitting(true)

    try {
      if (!formData.category?.trim()) {
        alert("Category is required")
        return
      }
      if (!formData.location?.trim()) {
        alert("Location is required")
        return
      }
      if (!formData.description?.trim()) {
        alert("Description is required")
        return
      }

      const mapObservationType = (type: string): "Safe" | "At-Risk" => {
        if (type === "safe") return "Safe"
        // All other types (at-risk, condition, procedure) map to 'At-Risk'
        return "At-Risk"
      }

      const severity =
        formData.priority === "critical"
          ? "Critical"
          : formData.priority === "high"
            ? "High"
            : formData.priority === "medium"
              ? "Medium"
              : "Low"

      const payload = {
        type: mapObservationType(formData.observationType),
        category: formData.category,
        location: formData.location,
        department: formData.department,
        observerName: formData.observerName,
        description: formData.description,
        immediateActions: formData.immediateActions,
        severity,
        status: isDraft ? "Open" : "Open",
        observationDate: formData.observationDate.toISOString(),
      }

      const url = editMode && observationData?.id ? `/api/bbsm/observations/${observationData.id}` : "/api/bbsm/observations"
      const method = editMode && observationData?.id ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const raw = await res.text()
        console.error("[v0] Error saving observation:", raw)
        let msg = "Failed to save observation. Please try again."
        try {
          const parsed = JSON.parse(raw)
          if (parsed?.issues?.length) {
            const first = parsed.issues[0]
            const path = Array.isArray(first.path) ? first.path.join(".") : ""
            msg = `Validation error${path ? ` (${path})` : ""}: ${first.message}`
          } else if (parsed?.message) {
            msg = String(parsed.message)
          }
        } catch {
          // ignore
        }

        alert(msg)
        return
      }

      const saved = await res.json()

      if (formData.followUpRequired && saved?.id) {
        const actionRes = await fetch("/api/bbsm/action-items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            observationId: saved.id,
            title: `Follow-up: ${formData.category}`,
            description: formData.recommendedActions,
            assignedTo: formData.assignedTo,
            dueDate: formData.dueDate ? formData.dueDate.toISOString().slice(0, 10) : "",
            status: "Open",
            priority: severity,
          }),
        })

        if (!actionRes.ok) {
          const raw = await actionRes.text()
          console.error("[v0] Error creating action item:", raw)
        }
      }

      if (onSubmit) onSubmit(saved)

      if (onClose) onClose()
    } catch (error) {
      console.error("[v0] Error in handleSubmit:", error)
      alert("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    if (files.length === 0) return

    setIsUploading(true)
    setUploadError(null)

    try {
      const maxSize = 10 * 1024 * 1024
      const invalidFiles = files.filter((file) => file.size > maxSize)

      if (invalidFiles.length > 0) {
        setUploadError(`Files too large: ${invalidFiles.map((f) => f.name).join(", ")}. Max size is 10MB per file.`)
        setIsUploading(false)
        return
      }

      const allowedTypes = [
        "image/",
        "video/",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ]

      const invalidTypeFiles = files.filter(
        (file) => !allowedTypes.some((type) => file.type.startsWith(type) || file.type === type),
      )

      if (invalidTypeFiles.length > 0) {
        setUploadError(`Invalid file types: ${invalidTypeFiles.map((f) => f.name).join(", ")}`)
        setIsUploading(false)
        return
      }

      setFormData((prev) => ({
        ...prev,
        attachments: [...prev.attachments, ...files],
      }))

      event.target.value = ""
    } catch (error) {
      setUploadError("Failed to upload files. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  const removeAttachment = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }))
  }

  const addWitness = (witness: string) => {
    if (witness.trim() && !formData.witnesses.includes(witness.trim())) {
      setFormData((prev) => ({
        ...prev,
        witnesses: [...prev.witnesses, witness.trim()],
      }))
    }
  }

  const removeWitness = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      witnesses: prev.witnesses.filter((_w: string, i: number) => i !== index),
    }))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-balance">
            {editMode ? "Edit Observation" : "New Safety Observation"}
          </h1>
          <p className="text-muted-foreground text-pretty">
            Record safety behaviors, conditions, and procedures for continuous improvement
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
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="actions">Actions</TabsTrigger>
          <TabsTrigger value="attachments">Attachments</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Observation Type & Category
              </CardTitle>
              <CardDescription>Select the type of observation and relevant category</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-medium">Observation Type *</Label>
                <RadioGroup
                  value={formData.observationType}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, observationType: value }))}
                  className="grid grid-cols-2 gap-4"
                >
                  {observationTypes.map((type) => (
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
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

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location & Personnel
              </CardTitle>
              <CardDescription>Specify where the observation occurred and who was involved</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <Label htmlFor="department">Department *</Label>
                  <Select
                    value={formData.department}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, department: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="observedPerson">Observed Person</Label>
                  <Input
                    id="observedPerson"
                    value={formData.observedPerson}
                    onChange={(e) => setFormData((prev) => ({ ...prev, observedPerson: e.target.value }))}
                    placeholder="Name of person observed (optional)"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="observerName">Observer Name *</Label>
                  <Input
                    id="observerName"
                    value={formData.observerName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, observerName: e.target.value }))}
                    placeholder="Your name"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Observation Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData.observationDate && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.observationDate
                        ? formData.observationDate.toLocaleDateString("en-US", {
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
                      selected={formData.observationDate}
                      onSelect={(date) => date && setFormData((prev) => ({ ...prev, observationDate: date }))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="details" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Observation Details</CardTitle>
              <CardDescription>Provide detailed description of what was observed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what you observed in detail..."
                  className="min-h-32"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="immediateActions">Immediate Actions Taken</Label>
                <Textarea
                  id="immediateActions"
                  value={formData.immediateActions}
                  onChange={(e) => setFormData((prev) => ({ ...prev, immediateActions: e.target.value }))}
                  placeholder="Describe any immediate actions taken..."
                  className="min-h-24"
                />
              </div>

              <div className="space-y-3">
                <Label>Witnesses</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add witness name"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addWitness(e.currentTarget.value)
                        e.currentTarget.value = ""
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={(e) => {
                      const input = e.currentTarget.previousElementSibling as HTMLInputElement
                      addWitness(input.value)
                      input.value = ""
                    }}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {formData.witnesses.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.witnesses.map((witness: string, index: number) => (
                      <Badge key={index} variant="secondary" className="gap-1">
                        <Users className="w-3 h-3" />
                        {witness}
                        <button
                          type="button"
                          onClick={() => removeWitness(index)}
                          className="ml-1 hover:text-destructive"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="actions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Recommended Actions & Follow-up
              </CardTitle>
              <CardDescription>Define actions needed and assign responsibilities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="recommendedActions">Recommended Actions</Label>
                <Textarea
                  id="recommendedActions"
                  value={formData.recommendedActions}
                  onChange={(e) => setFormData((prev) => ({ ...prev, recommendedActions: e.target.value }))}
                  placeholder="Describe recommended corrective or preventive actions..."
                  className="min-h-24"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="followUpRequired"
                  checked={formData.followUpRequired}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, followUpRequired: checked as boolean }))
                  }
                />
                <Label htmlFor="followUpRequired">Follow-up action required</Label>
              </div>

              {formData.followUpRequired && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 border rounded-lg bg-muted/50">
                  <div className="space-y-2">
                    <Label htmlFor="assignedTo">Assigned To</Label>
                    <Input
                      id="assignedTo"
                      value={formData.assignedTo}
                      onChange={(e) => setFormData((prev) => ({ ...prev, assignedTo: e.target.value }))}
                      placeholder="Person responsible for follow-up"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Due Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !formData.dueDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.dueDate
                            ? formData.dueDate.toLocaleDateString("en-US", {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })
                            : "Pick a due date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={formData.dueDate || undefined}
                          onSelect={(date) => setFormData((prev) => ({ ...prev, dueDate: date || null }))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attachments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Paperclip className="w-5 h-5" />
                Attachments
              </CardTitle>
              <CardDescription>Upload photos, videos, documents, or other supporting files</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="relative border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                <Camera
                  className={`w-12 h-12 mx-auto mb-4 ${isUploading ? "text-primary animate-pulse" : "text-muted-foreground"}`}
                />
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {isUploading ? "Processing files..." : "Drag and drop files here, or click to select files"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports: Images, Videos, PDF, Word, Excel (Max 10MB each)
                  </p>
                </div>
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx"
                  onChange={handleFileUpload}
                  disabled={isUploading}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                />
                {isUploading && (
                  <div className="absolute inset-0 bg-background/50 rounded-lg flex items-center justify-center">
                    <div className="text-sm text-primary">Uploading...</div>
                  </div>
                )}
              </div>

              {uploadError && (
                <div className="p-3 border border-destructive/20 bg-destructive/10 rounded-lg">
                  <p className="text-sm text-destructive">{uploadError}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setUploadError(null)}
                    className="mt-2 h-auto p-0 text-xs text-destructive hover:text-destructive"
                  >
                    Dismiss
                  </Button>
                </div>
              )}

              {formData.attachments.length > 0 && (
                <div className="space-y-3">
                  <Label>Uploaded Files ({formData.attachments.length})</Label>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {formData.attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                          <Paperclip className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium truncate max-w-xs">{file.name}</p>
                            <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeAttachment(index)}
                          className="text-destructive hover:text-destructive shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex items-center justify-between pt-6 border-t">
        <div className="text-sm text-muted-foreground">* Required fields must be completed before submission</div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => handleSubmit(true)} className="gap-2" disabled={isSubmitting}>
            <Save className="w-4 h-4" />
            {isSubmitting ? "Saving..." : "Save Draft"}
          </Button>
          <Button onClick={() => handleSubmit(false)} className="gap-2" disabled={isSubmitting}>
            <Send className="w-4 h-4" />
            {isSubmitting ? "Submitting..." : "Submit Observation"}
          </Button>
        </div>
      </div>
    </div>
  )
}

const observationTypes = [
  { value: "safe", label: "Safe Behavior", icon: CheckCircle, color: "text-chart-1" },
  { value: "at-risk", label: "At-Risk Behavior", icon: AlertTriangle, color: "text-destructive" },
  { value: "condition", label: "Unsafe Condition", icon: AlertTriangle, color: "text-secondary" },
  { value: "procedure", label: "Procedure Deviation", icon: Eye, color: "text-chart-3" },
]

const categories = ["PPE Usage", "Housekeeping", "Equipment", "Procedures", "Ergonomics", "Other"]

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
]

const departments = ["Operations", "Maintenance", "Laboratory", "Engineering", "Administration", "Safety", "Security"]
