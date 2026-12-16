"use client";

import { useCallback, useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, ChevronDown } from "lucide-react";
import { api, etb, num } from "@/lib/client";
import UserManagement from "./UserManagement";

type Report = {
  days: number;
  kpis: { todayRevenue: number; todayProfit: number; periodRevenue: number; periodProfit: number; unitsSold: number; salesCount: number; lowStockCount: number };
  daily: { date: string; revenue: number; profit: number; sales: number }[];
  transactions: { id: number; createdAt: string; cashier: string; paymentMethod: string; subtotal: number; discount: number; total: number; profit: number; items: { name: string; sku: string; quantity: number; price: number }[] }[];
  lowStock: { id: number; sku: string; name: string; shopStock: number; warehouseStock: number; threshold: number }[];
};

export default function Dashboard({ isAdmin }: { isAdmin: boolean }) {
  const [days, setDays] = useState(30);
  const [tab, setTab] = useState<"overview" | "transactions" | "users">("overview");
  const [r, setR] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const load = useCallback(async () => {
    try { setR(await api<Report>(`/api/reports?days=${days}`)); setError(""); } catch (e) { setError((e as Error).message); }
  }, [days]);
  useEffect(() => { load(); }, [load]);

  const tabs = [["overview", "Overview"], ["transactions", "Transactions"], ...(isAdmin ? [["users", "Users"]] : [])] as [typeof tab, string][];
  const k = r?.kpis;
  const cards = k ? [
    ["Today’s revenue", etb(k.todayRevenue), `Profit ${etb(k.todayProfit)}`],
    [`Revenue, ${days} days`, etb(k.periodRevenue), `${num(k.salesCount)} sales`],
    [`Profit, ${days} days`, etb(k.periodProfit), k.periodRevenue ? `${Math.round((k.periodProfit / k.periodRevenue) * 100)}% margin` : "—"],
    ["Units sold", num(k.unitsSold), `in ${days} days`],
    ["Low stock", num(k.lowStockCount), k.lowStockCount ? "need attention" : "all healthy"],
  ] : [];

  return (
    <div className="mx-auto max-w-[90rem] p-4 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="f-display text-5xl font-light">The <span className="gold-text italic">numbers</span></h1>
        {tab !== "users" && (
          <div role="group" aria-label="Period" className="flex gap-2">
            {[7, 30, 90].map((d) => <button key={d} aria-pressed={days === d} onClick={() => setDays(d)} className="chip chip-dark pos-focus">{d} days</button>)}
          </div>
        )}
      </div>
      <div role="tablist" aria-label="Dashboard sections" className="mt-6 flex gap-6 border-b border-[#c9a66b]/20">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`pos-focus -mb-px border-b-2 pb-3 text-[11px] uppercase tracking-[0.22em] ${tab === id ? "border-[#c9a66b] text-[#ecd9a8]" : "border-transparent text-[#f6efe3]/50 hover:text-[#ecd9a8]"}`}>{label}</button>
        ))}
      </div>

      {tab === "users" ? <UserManagement /> : error ? (
        <p role="alert" className="py-20 text-center text-[#e7b4a6]">{error} <button onClick={load} className="ml-2 underline">Retry</button></p>
      ) : !r ? <p className="py-20 text-center font-light text-[#f6efe3]/50">Loading reports…</p> : tab === "overview" ? (
        <div className="lf-fade mt-8 space-y-8">
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            {cards.map(([t, v, s]) => (
              <div key={t} className="pos-panel p-5">
                <dt className="pos-label">{t}</dt>
                <dd className="f-display pos-num mt-2 text-3xl leading-tight text-[#ecd9a8] sm:text-4xl">{v}</dd>
                <dd className="mt-1 text-xs font-light text-[#f6efe3]/45">{s}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-6 xl:grid-cols-3">
            <section className="pos-panel p-5 xl:col-span-2" aria-label="Sales by day">
              <h2 className="f-display text-3xl font-light">Sales by day</h2>
              <div className="mt-4 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={r.daily} margin={{ left: 0, right: 8, top: 8 }}>
                    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c9a66b" stopOpacity={0.5} /><stop offset="100%" stopColor="#c9a66b" stopOpacity={0} /></linearGradient></defs>
                    <CartesianGrid stroke="rgba(201,166,107,.12)" vertical={false} />
                    <XAxis dataKey="date" tickFormatter={(d: string) => d.slice(5)} stroke="#8a8372" fontSize={11} tickLine={false} minTickGap={24} />
                    <YAxis stroke="#8a8372" fontSize={11} tickLine={false} axisLine={false} width={56} tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : String(v))} />
                    <Tooltip contentStyle={{ background: "#0a0a0a", border: "1px solid rgba(201,166,107,.4)", borderRadius: 0, color: "#f6efe3" }} formatter={(v) => etb(Number(v))} />
                    <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#ecd9a8" fill="url(#g)" strokeWidth={1.5} />
                    <Area type="monotone" dataKey="profit" name="Profit" stroke="#8a6a35" fill="none" strokeWidth={1.5} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>
            <section className="pos-panel p-5" aria-label="Low stock alerts">
              <h2 className="f-display flex items-center gap-2 text-3xl font-light"><AlertTriangle size={18} className="text-[#c9a66b]" aria-hidden /> Low stock</h2>
              {r.lowStock.length === 0 ? <p className="mt-6 text-sm font-light text-[#f6efe3]/50">Everything is above its alert level.</p> : (
                <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto">
                  {r.lowStock.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 border-b border-white/5 pb-3 text-sm">
                      <span className="min-w-0"><span className="block truncate font-light">{p.name}</span><span className="pos-num text-xs text-[#c9a66b]">{p.sku}</span></span>
                      <span className="pos-num shrink-0 text-right text-xs"><span className={p.shopStock === 0 ? "text-[#e7b4a6]" : "text-[#ecd9a8]"}>{p.shopStock} in shop</span><br /><span className="text-[#f6efe3]/45">{p.warehouseStock} in warehouse</span></span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      ) : (
        <ul className="lf-fade mt-8 space-y-3">
          {r.transactions.length === 0 && <li className="py-16 text-center font-light text-[#f6efe3]/50">No sales in this period yet.</li>}
          {r.transactions.map((t) => (
            <li key={t.id} className="pos-panel">
              <button onClick={() => setOpen(open === t.id ? null : t.id)} aria-expanded={open === t.id} className="pos-focus flex w-full items-center justify-between gap-4 p-4 text-left">
                <span><span className="pos-num text-[#c9a66b]">#{t.id}</span> <span className="ml-3 text-sm font-light text-[#f6efe3]/60">{new Date(t.createdAt).toLocaleString()} · {t.cashier} · {t.paymentMethod.toLowerCase()}</span></span>
                <span className="pos-num flex items-center gap-4"><span className="text-[#ecd9a8]">{etb(t.total)}</span><span className="hidden text-xs text-[#f6efe3]/45 sm:inline">profit {etb(t.profit)}</span><ChevronDown size={16} className={`transition-transform ${open === t.id ? "rotate-180" : ""}`} /></span>
              </button>
              {open === t.id && (
                <ul className="pos-num space-y-1 border-t border-white/5 px-4 py-3 text-sm font-light text-[#f6efe3]/70">
                  {t.items.map((i) => <li key={i.sku} className="flex justify-between"><span>{i.quantity} × {i.name}</span><span>{etb(i.price * i.quantity)}</span></li>)}
                  {t.discount > 0 && <li className="flex justify-between text-[#c9a66b]"><span>Discount</span><span>− {etb(t.discount)}</span></li>}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
