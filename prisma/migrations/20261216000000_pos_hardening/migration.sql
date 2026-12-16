-- Product: per-product low-stock alert threshold
ALTER TABLE "Product" ADD COLUMN "lowStockThreshold" INTEGER NOT NULL DEFAULT 3;

-- Sale: store subtotal, discount and payment method
ALTER TABLE "Sale" ADD COLUMN "subtotal" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN "discount" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN "paymentMethod" TEXT NOT NULL DEFAULT 'CASH';

-- SaleItem: snapshot of cost at time of sale so historic profit never changes
ALTER TABLE "SaleItem" ADD COLUMN "costPrice" DECIMAL(65,30) NOT NULL DEFAULT 0;

-- Existing rows: assume subtotal equals total (no discount existed before)
UPDATE "Sale" SET "subtotal" = "total" WHERE "subtotal" = 0;

-- Reporting index
CREATE INDEX "Sale_createdAt_idx" ON "Sale"("createdAt");

-- New users default to the least-privileged role
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'CASHIER';
