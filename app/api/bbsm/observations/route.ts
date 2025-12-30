import { prisma } from "@/lib/db/prisma"

export async function GET() {
  const observations = await prisma.bbsmObservation.findMany({
    orderBy: { createdAt: "desc" },
    include: { actionItems: true },
  })

  return Response.json(observations)
}

export async function POST(req: Request) {
  const body = await req.json()

  const created = await prisma.bbsmObservation.create({
    data: {
      observationNumber: body.observationNumber,
      date: body.date,
      time: body.time,
      location: body.location,
      department: body.department,
      observerName: body.observerName,
      observerRole: body.observerRole,
      category: body.category,
      type: body.type,
      behaviorType: body.behaviorType,
      description: body.description,
      immediateAction: body.immediateAction,
      status: body.status,
      severity: body.severity,
      observationDate: body.observationDate,
    },
  })

  return Response.json(created, { status: 201 })
}
