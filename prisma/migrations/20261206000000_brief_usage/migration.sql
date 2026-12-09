-- CreateTable
CREATE TABLE "BriefUsage" (
    "key" TEXT NOT NULL,
    "day" DATE NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 1,
    "lastAttemptAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BriefUsage_pkey" PRIMARY KEY ("key","day")
);
