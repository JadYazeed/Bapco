"use client"

import { Button } from "@/components/ui/button"
import { Plus, Filter, Download } from "lucide-react"
import { useState } from "react"
import { ObservationForm } from "./observation-form"
import { ObservationList } from "./observation-list"

export function BBSMObservations() {
  const [currentView, setCurrentView] = useState<"list" | "form">("list")
  const [reloadKey, setReloadKey] = useState(0)

  const handleNewObservation = (newObservationData: any) => {
    setCurrentView("list")
    setReloadKey((k) => k + 1)
  }

  const handleUpdateObservation = (updatedObservation: any) => {
    setReloadKey((k) => k + 1)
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
        reloadKey={reloadKey}
        onUpdateObservation={handleUpdateObservation}
      />
    </div>
  )
}
