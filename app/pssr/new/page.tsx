"use client"
import { useRouter } from "next/navigation"
import { PSSRForm } from "@/components/pssr/pssr-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function NewPSSRPage() {
  const router = useRouter()

  const handleSave = (data: any) => {
    console.log("New PSSR saved:", data)
    // Here you would typically save to your backend
    // Then navigate back to the PSSR dashboard
    router.push("/")
  }

  const handleCancel = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <Button variant="ghost" onClick={handleCancel} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to PSSR Dashboard
        </Button>

        <PSSRForm onClose={handleCancel} onSave={handleSave} />
      </div>
    </div>
  )
}
