import { prisma } from "@/lib/db/prisma"
import { z } from "zod"

export async function GET(req: Request) {
  const url = new URL(req.url)
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"))
  const pageSize = Math.min(200, Math.max(1, Number(url.searchParams.get("pageSize") ?? "50")))

  const q = (url.searchParams.get("q") ?? "").trim()
  const type = (url.searchParams.get("type") ?? "").trim()
  const status = (url.searchParams.get("status") ?? "").trim()
  const severity = (url.searchParams.get("severity") ?? "").trim()
  const category = (url.searchParams.get("category") ?? "").trim()
  const location = (url.searchParams.get("location") ?? "").trim()

  const normalizedType =
    type.toLowerCase() === "safe" ? "Safe" : type.toLowerCase() === "at-risk" ? "At-Risk" : type

  const normalizeTitle = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s)

  const normalizedStatus =
    status.toLowerCase() === "open"
      ? "Open"
      : status.toLowerCase() === "closed"
        ? "Closed"
        : status.toLowerCase() === "in-progress"
          ? "In-Progress"
          : status

  const normalizedSeverity =
    severity.toLowerCase() === "critical"
      ? "Critical"
      : severity.toLowerCase() === "high"
        ? "High"
        : severity.toLowerCase() === "medium"
          ? "Medium"
          : severity.toLowerCase() === "low"
            ? "Low"
            : normalizeTitle(severity)

  const where: any = {
    ...(normalizedType ? { type: normalizedType } : {}),
    ...(normalizedStatus ? { status: normalizedStatus } : {}),
    ...(normalizedSeverity ? { severity: normalizedSeverity } : {}),
    ...(category ? { category } : {}),
    ...(location ? { location } : {}),
  }

  if (q) {
    where.OR = [
      { observationNumber: { contains: q } },
      { description: { contains: q } },
      { location: { contains: q } },
      { department: { contains: q } },
      { observerName: { contains: q } },
      { category: { contains: q } },
    ]
  }

  const skip = (page - 1) * pageSize

  const [totalCount, observations] = await Promise.all([
    prisma.bbsmObservation.count({ where }),
    prisma.bbsmObservation.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { actionItems: true },
      skip,
      take: pageSize,
    }),
  ])

  return Response.json({ data: observations, totalCount })
}

export async function POST(req: Request) {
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
      location: z.string().trim().min(1),
      department: z.string().trim().optional().default(""),
      observerName: z.string().trim().optional(),
      observer_name: z.string().trim().optional(),
      observerRole: z.string().trim().optional().default("Observer"),
      category: z.string().trim().min(1),
      type: z.preprocess(normalizeType, z.enum(["Safe", "At-Risk"])),
      behaviorType: z.string().trim().optional(),
      description: z.string().trim().min(1),
      immediateAction: z.string().trim().optional(),
      immediateActions: z.string().trim().optional(),
      status: z.preprocess(normalizeStatus, z.enum(["Open", "In-Progress", "Closed"]).optional()),
      severity: z.preprocess(normalizeSeverity, z.enum(["Critical", "High", "Medium", "Low"]).optional()),
      observationDate: z.string().trim().optional(),
      observation_date: z.string().trim().optional(),
    })
    .passthrough()

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ message: "Invalid payload", issues: parsed.error.issues }, { status: 400 })
  }

  const input = parsed.data

  const now = new Date()
  const toDateStr = (d: Date) => d.toISOString().slice(0, 10)
  const toTimeStr = (d: Date) => d.toISOString().slice(11, 16)

  const observationNumber = input.observationNumber ?? `OBS-${Date.now()}`
  const observationDate = input.observationDate ?? (input.observation_date ? String(input.observation_date) : now.toISOString())

  const created = await prisma.bbsmObservation.create({
    data: {
      observationNumber,
      date: input.date ?? toDateStr(now),
      time: input.time ?? toTimeStr(now),
      location: input.location,
      department: input.department,
      observerName: input.observerName ?? input.observer_name ?? "",
      observerRole: input.observerRole,
      category: input.category,
      type: input.type,
      behaviorType: input.behaviorType ?? (input.type === "Safe" ? "safe" : "at_risk"),
      description: input.description,
      immediateAction: input.immediateAction ?? input.immediateActions ?? "",
      status: input.status ?? "Open",
      severity: input.severity ?? "Low",
      observationDate,
    },
  })

  return Response.json(created, { status: 201 })
}
