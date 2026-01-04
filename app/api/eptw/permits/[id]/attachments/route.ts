import { prisma } from "@/lib/db/prisma"
import { z } from "zod"
import { mkdir, writeFile } from "fs/promises"
import path from "path"
import crypto from "crypto"

const sanitizeFileName = (name: string) => name.replace(/[\\/<>:"|?*\x00-\x1F]/g, "_")

export async function GET(_req: Request, ctx: { params: { id: string } }) {
  try {
    const permitId = ctx.params.id

    const attachments = await prisma.eptwPermitAttachment.findMany({
      where: { permitId },
      orderBy: { uploadedAt: "desc" },
    })

    return Response.json({ data: attachments })
  } catch (err) {
    console.error("[v0] EPTW attachments GET error:", err)
    return Response.json(
      { message: "Failed to load attachments", error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    )
  }
}

export async function POST(req: Request, ctx: { params: { id: string } }) {
  try {
    const permitId = ctx.params.id

    const form = await req.formData()

    const schema = z.object({
      docType: z.string().trim().min(1),
    })

    const parsed = schema.safeParse({ docType: form.get("docType") })
    if (!parsed.success) {
      return Response.json({ message: "Invalid payload", issues: parsed.error.issues }, { status: 400 })
    }

    const file = form.get("file")
    if (!(file instanceof File)) {
      return Response.json({ message: "File is required" }, { status: 400 })
    }

    const maxSize = 15 * 1024 * 1024
    if (file.size > maxSize) {
      return Response.json({ message: "File too large (max 15MB)" }, { status: 400 })
    }

    const uploadsRoot = path.join(process.cwd(), "uploads", "eptw", "permits", permitId)
    await mkdir(uploadsRoot, { recursive: true })

    const safeName = sanitizeFileName(file.name || "attachment")
    const uniquePrefix = crypto.randomUUID()
    const storedFileName = `${uniquePrefix}-${safeName}`
    const storagePath = path.join(uploadsRoot, storedFileName)

    const bytes = Buffer.from(await file.arrayBuffer())
    await writeFile(storagePath, bytes)

    const created = await prisma.eptwPermitAttachment.create({
      data: {
        permitId,
        docType: parsed.data.docType,
        fileName: file.name || storedFileName,
        contentType: file.type || "application/octet-stream",
        sizeBytes: file.size,
        storagePath,
      },
    })

    return Response.json(created, { status: 201 })
  } catch (err) {
    console.error("[v0] EPTW attachments POST error:", err)
    return Response.json(
      { message: "Failed to upload attachment", error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    )
  }
}
