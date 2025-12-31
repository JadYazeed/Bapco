"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ObservationForm } from "@/components/bbsm/observation-form"

export default function BbsmObservationEditPage({ params }: { params: { id: string } }) {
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
    <div className="p-6">
      <ObservationForm
        editMode
        observationData={observation}
        onClose={() => router.back()}
        onSubmit={() => router.push(`/bbsm/observations/${params.id}`)}
      />
    </div>
  )
}
