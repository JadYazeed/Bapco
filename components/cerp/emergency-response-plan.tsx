"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Phone, MapPin, CheckCircle, Download, Edit, Shield, Radio, Flame, Droplets, Wind } from "lucide-react"

export function EmergencyResponsePlan() {
  const emergencyContacts = [
    { role: "Emergency Coordinator", name: "John Smith", phone: "+1-555-0101", backup: "Jane Doe" },
    { role: "Fire Chief", name: "Mike Johnson", phone: "+1-555-0102", backup: "Tom Wilson" },
    { role: "Medical Officer", name: "Dr. Sarah Lee", phone: "+1-555-0103", backup: "Dr. Mark Brown" },
    { role: "Security Chief", name: "David Chen", phone: "+1-555-0104", backup: "Lisa Garcia" },
  ]

  const responseTeams = [
    {
      team: "Emergency Response Team",
      leader: "John Smith",
      members: 12,
      status: "Ready",
      lastDrill: "2 days ago",
      nextDrill: "Next week",
    },
    {
      team: "Fire Brigade",
      leader: "Mike Johnson",
      members: 8,
      status: "Ready",
      lastDrill: "1 week ago",
      nextDrill: "2 weeks",
    },
    {
      team: "Medical Team",
      leader: "Dr. Sarah Lee",
      members: 6,
      status: "Ready",
      lastDrill: "3 days ago",
      nextDrill: "1 month",
    },
    {
      team: "Security Team",
      leader: "David Chen",
      members: 10,
      status: "Training",
      lastDrill: "2 weeks ago",
      nextDrill: "1 week",
    },
  ]

  const procedures = [
    {
      scenario: "Fire Emergency",
      icon: Flame,
      color: "text-destructive",
      steps: [
        "Activate fire alarm system",
        "Notify Emergency Response Team",
        "Evacuate affected areas",
        "Deploy fire suppression systems",
        "Coordinate with external fire department",
      ],
      resources: ["Fire trucks", "Foam systems", "Breathing apparatus", "Medical equipment"],
    },
    {
      scenario: "Chemical Spill",
      icon: Droplets,
      color: "text-secondary",
      steps: [
        "Isolate the spill area",
        "Identify the chemical involved",
        "Deploy containment measures",
        "Evacuate if necessary",
        "Begin cleanup procedures",
      ],
      resources: ["Spill kits", "PPE", "Neutralizing agents", "Containment barriers"],
    },
    {
      scenario: "Gas Leak",
      icon: Wind,
      color: "text-chart-1",
      steps: [
        "Shut off gas source if safe",
        "Evacuate downwind areas",
        "Monitor gas concentrations",
        "Establish exclusion zones",
        "Coordinate with gas detection team",
      ],
      resources: ["Gas detectors", "Breathing apparatus", "Evacuation vehicles", "Communication equipment"],
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Emergency Response Plans</h1>
          <p className="text-muted-foreground text-pretty">
            Comprehensive emergency response procedures and contact information
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export Plans
          </Button>
          <Button className="gap-2">
            <Edit className="w-4 h-4" />
            Edit Plan
          </Button>
        </div>
      </div>

      <Tabs defaultValue="contacts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="contacts">Emergency Contacts</TabsTrigger>
          <TabsTrigger value="teams">Response Teams</TabsTrigger>
          <TabsTrigger value="procedures">Procedures</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="contacts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Emergency Contacts
              </CardTitle>
              <CardDescription>Key personnel and external agencies for emergency response</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {emergencyContacts.map((contact, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{contact.role}</Badge>
                          <Button variant="ghost" size="sm" className="gap-2">
                            <Phone className="w-3 h-3" />
                            Call
                          </Button>
                        </div>
                        <div>
                          <h4 className="font-semibold">{contact.name}</h4>
                          <p className="text-sm text-muted-foreground">{contact.phone}</p>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <strong>Backup:</strong> {contact.backup}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* External Agencies */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">External Emergency Services</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Flame className="w-8 h-8 mx-auto mb-2 text-destructive" />
                      <h4 className="font-medium">Fire Department</h4>
                      <p className="text-sm text-muted-foreground">911 / +1-555-FIRE</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Users className="w-8 h-8 mx-auto mb-2 text-chart-1" />
                      <h4 className="font-medium">Medical Services</h4>
                      <p className="text-sm text-muted-foreground">911 / +1-555-MEDIC</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Shield className="w-8 h-8 mx-auto mb-2 text-secondary" />
                      <h4 className="font-medium">Police</h4>
                      <p className="text-sm text-muted-foreground">911 / +1-555-POLICE</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="teams" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Emergency Response Teams
              </CardTitle>
              <CardDescription>Internal response teams and their current readiness status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {responseTeams.map((team, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <Users className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{team.team}</h4>
                            <div className="text-sm text-muted-foreground">
                              Leader: {team.leader} • {team.members} members
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Last drill: {team.lastDrill} • Next drill: {team.nextDrill}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant={team.status === "Ready" ? "outline" : "secondary"}>{team.status}</Badge>
                          <div className="mt-2">
                            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                              <Radio className="w-3 h-3" />
                              Contact
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="procedures" className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {procedures.map((procedure, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <procedure.icon className={`w-5 h-5 ${procedure.color}`} />
                    {procedure.scenario} Response Procedure
                  </CardTitle>
                  <CardDescription>Step-by-step response procedures and required resources</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-chart-1" />
                        Response Steps
                      </h4>
                      <ol className="space-y-2">
                        {procedure.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start gap-3">
                            <Badge variant="outline" className="min-w-6 h-6 p-0 flex items-center justify-center">
                              {stepIndex + 1}
                            </Badge>
                            <span className="text-sm">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-secondary" />
                        Required Resources
                      </h4>
                      <ul className="space-y-2">
                        {procedure.resources.map((resource, resourceIndex) => (
                          <li key={resourceIndex} className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 bg-secondary rounded-full" />
                            {resource}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Emergency Resources & Equipment
              </CardTitle>
              <CardDescription>Location and status of emergency response resources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    category: "Fire Suppression",
                    items: ["Fire trucks (3)", "Foam systems (5)", "Fire extinguishers (45)", "Sprinkler systems (12)"],
                    location: "Fire Station",
                    status: "Ready",
                  },
                  {
                    category: "Medical Equipment",
                    items: ["Ambulances (2)", "First aid kits (20)", "Defibrillators (4)", "Oxygen tanks (8)"],
                    location: "Medical Center",
                    status: "Ready",
                  },
                  {
                    category: "Spill Response",
                    items: ["Spill kits (15)", "Absorbent materials", "Containment booms", "Neutralizing agents"],
                    location: "Warehouse B",
                    status: "Ready",
                  },
                  {
                    category: "Communication",
                    items: ["Two-way radios (25)", "PA system", "Emergency phones", "Satellite phone"],
                    location: "Control Room",
                    status: "Ready",
                  },
                  {
                    category: "Evacuation",
                    items: ["Emergency vehicles (6)", "Evacuation chairs", "Emergency lighting", "Assembly points"],
                    location: "Various",
                    status: "Ready",
                  },
                  {
                    category: "Detection Systems",
                    items: ["Gas detectors (12)", "Fire alarms", "CCTV systems", "Weather monitoring"],
                    location: "Throughout facility",
                    status: "Operational",
                  },
                ].map((resource, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">{resource.category}</CardTitle>
                      <Badge variant="outline" className="w-fit">
                        {resource.status}
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        {resource.location}
                      </div>
                      <ul className="space-y-1">
                        {resource.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="text-xs flex items-center gap-1">
                            <div className="w-1 h-1 bg-chart-1 rounded-full" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
