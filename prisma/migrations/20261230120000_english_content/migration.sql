-- CreateTable
CREATE TABLE "ServicePageContentEn" (
    "slug" VARCHAR(80) NOT NULL,
    "content" JSONB NOT NULL,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "ServicePageContentEn_pkey" PRIMARY KEY ("slug")
);

-- CreateTable
CREATE TABLE "ProjectEntryEn" (
    "slug" VARCHAR(80) NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "content" JSONB NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "ProjectEntryEn_pkey" PRIMARY KEY ("slug")
);

-- CreateTable
CREATE TABLE "BlogPostEn" (
    "slug" VARCHAR(120) NOT NULL,
    "ukSlug" VARCHAR(120),
    "published" BOOLEAN NOT NULL DEFAULT false,
    "content" JSONB NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "BlogPostEn_pkey" PRIMARY KEY ("slug")
);

-- CreateIndex
CREATE UNIQUE INDEX "BlogPostEn_ukSlug_key" ON "BlogPostEn"("ukSlug");

