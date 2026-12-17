"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRightLeft, ImagePlus, PackagePlus, Pencil, Plus, Search, X } from "lucide-react";
import { api, etb, num, type Category, type StaffProduct } from "@/lib/client";

type Loc = "SHOP" | "WAREHOUSE";

async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.");
  if (file.size > 10 * 1024 * 1024) throw new Error("That image is over 10 MB.");
  const sig = await api<{ cloudName: string; apiKey: string; timestamp: number; folder: string; signature: string }>("/api/upload-signature", { method: "POST" });
  const fd = new FormData();
  fd.append("file", file);
  fd.append("api_key", sig.apiKey);
  fd.append("timestamp", String(sig.timestamp));
  fd.append("folder", sig.folder);
  fd.append("signature", sig.signature);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, { method: "POST", body: fd });
  const j = await res.json();
  if (!res.ok || !j.secure_url) throw new Error(j?.error?.message || "Image upload failed.");
  return j.secure_url as string;
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={title} onClick={onClose} className="fixed inset-0 z-50 flex items-end justify-center bg-[#050505]/85 sm:items-center sm:p-6">
      <div onClick={(e) => e.stopPropagation()} className="lf-fade pos-panel max-h-[94svh] w-full max-w-xl overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 className="f-display text-4xl font-light">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="pos-focus p-2"><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function StockManager({ location }: { location: Loc }) {
  const isShop = location === "SHOP";
  const title = isShop ? "Shop stock" : "Warehouse";
  const [products, setProducts] = useState<StaffProduct[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<StaffProduct | null>(null);
  const [restock, setRestock] = useState<StaffProduct | null>(null);
  const [moving, setMoving] = useState<StaffProduct | null>(null);
  const [label, setLabel] = useState<{ sku: string; name: string } | null>(null);
  const [toast, setToast] = useState("");

  const load = useCallback(async () => {
    try {
      const [p, c] = await Promise.all([api<StaffProduct[]>("/api/products"), api<Category[]>("/api/categories")]);
      setProducts(p); setCats(c); setError("");
    } catch (e) { setError((e as Error).message); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3500); return () => clearTimeout(t); }, [toast]);

  const stockOf = (p: StaffProduct) => (isShop ? p.shopStock : p.warehouseStock);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter((p) => !s || `${p.name} ${p.sku} ${p.category.name}`.toLowerCase().includes(s));
  }, [products, q]);
  const value = products.reduce((s, p) => s + stockOf(p) * (p.costPrice ?? 0), 0);

  return (
    <div className="mx-auto max-w-[90rem] p-4 sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="f-display text-5xl font-light">{isShop ? <>Shop <span className="gold-text italic">stock</span></> : <>The <span className="gold-text italic">warehouse</span></>}</h1>
          <p className="pos-num mt-2 text-sm font-light text-[#f6efe3]/55">{num(products.reduce((s, p) => s + stockOf(p), 0))} units · {products.length} products · stock value at cost {etb(value)}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative sm:w-72">
            <Search size={16} aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c9a66b]" />
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search stock" placeholder="Search" className="pos-input !pl-10" />
          </div>
          <button onClick={() => setAdding(true)} className="pos-btn pos-btn-gold"><Plus size={14} /> Add product</button>
        </div>
      </div>

      {loading ? <p className="py-20 text-center font-light text-[#f6efe3]/50">Loading…</p>
      : error ? <p role="alert" className="py-20 text-center text-[#e7b4a6]">{error} <button onClick={load} className="ml-2 underline">Retry</button></p>
      : shown.length === 0 ? <p className="py-20 text-center font-light text-[#f6efe3]/50">{products.length ? "Nothing matches your search." : `No products yet. Add the first one to the ${isShop ? "shop" : "warehouse"}.`}</p>
      : (
        <ul className="mt-8 space-y-3">
          {shown.map((p) => {
            const st = stockOf(p), low = st <= p.lowStockThreshold;
            return (
              <li key={p.id} className="pos-panel flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.image ? <img src={p.image} alt="" loading="lazy" className="h-16 w-16 shrink-0 object-cover" /> : <div className="h-16 w-16 shrink-0 bg-[#1a1a18]" />}
                  <div className="min-w-0">
                    <p className="truncate font-light">{p.name}</p>
                    <p className="text-xs text-[#f6efe3]/45"><span className="pos-num tracking-wider text-[#c9a66b]">{p.sku}</span> · {p.category.name}{p.status !== "ACTIVE" ? " · archived" : ""}{p.showOnWebsite ? "" : " · hidden from website"}</p>
                  </div>
                </div>
                <dl className="pos-num grid grid-cols-3 gap-x-6 text-sm sm:text-right">
                  <div><dt className="pos-label">In {isShop ? "shop" : "store"}</dt><dd className={`f-display text-2xl ${low ? "text-[#e7b4a6]" : "text-[#ecd9a8]"}`}>{num(st)}{low && <span className="ml-1 text-[10px] uppercase tracking-wider">low</span>}</dd></div>
                  <div><dt className="pos-label">Price</dt><dd className="font-light">{etb(p.sellingPrice)}</dd></div>
                  <div><dt className="pos-label">Cost</dt><dd className="font-light">{p.costPrice === undefined ? "—" : etb(p.costPrice)}</dd></div>
                </dl>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => setRestock(p)} className="pos-btn !px-3"><PackagePlus size={14} /> Restock</button>
                  {!isShop && <button onClick={() => setMoving(p)} disabled={p.warehouseStock === 0} className="pos-btn !px-3"><ArrowRightLeft size={14} /> To shop</button>}
                  <button onClick={() => setEditing(p)} aria-label={`Edit ${p.name}`} className="pos-btn !px-3"><Pencil size={14} /> Edit</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {adding && <AddProduct location={location} cats={cats} onClose={() => setAdding(false)} onCatAdded={(c) => setCats((x) => [...x, c].sort((a, b) => a.name.localeCompare(b.name)))} onDone={(sku, name) => { setAdding(false); setLabel({ sku, name }); load(); }} />}
      {restock && <QtyModal title={`Restock ${restock.name}`} cta="Add stock" max={100000} hint={`Adds to ${isShop ? "shop" : "warehouse"} stock (now ${stockOf(restock)}).`} onClose={() => setRestock(null)} onSubmit={async (n) => { await api(`/api/products/${restock.id}/restock`, { method: "POST", json: { location, quantity: n } }); setRestock(null); setToast("Stock added."); load(); }} />}
      {moving && <QtyModal title={`Move ${moving.name} to the shop`} cta="Move to shop" max={moving.warehouseStock} hint={`${moving.warehouseStock} available in the warehouse.`} onClose={() => setMoving(null)} onSubmit={async (n) => { await api(`/api/products/${moving.id}/transfer`, { method: "POST", json: { quantity: n } }); setMoving(null); setToast("Moved to the shop."); load(); }} />}
      {editing && <EditProduct p={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); setToast("Saved."); load(); }} />}
      {label && (
        <Modal title="Product added" onClose={() => setLabel(null)}>
          <p className="mt-4 text-sm font-light text-[#f6efe3]/65">Write this label on the package so it can be found fast:</p>
          <div className="mt-5 border border-dashed border-[#c9a66b] p-6 text-center">
            <p className="pos-num f-display text-6xl tracking-wider text-[#ecd9a8]">{label.sku}</p>
            <p className="mt-2 font-light">{label.name}</p>
          </div>
          <button autoFocus onClick={() => setLabel(null)} className="pos-btn pos-btn-gold mt-6 w-full">Done</button>
        </Modal>
      )}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center md:bottom-8">{toast && <p className="lf-fade bg-[#c9a66b] px-5 py-3 text-sm text-[#0a0a0a]">{toast}</p>}</div>
    </div>
  );
}

function QtyModal({ title, cta, max, hint, onClose, onSubmit }: { title: string; cta: string; max: number; hint: string; onClose: () => void; onSubmit: (n: number) => Promise<void> }) {
  const [n, setN] = useState("1"); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const val = Number(n);
  const ok = Number.isInteger(val) && val >= 1 && val <= max;
  return (
    <Modal title={title} onClose={onClose}>
      <form className="mt-6 space-y-5" onSubmit={async (e) => { e.preventDefault(); setBusy(true); setErr(""); try { await onSubmit(val); } catch (x) { setErr((x as Error).message); setBusy(false); } }}>
        <div><label htmlFor="qty" className="pos-label">Quantity</label><input id="qty" autoFocus inputMode="numeric" value={n} onChange={(e) => setN(e.target.value.replace(/\D/g, ""))} className="pos-input mt-1" /><p className="mt-2 text-xs font-light text-[#f6efe3]/50">{hint}</p></div>
        {err && <p role="alert" className="text-sm text-[#e7b4a6]">{err}</p>}
        <button disabled={!ok || busy} className="pos-btn pos-btn-gold w-full">{busy ? "Saving…" : cta}</button>
      </form>
    </Modal>
  );
}

function EditProduct({ p, onClose, onSaved }: { p: StaffProduct; onClose: () => void; onSaved: () => void }) {
  const [price, setPrice] = useState(String(p.sellingPrice)); const [cost, setCost] = useState(String(p.costPrice ?? ""));
  const [thr, setThr] = useState(String(p.lowStockThreshold)); const [name, setName] = useState(p.name);
  const [archived, setArchived] = useState(p.status !== "ACTIVE"); const [web, setWeb] = useState(p.showOnWebsite);
  const [photo, setPhoto] = useState<File | null>(null);
  const [dEn, setDEn] = useState(p.description ?? ""); const [dAm, setDAm] = useState(p.descriptionAm ?? ""); const [dOm, setDOm] = useState(p.descriptionOm ?? ""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  return (
    <Modal title="Edit product" onClose={onClose}>
      <form className="mt-6 space-y-5" onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); setErr("");
        try {
          const image = photo ? await uploadImage(photo) : undefined;
          await api(`/api/products/${p.id}`, { method: "PATCH", json: { ...(image ? { image } : {}), name, sellingPrice: Number(price), ...(cost !== "" ? { costPrice: Number(cost) } : {}), lowStockThreshold: Number(thr), status: archived ? "ARCHIVED" : "ACTIVE", showOnWebsite: web, description: dEn || null, descriptionAm: dAm || null, descriptionOm: dOm || null } });
          onSaved();
        } catch (x) { setErr((x as Error).message); setBusy(false); }
      }}>
        <div>
          <span className="pos-label">Photo</span>
          <label className="pos-focus mt-1 flex cursor-pointer items-center gap-4 border border-dashed border-[#c9a66b]/50 p-3 text-sm font-light text-[#ecd9a8] focus-within:outline focus-within:outline-2 focus-within:outline-[#c9a66b]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {(photo || p.image) && <img src={photo ? URL.createObjectURL(photo) : p.image} alt="" className="h-16 w-16 shrink-0 object-cover" />}
            <span><ImagePlus size={16} className="mr-2 inline" />{photo ? photo.name : "Replace photo"}</span>
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
          </label>
        </div>
        <div><label htmlFor="en" className="pos-label">Name</label><input id="en" value={name} onChange={(e) => setName(e.target.value)} className="pos-input mt-1" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label htmlFor="ep" className="pos-label">Selling price (ETB)</label><input id="ep" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} className="pos-input mt-1" /></div>
          <div><label htmlFor="ec" className="pos-label">Cost price (ETB)</label><input id="ec" inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} className="pos-input mt-1" /></div>
        </div>
        <div><label htmlFor="et" className="pos-label">Low-stock alert at or below</label><input id="et" inputMode="numeric" value={thr} onChange={(e) => setThr(e.target.value.replace(/\D/g, ""))} className="pos-input mt-1" /></div>
        <div><label htmlFor="ed1" className="pos-label">Website description (English)</label><textarea id="ed1" rows={3} value={dEn} onChange={(e) => setDEn(e.target.value)} className="pos-input mt-1" /></div>
        <div><label htmlFor="ed2" className="pos-label">Website description (አማርኛ Amharic)</label><textarea id="ed2" rows={3} value={dAm} onChange={(e) => setDAm(e.target.value)} className="pos-input mt-1" /></div>
        <div><label htmlFor="ed3" className="pos-label">Website description (Afaan Oromoo)</label><textarea id="ed3" rows={3} value={dOm} onChange={(e) => setDOm(e.target.value)} className="pos-input mt-1" /></div>
        <label className="flex items-center gap-3 text-sm font-light"><input type="checkbox" checked={web} onChange={(e) => setWeb(e.target.checked)} className="h-5 w-5 accent-[#c9a66b]" /> Show on the website</label>
        <label className="flex items-center gap-3 text-sm font-light"><input type="checkbox" checked={archived} onChange={(e) => setArchived(e.target.checked)} className="h-5 w-5 accent-[#c9a66b]" /> Archive (hide from the shop and the website)</label>
        {err && <p role="alert" className="text-sm text-[#e7b4a6]">{err}</p>}
        <button disabled={busy} className="pos-btn pos-btn-gold w-full">{busy ? "Saving…" : "Save changes"}</button>
      </form>
    </Modal>
  );
}

function AddProduct({ location, cats, onClose, onDone, onCatAdded }: { location: Loc; cats: Category[]; onClose: () => void; onDone: (sku: string, name: string) => void; onCatAdded: (c: Category) => void }) {
  const [f, setF] = useState({ name: "", description: "", categoryId: cats[0]?.id ?? 0, cost: "", price: "", qty: "1", thr: "3" });
  const [web, setWeb] = useState(true);
  const [file, setFile] = useState<File | null>(null); const [preview, setPreview] = useState("");
  const [newCat, setNewCat] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const set = (k: keyof typeof f, v: string | number) => setF((x) => ({ ...x, [k]: v }));
  useEffect(() => { if (!file) return setPreview(""); const u = URL.createObjectURL(file); setPreview(u); return () => URL.revokeObjectURL(u); }, [file]);

  async function addCat() {
    if (newCat.trim().length < 2) return;
    try { const c = await api<Category>("/api/categories", { method: "POST", json: { name: newCat.trim() } }); onCatAdded(c); set("categoryId", c.id); setNewCat(""); } catch (x) { setErr((x as Error).message); }
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (!file) return setErr("Please add a photo.");
    if (!f.categoryId) return setErr("Choose or add a category.");
    setBusy(true);
    try {
      const image = await uploadImage(file);
      const r = await api<{ sku: string; name: string }>("/api/products", { method: "POST", json: { name: f.name, description: f.description || undefined, categoryId: Number(f.categoryId), costPrice: Number(f.cost), sellingPrice: Number(f.price), quantity: Number(f.qty), location, image, lowStockThreshold: Number(f.thr), showOnWebsite: web } });
      onDone(r.sku, r.name);
    } catch (x) { setErr((x as Error).message); setBusy(false); }
  }
  return (
    <Modal title={`Add to ${location === "SHOP" ? "the shop" : "the warehouse"}`} onClose={onClose}>
      <form onSubmit={submit} className="mt-6 space-y-5">
        <div><label htmlFor="an" className="pos-label">Product name</label><input id="an" required value={f.name} onChange={(e) => set("name", e.target.value)} className="pos-input mt-1" /></div>
        <div>
          <label htmlFor="ac" className="pos-label">Category</label>
          <select id="ac" value={f.categoryId} onChange={(e) => set("categoryId", Number(e.target.value))} className="pos-input mt-1">{cats.length === 0 && <option value={0}>No categories yet</option>}{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          <div className="mt-2 flex gap-2"><input aria-label="New category name" placeholder="New category" value={newCat} onChange={(e) => setNewCat(e.target.value)} className="pos-input" /><button type="button" onClick={addCat} className="pos-btn shrink-0">Add</button></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label htmlFor="acost" className="pos-label">Cost (ETB)</label><input id="acost" required inputMode="decimal" value={f.cost} onChange={(e) => set("cost", e.target.value)} className="pos-input mt-1" /></div>
          <div><label htmlFor="aprice" className="pos-label">Selling price (ETB)</label><input id="aprice" required inputMode="decimal" value={f.price} onChange={(e) => set("price", e.target.value)} className="pos-input mt-1" /></div>
          <div><label htmlFor="aq" className="pos-label">Quantity</label><input id="aq" required inputMode="numeric" value={f.qty} onChange={(e) => set("qty", e.target.value.replace(/\D/g, ""))} className="pos-input mt-1" /></div>
          <div><label htmlFor="at" className="pos-label">Low-stock alert at</label><input id="at" inputMode="numeric" value={f.thr} onChange={(e) => set("thr", e.target.value.replace(/\D/g, ""))} className="pos-input mt-1" /></div>
        </div>
        <div><label htmlFor="ad" className="pos-label">Description (optional)</label><textarea id="ad" rows={2} value={f.description} onChange={(e) => set("description", e.target.value)} className="pos-input mt-1" /></div>
        <label className="flex items-center gap-3 text-sm font-light"><input type="checkbox" checked={web} onChange={(e) => setWeb(e.target.checked)} className="h-5 w-5 accent-[#c9a66b]" /> Show on the website</label>
        <div>
          <span className="pos-label">Photo</span>
          <label className="pos-focus mt-1 flex min-h-[7rem] cursor-pointer items-center justify-center gap-3 border border-dashed border-[#c9a66b]/50 text-sm font-light text-[#ecd9a8] focus-within:outline focus-within:outline-2 focus-within:outline-[#c9a66b]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {preview ? <img src={preview} alt="Selected product" className="h-28 w-full object-contain" /> : <><ImagePlus size={20} /> Choose a photo</>}
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </label>
        </div>
        {err && <p role="alert" className="text-sm text-[#e7b4a6]">{err}</p>}
        <button disabled={busy} className="pos-btn pos-btn-gold w-full">{busy ? "Uploading and saving…" : "Save product"}</button>
      </form>
    </Modal>
  );
}
