"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

type PermitDetailsDialogProps = {
  permitId: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PermitDetailsDialog({ permitId, open, onOpenChange }: PermitDetailsDialogProps) {
  const [loading, setLoading] = useState(false)
  const [permit, setPermit] = useState<any | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open || !permitId) return

    let cancelled = false

    const run = async () => {
      setLoading(true)
      setError(null)
      setPermit(null)

      try {
        const res = await fetch(`/api/eptw/permits/${permitId}`)
        const payload = await res.json().catch(() => null)
        if (!res.ok || !payload) {
          throw new Error(payload?.message || "Failed to load permit")
        }

        if (!cancelled) setPermit(payload)
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    run()

    return () => {
      cancelled = true
    }
  }, [open, permitId])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Permit Details</DialogTitle>
          <DialogDescription>Review the selected permit information.</DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="text-sm text-muted-foreground">Loading...</div>
        ) : error ? (
          <div className="text-sm text-destructive">{error}</div>
        ) : !permit ? (
          <div className="text-sm text-muted-foreground">No permit found.</div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">{permit.permitNumber}</Badge>
              <Badge variant="secondary">{permit.status}</Badge>
              <Badge variant="outline">{permit.riskLevel}</Badge>
              <Badge variant="outline">{permit.permitType}</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-muted-foreground">Work Title</div>
                <div className="text-sm font-medium">{permit.workTitle}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Job Purpose</div>
                <div className="text-sm font-medium">{permit.jobPurpose || "-"}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Work Order #</div>
                <div className="text-sm font-medium">{permit.workOrderNumber || "-"}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Location</div>
                <div className="text-sm font-medium">{permit.location}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Plant Area</div>
                <div className="text-sm font-medium">{permit.plantArea || "-"}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Equipment Tag</div>
                <div className="text-sm font-medium">{permit.equipmentTag || "-"}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Planned Start</div>
                <div className="text-sm font-medium">
                  {permit.plannedStartDate ? new Date(permit.plannedStartDate).toLocaleString() : "-"}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Planned End</div>
                <div className="text-sm font-medium">
                  {permit.plannedEndDate ? new Date(permit.plannedEndDate).toLocaleString() : "-"}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Duration (hours)</div>
                <div className="text-sm font-medium">{permit.durationHours ?? "-"}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Priority</div>
                <div className="text-sm font-medium">{permit.priority || "-"}</div>
              </div>
            </div>

            <div>
              <div className="text-xs text-muted-foreground">Work Description</div>
              <div className="text-sm whitespace-pre-wrap">{permit.workDescription || "-"}</div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
