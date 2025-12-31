import { prisma } from "@/lib/db/prisma"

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
