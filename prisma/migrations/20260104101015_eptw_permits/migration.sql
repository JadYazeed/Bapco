-- CreateTable
CREATE TABLE "eptw_permits" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "permitNumber" TEXT NOT NULL,
    "permitType" TEXT NOT NULL,
    "workOrderNumber" TEXT NOT NULL,
    "jobPurpose" TEXT NOT NULL,
    "workTitle" TEXT NOT NULL,
    "workDescription" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "plantArea" TEXT NOT NULL,
    "equipmentTag" TEXT NOT NULL,
    "plannedStartDate" TEXT NOT NULL,
    "plannedEndDate" TEXT NOT NULL,
    "durationHours" INTEGER,
    "shift" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "riskLevel" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "eptw_permits_permitNumber_key" ON "eptw_permits"("permitNumber");
