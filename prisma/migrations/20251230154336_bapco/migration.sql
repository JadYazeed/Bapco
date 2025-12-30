-- CreateTable
CREATE TABLE "bbsm_observations" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "observationNumber" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "observerName" TEXT NOT NULL,
    "observerRole" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "behaviorType" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "immediateAction" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "observationDate" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "bbsm_action_items" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "observationId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "assignedTo" TEXT NOT NULL,
    "dueDate" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" DATETIME,
    CONSTRAINT "bbsm_action_items_observationId_fkey" FOREIGN KEY ("observationId") REFERENCES "bbsm_observations" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "bbsm_observations_observationNumber_key" ON "bbsm_observations"("observationNumber");

-- CreateIndex
CREATE INDEX "bbsm_action_items_observationId_idx" ON "bbsm_action_items"("observationId");
