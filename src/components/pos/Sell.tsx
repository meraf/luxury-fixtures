"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Minus, Plus, Printer, Search, ShoppingCart, Trash2, X } from "lucide-react";
import { api, etb, num, type Category, type Role, type StaffProduct } from "@/lib/client";

type Receipt = {
  id: number; createdAt: string; cashier: string; paymentMethod: string;
  subtotal: number; discount: number; total: number;
  items: { name: string; sku: string; quantity: number; price: number }[];
};
const METHODS = [["CASH", "Cash"], ["CARD", "Card"], ["MOBILE", "Mobile money"], ["BANK", "Bank transfer"]] as const;

export default function Sell({ role }: { role: Role }) {
  const [products, setProducts] = useState<StaffProduct[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cat, setCat] = useState<number | 0>(0);
  const [q, setQ] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [discountInput, setDiscountInput] = useState("");
  const [discountMode, setDiscountMode] = useState<"AMOUNT" | "PERCENT">("AMOUNT");
  const [method, setMethod] = useState<(typeof METHODS)[number][0]>("CASH");
  const [busy, setBusy] = useState(false);
  const [saleError, setSaleError] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [drawer, setDrawer] = useState(false);

  const load = useCallback(async () => {
    try {
      const [p, c] = await Promise.all([api<StaffProduct[]>("/api/products"), api<Category[]>("/api/categories")]);
      setProducts(p.filter((x) => x.status === "ACTIVE"));
      setCats(c);
      setError("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter((p) => (!cat || p.category.id === cat) && (!s || `${p.name} ${p.sku}`.toLowerCase().includes(s)));
  }, [products, cat, q]);

  const lines = Object.entries(cart).map(([id, qty]) => ({ p: byId.get(Number(id))!, qty })).filter((l) => l.p);
  const subtotal = lines.reduce((s, l) => s + l.p.sellingPrice * l.qty, 0);
  const rawDiscount = Number(discountInput) || 0;
  const discount = Math.min(subtotal, Math.max(0, discountMode === "PERCENT" ? (subtotal * rawDiscount) / 100 : rawDiscount));
  const total = subtotal - discount;
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const maxPct = role === "CASHIER" ? 10 : 100;
  const overLimit = subtotal > 0 && discount > (subtotal * maxPct) / 100 + 0.001;

  const setQty = (id: number, qty: number) => {
    const p = byId.get(id);
    if (!p) return;
    const clamped = Math.max(0, Math.min(qty, p.shopStock)); // never above shop stock
    setCart((c) => { const n = { ...c }; if (clamped === 0) delete n[id]; else n[id] = clamped; return n; });
  };

  async function checkout() {
    setBusy(true); setSaleError("");
    try {
      const r = await api<Receipt>("/api/checkout", {
        method: "POST",
        json: { items: lines.map((l) => ({ productId: l.p.id, quantity: l.qty })), discount: Math.round(discount * 100) / 100, paymentMethod: method },
      });
      setReceipt(r); setCart({}); setDiscountInput(""); setDrawer(false);
      load();
    } catch (e) {
      setSaleError((e as Error).message);
      load();
    } finally { setBusy(false); }
  }

  const cartPanel = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[#c9a66b]/20 px-5 py-4">
        <h2 className="f-display text-3xl font-light">Cart <span className="text-[#c9a66b]">({count})</span></h2>
        <button onClick={() => setDrawer(false)} aria-label="Close cart" className="pos-focus p-2 lg:hidden"><X size={20} /></button>
      </div>
      <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
        {lines.length === 0 && <li className="py-10 text-center text-sm font-light text-[#f6efe3]/45">Tap a product to start a sale.</li>}
        {lines.map(({ p, qty }) => (
          <li key={p.id} className="border-b border-white/5 pb-3">
            <div className="flex justify-between gap-3 text-sm">
              <span className="font-light">{p.name}</span>
              <span className="pos-num shrink-0 text-[#ecd9a8]">{etb(p.sellingPrice * qty)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center border border-[#c9a66b]/30">
                <button aria-label={`Fewer ${p.name}`} onClick={() => setQty(p.id, qty - 1)} className="pos-focus flex h-11 w-11 items-center justify-center"><Minus size={14} /></button>
                <span className="pos-num w-10 text-center text-sm" aria-live="polite">{qty}</span>
                <button aria-label={`More ${p.name}`} disabled={qty >= p.shopStock} onClick={() => setQty(p.id, qty + 1)} className="pos-focus flex h-11 w-11 items-center justify-center disabled:opacity-30"><Plus size={14} /></button>
              </div>
              <span className="pos-num text-xs text-[#f6efe3]/45">{etb(p.sellingPrice)} each · {p.shopStock} in shop</span>
              <button aria-label={`Remove ${p.name}`} onClick={() => setQty(p.id, 0)} className="pos-focus p-2 text-[#f6efe3]/45 hover:text-[#e7b4a6]"><Trash2 size={16} /></button>
            </div>
          </li>
        ))}
      </ul>
      <div className="space-y-4 border-t border-[#c9a66b]/20 px-5 py-5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="disc" className="pos-label">Discount</label>
            <div className="mt-1 flex">
              <input id="disc" inputMode="decimal" value={discountInput} onChange={(e) => setDiscountInput(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="0" className="pos-input" />
              <button type="button" onClick={() => setDiscountMode((m) => (m === "AMOUNT" ? "PERCENT" : "AMOUNT"))} aria-label="Toggle discount type" className="pos-focus w-14 shrink-0 border border-l-0 border-[#c9a66b]/28 text-xs text-[#ecd9a8]">{discountMode === "AMOUNT" ? "ETB" : "%"}</button>
            </div>
          </div>
          <div>
            <label htmlFor="pay" className="pos-label">Payment</label>
            <select id="pay" value={method} onChange={(e) => setMethod(e.target.value as typeof method)} className="pos-input mt-1">
              {METHODS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
        </div>
        {overLimit && <p role="alert" className="text-xs text-[#e7b4a6]">{role === "CASHIER" ? "Cashiers can give at most 10% off." : "Discount is too large."}</p>}
        <dl className="pos-num space-y-1 text-sm font-light">
          <div className="flex justify-between text-[#f6efe3]/60"><dt>Subtotal</dt><dd>{etb(subtotal)}</dd></div>
          {discount > 0 && <div className="flex justify-between text-[#f6efe3]/60"><dt>Discount</dt><dd>− {etb(discount)}</dd></div>}
          <div className="f-display flex justify-between pt-2 text-3xl text-[#ecd9a8]"><dt>Total</dt><dd>{etb(total)}</dd></div>
        </dl>
        {saleError && <p role="alert" className="text-sm text-[#e7b4a6]">{saleError}</p>}
        <button onClick={checkout} disabled={busy || lines.length === 0 || overLimit} className="pos-btn pos-btn-gold w-full">{busy ? "Saving sale…" : "Checkout"}</button>
      </div>
    </div>
  );

  return (
    <div className="flex h-full min-h-0">
      <section className="min-w-0 flex-1 overflow-y-auto p-4 pb-28 sm:p-8 lg:pb-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <h1 className="f-display text-5xl font-light">Sell <span className="gold-text italic">now</span></h1>
          <div className="relative xl:w-80">
            <Search size={16} aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c9a66b]" />
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search name or label" className="pos-input !pl-10" />
          </div>
        </div>
        <div role="group" aria-label="Categories" className="mt-5 flex flex-wrap gap-2">
          {[{ id: 0, name: "All" }, ...cats].map((c) => (
            <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className="chip chip-dark pos-focus">{c.name}</button>
          ))}
        </div>

        {loading ? <p className="py-20 text-center font-light text-[#f6efe3]/50">Loading products…</p>
        : error ? <p role="alert" className="py-20 text-center text-[#e7b4a6]">{error} <button onClick={load} className="ml-2 underline">Retry</button></p>
        : shown.length === 0 ? <p className="py-20 text-center font-light text-[#f6efe3]/50">No products match.</p>
        : (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4 2xl:grid-cols-5">
            {shown.map((p) => {
              const out = p.shopStock <= 0, low = !out && p.shopStock <= p.lowStockThreshold, inCart = cart[p.id] ?? 0;
              return (
                <li key={p.id}>
                  <button disabled={out || inCart >= p.shopStock} onClick={() => setQty(p.id, inCart + 1)} className={`pos-panel pos-focus group relative block w-full text-left transition-colors enabled:hover:border-[#c9a66b] disabled:opacity-50 ${inCart ? "!border-[#c9a66b]" : ""}`}>
                    <div className="aspect-square overflow-hidden bg-[#1a1a18]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.image ? <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" /> : null}
                    </div>
                    {(out || low) && <span className={`absolute left-2 top-2 px-2 py-1 text-[10px] uppercase tracking-[0.16em] ${out ? "bg-[#3a1d17] text-[#e7b4a6]" : "bg-[#c9a66b] text-[#0a0a0a]"}`}>{out ? "Out of stock" : "Low stock"}</span>}
                    {inCart > 0 && <span className="pos-num absolute right-2 top-2 bg-[#0a0a0a] px-2 py-1 text-xs text-[#ecd9a8]">×{inCart}</span>}
                    <div className="space-y-1 p-3">
                      <p className="line-clamp-2 min-h-[2.5rem] text-sm font-light leading-5">{p.name}</p>
                      <p className="pos-num text-[#ecd9a8]">{etb(p.sellingPrice)}</p>
                      <p className="pos-num text-xs text-[#f6efe3]/45">{num(p.shopStock)} in shop</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <aside className="pos-panel hidden w-[22rem] shrink-0 border-y-0 border-r-0 lg:block xl:w-[26rem]" aria-label="Cart">{cartPanel}</aside>

      <button onClick={() => setDrawer(true)} className="pos-btn pos-btn-gold fixed inset-x-4 bottom-20 z-30 !justify-between lg:hidden">
        <span className="flex items-center gap-2"><ShoppingCart size={16} /> {count} item{count === 1 ? "" : "s"}</span><span className="pos-num">{etb(total)}</span>
      </button>
      {drawer && (
        <div role="dialog" aria-modal="true" aria-label="Cart" className="fixed inset-0 z-40 flex flex-col bg-[#050505]/80 lg:hidden" onClick={() => setDrawer(false)}>
          <div className="lf-fade mt-12 flex-1 overflow-hidden bg-[#0f0f0e]" onClick={(e) => e.stopPropagation()}>{cartPanel}</div>
        </div>
      )}

      {receipt && (
        <div role="dialog" aria-modal="true" aria-label="Receipt" className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 p-4" onKeyDown={(e) => e.key === "Escape" && setReceipt(null)}>
          <div className="receipt lf-fade pos-panel max-h-[92svh] w-full max-w-sm overflow-y-auto p-6">
            <p className="text-center text-[11px] uppercase tracking-[0.28em] text-[#c9a66b]">Receipt</p>
            <h2 className="f-display mt-1 text-center text-4xl font-light">Luxury Fixtures</h2>
            <p className="mt-2 text-center text-xs font-light text-[#f6efe3]/50">Sale #{receipt.id} · {new Date(receipt.createdAt).toLocaleString()} · {receipt.cashier}</p>
            <ul className="pos-num mt-5 space-y-2 border-y border-white/10 py-4 text-sm font-light">
              {receipt.items.map((i) => (
                <li key={i.sku} className="flex justify-between gap-3"><span>{i.quantity} × {i.name}</span><span>{etb(i.price * i.quantity)}</span></li>
              ))}
            </ul>
            <dl className="pos-num mt-4 space-y-1 text-sm font-light">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{etb(receipt.subtotal)}</dd></div>
              {receipt.discount > 0 && <div className="flex justify-between"><dt>Discount</dt><dd>− {etb(receipt.discount)}</dd></div>}
              <div className="f-display flex justify-between text-3xl text-[#ecd9a8]"><dt>Total</dt><dd>{etb(receipt.total)}</dd></div>
              <div className="flex justify-between text-[#f6efe3]/50"><dt>Paid by</dt><dd>{METHODS.find((m) => m[0] === receipt.paymentMethod)?.[1]}</dd></div>
            </dl>
            <div className="mt-6 flex gap-3 print:hidden">
              <button onClick={() => window.print()} className="pos-btn flex-1"><Printer size={14} /> Print</button>
              <button autoFocus onClick={() => setReceipt(null)} className="pos-btn pos-btn-gold flex-1">New sale</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
