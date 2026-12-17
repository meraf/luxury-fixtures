"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ExternalLink, Plus, Trash2 } from "lucide-react";
import { api, etb, type StaffProduct } from "@/lib/client";
import { SECTIONS, type ItemDef, type SectionDef } from "@/lib/site-config";

type Item = { id: number; section: string; title: string; body: string | null; image: string | null; extra: string | null; visible: boolean; titleAm: string | null; titleOm: string | null; bodyAm: string | null; bodyOm: string | null };
type EL = "en" | "am" | "om";
const EDIT_LANGS: { code: EL; label: string }[] = [{ code: "en", label: "English" }, { code: "am", label: "አማርኛ Amharic" }, { code: "om", label: "Afaan Oromoo" }];
const suffix = (l: EL) => (l === "en" ? "" : `.${l}`);
const GROUPS = ["General", "Home page", "About page", "Catalog page", "Contact page", "Products"] as const;
type Group = (typeof GROUPS)[number];

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className="pos-focus flex min-h-[44px] shrink-0 items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
      <span className={`relative h-6 w-11 border transition-colors ${on ? "border-[#c9a66b] bg-[#c9a66b]" : "border-white/25 bg-transparent"}`}>
        <span className={`absolute top-0.5 h-4 w-4 transition-all ${on ? "left-[1.35rem] bg-[#0a0a0a]" : "left-0.5 bg-white/50"}`} />
      </span>
      <span className={on ? "text-[#ecd9a8]" : "text-[#f6efe3]/45"}>{on ? "Shown" : "Hidden"}</span>
    </button>
  );
}

export default function WebsiteManager() {
  const [group, setGroup] = useState<Group>("General");
  const [el, setEl] = useState<EL>("en");
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [items, setItems] = useState<Item[]>([]);
  const [products, setProducts] = useState<StaffProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const [s, i, p] = await Promise.all([api<Record<string, string>>("/api/website/settings"), api<Item[]>("/api/website/items"), api<StaffProduct[]>("/api/products")]);
      setSettings(s); setItems(i); setProducts(p); setError("");
    } catch (e) { setError((e as Error).message); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3500); return () => clearTimeout(t); }, [toast]);

  async function run(fn: () => Promise<unknown>, ok: string) {
    try { await fn(); setToast({ ok: true, text: ok }); await load(); return true; } catch (e) { setToast({ ok: false, text: (e as Error).message }); return false; }
  }
  const saveSettings = (values: Record<string, string>, msg = "Saved. The website updates within a minute.") => run(() => api("/api/website/settings", { method: "PUT", json: { values } }), msg);

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="f-display text-5xl font-light">The <span className="gold-text italic">website</span></h1>
          <p className="mt-2 max-w-xl text-sm font-light text-[#f6efe3]/55">Everything the public sees comes from here. Edit the words, and switch any section, item or product on or off.</p>
        </div>
        <a href="/" target="_blank" rel="noopener noreferrer" className="pos-btn"><ExternalLink size={14} /> View site</a>
      </div>

      <div role="tablist" aria-label="Website sections" className="-mx-4 mt-6 flex gap-5 overflow-x-auto border-b border-[#c9a66b]/20 px-4 sm:mx-0 sm:px-0">
        {GROUPS.map((g) => (
          <button key={g} role="tab" aria-selected={group === g} onClick={() => setGroup(g)} className={`pos-focus -mb-px shrink-0 border-b-2 pb-3 text-[11px] uppercase tracking-[0.2em] ${group === g ? "border-[#c9a66b] text-[#ecd9a8]" : "border-transparent text-[#f6efe3]/50 hover:text-[#ecd9a8]"}`}>{g}</button>
        ))}
      </div>

      {group !== "Products" && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="pos-label">Editing language</span>
          <div role="group" aria-label="Editing language" className="flex flex-wrap gap-2">
            {EDIT_LANGS.map((l) => (<button key={l.code} aria-pressed={el === l.code} onClick={() => setEl(l.code)} className="chip chip-dark pos-focus">{l.label}</button>))}
          </div>
        </div>
      )}

      <p role="status" aria-live="polite" className={`mt-4 min-h-[1.25rem] text-sm ${toast ? (toast.ok ? "text-[#ecd9a8]" : "text-[#e7b4a6]") : ""}`}>{toast?.text}</p>

      {loading ? <p className="py-16 text-center font-light text-[#f6efe3]/50">Loading…</p>
      : error ? <p role="alert" className="py-16 text-center text-[#e7b4a6]">{error} <button onClick={load} className="ml-2 underline">Retry</button></p>
      : group === "Products" ? <ProductsTab products={products} run={run} />
      : (
        <div className="space-y-5">
          {SECTIONS.filter((s) => s.group === group).map((sec) => (
            <SectionCard key={`${sec.id}-${el}`} el={el} sec={sec} settings={settings} items={items.filter((i) => sec.items && i.section === sec.items.section)} saveSettings={saveSettings} run={run} />
          ))}
        </div>
      )}
    </div>
  );
}

function SectionCard({ el, sec, settings, items, saveSettings, run }: {
  el: EL; sec: SectionDef; settings: Record<string, string>; items: Item[];
  saveSettings: (v: Record<string, string>, msg?: string) => Promise<boolean>; run: (fn: () => Promise<unknown>, ok: string) => Promise<boolean>;
}) {
  const [draft, setDraft] = useState<Record<string, string>>({});
  const val = (k: string) => draft[k + suffix(el)] ?? settings[k + suffix(el)] ?? "";
  const missing = (k: string) => el !== "en" && !(settings[k + suffix(el)] ?? "").trim() && !!settings[k];
  const dirty = Object.keys(draft).length > 0;
  const on = sec.showKey ? settings[sec.showKey] !== "0" : true;

  return (
    <section className="pos-panel p-4 sm:p-6" aria-label={sec.label}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="f-display text-3xl font-light">{sec.label}</h2>
        {sec.showKey && <Switch on={on} label={`Show ${sec.label} on the website`} onChange={(v) => saveSettings({ [sec.showKey!]: v ? "1" : "0" }, v ? "Section is now shown." : "Section is now hidden.")} />}
      </div>

      {sec.fields.length > 0 && (
        <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={async (e) => { e.preventDefault(); if (await saveSettings(draft)) setDraft({}); }}>
          {sec.fields.map((f) => (
            <div key={f.key} className={f.multiline ? "sm:col-span-2" : ""}>
              <label htmlFor={f.key} className="pos-label">{f.label}</label>
              {f.multiline
                ? <textarea id={f.key} rows={3} value={val(f.key)} onChange={(e) => setDraft({ ...draft, [f.key + suffix(el)]: e.target.value })} className="pos-input mt-1" />
                : <input id={f.key} value={val(f.key)} onChange={(e) => setDraft({ ...draft, [f.key + suffix(el)]: e.target.value })} className="pos-input mt-1" />}
              {missing(f.key) && <p className="mt-1 text-xs font-light text-[#c9a66b]">No translation yet: visitors see the English text.</p>}
              {f.hint && <p className="mt-1 text-xs font-light text-[#f6efe3]/40">{f.hint}</p>}
            </div>
          ))}
          <div className="sm:col-span-2"><button disabled={!dirty} className="pos-btn pos-btn-gold w-full sm:w-auto">Save text</button></div>
        </form>
      )}

      {sec.items && <ItemList el={el} def={sec.items} items={items} run={run} />}
    </section>
  );
}

function ItemList({ el, def, items, run }: { el: EL; def: ItemDef; items: Item[]; run: (fn: () => Promise<unknown>, ok: string) => Promise<boolean> }) {
  const [adding, setAdding] = useState(false);
  return (
    <div className="mt-6 border-t border-white/10 pt-4">
      <ul className="space-y-3">
        {items.length === 0 && <li className="py-3 text-sm font-light text-[#f6efe3]/45">Nothing here yet.</li>}
        {items.map((it, i) => <ItemRow key={`${it.id}-${it.title}-${it.body}-${it.image}-${it.extra}-${it.titleAm}-${it.bodyAm}-${it.titleOm}-${it.bodyOm}-${el}`} el={el} def={def} it={it} first={i === 0} last={i === items.length - 1} run={run} />)}
      </ul>
      {adding ? <ItemForm el={el} def={def} onCancel={() => setAdding(false)} onSave={async (v) => { if (await run(() => api("/api/website/items", { method: "POST", json: { section: def.section, ...v } }), "Added.")) setAdding(false); }} />
        : el === "en" ? <button onClick={() => setAdding(true)} className="pos-btn mt-4"><Plus size={14} /> Add {def.noun}</button> : <p className="mt-4 text-xs font-light text-[#f6efe3]/45">Switch to English to add new items, then translate them here.</p>}
    </div>
  );
}

type Vals = { title: string; body: string; image: string; extra: string };
function ItemForm({ el, def, init, onSave, onCancel }: { el: EL; def: ItemDef; init?: Vals; onSave: (v: Vals) => Promise<void>; onCancel: () => void }) {
  const [v, setV] = useState<Vals>(init ?? { title: "", body: "", image: "", extra: "" });
  const [busy, setBusy] = useState(false);
  const en = el === "en";
  return (
    <form className="mt-3 grid gap-3 border border-[#c9a66b]/25 p-4" onSubmit={async (e) => { e.preventDefault(); setBusy(true); await onSave(v); setBusy(false); }}>
      <div><label className="pos-label">{def.titleLabel}{en ? "" : ` (${el === "am" ? "Amharic" : "Oromo"})`}</label><input required={en} value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} className="pos-input mt-1" /></div>
      {def.bodyLabel && <div><label className="pos-label">{def.bodyLabel}{en ? "" : ` (${el === "am" ? "Amharic" : "Oromo"})`}</label><textarea rows={3} value={v.body} onChange={(e) => setV({ ...v, body: e.target.value })} className="pos-input mt-1" /></div>}
      {en && def.imageLabel && <div><label className="pos-label">{def.imageLabel}</label><input inputMode="url" placeholder="https://" value={v.image} onChange={(e) => setV({ ...v, image: e.target.value })} className="pos-input mt-1" /></div>}
      {en && def.extraLabel && <div><label className="pos-label">{def.extraLabel}</label><input value={v.extra} onChange={(e) => setV({ ...v, extra: e.target.value })} className="pos-input mt-1" />{def.extraHint && <p className="mt-1 text-xs font-light text-[#f6efe3]/40">{def.extraHint}</p>}</div>}
      <div className="flex gap-3"><button disabled={busy} className="pos-btn pos-btn-gold flex-1 sm:flex-none">{busy ? "Saving…" : "Save"}</button><button type="button" onClick={onCancel} className="pos-btn flex-1 sm:flex-none">Cancel</button></div>
    </form>
  );
}

function ItemRow({ el, def, it, first, last, run }: { el: EL; def: ItemDef; it: Item; first: boolean; last: boolean; run: (fn: () => Promise<unknown>, ok: string) => Promise<boolean> }) {
  const [editing, setEditing] = useState(false);
  const patch = (json: object, ok: string) => run(() => api(`/api/website/items/${it.id}`, { method: "PATCH", json }), ok);
  const shownTitle = el === "am" ? it.titleAm : el === "om" ? it.titleOm : it.title;
  const shownBody = el === "am" ? it.bodyAm : el === "om" ? it.bodyOm : it.body;
  const init: Vals = el === "en"
    ? { title: it.title, body: it.body ?? "", image: it.image ?? "", extra: it.extra ?? "" }
    : { title: (el === "am" ? it.titleAm : it.titleOm) ?? "", body: (el === "am" ? it.bodyAm : it.bodyOm) ?? "", image: "", extra: "" };
  const save = async (v: Vals) => {
    const json = el === "en" ? { title: v.title, body: v.body || null, image: v.image || null, extra: v.extra || null }
      : el === "am" ? { titleAm: v.title || null, bodyAm: v.body || null } : { titleOm: v.title || null, bodyOm: v.body || null };
    if (await patch(json, "Saved.")) setEditing(false);
  };
  return (
    <li className={`border border-white/10 p-3 ${it.visible ? "" : "opacity-60"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-light">{shownTitle || it.title}{!shownTitle && el !== "en" && <span className="ml-2 text-xs text-[#c9a66b]">no translation yet</span>}</p>
          {(shownBody || it.body) && <p className="mt-1 line-clamp-2 text-xs font-light text-[#f6efe3]/50">{shownBody || it.body}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <Switch on={it.visible} label={`Show ${it.title}`} onChange={(v) => patch({ visible: v }, v ? "Shown." : "Hidden.")} />
          <button aria-label={`Move ${it.title} up`} disabled={first} onClick={() => patch({ move: "up" }, "Moved.")} className="pos-focus flex h-11 w-11 items-center justify-center disabled:opacity-25"><ArrowUp size={16} /></button>
          <button aria-label={`Move ${it.title} down`} disabled={last} onClick={() => patch({ move: "down" }, "Moved.")} className="pos-focus flex h-11 w-11 items-center justify-center disabled:opacity-25"><ArrowDown size={16} /></button>
          <button onClick={() => setEditing(!editing)} className="pos-btn !px-3">{editing ? "Close" : "Edit"}</button>
          <button aria-label={`Delete ${it.title}`} onClick={() => { if (window.confirm(`Delete “${it.title}”? You can also just hide it.`)) run(() => api(`/api/website/items/${it.id}`, { method: "DELETE" }), "Deleted."); }} className="pos-btn pos-btn-danger !px-3"><Trash2 size={14} /></button>
        </div>
      </div>
      {editing && <ItemForm el={el} def={def} init={init} onCancel={() => setEditing(false)} onSave={save} />}
    </li>
  );
}

function ProductsTab({ products, run }: { products: StaffProduct[]; run: (fn: () => Promise<unknown>, ok: string) => Promise<boolean> }) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => { const s = q.trim().toLowerCase(); return products.filter((p) => !s || `${p.name} ${p.sku} ${p.category.name}`.toLowerCase().includes(s)); }, [products, q]);
  const visible = products.filter((p) => p.showOnWebsite && p.status === "ACTIVE").length;
  return (
    <section aria-label="Products on the website">
      <p className="text-sm font-light text-[#f6efe3]/60">{visible} of {products.length} products are shown on the website. Hiding a product keeps it for sale in the shop. Archived products never appear on the website.</p>
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search products" className="pos-input mt-4 sm:max-w-sm" />
      <ul className="mt-4 space-y-2">
        {shown.map((p) => (
          <li key={p.id} className="pos-panel flex flex-wrap items-center gap-3 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {p.image ? <img src={p.image} alt="" loading="lazy" className="h-14 w-14 shrink-0 object-cover" /> : <div className="h-14 w-14 shrink-0 bg-[#1a1a18]" />}
            <div className="min-w-0 flex-1">
              <p className="truncate font-light">{p.name}</p>
              <p className="pos-num text-xs text-[#f6efe3]/45"><span className="text-[#c9a66b]">{p.sku}</span> · {p.category.name} · {etb(p.sellingPrice)}{p.status !== "ACTIVE" ? " · archived" : ""}</p>
            </div>
            <Switch on={p.showOnWebsite && p.status === "ACTIVE"} label={`Show ${p.name} on the website`} onChange={(v) => run(() => api(`/api/products/${p.id}`, { method: "PATCH", json: { showOnWebsite: v } }), v ? "Now shown on the website." : "Now hidden from the website.")} />
          </li>
        ))}
      </ul>
    </section>
  );
}
