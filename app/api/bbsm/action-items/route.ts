import { prisma } from "@/lib/db/prisma"
import { z } from "zod"

export async function GET(req: Request) {
  const url = new URL(req.url)

  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"))
  const pageSize = Math.min(200, Math.max(1, Number(url.searchParams.get("pageSize") ?? "50")))
  const skip = (page - 1) * pageSize

  const q = (url.searchParams.get("q") ?? "").trim()
  const status = (url.searchParams.get("status") ?? "").trim()
  const priority = (url.searchParams.get("priority") ?? "").trim()
  const assignedTo = (url.searchParams.get("assignedTo") ?? "").trim()
  const observationId = (url.searchParams.get("observationId") ?? "").trim()

  const normalizeTitle = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s)
  const normalizedStatus = status ? normalizeTitle(status) : ""
  const normalizedPriority = priority ? normalizeTitle(priority) : ""

  const where: any = {
    ...(observationId ? { observationId } : {}),
    ...(normalizedStatus ? { status: normalizedStatus } : {}),
    ...(normalizedPriority ? { priority: normalizedPriority } : {}),
    ...(assignedTo ? { assignedTo: { contains: assignedTo } } : {}),
  }

  if (q) {
    where.OR = [
      { title: { contains: q } },
      { description: { contains: q } },
      { assignedTo: { contains: q } },
      { dueDate: { contains: q } },
    ]
  }

  const [totalCount, items, grouped] = await Promise.all([
    prisma.bbsmActionItem.count({ where }),
    prisma.bbsmActionItem.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { observation: true },
      skip,
      take: pageSize,
    }),
    prisma.bbsmActionItem.groupBy({
      where,
      by: ["status", "priority"],
      _count: true,
    }),
  ])

  type Grouped = { status: string; priority: string; _count: number }
  const groupedRows = grouped as unknown as Grouped[]

  const stats = {
    total: groupedRows.reduce((acc: number, g: Grouped) => acc + g._count, 0),
    open: groupedRows
      .filter((g: Grouped) => g.status === "Open")
      .reduce((acc: number, g: Grouped) => acc + g._count, 0),
    closed: groupedRows
      .filter((g: Grouped) => g.status === "Closed")
      .reduce((acc: number, g: Grouped) => acc + g._count, 0),
    critical: groupedRows
      .filter((g: Grouped) => g.priority === "Critical")
      .reduce((acc: number, g: Grouped) => acc + g._count, 0),
    high: groupedRows
      .filter((g: Grouped) => g.priority === "High")
      .reduce((acc: number, g: Grouped) => acc + g._count, 0),
    medium: groupedRows
      .filter((g: Grouped) => g.priority === "Medium")
      .reduce((acc: number, g: Grouped) => acc + g._count, 0),
    low: groupedRows
      .filter((g: Grouped) => g.priority === "Low")
      .reduce((acc: number, g: Grouped) => acc + g._count, 0),
  }

  return Response.json({ data: items, totalCount, stats })
}

export async function POST(req: Request) {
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
      observationId: z.string().trim().min(1),
      title: z.string().trim().min(1),
      description: z.string().trim().optional().default(""),
      assignedTo: z.string().trim().optional().default(""),
      dueDate: z.string().trim().optional().default(""),
      status: z.preprocess(normalizeStatus, z.enum(["Open", "In-Progress", "Closed"]).optional()).default("Open"),
      priority: z
        .preprocess(normalizePriority, z.enum(["Critical", "High", "Medium", "Low"]).optional())
        .default("Low"),
      completedAt: z.string().datetime().optional().nullable(),
    })
    .passthrough()

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ message: "Invalid payload", issues: parsed.error.issues }, { status: 400 })
  }

  const input = parsed.data

  const created = await prisma.bbsmActionItem.create({
    data: {
      observationId: input.observationId,
      title: input.title,
      description: input.description,
      assignedTo: input.assignedTo,
      dueDate: input.dueDate,
      status: input.status,
      priority: input.priority,
      completedAt: input.completedAt ? new Date(input.completedAt) : null,
    },
  })

  return Response.json(created, { status: 201 })
}
