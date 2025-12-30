const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

async function main() {
  const observations = [
    {
      observationNumber: "OBS-2024-001",
      date: "2024-01-15",
      time: "14:30",
      location: "Production Area A",
      department: "Operations",
      observerName: "John Smith",
      observerRole: "Safety Officer",
      category: "PPE Usage",
      type: "Safe",
      behaviorType: "ppe_usage",
      description: "Worker properly wearing all required PPE including hard hat, safety glasses, and steel-toed boots",
      immediateAction: "Acknowledged and thanked the worker",
      status: "Closed",
      severity: "Low",
      observationDate: "2024-01-15",
      actionItems: {
        create: [
          {
            title: "PPE recognition program",
            description: "Implement recognition program for consistent PPE compliance",
            assignedTo: "HSE Manager",
            dueDate: "2024-01-20",
            status: "Closed",
            priority: "Low",
            completedAt: new Date("2024-01-20T10:00:00Z"),
          },
        ],
      },
    },
    {
      observationNumber: "OBS-2024-002",
      date: "2024-01-16",
      time: "09:15",
      location: "Warehouse B",
      department: "Logistics",
      observerName: "Sarah Johnson",
      observerRole: "Supervisor",
      category: "Housekeeping",
      type: "At-Risk",
      behaviorType: "housekeeping",
      description: "Blocked emergency exit with stacked pallets",
      immediateAction: "Instructed team to clear the exit immediately",
      status: "Open",
      severity: "High",
      observationDate: "2024-01-16",
      actionItems: {
        create: [
          {
            title: "Install permanent barrier",
            description: "Install permanent barrier to prevent blocking of emergency exit",
            assignedTo: "Facilities Team",
            dueDate: "2024-02-01",
            status: "Open",
            priority: "High",
          },
        ],
      },
    },
  ]

  for (const obs of observations) {
    await prisma.bbsmObservation.upsert({
      where: { observationNumber: obs.observationNumber },
      update: {},
      create: obs,
    })
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
