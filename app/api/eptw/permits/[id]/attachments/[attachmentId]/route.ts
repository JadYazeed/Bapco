import { prisma } from "@/lib/db/prisma"
import { readFile } from "fs/promises"
import { unlink } from "fs/promises"

export async function GET(_req: Request, ctx: { params: { id: string; attachmentId: string } }) {
  try {
    const permitId = ctx.params.id
    const attachmentId = ctx.params.attachmentId

    const attachment = await prisma.eptwPermitAttachment.findUnique({
      where: { id: attachmentId },
    })

    if (!attachment || attachment.permitId !== permitId) {
      return Response.json({ message: "Not found" }, { status: 404 })
    }

    const bytes = await readFile(attachment.storagePath)

    return new Response(bytes, {
      status: 200,
      headers: {
        "Content-Type": attachment.contentType || "application/octet-stream",
        "Content-Length": String(attachment.sizeBytes ?? bytes.byteLength),
        "Content-Disposition": `attachment; filename="${encodeURIComponent(attachment.fileName || "attachment")}"`,
      },
    })
  } catch (err) {
    console.error("[v0] EPTW attachment download error:", err)
    return Response.json(
      { message: "Failed to download attachment", error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    )
  }
}

export async function DELETE(_req: Request, ctx: { params: { id: string; attachmentId: string } }) {
  try {
    const permitId = ctx.params.id
    const attachmentId = ctx.params.attachmentId

    const attachment = await prisma.eptwPermitAttachment.findUnique({
      where: { id: attachmentId },
    })

    if (!attachment || attachment.permitId !== permitId) {
      return Response.json({ message: "Not found" }, { status: 404 })
    }

    const storagePath = attachment.storagePath

    await prisma.eptwPermitAttachment.delete({
      where: { id: attachmentId },
    })

    if (storagePath) {
      await unlink(storagePath).catch(() => null)
    }

    return new Response(null, { status: 204 })
  } catch (err) {
    console.error("[v0] EPTW attachment DELETE error:", err)
    return Response.json(
      { message: "Failed to delete attachment", error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    )
  }
}
