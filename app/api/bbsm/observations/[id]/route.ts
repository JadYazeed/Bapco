import { prisma } from "@/lib/db/prisma"
import { z } from "zod"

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
  const body = await req.json().catch(() => null)

  const normalizeType = (v: unknown) => {
    const s = String(v ?? "").trim()
    if (!s) return ""
    if (s.toLowerCase() === "safe") return "Safe"
    if (s.toLowerCase() === "at-risk" || s.toLowerCase() === "atrisk") return "At-Risk"
    return s
  }

  const normalizeStatus = (v: unknown) => {
    const s = String(v ?? "").trim()
    if (!s) return ""
    if (s.toLowerCase() === "open") return "Open"
    if (s.toLowerCase() === "closed") return "Closed"
    if (s.toLowerCase() === "in-progress" || s.toLowerCase() === "in progress") return "In-Progress"
    return s
  }

  const normalizeSeverity = (v: unknown) => {
    const s = String(v ?? "").trim()
    if (!s) return ""
    if (s.toLowerCase() === "critical") return "Critical"
    if (s.toLowerCase() === "high") return "High"
    if (s.toLowerCase() === "medium") return "Medium"
    if (s.toLowerCase() === "low") return "Low"
    return s
  }

  const schema = z
    .object({
      observationNumber: z.string().trim().min(1).optional(),
      date: z.string().trim().min(1).optional(),
      time: z.string().trim().min(1).optional(),
      location: z.string().trim().min(1).optional(),
      department: z.string().trim().optional(),
      observerName: z.string().trim().optional(),
      observerRole: z.string().trim().optional(),
      category: z.string().trim().min(1).optional(),
      type: z.preprocess(normalizeType, z.enum(["Safe", "At-Risk"]).optional()),
      behaviorType: z.string().trim().optional(),
      description: z.string().trim().min(1).optional(),
      immediateAction: z.string().trim().optional(),
      immediateActions: z.string().trim().optional(),
      status: z.preprocess(normalizeStatus, z.enum(["Open", "In-Progress", "Closed"]).optional()),
      severity: z.preprocess(normalizeSeverity, z.enum(["Critical", "High", "Medium", "Low"]).optional()),
      observationDate: z.string().trim().optional(),
    })
    .passthrough()

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ message: "Invalid payload", issues: parsed.error.issues }, { status: 400 })
  }

  const input = parsed.data

  const updated = await prisma.bbsmObservation.update({
    where: { id: ctx.params.id },
    data: {
      ...(input.observationNumber ? { observationNumber: input.observationNumber } : {}),
      ...(input.date ? { date: input.date } : {}),
      ...(input.time ? { time: input.time } : {}),
      ...(input.location ? { location: input.location } : {}),
      ...(input.department !== undefined ? { department: input.department } : {}),
      ...(input.observerName !== undefined ? { observerName: input.observerName } : {}),
      ...(input.observerRole !== undefined ? { observerRole: input.observerRole } : {}),
      ...(input.category ? { category: input.category } : {}),
      ...(input.type ? { type: input.type } : {}),
      ...(input.behaviorType !== undefined ? { behaviorType: input.behaviorType } : {}),
      ...(input.description ? { description: input.description } : {}),
      ...(input.immediateAction !== undefined || input.immediateActions !== undefined
        ? { immediateAction: input.immediateAction ?? input.immediateActions ?? "" }
        : {}),
      ...(input.status ? { status: input.status } : {}),
      ...(input.severity ? { severity: input.severity } : {}),
      ...(input.observationDate ? { observationDate: input.observationDate } : {}),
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
