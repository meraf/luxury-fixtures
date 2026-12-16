import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Dashboard from "@/components/pos/Dashboard";

export default async function Page() {
  const s = await getSession();
  if (!s || s.role === "CASHIER") redirect("/pos");
  return <Dashboard isAdmin={s.role === "ADMIN"} />;
}
