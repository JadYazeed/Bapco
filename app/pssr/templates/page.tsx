"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, FileText, Copy } from "lucide-react"

export default function PSSRTemplatesPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const templates = [
    {
      id: "TMPL-001",
      name: "Standard Equipment PSSR",
      description: "General template for standard equipment pre-startup safety reviews",
      category: "Equipment",
      items: 45,
      lastUsed: "2024-01-15",
      usageCount: 127,
    },
    {
      id: "TMPL-002",
      name: "Pressure Vessel PSSR",
      description: "Specialized template for pressure vessel safety reviews with enhanced checks",
      category: "Pressure Equipment",
      items: 62,
      lastUsed: "2024-01-12",
      usageCount: 89,
    },
    {
      id: "TMPL-003",
      name: "Heat Exchanger PSSR",
      description: "Template for heat exchanger systems including thermal and pressure checks",
      category: "Heat Transfer",
      items: 38,
      lastUsed: "2024-01-10",
      usageCount: 56,
    },
    {
      id: "TMPL-004",
      name: "Piping System PSSR",
      description: "Comprehensive template for piping system reviews and integrity checks",
      category: "Piping",
      items: 52,
      lastUsed: "2024-01-08",
      usageCount: 73,
    },
    {
      id: "TMPL-005",
      name: "Rotating Equipment PSSR",
      description: "Template for pumps, compressors, and other rotating equipment",
      category: "Rotating Equipment",
      items: 48,
      lastUsed: "2024-01-05",
      usageCount: 64,
    },
    {
      id: "TMPL-006",
      name: "Electrical Systems PSSR",
      description: "Safety review template for electrical systems and instrumentation",
      category: "Electrical",
      items: 41,
      lastUsed: "2024-01-03",
      usageCount: 42,
    },
    {
      id: "TMPL-007",
      name: "Process Control PSSR",
      description: "Template for process control systems and automation reviews",
      category: "Control Systems",
      items: 55,
      lastUsed: "2023-12-28",
      usageCount: 38,
    },
    {
      id: "TMPL-008",
      name: "Safety Systems PSSR",
      description: "Dedicated template for safety instrumented systems (SIS) reviews",
      category: "Safety Systems",
      items: 67,
      lastUsed: "2023-12-25",
      usageCount: 51,
    },
  ]

  const filteredTemplates = templates.filter(
    (template) =>
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleUseTemplate = (templateId: string) => {
    // Navigate to new PSSR page with template pre-selected
    router.push(`/pssr/new?template=${templateId}`)
  }

  const handleDuplicateTemplate = (templateId: string) => {
    console.log("Duplicating template:", templateId)
    // Here you would create a copy of the template
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => router.push("/")} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to PSSR Dashboard
            </Button>
          </div>
        </div>

        {/* Page Title */}
        <div>
          <h1 className="text-3xl font-bold">PSSR Templates</h1>
          <p className="text-muted-foreground mt-2">
            Select a template to start a new PSSR review with pre-configured checklists and requirements
          </p>
        </div>

        {/* Search Bar */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search templates by name, category, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <FileText className="w-8 h-8 text-blue-600" />
                  <Badge variant="outline">{template.category}</Badge>
                </div>
                <CardTitle className="mt-4">{template.name}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{template.items} checklist items</span>
                  <span>Used {template.usageCount}x</span>
                </div>
                <div className="text-xs text-muted-foreground">Last used: {template.lastUsed}</div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => handleUseTemplate(template.id)}>
                    Use Template
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleDuplicateTemplate(template.id)}
                    title="Duplicate template"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No templates found</h3>
              <p className="text-muted-foreground">Try adjusting your search query</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
