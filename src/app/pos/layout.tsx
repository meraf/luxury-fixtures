import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import "./pos.css";
import PosShell from "@/components/pos/PosShell";

export const dynamic = "force-dynamic";
export const metadata = { title: "Staff console | Luxury Fixtures", robots: { index: false } };

export default async function PosLayout({ children }: { children: React.ReactNode }) {
  const s = await getSession();
  if (!s) redirect("/login?next=/pos");
  return <PosShell user={{ name: s.name, role: s.role }}>{children}</PosShell>;
}
