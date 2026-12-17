import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import WebsiteManager from "@/components/pos/WebsiteManager";

export default async function Page() {
  const s = await getSession();
  if (!s || s.role === "CASHIER") redirect("/pos");
  return <WebsiteManager />;
}
