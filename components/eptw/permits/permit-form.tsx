"use client"

import { useMemo, useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Save, Send } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"

type PermitFormProps = {
  onCancel?: () => void
  onDone?: () => void
}

export function PermitForm({ onCancel, onDone }: PermitFormProps) {
  const [permitId, setPermitId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    permitType: "",
    workOrderNumber: "",
    jobPurpose: "",
    workTitle: "",
    workDescription: "",
    location: "",
    plantArea: "",
    equipmentTag: "",
    duration: "",
    shift: "",
    priority: "Normal",
  })
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [attachments, setAttachments] = useState<any[]>([])
  const [isUploading, setIsUploading] = useState(false)

  const requiredDocs = useMemo(() => {
    if (!formData.permitType) return [] as string[]
    if (formData.permitType === "Hot Work") return ["Hot Work Certificate", "JSA/RAMS", "Gas Test Results"]
    if (formData.permitType === "Confined Space")
      return ["Confined Space Certificate", "JSA/RAMS", "Gas Test Results", "Rescue Plan"]
    if (formData.permitType === "Line Break")
      return ["Isolation Confirmation Certificate", "JSA/RAMS", "De-pressurization Certificate"]
    if (formData.permitType === "Cold Work") return ["JSA/RAMS"]
    return [] as string[]
  }, [formData.permitType])

  const uploadedDocTypes = useMemo(() => new Set(attachments.map((a) => a.docType)), [attachments])
  const missingDocs = useMemo(() => requiredDocs.filter((d) => !uploadedDocTypes.has(d)), [requiredDocs, uploadedDocTypes])

  const fetchAttachments = async (id: string) => {
    const res = await fetch(`/api/eptw/permits/${encodeURIComponent(id)}/attachments`, { method: "GET" })
    const payload = await res.json().catch(() => null)
    if (!res.ok || !payload) {
      console.error("[v0] Failed to load attachments:", payload)
      return
    }
    setAttachments(Array.isArray(payload.data) ? payload.data : [])
  }

  useEffect(() => {
    if (permitId) fetchAttachments(permitId)
  }, [permitId])

  const createPermit = async (action: "save" | "submit"): Promise<string | null> => {
    if (!formData.permitType?.trim()) {
      toast({ variant: "destructive", title: "Missing field", description: "Permit Type is required" })
      return null
    }
    if (!formData.jobPurpose?.trim()) {
      toast({ variant: "destructive", title: "Missing field", description: "Job Purpose is required" })
      return null
    }
    if (!formData.workTitle?.trim()) {
      toast({ variant: "destructive", title: "Missing field", description: "Work Title is required" })
      return null
    }
    if (!formData.location?.trim()) {
      toast({ variant: "destructive", title: "Missing field", description: "Location is required" })
      return null
    }
    if (!startDate) {
      toast({ variant: "destructive", title: "Missing field", description: "Planned Start Date is required" })
      return null
    }
    if (!endDate) {
      toast({ variant: "destructive", title: "Missing field", description: "Planned End Date is required" })
      return null
    }

    setIsSubmitting(true)
    try {
      const res = await fetch("/api/eptw/permits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          permitType: formData.permitType,
          workOrderNumber: formData.workOrderNumber,
          jobPurpose: formData.jobPurpose,
          workTitle: formData.workTitle,
          workDescription: formData.workDescription,
          location: formData.location,
          plantArea: formData.plantArea,
          equipmentTag: formData.equipmentTag,
          plannedStartDate: startDate.toISOString(),
          plannedEndDate: endDate.toISOString(),
          durationHours: formData.duration ? Number(formData.duration) : null,
          shift: formData.shift,
          priority: formData.priority,
          status: action === "save" ? "Draft" : "Under Review",
          riskLevel: "Low",
        }),
      })

      if (!res.ok) {
        const raw = await res.text()
        console.error("[v0] Error saving permit:", raw)
        let msg = "Failed to save permit. Please try again."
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
        toast({ variant: "destructive", title: "Save failed", description: msg })
        return null
      }

      const created = await res.json().catch(() => null)
      if (created?.id) {
        setPermitId(created.id)
        await fetchAttachments(created.id)
      }

      toast({
        title: action === "submit" ? "Submitted" : "Draft saved",
        description: action === "submit" ? "Permit submitted for review" : "Permit draft created. Upload documents before submitting.",
      })

      return created?.id ?? null
    } catch (err) {
      console.error("[v0] Error saving permit:", err)
      toast({ variant: "destructive", title: "Save failed", description: "Failed to save permit. Please try again." })
      return null
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSubmitForReview = async () => {
    if (!permitId) {
      toast({
        variant: "destructive",
        title: "Save draft first",
        description: "Please save the permit as a draft to generate a permit number before uploading documents.",
      })
      return
    }

    if (missingDocs.length > 0) {
      toast({
        variant: "destructive",
        title: "Missing required documents",
        description: `Please upload: ${missingDocs.join(", ")}`,
      })
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch(`/api/eptw/permits/${encodeURIComponent(permitId)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Under Review" }),
      })

      if (!res.ok) {
        const raw = await res.text()
        console.error("[v0] Error submitting permit:", raw)
        toast({ variant: "destructive", title: "Submit failed", description: "Failed to submit permit. Please try again." })
        return
      }

      toast({ title: "Submitted", description: "Permit submitted for review" })
      onDone?.()
    } catch (err) {
      console.error("[v0] Error submitting permit:", err)
      toast({ variant: "destructive", title: "Submit failed", description: "Failed to submit permit. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpload = async (docType: string, file: File) => {
    const id = permitId ?? (await createPermit("save"))
    if (!id) return

    setIsUploading(true)
    try {
      const fd = new FormData()
      fd.set("docType", docType)
      fd.set("file", file)

      const res = await fetch(`/api/eptw/permits/${encodeURIComponent(id)}/attachments`, {
        method: "POST",
        body: fd,
      })

      const payload = await res.json().catch(() => null)
      if (!res.ok) {
        const msg = payload?.message ? String(payload.message) : "Failed to upload attachment"
        toast({ variant: "destructive", title: "Upload failed", description: msg })
        return
      }

      toast({ title: "Uploaded", description: `${docType} uploaded` })
      await fetchAttachments(id)
    } catch (err) {
      console.error("[v0] Upload error:", err)
      toast({ variant: "destructive", title: "Upload failed", description: "Failed to upload attachment" })
    } finally {
      setIsUploading(false)
    }
  }

  const handleDeleteAttachment = async (attachmentId: string) => {
    if (!permitId) return
    const res = await fetch(`/api/eptw/permits/${encodeURIComponent(permitId)}/attachments/${encodeURIComponent(attachmentId)}`, {
      method: "DELETE",
    })

    if (!res.ok) {
      toast({ variant: "destructive", title: "Delete failed", description: "Failed to delete attachment" })
      return
    }

    toast({ title: "Deleted", description: "Attachment removed" })
    await fetchAttachments(permitId)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">New Safe Work Permit</h2>
          <p className="text-muted-foreground">Create a new permit for planned work activities</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Enter the basic details of the work permit</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="permitType">Permit Type *</Label>
                  <Select
                    value={formData.permitType}
                    onValueChange={(value) => setFormData({ ...formData, permitType: value })}
                  >
                    <SelectTrigger id="permitType">
                      <SelectValue placeholder="Select permit type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cold Work">Cold Work</SelectItem>
                      <SelectItem value="Hot Work">Hot Work</SelectItem>
                      <SelectItem value="Confined Space">Confined Space</SelectItem>
                      <SelectItem value="Line Break">Line Break</SelectItem>
                      <SelectItem value="Extended">Extended Period</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="workOrderNumber">Work Order Number</Label>
                  <Input
                    id="workOrderNumber"
                    placeholder="WO-12345"
                    value={formData.workOrderNumber}
                    onChange={(e) => setFormData({ ...formData, workOrderNumber: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jobPurpose">Job Purpose *</Label>
                  <Select
                    value={formData.jobPurpose}
                    onValueChange={(value) => setFormData({ ...formData, jobPurpose: value })}
                  >
                    <SelectTrigger id="jobPurpose">
                      <SelectValue placeholder="Select job purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Routine Maintenance">Routine Maintenance</SelectItem>
                      <SelectItem value="T&I">Turnaround & Inspection</SelectItem>
                      <SelectItem value="Project">Project Work</SelectItem>
                      <SelectItem value="EDC">Engineering Design Change</SelectItem>
                      <SelectItem value="PMT">Project Management Team</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value) => setFormData({ ...formData, priority: value })}
                  >
                    <SelectTrigger id="priority">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Emergency">Emergency</SelectItem>
                      <SelectItem value="Urgent">Urgent</SelectItem>
                      <SelectItem value="Normal">Normal</SelectItem>
                      <SelectItem value="Routine">Routine</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="workTitle">Work Title *</Label>
                <Input
                  id="workTitle"
                  placeholder="Brief description of the work"
                  value={formData.workTitle}
                  onChange={(e) => setFormData({ ...formData, workTitle: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="workDescription">Work Description</Label>
                <Textarea
                  id="workDescription"
                  placeholder="Detailed description of the work to be performed"
                  rows={4}
                  value={formData.workDescription}
                  onChange={(e) => setFormData({ ...formData, workDescription: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Location Information */}
          <Card>
            <CardHeader>
              <CardTitle>Location Information</CardTitle>
              <CardDescription>Specify where the work will be performed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Plant A - Cooling Water"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="plantArea">Plant Area</Label>
                  <Select
                    value={formData.plantArea}
                    onValueChange={(value) => setFormData({ ...formData, plantArea: value })}
                  >
                    <SelectTrigger id="plantArea">
                      <SelectValue placeholder="Select plant area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Plant A">Plant A</SelectItem>
                      <SelectItem value="Plant B">Plant B</SelectItem>
                      <SelectItem value="Plant C">Plant C</SelectItem>
                      <SelectItem value="Utilities">Utilities</SelectItem>
                      <SelectItem value="Tank Farm">Tank Farm</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="equipmentTag">Equipment Tag</Label>
                  <Input
                    id="equipmentTag"
                    placeholder="e.g., P-101, V-205"
                    value={formData.equipmentTag}
                    onChange={(e) => setFormData({ ...formData, equipmentTag: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Schedule Information */}
          <Card>
            <CardHeader>
              <CardTitle>Schedule Information</CardTitle>
              <CardDescription>Define when the work will be performed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Planned Start Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !startDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {startDate ? format(startDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Planned End Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !endDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {endDate ? format(endDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={endDate} onSelect={setEndDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (hours)</Label>
                  <Input
                    id="duration"
                    type="number"
                    placeholder="8"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shift">Shift</Label>
                  <Select value={formData.shift} onValueChange={(value) => setFormData({ ...formData, shift: value })}>
                    <SelectTrigger id="shift">
                      <SelectValue placeholder="Select shift" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="8-hour">8-hour Shift</SelectItem>
                      <SelectItem value="12-hour">12-hour Shift</SelectItem>
                      <SelectItem value="Extended">Extended Period</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" onClick={handleSubmitForReview} disabled={isSubmitting || !permitId || missingDocs.length > 0}>
                <Send className="w-4 h-4 mr-2" />
                {isSubmitting ? "Submitting..." : "Submit for Review"}
              </Button>
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => createPermit("save")}
                disabled={isSubmitting}
              >
                <Save className="w-4 h-4 mr-2" />
                {isSubmitting ? "Saving..." : "Save as Draft"}
              </Button>
              <Button variant="ghost" className="w-full" onClick={onCancel}>
                Cancel
              </Button>
            </CardContent>
          </Card>

          {/* Required Documents */}
          <Card>
            <CardHeader>
              <CardTitle>Required Documents</CardTitle>
              <CardDescription>Based on permit type</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-sm text-muted-foreground">
                {formData.permitType ? (
                  <div className="space-y-3">
                    {!permitId && (
                      <div className="text-xs">Uploading a file will automatically create a draft permit.</div>
                    )}

                    {missingDocs.length > 0 && permitId && (
                      <div className="text-xs text-destructive">Missing: {missingDocs.join(", ")}</div>
                    )}

                    <div className="space-y-2">
                      {requiredDocs.map((doc) => {
                        const uploaded = uploadedDocTypes.has(doc)
                        const uploadedFiles = attachments.filter((a) => a.docType === doc)

                        return (
                          <div key={doc} className="rounded-md border p-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="font-medium text-foreground">{doc}</div>
                                <div className="text-xs">{uploaded ? "Uploaded" : "Required"}</div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Input
                                  type="file"
                                  disabled={isUploading}
                                  className="max-w-[220px]"
                                  onChange={(e) => {
                                    const f = e.target.files?.[0]
                                    if (!f) return
                                    void handleUpload(doc, f)
                                    e.target.value = ""
                                  }}
                                />
                              </div>
                            </div>

                            {uploadedFiles.length > 0 && (
                              <div className="mt-3 space-y-2">
                                {uploadedFiles.map((f: any) => (
                                  <div key={f.id} className="flex items-center justify-between gap-2">
                                    <a
                                      className="text-xs underline truncate"
                                      href={`/api/eptw/permits/${encodeURIComponent(permitId ?? "")}/attachments/${encodeURIComponent(f.id)}`}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      {f.fileName}
                                    </a>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => void handleDeleteAttachment(f.id)}
                                      disabled={isSubmitting || isUploading}
                                    >
                                      Remove
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  "Select a permit type to see required documents"
                )}
              </div>
            </CardContent>
          </Card>

          {/* Help */}
          <Card>
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>Contact the Permit Coordinator for assistance with permit creation and approval workflows.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
