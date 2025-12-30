"use client"

import { Button } from "@/components/ui/button"
import { Plus, Filter, Download } from "lucide-react"
import { useState } from "react"
import { ObservationForm } from "./observation-form"
import { ObservationList } from "./observation-list"

export function BBSMObservations() {
  const [currentView, setCurrentView] = useState<"list" | "form">("list")
  const [observations, setObservations] = useState<any[]>([])

  const handleNewObservation = (newObservationData: any) => {
    const newObservation = {
      id: `OBS-${Date.now()}`,
      ...newObservationData,
      date: new Date(),
      status: newObservationData.isDraft ? "draft" : "open",
    }
    setObservations((prev) => [newObservation, ...prev])
    setCurrentView("list")
  }

  const handleUpdateObservation = (updatedObservation: any) => {
    setObservations((prev) => prev.map((obs) => (obs.id === updatedObservation.id ? updatedObservation : obs)))
  }

  if (currentView === "form") {
    return <ObservationForm onClose={() => setCurrentView("list")} onSubmit={handleNewObservation} />
  }

  return (
    <div className="space-y-6 pt-4">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 ml-auto">
        <Button variant="outline" className="gap-2 bg-transparent">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Export
        </Button>
        <Button className="gap-2" onClick={() => setCurrentView("form")}>
          <Plus className="w-4 h-4" />
          New Observation
        </Button>
      </div>

      {/* Observations List */}
      <ObservationList
        observations={observations}
        setObservations={setObservations}
        onUpdateObservation={handleUpdateObservation}
      />
    </div>
  )
}
