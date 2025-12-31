"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Eye, MapPin, User } from "lucide-react"

export default function BbsmObservationDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [observation, setObservation] = useState<any>(null)

  useEffect(() => {
    const load = async () => {
      setIsLoading(true)
      try {
        const res = await fetch(`/api/bbsm/observations/${params.id}`)
        if (!res.ok) {
          setObservation(null)
          return
        }
        setObservation(await res.json())
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [params.id])

  if (isLoading) {
    return <div className="p-6 text-muted-foreground">Loading observation...</div>
  }

  if (!observation) {
    return (
      <div className="p-6 space-y-4">
        <div className="text-muted-foreground">Observation not found.</div>
        <Button variant="outline" onClick={() => router.back()}>
          Back
        </Button>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">Observation Details</h1>
          <p className="text-sm text-muted-foreground">{observation.observationNumber ?? `OBS-${observation.id}`}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.back()}>
            Back
          </Button>
          <Button onClick={() => router.push(`/bbsm/observations/${observation.id}/edit`)}>Edit</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Type</h4>
              <p className="mt-1">{observation.type}</p>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Category</h4>
              <Badge variant="outline" className="mt-1">
                {observation.category}
              </Badge>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Location</h4>
              <div className="flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                {observation.location}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Department</h4>
              <p className="mt-1">{observation.department}</p>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Observer</h4>
              <div className="flex items-center gap-1 mt-1">
                <User className="w-3 h-3 text-muted-foreground" />
                {observation.observerName ?? observation.observer_name}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Date</h4>
              <div className="flex items-center gap-1 mt-1">
                <Calendar className="w-3 h-3 text-muted-foreground" />
                {new Date(observation.observationDate ?? observation.observation_date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Priority</h4>
              <Badge variant="outline" className="mt-1">
                {observation.severity}
              </Badge>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Status</h4>
              <Badge variant="outline" className="mt-1">
                {observation.status}
              </Badge>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm text-muted-foreground">Description</h4>
            <p className="mt-1 text-sm">{observation.description}</p>
          </div>

          {observation.immediateAction && (
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Immediate Action</h4>
              <p className="mt-1 text-sm">{observation.immediateAction}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
