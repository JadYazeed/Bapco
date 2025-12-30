"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  CheckSquare,
  Plus,
  Edit,
  Trash2,
  Copy,
  GitBranch,
  Users,
  FileText,
  Settings,
  ChevronRight,
  Eye,
  Shield,
} from "lucide-react"

type ChecklistTemplate = {
  id: string
  name: string
  category: string
  items: number
  status: string
  lastModified: string
  usageCount: number
  description?: string
  checklistItems?: string[]
}

type ApprovalWorkflow = {
  id: string
  name: string
  module: string
  steps: number
  approvers: string[]
  status: string
  avgTime: string
  completionRate: string
  description?: string
  sla?: number
  escalation?: number
}

type UserRole = {
  id: string
  name: string
  description: string
  userCount: number
  permissions: string[]
  moduleAccess: string[]
  status: string
  createdDate: string
  lastModified: string
}

export function SettingsDashboard() {
  const [activeTab, setActiveTab] = useState("checklists")
  const [isNewChecklistOpen, setIsNewChecklistOpen] = useState(false)
  const [isNewWorkflowOpen, setIsNewWorkflowOpen] = useState(false)
  const [isNewRoleOpen, setIsNewRoleOpen] = useState(false)

  const [viewChecklistDialog, setViewChecklistDialog] = useState<ChecklistTemplate | null>(null)
  const [editChecklistDialog, setEditChecklistDialog] = useState<ChecklistTemplate | null>(null)
  const [viewWorkflowDialog, setViewWorkflowDialog] = useState<ApprovalWorkflow | null>(null)
  const [editWorkflowDialog, setEditWorkflowDialog] = useState<ApprovalWorkflow | null>(null)
  const [viewRoleDialog, setViewRoleDialog] = useState<UserRole | null>(null)
  const [editRoleDialog, setEditRoleDialog] = useState<UserRole | null>(null)

  // Dummy data for checklist templates
  const checklistTemplates: ChecklistTemplate[] = [
    {
      id: "CL-001",
      name: "Pre Start-up Safety Review",
      category: "PSSR",
      items: 45,
      status: "active",
      lastModified: "2024-01-15",
      usageCount: 127,
      description: "Comprehensive safety review checklist for equipment start-up procedures",
      checklistItems: [
        "Verify all safety equipment is in place",
        "Check emergency shutdown systems",
        "Confirm proper ventilation",
        "Review operating procedures with team",
        "Inspect fire protection systems",
      ],
    },
    {
      id: "CL-002",
      name: "Emergency Drill Checklist",
      category: "CERP",
      items: 32,
      status: "active",
      lastModified: "2024-01-10",
      usageCount: 89,
      description: "Standard checklist for conducting emergency response drills",
      checklistItems: [
        "Notify all participants",
        "Set up drill scenario",
        "Verify emergency equipment",
        "Document response times",
      ],
    },
    {
      id: "CL-003",
      name: "Safety Observation Form",
      category: "BBSM",
      items: 28,
      status: "active",
      lastModified: "2024-01-08",
      usageCount: 1247,
      description: "Behavioral-based safety observation checklist",
      checklistItems: [
        "Observe PPE usage",
        "Check work procedures",
        "Identify at-risk behaviors",
        "Document safe practices",
      ],
    },
    {
      id: "CL-004",
      name: "Risk Assessment Template",
      category: "RTSB",
      items: 38,
      status: "active",
      lastModified: "2024-01-05",
      usageCount: 156,
      description: "Comprehensive risk assessment and barrier verification",
      checklistItems: ["Identify hazards", "Assess risk levels", "Verify control measures", "Document barriers"],
    },
    {
      id: "CL-005",
      name: "Industrial Hygiene Assessment",
      category: "OHIH",
      items: 52,
      status: "draft",
      lastModified: "2024-01-12",
      usageCount: 0,
      description: "Workplace exposure monitoring and assessment checklist",
      checklistItems: [
        "Measure noise levels",
        "Test air quality",
        "Check ventilation systems",
        "Document exposure levels",
      ],
    },
  ]

  // Dummy data for approval workflows
  const approvalWorkflows: ApprovalWorkflow[] = [
    {
      id: "WF-001",
      name: "PSSR Approval Process",
      module: "PSSR",
      steps: 4,
      approvers: ["Safety Manager", "Operations Manager", "Plant Manager", "HSE Director"],
      status: "active",
      avgTime: "3.2 days",
      completionRate: "94%",
      description: "Multi-step approval process for pre-start safety reviews",
      sla: 5,
      escalation: 3,
    },
    {
      id: "WF-002",
      name: "Emergency Plan Approval",
      module: "CERP",
      steps: 3,
      approvers: ["Emergency Coordinator", "Safety Manager", "Site Director"],
      status: "active",
      avgTime: "2.1 days",
      completionRate: "98%",
      description: "Approval workflow for emergency response plans",
      sla: 3,
      escalation: 2,
    },
    {
      id: "WF-003",
      name: "Risk Assessment Approval",
      module: "RTSB",
      steps: 5,
      approvers: ["Risk Analyst", "Safety Engineer", "Operations Manager", "Technical Director", "HSE Director"],
      status: "active",
      avgTime: "4.5 days",
      completionRate: "89%",
      description: "Comprehensive risk assessment approval chain",
      sla: 7,
      escalation: 4,
    },
    {
      id: "WF-004",
      name: "SDS Review Workflow",
      module: "PSDS",
      steps: 3,
      approvers: ["Product Steward", "Safety Manager", "Regulatory Compliance"],
      status: "active",
      avgTime: "1.8 days",
      completionRate: "96%",
      description: "Safety data sheet review and approval process",
      sla: 2,
      escalation: 1,
    },
    {
      id: "WF-005",
      name: "Incident Investigation Approval",
      module: "BBSM",
      steps: 4,
      approvers: ["Investigator", "Safety Manager", "Operations Manager", "HSE Director"],
      status: "draft",
      avgTime: "N/A",
      completionRate: "N/A",
      description: "Incident investigation report approval workflow",
      sla: 5,
      escalation: 3,
    },
  ]

  // Dummy data for user roles including Medical Vendor
  const userRoles: UserRole[] = [
    {
      id: "UR-001",
      name: "HSE Director",
      description: "Full system access with administrative privileges for all QHSE modules",
      userCount: 3,
      permissions: ["Create", "Read", "Update", "Delete", "Approve", "Admin"],
      moduleAccess: ["All Modules"],
      status: "active",
      createdDate: "2023-06-15",
      lastModified: "2024-01-10",
    },
    {
      id: "UR-002",
      name: "Safety Manager",
      description: "Manage safety observations, incidents, and approve safety-related documents",
      userCount: 8,
      permissions: ["Create", "Read", "Update", "Approve"],
      moduleAccess: ["BBSM", "Incident Management", "CERP", "Audit & Inspections"],
      status: "active",
      createdDate: "2023-06-15",
      lastModified: "2024-01-08",
    },
    {
      id: "UR-003",
      name: "Operations Manager",
      description: "Oversee operational permits, PSSR, and approve work-related activities",
      userCount: 12,
      permissions: ["Create", "Read", "Update", "Approve"],
      moduleAccess: ["ePTW", "PSSR", "SIMOPS", "Risk Management"],
      status: "active",
      createdDate: "2023-06-15",
      lastModified: "2024-01-05",
    },
    {
      id: "UR-004",
      name: "Medical Vendor",
      description:
        "External medical service provider with access to occupational health records and medical surveillance",
      userCount: 5,
      permissions: ["Read", "Update"],
      moduleAccess: ["Occupational Hygiene"],
      status: "active",
      createdDate: "2023-08-20",
      lastModified: "2024-01-12",
    },
    {
      id: "UR-005",
      name: "Environmental Officer",
      description: "Manage environmental compliance, monitoring, and reporting activities",
      userCount: 6,
      permissions: ["Create", "Read", "Update"],
      moduleAccess: ["Environment Management", "HSE Report Hub"],
      status: "active",
      createdDate: "2023-07-10",
      lastModified: "2024-01-15",
    },
    {
      id: "UR-006",
      name: "Auditor",
      description: "Conduct audits and inspections across all modules with read-only access",
      userCount: 4,
      permissions: ["Read", "Create Reports"],
      moduleAccess: ["Audit & Inspections", "All Modules (Read-Only)"],
      status: "active",
      createdDate: "2023-06-20",
      lastModified: "2024-01-03",
    },
    {
      id: "UR-007",
      name: "Contractor",
      description: "Limited access for external contractors to submit permits and observations",
      userCount: 45,
      permissions: ["Create", "Read"],
      moduleAccess: ["ePTW", "BBSM"],
      status: "active",
      createdDate: "2023-09-01",
      lastModified: "2024-01-14",
    },
    {
      id: "UR-008",
      name: "Risk Analyst",
      description: "Analyze and assess risks, manage risk register and CAPA activities",
      userCount: 7,
      permissions: ["Create", "Read", "Update"],
      moduleAccess: ["Risk Management", "Correct-Prevent Action", "Safety Barrier Management"],
      status: "active",
      createdDate: "2023-07-25",
      lastModified: "2024-01-11",
    },
  ]

  const handleViewChecklist = (template: ChecklistTemplate) => {
    setViewChecklistDialog(template)
  }

  const handleEditChecklist = (template: ChecklistTemplate) => {
    setEditChecklistDialog(template)
  }

  const handleDuplicateChecklist = (template: ChecklistTemplate) => {
    const duplicated = {
      ...template,
      id: `CL-${String(checklistTemplates.length + 1).padStart(3, "0")}`,
      name: `${template.name} (Copy)`,
      status: "draft",
      usageCount: 0,
      lastModified: new Date().toISOString().split("T")[0],
    }
    setEditChecklistDialog(duplicated)
  }

  const handleViewWorkflow = (workflow: ApprovalWorkflow) => {
    setViewWorkflowDialog(workflow)
  }

  const handleEditWorkflow = (workflow: ApprovalWorkflow) => {
    setEditWorkflowDialog(workflow)
  }

  const handleDuplicateWorkflow = (workflow: ApprovalWorkflow) => {
    const duplicated = {
      ...workflow,
      id: `WF-${String(approvalWorkflows.length + 1).padStart(3, "0")}`,
      name: `${workflow.name} (Copy)`,
      status: "draft",
      avgTime: "N/A",
      completionRate: "N/A",
    }
    setEditWorkflowDialog(duplicated)
  }

  const handleViewRole = (role: UserRole) => {
    setViewRoleDialog(role)
  }

  const handleEditRole = (role: UserRole) => {
    setEditRoleDialog(role)
  }

  const handleDuplicateRole = (role: UserRole) => {
    const duplicated = {
      ...role,
      id: `UR-${String(userRoles.length + 1).padStart(3, "0")}`,
      name: `${role.name} (Copy)`,
      status: "draft",
      userCount: 0,
      createdDate: new Date().toISOString().split("T")[0],
      lastModified: new Date().toISOString().split("T")[0],
    }
    setEditRoleDialog(duplicated)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end items-center gap-2">
        <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
          <Settings className="w-3 h-3 mr-1" />
          System Configuration
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full lg:w-auto grid-cols-3 lg:inline-flex">
          <TabsTrigger value="checklists" className="gap-2">
            <CheckSquare className="w-4 h-4" />
            Checklists Engine
          </TabsTrigger>
          <TabsTrigger value="workflows" className="gap-2">
            <GitBranch className="w-4 h-4" />
            Approval Workflows
          </TabsTrigger>
          <TabsTrigger value="roles" className="gap-2">
            <Shield className="w-4 h-4" />
            User Role
          </TabsTrigger>
        </TabsList>

        {/* Checklists Engine Tab */}
        <TabsContent value="checklists" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-semibold">Checklist Templates</h2>
              <p className="text-sm text-muted-foreground">Create and manage reusable checklist templates</p>
            </div>
            <Dialog open={isNewChecklistOpen} onOpenChange={setIsNewChecklistOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  New Template
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create Checklist Template</DialogTitle>
                  <DialogDescription>Define a new checklist template for your QHSE processes</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="template-name">Template Name</Label>
                      <Input id="template-name" placeholder="e.g., Safety Inspection Checklist" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category/Module</Label>
                      <Select>
                        <SelectTrigger id="category">
                          <SelectValue placeholder="Select module" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bbsm">BBSM</SelectItem>
                          <SelectItem value="cerp">CERP</SelectItem>
                          <SelectItem value="ohih">OHIH</SelectItem>
                          <SelectItem value="rtsb">RTSB</SelectItem>
                          <SelectItem value="psds">PSDS</SelectItem>
                          <SelectItem value="pssr">PSSR</SelectItem>
                          <SelectItem value="scrp">SCRP</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Describe the purpose of this checklist..." rows={3} />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Checklist Items</Label>
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <Plus className="w-3 h-3" />
                        Add Item
                      </Button>
                    </div>
                    <div className="space-y-2 border rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <Input placeholder="Item 1: Check safety equipment" className="flex-1" />
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input placeholder="Item 2: Verify emergency exits" className="flex-1" />
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsNewChecklistOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsNewChecklistOpen(false)}>Create Template</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {checklistTemplates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{template.name}</h3>
                            <Badge variant={template.status === "active" ? "default" : "secondary"}>
                              {template.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">ID: {template.id}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          <span>{template.items} items</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <CheckSquare className="w-4 h-4" />
                          <span>Used {template.usageCount} times</span>
                        </div>
                        <Badge variant="outline">{template.category}</Badge>
                        <span>Modified: {template.lastModified}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleViewChecklist(template)}
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleEditChecklist(template)}
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleDuplicateChecklist(template)}
                      >
                        <Copy className="w-4 h-4" />
                        Duplicate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Approval Workflows Tab */}
        <TabsContent value="workflows" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-semibold">Approval Workflows</h2>
              <p className="text-sm text-muted-foreground">Configure multi-step approval processes</p>
            </div>
            <Dialog open={isNewWorkflowOpen} onOpenChange={setIsNewWorkflowOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  New Workflow
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create Approval Workflow</DialogTitle>
                  <DialogDescription>Define a new multi-step approval process</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="workflow-name">Workflow Name</Label>
                      <Input id="workflow-name" placeholder="e.g., Document Approval Process" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="module">Module</Label>
                      <Select>
                        <SelectTrigger id="module">
                          <SelectValue placeholder="Select module" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bbsm">BBSM</SelectItem>
                          <SelectItem value="cerp">CERP</SelectItem>
                          <SelectItem value="ohih">OHIH</SelectItem>
                          <SelectItem value="rtsb">RTSB</SelectItem>
                          <SelectItem value="psds">PSDS</SelectItem>
                          <SelectItem value="pssr">PSSR</SelectItem>
                          <SelectItem value="scrp">SCRP</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="workflow-description">Description</Label>
                    <Textarea
                      id="workflow-description"
                      placeholder="Describe when this workflow should be used..."
                      rows={2}
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Approval Steps</Label>
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <Plus className="w-3 h-3" />
                        Add Step
                      </Button>
                    </div>
                    <div className="space-y-3 border rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                          1
                        </div>
                        <div className="flex-1 space-y-2">
                          <Input placeholder="Step name (e.g., Initial Review)" />
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select approver role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="safety-manager">Safety Manager</SelectItem>
                              <SelectItem value="operations-manager">Operations Manager</SelectItem>
                              <SelectItem value="plant-manager">Plant Manager</SelectItem>
                              <SelectItem value="hse-director">HSE Director</SelectItem>
                              <SelectItem value="technical-director">Technical Director</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                          2
                        </div>
                        <div className="flex-1 space-y-2">
                          <Input placeholder="Step name (e.g., Technical Review)" />
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select approver role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="safety-manager">Safety Manager</SelectItem>
                              <SelectItem value="operations-manager">Operations Manager</SelectItem>
                              <SelectItem value="plant-manager">Plant Manager</SelectItem>
                              <SelectItem value="hse-director">HSE Director</SelectItem>
                              <SelectItem value="technical-director">Technical Director</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sla">SLA (Days)</Label>
                      <Input id="sla" type="number" placeholder="e.g., 5" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="escalation">Escalation After (Days)</Label>
                      <Input id="escalation" type="number" placeholder="e.g., 3" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsNewWorkflowOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsNewWorkflowOpen(false)}>Create Workflow</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {approvalWorkflows.map((workflow) => (
              <Card key={workflow.id} className="hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{workflow.name}</h3>
                            <Badge variant={workflow.status === "active" ? "default" : "secondary"}>
                              {workflow.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">ID: {workflow.id}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <GitBranch className="w-4 h-4" />
                          <span>{workflow.steps} steps</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{workflow.approvers.length} approvers</span>
                        </div>
                        <Badge variant="outline">{workflow.module}</Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Avg Time:</span>
                          <Badge variant="secondary">{workflow.avgTime}</Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Completion Rate:</span>
                          <Badge variant="secondary">{workflow.completionRate}</Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground">Approval Chain:</p>
                        <div className="flex flex-wrap items-center gap-2">
                          {workflow.approvers.map((approver, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {index + 1}. {approver}
                              </Badge>
                              {index < workflow.approvers.length - 1 && (
                                <ChevronRight className="w-3 h-3 text-muted-foreground" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleViewWorkflow(workflow)}
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleEditWorkflow(workflow)}
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleDuplicateWorkflow(workflow)}
                      >
                        <Copy className="w-4 h-4" />
                        Duplicate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-semibold">User Roles</h2>
              <p className="text-sm text-muted-foreground">Manage user roles and permissions across modules</p>
            </div>
            <Dialog open={isNewRoleOpen} onOpenChange={setIsNewRoleOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  New Role
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create User Role</DialogTitle>
                  <DialogDescription>
                    Define a new user role with specific permissions and module access
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="role-name">Role Name</Label>
                    <Input id="role-name" placeholder="e.g., Safety Coordinator" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role-description">Description</Label>
                    <Textarea
                      id="role-description"
                      placeholder="Describe the responsibilities and scope of this role..."
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Permissions</Label>
                    <div className="grid grid-cols-2 gap-2 border rounded-lg p-4">
                      {["Create", "Read", "Update", "Delete", "Approve", "Admin"].map((permission) => (
                        <label key={permission} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">{permission}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Module Access</Label>
                    <div className="grid grid-cols-2 gap-2 border rounded-lg p-4 max-h-48 overflow-y-auto">
                      {[
                        "BBSM",
                        "CERP",
                        "OHIH",
                        "PSSR",
                        "PSDS",
                        "RTSB",
                        "ePTW",
                        "eMOC",
                        "Incident Management",
                        "Correct-Prevent Action",
                        "Audit & Inspections",
                        "Environment Management",
                        "Risk Management",
                        "HSE Report Hub",
                      ].map((module) => (
                        <label key={module} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">{module}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsNewRoleOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsNewRoleOpen(false)}>Create Role</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {userRoles.map((role) => (
              <Card key={role.id} className="hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{role.name}</h3>
                            <Badge variant={role.status === "active" ? "default" : "secondary"}>{role.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">ID: {role.id}</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{role.userCount} users</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield className="w-4 h-4" />
                          <span>{role.permissions.length} permissions</span>
                        </div>
                        <span>Modified: {role.lastModified}</span>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground">Permissions:</p>
                        <div className="flex flex-wrap gap-2">
                          {role.permissions.map((permission) => (
                            <Badge key={permission} variant="outline" className="text-xs">
                              {permission}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground">Module Access:</p>
                        <div className="flex flex-wrap gap-2">
                          {role.moduleAccess.map((module) => (
                            <Badge key={module} variant="secondary" className="text-xs">
                              {module}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleViewRole(role)}
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleEditRole(role)}
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => handleDuplicateRole(role)}
                      >
                        <Copy className="w-4 h-4" />
                        Duplicate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={!!viewChecklistDialog} onOpenChange={() => setViewChecklistDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>View Checklist Template</DialogTitle>
            <DialogDescription>Read-only view of checklist template details</DialogDescription>
          </DialogHeader>
          {viewChecklistDialog && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Template ID</Label>
                  <p className="font-medium">{viewChecklistDialog.id}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge variant={viewChecklistDialog.status === "active" ? "default" : "secondary"}>
                    {viewChecklistDialog.status}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Template Name</Label>
                <p className="font-medium">{viewChecklistDialog.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Category/Module</Label>
                  <Badge variant="outline">{viewChecklistDialog.category}</Badge>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Total Items</Label>
                  <p className="font-medium">{viewChecklistDialog.items}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Description</Label>
                <p className="text-sm">{viewChecklistDialog.description || "No description provided"}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Checklist Items</Label>
                <div className="space-y-2 border rounded-lg p-4">
                  {viewChecklistDialog.checklistItems?.map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 mt-0.5 text-muted-foreground" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Usage Count</Label>
                  <p className="font-medium">{viewChecklistDialog.usageCount} times</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Last Modified</Label>
                  <p className="font-medium">{viewChecklistDialog.lastModified}</p>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setViewChecklistDialog(null)}>
              Close
            </Button>
            <Button
              onClick={() => {
                if (viewChecklistDialog) {
                  handleEditChecklist(viewChecklistDialog)
                  setViewChecklistDialog(null)
                }
              }}
            >
              Edit Template
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editChecklistDialog} onOpenChange={() => setEditChecklistDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editChecklistDialog?.name.includes("(Copy)") ? "Duplicate" : "Edit"} Checklist Template
            </DialogTitle>
            <DialogDescription>
              {editChecklistDialog?.name.includes("(Copy)")
                ? "Create a copy of this checklist template"
                : "Update checklist template details"}
            </DialogDescription>
          </DialogHeader>
          {editChecklistDialog && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-template-name">Template Name</Label>
                  <Input
                    id="edit-template-name"
                    defaultValue={editChecklistDialog.name}
                    placeholder="e.g., Safety Inspection Checklist"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-category">Category/Module</Label>
                  <Select defaultValue={editChecklistDialog.category.toLowerCase()}>
                    <SelectTrigger id="edit-category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bbsm">BBSM</SelectItem>
                      <SelectItem value="cerp">CERP</SelectItem>
                      <SelectItem value="ohih">OHIH</SelectItem>
                      <SelectItem value="rtsb">RTSB</SelectItem>
                      <SelectItem value="psds">PSDS</SelectItem>
                      <SelectItem value="pssr">PSSR</SelectItem>
                      <SelectItem value="scrp">SCRP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  defaultValue={editChecklistDialog.description}
                  placeholder="Describe the purpose of this checklist..."
                  rows={3}
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Checklist Items</Label>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Plus className="w-3 h-3" />
                    Add Item
                  </Button>
                </div>
                <div className="space-y-2 border rounded-lg p-4">
                  {editChecklistDialog.checklistItems?.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input defaultValue={item} className="flex-1" />
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditChecklistDialog(null)}>
              Cancel
            </Button>
            <Button onClick={() => setEditChecklistDialog(null)}>
              {editChecklistDialog?.name.includes("(Copy)") ? "Create Copy" : "Save Changes"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewWorkflowDialog} onOpenChange={() => setViewWorkflowDialog(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>View Approval Workflow</DialogTitle>
            <DialogDescription>Read-only view of approval workflow details</DialogDescription>
          </DialogHeader>
          {viewWorkflowDialog && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Workflow ID</Label>
                  <p className="font-medium">{viewWorkflowDialog.id}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge variant={viewWorkflowDialog.status === "active" ? "default" : "secondary"}>
                    {viewWorkflowDialog.status}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Workflow Name</Label>
                <p className="font-medium">{viewWorkflowDialog.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Module</Label>
                  <Badge variant="outline">{viewWorkflowDialog.module}</Badge>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Total Steps</Label>
                  <p className="font-medium">{viewWorkflowDialog.steps}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Description</Label>
                <p className="text-sm">{viewWorkflowDialog.description || "No description provided"}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Approval Chain</Label>
                <div className="space-y-3 border rounded-lg p-4">
                  {viewWorkflowDialog.approvers.map((approver, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{approver}</p>
                        <p className="text-xs text-muted-foreground">Step {index + 1} Approver</p>
                      </div>
                      {index < viewWorkflowDialog.approvers.length - 1 && (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">SLA</Label>
                  <p className="font-medium">{viewWorkflowDialog.sla} days</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Escalation After</Label>
                  <p className="font-medium">{viewWorkflowDialog.escalation} days</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Average Time</Label>
                  <Badge variant="secondary">{viewWorkflowDialog.avgTime}</Badge>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Completion Rate</Label>
                  <Badge variant="secondary">{viewWorkflowDialog.completionRate}</Badge>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setViewWorkflowDialog(null)}>
              Close
            </Button>
            <Button
              onClick={() => {
                if (viewWorkflowDialog) {
                  handleEditWorkflow(viewWorkflowDialog)
                  setViewWorkflowDialog(null)
                }
              }}
            >
              Edit Workflow
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editWorkflowDialog} onOpenChange={() => setEditWorkflowDialog(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editWorkflowDialog?.name.includes("(Copy)") ? "Duplicate" : "Edit"} Approval Workflow
            </DialogTitle>
            <DialogDescription>
              {editWorkflowDialog?.name.includes("(Copy)")
                ? "Create a copy of this approval workflow"
                : "Update approval workflow details"}
            </DialogDescription>
          </DialogHeader>
          {editWorkflowDialog && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-workflow-name">Workflow Name</Label>
                  <Input
                    id="edit-workflow-name"
                    defaultValue={editWorkflowDialog.name}
                    placeholder="e.g., Document Approval Process"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-module">Module</Label>
                  <Select defaultValue={editWorkflowDialog.module.toLowerCase()}>
                    <SelectTrigger id="edit-module">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bbsm">BBSM</SelectItem>
                      <SelectItem value="cerp">CERP</SelectItem>
                      <SelectItem value="ohih">OHIH</SelectItem>
                      <SelectItem value="rtsb">RTSB</SelectItem>
                      <SelectItem value="psds">PSDS</SelectItem>
                      <SelectItem value="pssr">PSSR</SelectItem>
                      <SelectItem value="scrp">SCRP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-workflow-description">Description</Label>
                <Textarea
                  id="edit-workflow-description"
                  defaultValue={editWorkflowDialog.description}
                  placeholder="Describe when this workflow should be used..."
                  rows={2}
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Approval Steps</Label>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Plus className="w-3 h-3" />
                    Add Step
                  </Button>
                </div>
                <div className="space-y-3 border rounded-lg p-4">
                  {editWorkflowDialog.approvers.map((approver, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1 space-y-2">
                        <Input defaultValue={`Step ${index + 1}`} placeholder="Step name" />
                        <Input defaultValue={approver} placeholder="Approver role" />
                      </div>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-sla">SLA (Days)</Label>
                  <Input id="edit-sla" type="number" defaultValue={editWorkflowDialog.sla} placeholder="e.g., 5" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-escalation">Escalation After (Days)</Label>
                  <Input
                    id="edit-escalation"
                    type="number"
                    defaultValue={editWorkflowDialog.escalation}
                    placeholder="e.g., 3"
                  />
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditWorkflowDialog(null)}>
              Cancel
            </Button>
            <Button onClick={() => setEditWorkflowDialog(null)}>
              {editWorkflowDialog?.name.includes("(Copy)") ? "Create Copy" : "Save Changes"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewRoleDialog} onOpenChange={() => setViewRoleDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>View User Role</DialogTitle>
            <DialogDescription>Read-only view of user role details</DialogDescription>
          </DialogHeader>
          {viewRoleDialog && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Role ID</Label>
                  <p className="font-medium">{viewRoleDialog.id}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge variant={viewRoleDialog.status === "active" ? "default" : "secondary"}>
                    {viewRoleDialog.status}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Role Name</Label>
                <p className="font-medium">{viewRoleDialog.name}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Description</Label>
                <p className="text-sm">{viewRoleDialog.description}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Permissions</Label>
                <div className="flex flex-wrap gap-2">
                  {viewRoleDialog.permissions.map((permission) => (
                    <Badge key={permission} variant="outline">
                      {permission}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Module Access</Label>
                <div className="flex flex-wrap gap-2">
                  {viewRoleDialog.moduleAccess.map((module) => (
                    <Badge key={module} variant="secondary">
                      {module}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Assigned Users</Label>
                  <p className="font-medium">{viewRoleDialog.userCount} users</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Last Modified</Label>
                  <p className="font-medium">{viewRoleDialog.lastModified}</p>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setViewRoleDialog(null)}>
              Close
            </Button>
            <Button
              onClick={() => {
                if (viewRoleDialog) {
                  handleEditRole(viewRoleDialog)
                  setViewRoleDialog(null)
                }
              }}
            >
              Edit Role
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editRoleDialog} onOpenChange={() => setEditRoleDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editRoleDialog?.name.includes("(Copy)") ? "Duplicate" : "Edit"} User Role</DialogTitle>
            <DialogDescription>
              {editRoleDialog?.name.includes("(Copy)")
                ? "Create a copy of this user role"
                : "Update user role details and permissions"}
            </DialogDescription>
          </DialogHeader>
          {editRoleDialog && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-role-name">Role Name</Label>
                <Input id="edit-role-name" defaultValue={editRoleDialog.name} placeholder="e.g., Safety Coordinator" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-role-description">Description</Label>
                <Textarea
                  id="edit-role-description"
                  defaultValue={editRoleDialog.description}
                  placeholder="Describe the responsibilities and scope of this role..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Permissions</Label>
                <div className="grid grid-cols-2 gap-2 border rounded-lg p-4">
                  {["Create", "Read", "Update", "Delete", "Approve", "Admin"].map((permission) => (
                    <label key={permission} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="rounded"
                        defaultChecked={editRoleDialog.permissions.includes(permission)}
                      />
                      <span className="text-sm">{permission}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Module Access</Label>
                <div className="grid grid-cols-2 gap-2 border rounded-lg p-4 max-h-48 overflow-y-auto">
                  {[
                    "BBSM",
                    "CERP",
                    "OHIH",
                    "PSSR",
                    "PSDS",
                    "RTSB",
                    "ePTW",
                    "eMOC",
                    "Incident Management",
                    "Correct-Prevent Action",
                    "Audit & Inspections",
                    "Environment Management",
                    "Risk Management",
                    "HSE Report Hub",
                  ].map((module) => (
                    <label key={module} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="rounded"
                        defaultChecked={editRoleDialog.moduleAccess.some((m) => m.includes(module))}
                      />
                      <span className="text-sm">{module}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditRoleDialog(null)}>
              Cancel
            </Button>
            <Button onClick={() => setEditRoleDialog(null)}>
              {editRoleDialog?.name.includes("(Copy)") ? "Create Copy" : "Save Changes"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
