import { prisma } from "@/lib/db/prisma"
import { z } from "zod"

export async function GET(_req: Request, ctx: { params: { id: string } }) {
  const permit = await prisma.eptwPermit.findUnique({
    where: { id: ctx.params.id },
  })

  if (!permit) {
    return Response.json({ message: "Not found" }, { status: 404 })
  }

  return Response.json(permit)
}

export async function PUT(req: Request, ctx: { params: { id: string } }) {
  const body = await req.json().catch(() => null)

  const schema = z
    .object({
      permitType: z.string().trim().min(1).optional(),
      workOrderNumber: z.string().trim().optional(),
      jobPurpose: z.string().trim().min(1).optional(),
      workTitle: z.string().trim().min(1).optional(),
      workDescription: z.string().trim().optional(),
      location: z.string().trim().min(1).optional(),
      plantArea: z.string().trim().optional(),
      equipmentTag: z.string().trim().optional(),
      plannedStartDate: z.string().trim().optional(),
      plannedEndDate: z.string().trim().optional(),
      durationHours: z.number().int().positive().optional().nullable(),
      shift: z.string().trim().optional(),
      priority: z.string().trim().optional(),
      status: z.string().trim().optional(),
      riskLevel: z.string().trim().optional(),
    })
    .passthrough()

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ message: "Invalid payload", issues: parsed.error.issues }, { status: 400 })
  }

  const input = parsed.data

  const updated = await prisma.eptwPermit.update({
    where: { id: ctx.params.id },
    data: {
      ...(input.permitType ? { permitType: input.permitType } : {}),
      ...(input.workOrderNumber !== undefined ? { workOrderNumber: input.workOrderNumber } : {}),
      ...(input.jobPurpose ? { jobPurpose: input.jobPurpose } : {}),
      ...(input.workTitle ? { workTitle: input.workTitle } : {}),
      ...(input.workDescription !== undefined ? { workDescription: input.workDescription } : {}),
      ...(input.location ? { location: input.location } : {}),
      ...(input.plantArea !== undefined ? { plantArea: input.plantArea } : {}),
      ...(input.equipmentTag !== undefined ? { equipmentTag: input.equipmentTag } : {}),
      ...(input.plannedStartDate !== undefined ? { plannedStartDate: input.plannedStartDate } : {}),
      ...(input.plannedEndDate !== undefined ? { plannedEndDate: input.plannedEndDate } : {}),
      ...(input.durationHours !== undefined ? { durationHours: input.durationHours ?? null } : {}),
      ...(input.shift !== undefined ? { shift: input.shift } : {}),
      ...(input.priority !== undefined ? { priority: input.priority } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.riskLevel !== undefined ? { riskLevel: input.riskLevel } : {}),
    },
  })

  return Response.json(updated)
}

export async function DELETE(_req: Request, ctx: { params: { id: string } }) {
  await prisma.eptwPermit.delete({
    where: { id: ctx.params.id },
  })

  return new Response(null, { status: 204 })
}
