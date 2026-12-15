"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { showcase, type Piece } from "../../lib/showcase";

// Reads /api/products when it returns usable data, otherwise shows the built-in collection.
function normalize(r: any, i: number): Piece {
  return {
    id: String(r.id ?? i),
    name: r.name ?? r.title ?? "Untitled piece",
    desc: r.description ?? r.desc ?? "",
    image: r.image ?? r.imageUrl ?? r.image_url ?? r.img ?? "",
    category: String(r.category?.name ?? r.category ?? r.categoryName ?? "Other"),
    price: r.price,
  };
}

export default function CatalogPage() {
  const [items, setItems] = useState<Piece[]>(showcase);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("az");
  const [open, setOpen] = useState<Piece | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/products")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        const rows = Array.isArray(j) ? j : j?.products;
        if (live && Array.isArray(rows) && rows.length) setItems(rows.map(normalize));
      })
      .catch(() => {})
      .finally(() => live && setLoading(false));
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const cats = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = items.filter((i) => (cat === "All" || i.category === cat) && (!s || `${i.name} ${i.desc}`.toLowerCase().includes(s)));
    return list.sort((a, b) => (sort === "az" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
  }, [items, cat, q, sort]);

  return (
    <div className="min-h-screen bg-[#f5f3ef] px-6 pb-28 pt-36 text-[#13191b] sm:px-12">
      <div className="mx-auto max-w-[90rem]">
        <h1 className="f-display lf-rise text-6xl leading-none sm:text-8xl">The <span className="italic">catalog</span></h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-[#13191b]/65">Every light, basin, shower and cooker we supply. Search, filter by room, and open any piece for a closer look.</p>

        <div className="mt-12 flex flex-col gap-5 border-y border-[#13191b]/15 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Rooms" className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                className={`lf-focus rounded-full border px-5 py-2 text-sm transition-colors ${cat === c ? "border-[#13191b] bg-[#13191b] text-white" : "border-[#13191b]/20 text-[#13191b]/65 hover:border-[#13191b]"}`}>{c}</button>
            ))}
          </div>
          <div className="flex gap-3">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pieces" aria-label="Search pieces"
              className="lf-focus w-full rounded-full border border-[#13191b]/20 bg-transparent px-5 py-2 text-sm placeholder:text-[#13191b]/40 lg:w-64" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort"
              className="lf-focus rounded-full border border-[#13191b]/20 bg-transparent px-4 py-2 text-sm">
              <option value="az">A to Z</option>
              <option value="za">Z to A</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="py-24 text-center text-[#13191b]/50">Loading the collection…</p>
        ) : shown.length === 0 ? (
          <div className="py-24 text-center">
            <p className="f-display text-4xl">Nothing matches that.</p>
            <button onClick={() => { setQ(""); setCat("All"); }} className="lf-focus mt-6 rounded-full border border-[#13191b] px-6 py-2.5 text-sm">Clear search and filters</button>
          </div>
        ) : (
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.id}>
                <button onClick={() => setOpen(p)} className="lf-focus group block w-full text-left">
                  <div className="aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[#e1ddd4]">
                    {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /> : <div className="f-display flex h-full items-center justify-center text-8xl text-[#13191b]/20">{p.name[0]}</div>}
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h2 className="f-display text-2xl">{p.name}</h2>
                    <span className="shrink-0 text-sm text-[#13191b]/50">{p.price ? Number(p.price).toLocaleString() || String(p.price) : p.category}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.name} onClick={() => setOpen(null)} className="lf-fade fixed inset-0 z-[60] flex items-end bg-[#0b1013]/80 backdrop-blur-sm sm:items-center sm:justify-center sm:p-8">
          <div onClick={(e) => e.stopPropagation()} className="grid max-h-[92svh] w-full max-w-5xl overflow-auto rounded-t-[2rem] bg-[#f5f3ef] sm:rounded-[2rem] md:grid-cols-2">
            <div className="aspect-[4/3] bg-[#e1ddd4] md:aspect-auto">{open.image && <img src={open.image} alt={open.name} className="h-full w-full object-cover" />}</div>
            <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
              <div>
                <p className="text-sm text-[#13191b]/50">{open.category}</p>
                <h2 className="f-display mt-2 text-4xl leading-tight sm:text-5xl">{open.name}</h2>
                <p className="mt-5 text-base leading-7 text-[#13191b]/70">{open.desc || "Ask us for sizing, materials and finish options."}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={`/contact?item=${encodeURIComponent(open.name)}`} className="lf-focus rounded-full bg-[#13191b] px-7 py-3 text-sm text-white">Enquire about this piece</Link>
                <button autoFocus onClick={() => setOpen(null)} className="lf-focus rounded-full border border-[#13191b]/25 px-7 py-3 text-sm">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
