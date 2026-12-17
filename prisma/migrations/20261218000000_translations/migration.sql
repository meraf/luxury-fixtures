-- Amharic (Am) and Afaan Oromoo (Om) versions of website content. English stays in the original columns.
ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "descriptionAm" TEXT;
ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "descriptionOm" TEXT;
ALTER TABLE "ContentItem" ADD COLUMN IF NOT EXISTS "titleAm" TEXT;
ALTER TABLE "ContentItem" ADD COLUMN IF NOT EXISTS "titleOm" TEXT;
ALTER TABLE "ContentItem" ADD COLUMN IF NOT EXISTS "bodyAm" TEXT;
ALTER TABLE "ContentItem" ADD COLUMN IF NOT EXISTS "bodyOm" TEXT;
