"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { catLabel, td, tx } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";

type Piece = { id: string; name: string; desc: string; descAm: string | null; descOm: string | null; image: string; category: string; price?: number };

const etb = (n: number | string | undefined) => (n || n === 0 ? `ETB ${Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 })}` : "");

// Reads the public /api/catalog: only products marked "show on website", selling price only.
function normalize(r: any, i: number): Piece {
  return {
    id: String(r.id ?? i),
    name: r.name ?? r.title ?? "Untitled piece",
    desc: r.description ?? r.desc ?? "",
    descAm: r.descriptionAm ?? null,
    descOm: r.descriptionOm ?? null,
    image: r.image ?? r.imageUrl ?? r.image_url ?? r.img ?? "",
    category: String(r.category?.name ?? r.category ?? r.categoryName ?? "Other"),
    price: r.price,
  };
}

export default function CatalogClient({ s: site }: { s: Record<string, string> }) {
  const { lang, T } = useLang();
  const S = (k: string) => tx(site, k, lang);
  const [items, setItems] = useState<Piece[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("az");
  const [open, setOpen] = useState<Piece | null>(null);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("cat");
    if (c) setCat(c);
    let live = true;
    fetch("/api/catalog", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        const rows = Array.isArray(j) ? j : j?.products;
        if (live) setItems(Array.isArray(rows) ? rows.map(normalize) : []);
      })
      .catch(() => live && setFailed(true))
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
  const toggle = (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const savedNames = items.filter((i) => saved.includes(i.id)).map((i) => i.name);

  return (
    <div className="min-h-screen px-5 pb-36 pt-28 sm:px-12 sm:pt-36">
      <div className="mx-auto max-w-[90rem]">
        <h1 className="f-display lf-rise text-6xl font-light leading-none sm:text-9xl">{S("catalog.title")} <span className="italic text-[#8a6a35]">{S("catalog.accent")}</span></h1>
        <p className="mt-6 max-w-lg text-base font-light leading-8 text-[#141414]/70">{S("catalog.intro")}</p>

        <div className="mt-14 flex flex-col gap-5 border-y border-[#141414]/15 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Rooms" className="flex flex-wrap gap-2">
            {cats.map((c) => (<button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className="chip lf-focus">{c === "All" ? T("catalog.all") : catLabel(c, lang)}</button>))}
          </div>
          <div className="flex gap-3">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={T("catalog.search")} aria-label={T("catalog.search")} className="lf-focus w-full border-b border-[#141414]/30 bg-transparent py-2 text-[15px] font-light placeholder:text-[#141414]/40 lg:w-64" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="lf-focus border-b border-[#141414]/30 bg-transparent py-2 text-[15px] font-light">
              <option value="az">{T("catalog.sortAz")}</option>
              <option value="za">{T("catalog.sortZa")}</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="py-28 text-center font-light text-[#141414]/50">{T("catalog.loading")}</p>
        ) : items.length === 0 ? (
          <div className="py-28 text-center">
            <p className="f-display text-4xl font-light sm:text-5xl">{failed ? T("catalog.failed") : T("catalog.soon")}</p>
            <Link href="/contact" className="btn btn-ink lf-focus mt-8">{T("cta.talk")}</Link>
          </div>
        ) : shown.length === 0 ? (
          <div className="py-28 text-center">
            <p className="f-display text-5xl font-light">{T("catalog.nothing")}</p>
            <button onClick={() => { setQ(""); setCat("All"); }} className="btn btn-ink lf-focus mt-8">{T("catalog.reset")}</button>
          </div>
        ) : (
          <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p, i) => (
              <li key={p.id} className={i % 3 === 1 ? "lg:mt-16" : ""}>
                <div className="relative">
                  <button onClick={() => setOpen(p)} className="lf-focus group block w-full text-left" aria-label={`Open ${p.name}`}>
                    <div className="aspect-[4/5] overflow-hidden bg-[#efeeea]">
                      {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" /> : <div className="f-display flex h-full items-center justify-center text-9xl font-light text-[#141414]/15">{p.name[0]}</div>}
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h2 className="f-display text-3xl font-light">{p.name}</h2>
                      <span className="shrink-0 text-xs uppercase tracking-[0.18em] text-[#141414]/45">{etb(p.price)}</span>
                    </div>
                    <p className="mt-1 text-sm font-light text-[#141414]/55">{catLabel(p.category, lang)}</p>
                  </button>
                  <button onClick={() => toggle(p.id)} aria-pressed={saved.includes(p.id)} aria-label={`Save ${p.name}`} className="lf-focus absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#fafaf8]/90 text-xl text-[#8a6a35] backdrop-blur transition-transform hover:scale-110">
                    {saved.includes(p.id) ? "♥" : "♡"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {saved.length > 0 && (
        <div className="lf-fade fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-center justify-between gap-4 bg-[#0a0a0a] px-6 py-4 text-[#f6efe3] shadow-2xl sm:bottom-6">
          <span className="text-sm font-light">{T("catalog.saved", { n: saved.length })}</span>
          <div className="flex items-center gap-5">
            <button onClick={() => setSaved([])} className="lf-focus text-xs uppercase tracking-[0.2em] text-[#f6efe3]/60 hover:text-white">{T("catalog.clear")}</button>
            <Link href={`/contact?item=${encodeURIComponent(savedNames.join(", "))}`} className="btn btn-gold lf-focus !px-6 !py-3">{T("catalog.enquire")}</Link>
          </div>
        </div>
      )}

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.name} onClick={() => setOpen(null)} className="lf-fade fixed inset-0 z-[60] flex items-end bg-[#050505]/85 backdrop-blur-sm sm:items-center sm:justify-center sm:p-8">
          <div onClick={(e) => e.stopPropagation()} className="grid max-h-[92svh] w-full max-w-5xl overflow-auto bg-[#fafaf8] md:grid-cols-2">
            <div className="aspect-[4/3] bg-[#efeeea] md:aspect-auto">{open.image && <img src={open.image} alt={open.name} className="h-full w-full object-cover" />}</div>
            <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8a6a35]">{catLabel(open.category, lang)}</p>
                <h2 className="f-display mt-3 text-5xl font-light leading-tight sm:text-6xl">{open.name}</h2>
                {open.price ? <p className="f-display mt-4 text-3xl text-[#8a6a35]">{etb(open.price)}</p> : null}
                <p className="mt-5 text-base font-light leading-8 text-[#141414]/70">{td(open, lang) || T("catalog.fallbackDesc")}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={`/contact?item=${encodeURIComponent(open.name)}`} className="btn btn-ink lf-focus">{T("catalog.enquire")}</Link>
                <button onClick={() => toggle(open.id)} aria-pressed={saved.includes(open.id)} className="chip lf-focus">{saved.includes(open.id) ? T("catalog.savedHeart") : T("catalog.save")}</button>
                <button autoFocus onClick={() => setOpen(null)} className="chip lf-focus">{T("catalog.close")}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
