import { prisma } from "@/lib/db/prisma"
import { z } from "zod"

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
  const body = await req.json().catch(() => null)

  const normalizeTitle = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s)
  const normalizeStatus = (v: unknown) => {
    const s = String(v ?? "").trim()
    if (!s) return ""
    if (s.toLowerCase() === "open") return "Open"
    if (s.toLowerCase() === "closed") return "Closed"
    if (s.toLowerCase() === "in-progress" || s.toLowerCase() === "in progress") return "In-Progress"
    return normalizeTitle(s)
  }
  const normalizePriority = (v: unknown) => {
    const s = String(v ?? "").trim()
    if (!s) return ""
    if (s.toLowerCase() === "critical") return "Critical"
    if (s.toLowerCase() === "high") return "High"
    if (s.toLowerCase() === "medium") return "Medium"
    if (s.toLowerCase() === "low") return "Low"
    return normalizeTitle(s)
  }

  const schema = z
    .object({
      observationId: z.string().trim().min(1).optional(),
      title: z.string().trim().min(1).optional(),
      description: z.string().trim().optional(),
      assignedTo: z.string().trim().optional(),
      dueDate: z.string().trim().optional(),
      status: z.preprocess(normalizeStatus, z.enum(["Open", "In-Progress", "Closed"]).optional()),
      priority: z.preprocess(normalizePriority, z.enum(["Critical", "High", "Medium", "Low"]).optional()),
      completedAt: z.string().datetime().optional().nullable(),
    })
    .passthrough()

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ message: "Invalid payload", issues: parsed.error.issues }, { status: 400 })
  }

  const input = parsed.data

  const updated = await prisma.bbsmActionItem.update({
    where: { id: ctx.params.id },
    data: {
      ...(input.observationId ? { observationId: input.observationId } : {}),
      ...(input.title ? { title: input.title } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.assignedTo !== undefined ? { assignedTo: input.assignedTo } : {}),
      ...(input.dueDate !== undefined ? { dueDate: input.dueDate } : {}),
      ...(input.status ? { status: input.status } : {}),
      ...(input.priority ? { priority: input.priority } : {}),
      ...(input.completedAt !== undefined
        ? { completedAt: input.completedAt ? new Date(input.completedAt) : null }
        : {}),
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
