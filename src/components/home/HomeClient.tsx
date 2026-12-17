"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { isOn, type SiteData } from "@/lib/site-config";
import { catLabel, td, ti, tx } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";

const etb = (n: number) => `ETB ${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

const tiers = [
  { y: 150, rx: 48, ry: 8, n: 5, l: 30 },
  { y: 255, rx: 105, ry: 15, n: 8, l: 44 },
  { y: 365, rx: 170, ry: 22, n: 11, l: 58 },
  { y: 480, rx: 240, ry: 30, n: 15, l: 70 },
];

function Chandelier({ d }: { d: number }) {
  return (
    <svg viewBox="0 0 600 640" role="img" aria-label="A crystal chandelier that glows brighter as you dim the room up" className="mx-auto h-full w-full" preserveAspectRatio="xMidYMin meet">
      <defs>
        <radialGradient id="lfg"><stop offset="0" stopColor="#ffdca0" stopOpacity=".95" /><stop offset="1" stopColor="#ffdca0" stopOpacity="0" /></radialGradient>
        <linearGradient id="lfs" x1="0" x2="1"><stop offset="0" stopColor="#b8934f" /><stop offset=".5" stopColor="#f0dcaa" /><stop offset="1" stopColor="#b8934f" /></linearGradient>
      </defs>
      <g className="lf-sway">
        <line x1="300" y1="0" x2="300" y2="104" stroke="url(#lfs)" strokeWidth="2" strokeDasharray="6 4" />
        <path d="M282 104h36l-7 24h-22z" fill="url(#lfs)" />
        <line x1="300" y1="128" x2="300" y2="545" stroke="url(#lfs)" strokeWidth="2.5" />
        {tiers.map((t, ti) => (
          <g key={ti}>
            <ellipse cx="300" cy={t.y} rx={t.rx} ry={t.ry} fill="none" stroke="url(#lfs)" strokeWidth="2" />
            <path d={`M300 ${t.y - 34} Q${300 - t.rx * 0.5} ${t.y - 32} ${300 - t.rx} ${t.y} M300 ${t.y - 34} Q${300 + t.rx * 0.5} ${t.y - 32} ${300 + t.rx} ${t.y}`} fill="none" stroke="url(#lfs)" strokeOpacity=".6" />
            {Array.from({ length: t.n }, (_, i) => {
              const a = (i / t.n) * Math.PI * 2;
              const x = 300 + t.rx * Math.cos(a), y = t.y + t.ry * Math.sin(a);
              return (
                <g key={i}>
                  <circle cx={x} cy={y - 8} r={10 + 18 * d} fill="url(#lfg)" opacity={0.85 * d} />
                  <path d={`M${x} ${y - 24}q6 9 0 16q-6-7 0-16z`} fill="#ffeab8" opacity={0.18 + 0.82 * d} />
                  <rect x={x - 2.2} y={y - 8} width="4.4" height="9" fill="#c9a66b" />
                  <line x1={x} y1={y + 1} x2={x} y2={y + t.l} stroke="#f6e7c4" strokeOpacity={0.22 + 0.5 * d} />
                  <path d={`M${x} ${y + t.l}l-4.5 10l4.5 9l4.5-9z`} fill="#fff3d6" fillOpacity={0.22 + 0.7 * d} />
                </g>
              );
            })}
          </g>
        ))}
        <path d="M300 545l-8 20l8 34l8-34z" fill="#ffeab8" fillOpacity={0.3 + 0.65 * d} />
      </g>
    </svg>
  );
}

function Sizer() {
  const { T } = useLang();
  const [L, setL] = useState(5), [W, setW] = useState(4), [H, setH] = useState(2.8);
  const diam = Math.round((L + W) * 8.33);
  const sc = 34, floor = 196, low = floor - 2.1 * sc, ceil = floor - H * sc, rw = L * sc;
  const rx = Math.min(rw / 2 - 6, (diam / 100) * sc / 2);
  const slider = (label: string, v: number, set: (n: number) => void, min: number, max: number, step: number, unit: string) => (
    <label className="block">
      <span className="flex justify-between text-sm"><span>{label}</span><span className="tabular-nums text-[#8a6a35]">{v.toFixed(step < 1 ? 1 : 0)} {unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="lf-dimmer mt-3" style={{ background: "linear-gradient(90deg,rgba(138,106,53,.25),#b8934f)", backgroundClip: "content-box" }} />
    </label>
  );
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-5">
        {slider(T("sizer.length"), L, setL, 2, 12, 0.5, T("sizer.m"))}
        {slider(T("sizer.width"), W, setW, 2, 12, 0.5, T("sizer.m"))}
        {slider(T("sizer.height"), H, setH, 2.4, 5, 0.1, T("sizer.m"))}
      </div>
      <div className="lg:col-span-7">
        <div className="border border-[#141414]/15 bg-white/60 p-6 sm:p-10">
          <svg viewBox="0 0 420 210" className="w-full" role="img" aria-label={T("sizer.aria")}>
            <rect x={210 - rw / 2} y={ceil} width={rw} height={floor - ceil} fill="none" stroke="#141414" strokeOpacity=".3" />
            <line x1="210" y1={ceil} x2="210" y2={low - 6} stroke="#b8934f" strokeWidth="1.5" />
            <ellipse cx="210" cy={low} rx={rx} ry={Math.max(6, rx * 0.16)} fill="#c9a66b" fillOpacity=".25" stroke="#b8934f" />
            <line x1={210 + rw / 2 + 8} y1={low} x2={210 + rw / 2 + 8} y2={floor} stroke="#141414" strokeOpacity=".4" strokeDasharray="3 3" />
            <text x={210 + rw / 2 + 12} y={(low + floor) / 2 + 4} fontSize="11" fill="#141414" fillOpacity=".6">2.1 {T("sizer.m")}</text>
          </svg>
          <p className="f-display mt-6 text-5xl font-light sm:text-6xl">{T("sizer.aboutPre")}<span className="text-[#8a6a35]">{diam} {T("sizer.cm")}</span>{T("sizer.aboutPost")}</p>
          <p className="mt-4 max-w-lg text-[15px] font-light leading-7 text-[#141414]/70">
            {H < 2.5 ? T("sizer.low") : ""}{T("sizer.advice", { drop: Math.max(0, Math.round(H * 100 - 210)) })}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomeClient({ d }: { d: SiteData }) {
  const { s, items, products, categories } = d;
  const { lang, T } = useLang();
  const S = (k: string) => tx(s, k, lang);
  const [dim, setDim] = useState(70);
  const [tab, setTab] = useState(categories[0] ?? "");
  const [sel, setSel] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const x = dim / 100;
  const scenes = [{ n: "hero.candle", v: 22 }, { n: "hero.evening", v: 58 }, { n: "hero.gala", v: 100 }];
  const pieces = useMemo(() => products.filter((p) => p.category === (tab || categories[0])).slice(0, 6), [products, tab, categories]);
  const piece = pieces[Math.min(sel, Math.max(0, pieces.length - 1))];
  const rooms = items.room ?? [], promise = items.promise ?? [], services = items.service ?? [], faqs = items.faq ?? [];
  const roomsOn = isOn(s, "show.rooms") && rooms.length > 0;
  const sec = "px-5 py-16 sm:px-12 sm:py-24 lg:py-36";
  const h2 = "f-display text-[2.6rem] font-light leading-[1.05] sm:text-7xl";

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative isolate grid h-[min(100svh,700px)] min-h-[560px] grid-rows-[minmax(0,1fr)_auto] overflow-hidden bg-[#0a0a0a] pt-16 text-[#f6efe3] sm:pt-[4.5rem]">
        <div aria-hidden className="absolute inset-0 -z-10 transition-[background] duration-300" style={{ background: `radial-gradient(65% 60% at 50% 36%, rgba(255,214,150,${0.04 + x * 0.36}), transparent 72%)` }} />
        <div className="relative min-h-0 px-6"><Chandelier d={x} /></div>
        <div className="mx-auto w-full max-w-[90rem] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-12 sm:pb-8">
          <div className="grid items-end gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h1 className="f-display lf-rise text-[2.1rem] font-light leading-[1.04] sm:text-5xl xl:text-6xl">{S("hero.title")} <span className="gold-text italic">{S("hero.accent")}</span></h1>
              {S("hero.subtitle") && <p className="lf-rise mt-4 hidden max-w-md text-[15px] font-light leading-7 text-[#f6efe3]/65 [@media(min-height:720px)]:block" style={{ animationDelay: ".15s" }}>{S("hero.subtitle")}</p>}
            </div>
            <div className="lf-rise border border-[#c9a66b]/30 bg-[#0a0a0a]/60 p-4 backdrop-blur-sm lg:col-span-6" style={{ animationDelay: ".3s" }}>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="dimmer" className="f-display text-2xl text-[#ecd9a8]">{T("hero.dim")}</label>
                <output className="f-display text-2xl tabular-nums text-[#ecd9a8]">{dim}%</output>
              </div>
              <input id="dimmer" type="range" min={0} max={100} value={dim} onChange={(e) => setDim(Number(e.target.value))} className="lf-dimmer mt-1" />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {scenes.map((c) => (<button key={c.n} aria-pressed={dim === c.v} onClick={() => setDim(c.v)} className="chip chip-dark lf-focus !px-4 !py-2">{T(c.n)}</button>))}
                <a href={roomsOn ? "#rooms" : "/catalog"} className="btn btn-gold lf-focus ml-auto !px-6 !py-3">{T("hero.explore")}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promise */}
      {isOn(s, "show.promise") && (promise.length > 0 || S("promise.title")) && (
        <section className={sec}>
          <div className="mx-auto max-w-[90rem]">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <h2 className={`${h2} lg:col-span-8`}>{S("promise.title")} <span className="italic text-[#8a6a35]">{S("promise.accent")}</span></h2>
              {S("promise.intro") && <p className="max-w-md self-end text-base font-light leading-8 text-[#141414]/70 lg:col-span-4">{S("promise.intro")}</p>}
            </div>
            {promise.length > 0 && (
              <dl className="mt-12 grid gap-0 border-t border-[#141414]/15 sm:mt-20 md:grid-cols-3 md:divide-x md:divide-[#141414]/15">
                {promise.map((p, i) => (
                  <div key={p.id} className={`border-b border-[#141414]/10 py-8 last:border-b-0 md:border-b-0 md:py-10 ${i === 0 ? "md:pr-10" : "md:px-10"}`}>
                    <dt className="f-display text-3xl">{ti(p, "title", lang)}</dt>
                    <dd className="mt-3 max-w-xs text-[15px] font-light leading-7 text-[#141414]/65">{ti(p, "body", lang)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {/* Rooms */}
      {roomsOn && (
        <section id="rooms" className={`scroll-mt-16 bg-[#efeeea] ${sec}`}>
          <div className="mx-auto max-w-[90rem]">
            <h2 className={h2}>{S("rooms.title")} <span className="italic text-[#8a6a35]">{S("rooms.accent")}</span></h2>
            <div className="mt-10 grid gap-5 sm:mt-16 md:grid-cols-3 md:gap-8">
              {rooms.map((r, i) => (
                <Link key={r.id} href={r.extra ? `/catalog?cat=${encodeURIComponent(r.extra)}` : "/catalog"} className={`lf-focus group relative block aspect-[4/5] overflow-hidden sm:aspect-[3/4] ${i === 1 ? "md:mt-20" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {r.image && <img src={r.image} alt={ti(r, "title", lang)} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-[#0a0a0a]/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#f6efe3] sm:p-8">
                    <h3 className="f-display text-5xl font-light sm:text-6xl">{ti(r, "title", lang)}</h3>
                    <p className="mt-2 text-sm font-light text-[#f6efe3]/75">{ti(r, "body", lang)}</p>
                    <span className="mt-5 inline-block border-b border-[#c9a66b] pb-1 text-[11px] uppercase tracking-[0.22em] text-[#ecd9a8]">{T("rooms.view")}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Showcase: real products marked "show on website" */}
      {isOn(s, "show.showcase") && pieces.length > 0 && (
        <section id="collection" className={sec}>
          <div className="mx-auto max-w-[90rem]">
            <h2 className={h2}>{S("showcase.title")} <span className="italic text-[#8a6a35]">{S("showcase.accent")}</span></h2>
            <div role="tablist" aria-label="Collections" className="-mx-5 mt-8 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-12 sm:flex-wrap sm:overflow-visible sm:px-0">
              {categories.map((c) => (<button key={c} role="tab" aria-selected={(tab || categories[0]) === c} onClick={() => { setTab(c); setSel(0); }} className="chip lf-focus shrink-0">{catLabel(c, lang)}</button>))}
            </div>
            <div className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-20">
              <ul className="order-2 lg:order-1 lg:col-span-5">
                {pieces.map((it, i) => (
                  <li key={it.id} className="border-t border-[#141414]/15 last:border-b">
                    <button onClick={() => setSel(i)} aria-pressed={sel === i} className="lf-focus w-full py-5 text-left sm:py-7">
                      <span className={`f-display block text-3xl font-light transition-colors sm:text-5xl ${sel === i ? "text-[#141414]" : "text-[#141414]/40 hover:text-[#141414]/70"}`}>{it.name}</span>
                      {sel === i && (
                        <span className="lf-fade mt-3 block">
                          <span className="block max-w-sm text-[15px] font-light leading-7 text-[#141414]/70">{td(it, lang)}</span>
                          <span className="f-display mt-3 block text-2xl text-[#8a6a35]">{etb(it.price)}</span>
                          <Link href={`/contact?item=${encodeURIComponent(it.name)}`} className="lf-focus mt-4 inline-block border-b border-[#8a6a35] pb-1 text-[11px] uppercase tracking-[0.22em] text-[#8a6a35]">{T("showcase.enquire")}</Link>
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="order-1 bg-[#efeeea] lg:order-2 lg:col-span-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {piece && <img key={piece.image + piece.id} src={piece.image} alt={piece.name} className="lf-fade aspect-[4/3] w-full object-cover lg:aspect-[5/4]" />}
              </div>
            </div>
            <div className="mt-10 sm:mt-14"><Link href="/catalog" className="btn btn-ink lf-focus">{T("showcase.open")}</Link></div>
          </div>
        </section>
      )}

      {/* Installation */}
      {isOn(s, "show.installation") && (services.length > 0 || S("installation.title")) && (
        <section className={`relative bg-[#0a0a0a] text-[#f6efe3] ${sec}`}>
          <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(50% 60% at 85% 10%, rgba(201,166,107,.18), transparent 70%)" }} />
          <div className="relative mx-auto max-w-[90rem]">
            <div className="grid gap-8 lg:grid-cols-12">
              <h2 className={`${h2} lg:col-span-7`}>{S("installation.title")} <span className="gold-text italic">{S("installation.accent")}</span></h2>
              {S("installation.intro") && <p className="self-end text-base font-light leading-8 text-[#f6efe3]/65 lg:col-span-5 lg:max-w-md">{S("installation.intro")}</p>}
            </div>
            {services.length > 0 && (
              <div className="mt-10 grid gap-px bg-[#c9a66b]/25 sm:mt-16 md:grid-cols-3">
                {services.map((sv) => (
                  <div key={sv.id} className="bg-[#0a0a0a] p-7 sm:p-10">
                    <h3 className="f-display text-4xl font-light text-[#ecd9a8]">{ti(sv, "title", lang)}</h3>
                    <p className="mt-4 text-[15px] font-light leading-7 text-[#f6efe3]/65">{ti(sv, "body", lang)}</p>
                  </div>
                ))}
              </div>
            )}
            {S("installation.cta") && <Link href="/contact" className="btn btn-line lf-focus mt-10 sm:mt-14">{S("installation.cta")}</Link>}
          </div>
        </section>
      )}

      {/* Sizer */}
      {isOn(s, "show.sizer") && (
        <section className={`bg-[#efeeea] ${sec}`}>
          <div className="mx-auto max-w-[90rem]">
            <h2 className={`${h2} mb-4`}>{S("sizer.title")} <span className="italic text-[#8a6a35]">{S("sizer.accent")}</span></h2>
            {S("sizer.intro") && <p className="mb-10 max-w-lg text-base font-light leading-8 text-[#141414]/70 sm:mb-16">{S("sizer.intro")}</p>}
            <Sizer />
          </div>
        </section>
      )}

      {/* FAQ */}
      {isOn(s, "show.faq") && faqs.length > 0 && (
        <section className={sec}>
          <div className="mx-auto grid max-w-[90rem] gap-8 sm:gap-12 lg:grid-cols-12">
            <h2 className={`${h2} lg:col-span-5`}>{S("faq.title")} <span className="italic text-[#8a6a35]">{S("faq.accent")}</span></h2>
            <div className="lg:col-span-7">
              {faqs.map((f, i) => (
                <div key={f.id} className="border-t border-[#141414]/15 last:border-b">
                  <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i} className="lf-focus flex min-h-[44px] w-full items-center justify-between gap-6 py-5 text-left sm:py-6">
                    <span className="f-display text-2xl font-light sm:text-3xl">{ti(f, "title", lang)}</span>
                    <span aria-hidden className="text-2xl text-[#8a6a35]">{faq === i ? "–" : "+"}</span>
                  </button>
                  {faq === i && <p className="lf-fade -mt-1 max-w-xl pb-6 text-[15px] font-light leading-7 text-[#141414]/70">{ti(f, "body", lang)}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {isOn(s, "show.cta") && (
        <section className="bg-gradient-to-b from-[#efdcaa] to-[#c9a66b] px-5 py-16 text-center text-[#0a0a0a] sm:px-12 sm:py-24">
          <h2 className={`${h2} mx-auto max-w-3xl`}>{S("cta.title")} <span className="italic">{S("cta.accent")}</span></h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4">
            <Link href="/catalog" className="btn lf-focus bg-[#0a0a0a] text-[#ecd9a8] hover:bg-black">{T("cta.browse")}</Link>
            <Link href="/contact" className="btn btn-ink lf-focus">{T("cta.talk")}</Link>
          </div>
        </section>
      )}
    </div>
  );
}
