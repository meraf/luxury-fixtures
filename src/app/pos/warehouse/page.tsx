import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import StockManager from "@/components/pos/StockManager";

export default async function Page() {
  const s = await getSession();
  if (!s || s.role === "CASHIER") redirect("/pos");
  return <StockManager location="WAREHOUSE" />;
}
