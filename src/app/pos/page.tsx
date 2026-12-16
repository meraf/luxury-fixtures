import { getSession } from "@/lib/auth";
import Sell from "@/components/pos/Sell";

export default async function Page() {
  const s = await getSession();
  return <Sell role={s!.role} />;
}
