"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Globe, LogOut, ShoppingBag, Store, Warehouse } from "lucide-react";
import type { Role } from "@/lib/client";

const NAV = [
  { href: "/pos", label: "Sell", icon: ShoppingBag, roles: ["ADMIN", "MANAGER", "CASHIER"] },
  { href: "/pos/stock", label: "Shop stock", icon: Store, roles: ["ADMIN", "MANAGER"] },
  { href: "/pos/warehouse", label: "Warehouse", icon: Warehouse, roles: ["ADMIN", "MANAGER"] },
  { href: "/pos/dashboard", label: "Dashboard", icon: BarChart3, roles: ["ADMIN", "MANAGER"] },
  { href: "/pos/website", label: "Website", icon: Globe, roles: ["ADMIN", "MANAGER"] },
] as const;

export default function PosShell({ user, children }: { user: { name: string; role: Role }; children: React.ReactNode }) {
  const path = usePathname() || "/pos";
  const router = useRouter();
  const items = NAV.filter((n) => (n.roles as readonly string[]).includes(user.role));
  const active = (h: string) => (h === "/pos" ? path === "/pos" : path.startsWith(h));

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  const linkCls = (a: boolean) =>
    `pos-focus group flex items-center gap-3 px-4 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors max-md:flex-1 max-md:flex-col max-md:gap-1 max-md:px-1 max-md:py-2 max-md:text-[9px] ${
      a ? "bg-[#c9a66b]/12 text-[#ecd9a8] md:border-l-2 md:border-[#c9a66b]" : "text-[#f6efe3]/55 hover:text-[#ecd9a8] md:border-l-2 md:border-transparent"
    }`;

  return (
    <div className="f-body flex h-[100svh] w-full flex-col bg-[#050505] text-[#f6efe3] md:flex-row">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-[#c9a66b]/20 bg-[#0a0a0a] md:flex" aria-label="Staff navigation">
        <Link href="/pos" className="f-display lf-focus px-5 py-6 text-2xl leading-none">
          Luxury <span className="gold-text italic">Fixtures</span>
        </Link>
        <nav className="flex-1 space-y-1 py-2">
          {items.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={linkCls(active(n.href))}>
              <n.icon size={16} aria-hidden /> {n.label}
            </Link>
          ))}
        </nav>
        <button onClick={logout} className="pos-focus flex items-center gap-3 border-t border-[#c9a66b]/15 px-5 py-4 text-[11px] uppercase tracking-[0.2em] text-[#f6efe3]/55 hover:text-[#ecd9a8]">
          <LogOut size={16} aria-hidden /> Log out
        </button>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[#c9a66b]/20 bg-[#0a0a0a] px-4 py-3 sm:px-8">
          <Link href="/pos" className="f-display text-xl md:hidden">Luxury <span className="gold-text italic">Fixtures</span></Link>
          <p className="hidden text-[11px] uppercase tracking-[0.22em] text-[#f6efe3]/45 md:block">Staff console</p>
          <p className="text-right text-sm font-light">
            <span className="text-[#f6efe3]">{user.name}</span>
            <span className="ml-3 border border-[#c9a66b]/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[#ecd9a8]">{user.role}</span>
          </p>
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">{children}</main>
        <nav className="flex border-t border-[#c9a66b]/20 bg-[#0a0a0a] pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Staff navigation">
          {items.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={linkCls(active(n.href))}>
              <n.icon size={18} aria-hidden /> {n.label}
            </Link>
          ))}
          <button onClick={logout} className={linkCls(false)}><LogOut size={18} aria-hidden /> Log out</button>
        </nav>
      </div>
    </div>
  );
}
