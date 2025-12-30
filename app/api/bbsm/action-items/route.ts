import { prisma } from "@/lib/db/prisma"

export async function GET() {
  const items = await prisma.bbsmActionItem.findMany({
    orderBy: { createdAt: "desc" },
    include: { observation: true },
  })

  return Response.json(items)
}

export async function POST(req: Request) {
  const body = await req.json()

  const created = await prisma.bbsmActionItem.create({
    data: {
      observationId: body.observationId,
      title: body.title,
      description: body.description,
      assignedTo: body.assignedTo,
      dueDate: body.dueDate,
      status: body.status,
      priority: body.priority,
      completedAt: body.completedAt ? new Date(body.completedAt) : null,
    },
  })

  return Response.json(created, { status: 201 })
}
