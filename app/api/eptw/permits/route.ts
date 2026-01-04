import { prisma } from "@/lib/db/prisma"
import { z } from "zod"

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"))
    const pageSize = Math.min(200, Math.max(1, Number(url.searchParams.get("pageSize") ?? "50")))
    const skip = (page - 1) * pageSize

    const q = (url.searchParams.get("q") ?? "").trim()
    const status = (url.searchParams.get("status") ?? "").trim()
    const permitType = (url.searchParams.get("permitType") ?? "").trim()

    const where: any = {
      ...(status ? { status } : {}),
      ...(permitType ? { permitType } : {}),
    }

    if (q) {
      where.OR = [
        { permitNumber: { contains: q } },
        { workTitle: { contains: q } },
        { location: { contains: q } },
        { workOrderNumber: { contains: q } },
        { equipmentTag: { contains: q } },
      ]
    }

    const [totalCount, permits, grouped] = await Promise.all([
      prisma.eptwPermit.count({ where }),
      prisma.eptwPermit.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: pageSize,
      }),
      prisma.eptwPermit.groupBy({
        where,
        by: ["status", "riskLevel"],
        _count: true,
      }),
    ])

    type Grouped = { status: string; riskLevel: string; _count: number }
    const groupedRows = grouped as unknown as Grouped[]

    const stats = {
      total: totalCount,
      active: groupedRows
        .filter((g: Grouped) => g.status === "Issued" || g.status === "In Progress")
        .reduce((acc: number, g: Grouped) => acc + g._count, 0),
      pendingApproval: groupedRows
        .filter((g: Grouped) => g.status === "Under Review")
        .reduce((acc: number, g: Grouped) => acc + g._count, 0),
      highRisk: groupedRows
        .filter((g: Grouped) => g.riskLevel === "High")
        .reduce((acc: number, g: Grouped) => acc + g._count, 0),
    }

    return Response.json({ data: permits, totalCount, stats })
  } catch (err) {
    console.error("[v0] EPTW permits GET error:", err)
    return Response.json(
      {
        message: "Failed to load permits",
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 },
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)

    const schema = z
      .object({
        permitType: z.string().trim().min(1),
        workOrderNumber: z.string().trim().optional().default(""),
        jobPurpose: z.string().trim().min(1),
        workTitle: z.string().trim().min(1),
        workDescription: z.string().trim().optional().default(""),
        location: z.string().trim().min(1),
        plantArea: z.string().trim().optional().default(""),
        equipmentTag: z.string().trim().optional().default(""),
        plannedStartDate: z.string().trim().min(1),
        plannedEndDate: z.string().trim().min(1),
        durationHours: z.number().int().positive().optional().nullable(),
        shift: z.string().trim().optional().default(""),
        priority: z.string().trim().optional().default("Normal"),
        status: z.string().trim().optional().default("Draft"),
        riskLevel: z.string().trim().optional().default("Low"),
        action: z.enum(["save", "submit"]).optional(),
      })
      .passthrough()

    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return Response.json({ message: "Invalid payload", issues: parsed.error.issues }, { status: 400 })
    }

    const input = parsed.data

    const year = new Date().getFullYear()
    const permitNumber = `SWP-${year}-${Date.now()}`

    const status = input.action === "submit" ? "Under Review" : input.status || "Draft"

    const created = await prisma.eptwPermit.create({
      data: {
        permitNumber,
        permitType: input.permitType,
        workOrderNumber: input.workOrderNumber,
        jobPurpose: input.jobPurpose,
        workTitle: input.workTitle,
        workDescription: input.workDescription,
        location: input.location,
        plantArea: input.plantArea,
        equipmentTag: input.equipmentTag,
        plannedStartDate: input.plannedStartDate,
        plannedEndDate: input.plannedEndDate,
        durationHours: input.durationHours ?? null,
        shift: input.shift,
        priority: input.priority,
        status,
        riskLevel: input.riskLevel,
      },
    })

    return Response.json(created, { status: 201 })
  } catch (err) {
    console.error("[v0] EPTW permits POST error:", err)
    return Response.json(
      {
        message: "Failed to save permit",
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 },
    )
  }
}
