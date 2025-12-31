import { prisma } from "@/lib/db/prisma"

export async function GET(_req: Request, ctx: { params: { id: string } }) {
  const item = await prisma.bbsmActionItem.findUnique({
    where: { id: ctx.params.id },
    include: { observation: true },
  })

  if (!item) {
    return Response.json({ message: "Not found" }, { status: 404 })
  }

  return Response.json(item)
}

export async function PUT(req: Request, ctx: { params: { id: string } }) {
  const body = await req.json()

  const updated = await prisma.bbsmActionItem.update({
    where: { id: ctx.params.id },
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

  return Response.json(updated)
}

export async function DELETE(_req: Request, ctx: { params: { id: string } }) {
  await prisma.bbsmActionItem.delete({
    where: { id: ctx.params.id },
  })

  return new Response(null, { status: 204 })
}
