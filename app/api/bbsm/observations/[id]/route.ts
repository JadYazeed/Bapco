import { prisma } from "@/lib/db/prisma"

export async function GET(_req: Request, ctx: { params: { id: string } }) {
  const observation = await prisma.bbsmObservation.findUnique({
    where: { id: ctx.params.id },
    include: { actionItems: true },
  })

  if (!observation) {
    return Response.json({ message: "Not found" }, { status: 404 })
  }

  return Response.json(observation)
}

export async function PUT(req: Request, ctx: { params: { id: string } }) {
  const body = await req.json()

  const updated = await prisma.bbsmObservation.update({
    where: { id: ctx.params.id },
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

  return Response.json(updated)
}

export async function DELETE(_req: Request, ctx: { params: { id: string } }) {
  await prisma.bbsmObservation.delete({
    where: { id: ctx.params.id },
  })

  return new Response(null, { status: 204 })
}
