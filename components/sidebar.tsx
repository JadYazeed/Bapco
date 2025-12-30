"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertTriangle,
  BarChart3,
  FileText,
  Settings,
  Menu,
  X,
  Eye,
  Users,
  MapPin,
  TrendingUp,
  Bell,
  Shield,
  Activity,
  ChevronDown,
  ChevronRight,
  Search,
  Calendar,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeModule: string
  onModuleChange: (module: string) => void
  isMobileOpen: boolean
  onMobileToggle: () => void
}

export function Sidebar({ activeModule, onModuleChange, isMobileOpen, onMobileToggle }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [expandedMenus, setExpandedMenus] = useState<string[]>([])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
      if (window.innerWidth < 1024) {
        setIsCollapsed(false)
      }
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const activeParent = modules.find((m) => m.subItems?.some((sub) => sub.id === activeModule))
    if (activeParent && !expandedMenus.includes(activeParent.id)) {
      setExpandedMenus([...expandedMenus, activeParent.id])
    }
  }, [activeModule])

  const modules = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: BarChart3,
      description: "",
    },
    {
      id: "eptw",
      name: "ePTW",
      icon: FileText,
      description: "",
      subItems: [
        { id: "eptw-dashboard", name: "Dashboard", icon: BarChart3 },
        { id: "eptw-permits", name: "Permits", icon: FileText },
        { id: "eptw-jsa-rams", name: "JSA/RAMS", icon: AlertTriangle },
        { id: "eptw-isolation", name: "Isolation & LOTO", icon: Shield },
        { id: "eptw-simops", name: "SIMOPS", icon: Activity },
        { id: "eptw-competency", name: "Competency", icon: Users },
      ],
    },
    {
      id: "emoc",
      name: "eMOC",
      icon: Settings,
      description: "",
      subItems: [
        { id: "emoc-dashboard", name: "Dashboard", icon: BarChart3 },
        { id: "emoc-requests", name: "Change Requests", icon: FileText },
        { id: "emoc-approvals", name: "Approvals", icon: Users },
        { id: "emoc-implementation", name: "Implementation", icon: Activity },
      ],
    },
    {
      id: "incident",
      name: "Incident Management",
      icon: AlertTriangle,
      description: "",
      subItems: [
        { id: "incident-dashboard", name: "Dashboard", icon: BarChart3 },
        { id: "incident-reports", name: "Incident Reports", icon: FileText },
        { id: "incident-investigation", name: "Investigation", icon: Search },
        { id: "incident-tracking", name: "Tracking", icon: TrendingUp },
      ],
    },
    {
      id: "cerp",
      name: "Crisis Response",
      icon: AlertTriangle,
      description: "",
      subItems: [
        { id: "cerp-scenarios", name: "Emergency Scenarios", icon: AlertTriangle },
        { id: "cerp-plans", name: "Response Plans", icon: FileText },
        { id: "cerp-incidents", name: "Incident Management", icon: Activity },
        { id: "cerp-drills", name: "Drill Management", icon: Users },
        { id: "cerp-kpi", name: "KPI Dashboard", icon: BarChart3 },
      ],
    },
    {
      id: "capa",
      name: "Correct-Prevent Action",
      icon: Shield,
      description: "",
      subItems: [
        { id: "capa-dashboard", name: "Dashboard", icon: BarChart3 },
        { id: "capa-corrective", name: "Corrective Actions", icon: AlertTriangle },
        { id: "capa-preventive", name: "Preventive Actions", icon: Shield },
        { id: "capa-tracking", name: "Tracking", icon: TrendingUp },
      ],
    },
    {
      id: "audit",
      name: "Audit & Inspections",
      icon: Eye,
      description: "",
      subItems: [
        { id: "audit-dashboard", name: "Dashboard", icon: BarChart3 },
        { id: "audit-schedule", name: "Audit Schedule", icon: Calendar },
        { id: "audit-findings", name: "Findings", icon: FileText },
        { id: "audit-reports", name: "Reports", icon: BarChart3 },
      ],
    },
    {
      id: "environment",
      name: "Environment Management",
      icon: MapPin,
      description: "",
      subItems: [
        { id: "environment-dashboard", name: "Dashboard", icon: BarChart3 },
        { id: "environment-monitoring", name: "Monitoring", icon: Activity },
        { id: "environment-compliance", name: "Compliance", icon: Shield },
        { id: "environment-reporting", name: "Reporting", icon: FileText },
      ],
    },
    {
      id: "risk",
      name: "Risk Management",
      icon: AlertTriangle,
      description: "",
      subItems: [
        { id: "risk-dashboard", name: "Dashboard", icon: BarChart3 },
        { id: "risk-register", name: "Risk Register", icon: FileText },
        { id: "risk-assessment", name: "Risk Assessment", icon: Eye },
        { id: "risk-mitigation", name: "Mitigation", icon: Shield },
      ],
    },
    {
      id: "ohih",
      name: "Occupational Hygiene",
      icon: Activity,
      description: "",
      subItems: [
        { id: "ohih-dashboard", name: "Dashboard", icon: BarChart3 },
        { id: "ohih-health-risk", name: "Health Risk Assessment", icon: AlertTriangle },
        { id: "ohih-medical", name: "Medical Surveillance", icon: Users },
        { id: "ohih-exposure", name: "Exposure Monitoring", icon: Activity },
      ],
    },
    {
      id: "bbsm",
      name: "Behaviour-based Safety",
      icon: Eye,
      description: "",
      subItems: [
        { id: "bbsm-observations", name: "Observations", icon: Eye },
        { id: "bbsm-analytics", name: "Analytics", icon: TrendingUp },
        { id: "bbsm-reports", name: "Reports", icon: FileText },
      ],
    },
    {
      id: "rtsb",
      name: "Safety Barrier Management",
      icon: Shield,
      description: "",
      subItems: [
        { id: "rtsb-overview", name: "Overview", icon: BarChart3 },
        { id: "rtsb-sce", name: "SCE Management", icon: Settings },
        { id: "rtsb-barriers", name: "Barrier Management", icon: Shield },
        { id: "rtsb-soe", name: "SOE Monitoring", icon: Activity },
        { id: "rtsb-risk", name: "Risk Register", icon: AlertTriangle },
        { id: "rtsb-integrity", name: "Asset Integrity", icon: TrendingUp },
        { id: "rtsb-monitoring", name: "Real-time Monitoring", icon: Bell },
      ],
    },
    {
      id: "psds",
      name: "Product Stewardship",
      icon: FileText,
      description: "",
      subItems: [
        { id: "psds-management", name: "SDS Management", icon: FileText },
        { id: "psds-reviews", name: "Reviews & Updates", icon: Eye },
        { id: "psds-compliance", name: "Compliance", icon: Shield },
      ],
    },
    {
      id: "pssr",
      name: "Pre-Start-Up Safety Review",
      icon: Settings,
      description: "",
      subItems: [
        { id: "pssr-reviews", name: "Safety Reviews", icon: Settings },
        { id: "pssr-checklist", name: "Checklists", icon: Shield },
        { id: "pssr-approvals", name: "Approvals", icon: Users },
      ],
    },
    {
      id: "scrp",
      name: "HSE Report Hub",
      icon: BarChart3,
      description: "",
      subItems: [
        { id: "scrp-reports", name: "Compliance Reports", icon: FileText },
        { id: "scrp-templates", name: "Report Templates", icon: Settings },
        { id: "scrp-dashboard", name: "Compliance Dashboard", icon: BarChart3 },
      ],
    },
    {
      id: "reports",
      name: "Reports",
      icon: FileText,
      description: "",
    },
    {
      id: "settings",
      name: "Settings",
      icon: Settings,
      description: "",
    },
  ]

  const toggleMenu = (moduleId: string) => {
    if (expandedMenus.includes(moduleId)) {
      setExpandedMenus([])
    } else {
      setExpandedMenus([moduleId])
    }
  }

  const handleModuleClick = (module: any) => {
    if (module.subItems && module.subItems.length > 0) {
      toggleMenu(module.id)
    } else {
      onModuleChange(module.id)
      if (isMobile) {
        onMobileToggle()
      }
    }
  }

  const handleSubmenuClick = (subItemId: string) => {
    onModuleChange(subItemId)
    if (isMobile) {
      onMobileToggle()
    }
  }

  return (
    <>
      {isMobile && isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileToggle}
          onTouchStart={onMobileToggle}
        />
      )}

      <div
        className={cn(
          "fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border z-50 transition-all duration-300 flex flex-col",
          isMobile ? (isMobileOpen ? "w-80 translate-x-0" : "w-80 -translate-x-full") : isCollapsed ? "w-16" : "w-80",
          "shadow-xl lg:shadow-none",
        )}
      >
        {/* Header with Logo and User Profile */}
        <div className="flex-shrink-0 border-b border-sidebar-border">
          <div className="flex items-center justify-between p-4">
            {(!isCollapsed || isMobile) && (
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-sidebar-primary rounded-lg">
                  <img src="/osos-logo.png" alt="OSOS Logo" className="w-8 h-8 object-contain" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-sidebar-foreground">OSOS QHSE</h1>
                  <p className="text-xs text-sidebar-foreground/70">HSE Management</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2">
              {/* User Profile Dropdown */}
              {(!isCollapsed || isMobile) && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary text-primary-foreground text-sm">JD</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <div className="flex flex-col space-y-1 p-2">
                      <p className="text-sm font-medium leading-none">John Doe</p>
                      <p className="text-xs leading-none text-muted-foreground">Safety Manager</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Users className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <svg
                        className="mr-2 h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16,17 21,12 16,7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {/* Collapse/Expand Button */}
              {isMobile ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onMobileToggle}
                  className="text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <X className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  {isCollapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
                </Button>
              )}
            </div>
          </div>

          {/* Search Bar */}
          {(!isCollapsed || isMobile) && (
            <div className="px-4 pb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search observations, permits, reports..."
                  className="pl-10 bg-sidebar-accent/50 border-sidebar-border"
                />
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="p-4 space-y-2 overflow-y-auto flex-1 min-h-0">
          {modules.map((module) => {
            const isExpanded = expandedMenus.includes(module.id)
            const hasActiveSubmenu = module.subItems?.some((sub) => sub.id === activeModule)

            return (
              <div key={module.id}>
                <Button
                  variant={activeModule === module.id || hasActiveSubmenu ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-12",
                    activeModule === module.id || hasActiveSubmenu
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isCollapsed && !isMobile && "px-3",
                  )}
                  onClick={() => handleModuleClick(module)}
                >
                  <module.icon className="w-5 h-5 flex-shrink-0" />
                  {(!isCollapsed || isMobile) && (
                    <>
                      <div className="flex-1 text-left">
                        <div className="font-medium">{module.name}</div>
                        <div className="text-xs opacity-70">{module.description}</div>
                      </div>
                      {module.subItems && module.subItems.length > 0 && (
                        <div className="ml-auto">
                          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </div>
                      )}
                    </>
                  )}
                </Button>

                {/* Sub-items */}
                {(!isCollapsed || isMobile) && module.subItems && isExpanded && (
                  <div className="ml-8 mt-2 space-y-1">
                    {module.subItems.map((subItem) => (
                      <Button
                        key={subItem.id}
                        variant={activeModule === subItem.id ? "default" : "ghost"}
                        size="sm"
                        className={cn(
                          "w-full justify-start gap-2",
                          activeModule === subItem.id
                            ? "bg-sidebar-primary/80 text-sidebar-primary-foreground"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50",
                        )}
                        onClick={() => handleSubmenuClick(subItem.id)}
                      >
                        <subItem.icon className="w-4 h-4" />
                        {subItem.name}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Status indicators */}
        {(!isCollapsed || isMobile) && (
          <div className="p-4 border-t border-sidebar-border flex-shrink-0">
            <Card className="p-3 bg-sidebar-accent/10 border-sidebar-accent/20">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-sidebar-accent" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-sidebar-foreground">Active Alerts</div>
                  <div className="text-xs text-sidebar-foreground/70">3 pending actions</div>
                </div>
                <Badge variant="secondary" className="bg-sidebar-accent text-sidebar-accent-foreground">
                  3
                </Badge>
              </div>
            </Card>
          </div>
        )}
      </div>
    </>
  )
}
