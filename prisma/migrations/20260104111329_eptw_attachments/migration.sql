-- CreateTable
CREATE TABLE "eptw_permit_attachments" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "permitId" TEXT NOT NULL,
    "docType" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "contentType" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "storagePath" TEXT NOT NULL,
    "uploadedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "eptw_permit_attachments_permitId_fkey" FOREIGN KEY ("permitId") REFERENCES "eptw_permits" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "eptw_permit_attachments_permitId_idx" ON "eptw_permit_attachments"("permitId");
