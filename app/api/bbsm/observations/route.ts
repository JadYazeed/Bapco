import { prisma } from "@/lib/db/prisma"

export async function GET(req: Request) {
  const url = new URL(req.url)
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"))
  const pageSize = Math.min(200, Math.max(1, Number(url.searchParams.get("pageSize") ?? "50")))

  const skip = (page - 1) * pageSize

  const [totalCount, observations] = await Promise.all([
    prisma.bbsmObservation.count(),
    prisma.bbsmObservation.findMany({
      orderBy: { createdAt: "desc" },
      include: { actionItems: true },
      skip,
      take: pageSize,
    }),
  ])

  return Response.json({ data: observations, totalCount })
}

export async function POST(req: Request) {
  const body = await req.json()

  const now = new Date()
  const toDateStr = (d: Date) => d.toISOString().slice(0, 10)
  const toTimeStr = (d: Date) => d.toISOString().slice(11, 16)

  const observationNumber = body.observationNumber ?? `OBS-${Date.now()}`
  const observationDate = body.observationDate ?? (body.observation_date ? String(body.observation_date) : now.toISOString())

  const created = await prisma.bbsmObservation.create({
    data: {
      observationNumber,
      date: body.date ?? toDateStr(now),
      time: body.time ?? toTimeStr(now),
      location: body.location,
      department: body.department,
      observerName: body.observerName ?? body.observer_name ?? "",
      observerRole: body.observerRole ?? "Observer",
      category: body.category,
      type: body.type,
      behaviorType: body.behaviorType ?? (body.type === "Safe" ? "safe" : "at_risk"),
      description: body.description,
      immediateAction: body.immediateAction ?? body.immediateActions ?? "",
      status: body.status ?? "Open",
      severity: body.severity,
      observationDate,
    },
  })

  return Response.json(created, { status: 201 })
}
