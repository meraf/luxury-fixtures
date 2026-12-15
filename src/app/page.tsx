"use client";

import { useState } from "react";
import Link from "next/link";
import { showcase } from "../lib/showcase";

const cats = ["Light fixtures", "Bathroom appliances", "Kitchen appliances"];
const U = "https://images.unsplash.com/";
const rooms = [
  { name: "Light", cat: cats[0], line: "Chandeliers, sconces and linear lighting", img: U + "photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=1200&q=80", gap: "" },
  { name: "Bath", cat: cats[1], line: "Basins, showers and thermostatic control", img: U + "photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80", gap: "md:mt-20" },
  { name: "Kitchen", cat: cats[2], line: "Induction, extraction and cold storage", img: U + "photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80", gap: "" },
];
const services = [
  { t: "Plumbing", d: "Manifold building, pressure loops and structural drainage for every bathroom appliance." },
  { t: "Electrical", d: "Low-voltage lighting controller links, home panel pairing and dedicated main power." },
  { t: "Light positioning", d: "Laser-aligned tracks, heavy chandeliers and wet-zone luminaires placed with precision." },
];
const faqs = [
  { q: "Do you install what you sell?", a: "Yes. Installation is contracted separately from product supply and begins with a standalone site survey, so the scope and price are clear before work starts." },
  { q: "How do I know what size to choose?", a: "Use the sizer on this page for a starting point, then we confirm measurements at the site survey. Every piece lists exact dimensions and materials." },
  { q: "Can I see a piece before I decide?", a: "Visit us at Dukem Condominium in Bishoftu, or send a message from the contact page and we’ll arrange a time." },
  { q: "Can you work with my architect or contractor?", a: "Of course. Our engineers coordinate wiring, plumbing and positioning with whoever else is on site." },
];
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
  const [L, setL] = useState(5), [W, setW] = useState(4), [H, setH] = useState(2.8);
  const diam = Math.round((L + W) * 8.33);
  const sc = 34, floor = 196, low = floor - 2.1 * sc, ceil = floor - H * sc, rw = L * sc;
  const rx = Math.min(rw / 2 - 6, (diam / 100) * sc / 2);
  const slider = (label: string, v: number, set: (n: number) => void, min: number, max: number, step: number, unit: string) => (
    <label className="block">
      <span className="flex justify-between text-sm"><span>{label}</span><span className="tabular-nums text-[#8a6a35]">{v.toFixed(step < 1 ? 1 : 0)} {unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="lf-dimmer mt-3" style={{ background: "linear-gradient(90deg,rgba(138,106,53,.25),#b8934f)" }} />
    </label>
  );
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-5">
        {slider("Room length", L, setL, 2, 12, 0.5, "m")}
        {slider("Room width", W, setW, 2, 12, 0.5, "m")}
        {slider("Ceiling height", H, setH, 2.4, 5, 0.1, "m")}
      </div>
      <div className="lg:col-span-7">
        <div className="border border-[#141414]/15 bg-white/60 p-6 sm:p-10">
          <svg viewBox="0 0 420 210" className="w-full" role="img" aria-label="Side view of the room with the recommended chandelier height">
            <rect x={210 - rw / 2} y={ceil} width={rw} height={floor - ceil} fill="none" stroke="#141414" strokeOpacity=".3" />
            <line x1="210" y1={ceil} x2="210" y2={low - 6} stroke="#b8934f" strokeWidth="1.5" />
            <ellipse cx="210" cy={low} rx={rx} ry={Math.max(6, rx * 0.16)} fill="#c9a66b" fillOpacity=".25" stroke="#b8934f" />
            <line x1={210 + rw / 2 + 8} y1={low} x2={210 + rw / 2 + 8} y2={floor} stroke="#141414" strokeOpacity=".4" strokeDasharray="3 3" />
            <text x={210 + rw / 2 + 12} y={(low + floor) / 2 + 4} fontSize="11" fill="#141414" fillOpacity=".6">2.1 m</text>
          </svg>
          <p className="f-display mt-6 text-5xl font-light sm:text-6xl">About <span className="text-[#8a6a35]">{diam} cm</span> wide</p>
          <p className="mt-4 max-w-lg text-[15px] font-light leading-7 text-[#141414]/70">
            {H < 2.5 ? "With a low ceiling, choose a flush or low-hung fixture. " : ""}Hang the lowest point about 2.1 m above the floor, or 75 to 85 cm above a dining table. That leaves roughly {Math.max(0, Math.round(H * 100 - 210))} cm of drop from your ceiling. A rule of thumb to start from; we confirm on site.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [dim, setDim] = useState(70);
  const [tab, setTab] = useState(cats[0]);
  const [sel, setSel] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const d = dim / 100;
  const items = showcase.filter((p) => p.category === tab);
  const scenes = [{ n: "Candlelight", v: 22 }, { n: "Evening", v: 58 }, { n: "Gala", v: 100 }];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative isolate grid h-[100svh] min-h-[540px] max-h-[920px] grid-rows-[minmax(0,1fr)_auto] overflow-hidden bg-[#0a0a0a] pt-[4.5rem] text-[#f6efe3]">
        <div aria-hidden className="absolute inset-0 -z-10 transition-[background] duration-300" style={{ background: `radial-gradient(65% 60% at 50% 36%, rgba(255,214,150,${0.04 + d * 0.36}), transparent 72%)` }} />
        <div className="relative min-h-0 px-6"><Chandelier d={d} /></div>
        <div className="mx-auto w-full max-w-[90rem] px-6 pb-6 sm:px-12 sm:pb-8">
          <div className="grid items-end gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h1 className="f-display lf-rise text-4xl font-light leading-[1.04] sm:text-5xl xl:text-6xl">Where beautiful rooms <span className="gold-text italic">begin.</span></h1>
              <p className="lf-rise mt-4 hidden max-w-md [@media(min-height:720px)]:block text-[15px] font-light leading-7 text-[#f6efe3]/65" style={{ animationDelay: ".15s" }}>Chandeliers, bath and kitchen fixtures, chosen, supplied and installed with care.</p>
            </div>
            <div className="lf-rise border border-[#c9a66b]/30 bg-[#0a0a0a]/60 p-4 backdrop-blur-sm lg:col-span-6" style={{ animationDelay: ".3s" }}>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="dimmer" className="f-display text-2xl text-[#ecd9a8]">Dim the room</label>
                <output className="f-display text-2xl tabular-nums text-[#ecd9a8]">{dim}%</output>
              </div>
              <input id="dimmer" type="range" min={0} max={100} value={dim} onChange={(e) => setDim(Number(e.target.value))} className="lf-dimmer mt-3" />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {scenes.map((s) => (<button key={s.n} aria-pressed={dim === s.v} onClick={() => setDim(s.v)} className="chip chip-dark lf-focus !px-4 !py-2">{s.n}</button>))}
                <a href="#rooms" className="btn btn-gold lf-focus ml-auto !px-6 !py-3">Explore</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="px-6 py-24 sm:px-12 lg:py-36">
        <div className="mx-auto max-w-[90rem]">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 className="f-display text-5xl font-light leading-[1.05] sm:text-7xl lg:col-span-8">Choosing luxury fixtures shouldn’t feel <span className="italic text-[#8a6a35]">risky.</span></h2>
            <p className="max-w-md self-end text-base font-light leading-8 text-[#141414]/70 lg:col-span-4">We take the worry out of it, with clear sizing, a transparent material breakdown and installation done properly.</p>
          </div>
          <dl className="mt-20 grid gap-0 border-t border-[#141414]/15 md:grid-cols-3 md:divide-x md:divide-[#141414]/15">
            {[["Clear sizing", "Exact dimensions for every piece, before you order."], ["Open materials", "A full breakdown of what each fixture is made from."], ["Engineered installation", "Certified engineers who wire, pipe and position every piece."]].map(([t, x], i) => (
              <div key={t} className={`py-10 ${i === 0 ? "md:pr-10" : "md:px-10"}`}>
                <dt className="f-display text-3xl">{t}</dt>
                <dd className="mt-3 max-w-xs text-[15px] font-light leading-7 text-[#141414]/65">{x}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="scroll-mt-16 bg-[#efeeea] px-6 py-24 sm:px-12 lg:py-36">
        <div className="mx-auto max-w-[90rem]">
          <h2 className="f-display text-5xl font-light sm:text-7xl">Three rooms, <span className="italic text-[#8a6a35]">one standard.</span></h2>
          <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
            {rooms.map((r) => (
              <Link key={r.name} href={`/catalog?cat=${encodeURIComponent(r.cat)}`} className={`lf-focus group relative block aspect-[3/4] overflow-hidden ${r.gap}`}>
                <img src={r.img} alt={`${r.name} fixtures`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-[#0a0a0a]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-[#f6efe3]">
                  <h3 className="f-display text-6xl font-light">{r.name}</h3>
                  <p className="mt-2 text-sm font-light text-[#f6efe3]/75">{r.line}</p>
                  <span className="mt-5 inline-block border-b border-[#c9a66b] pb-1 text-[11px] uppercase tracking-[0.22em] text-[#ecd9a8]">View collection</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section id="collection" className="px-6 py-24 sm:px-12 lg:py-36">
        <div className="mx-auto max-w-[90rem]">
          <h2 className="f-display text-5xl font-light sm:text-7xl">Pieces we’re <span className="italic text-[#8a6a35]">proud of</span></h2>
          <div role="tablist" aria-label="Collections" className="mt-12 flex flex-wrap gap-3">
            {cats.map((c) => (<button key={c} role="tab" aria-selected={tab === c} onClick={() => { setTab(c); setSel(0); }} className="chip lf-focus">{c}</button>))}
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-20">
            <ul className="order-2 lg:order-1 lg:col-span-5">
              {items.map((it, i) => (
                <li key={it.id} className="border-t border-[#141414]/15 last:border-b">
                  <button onClick={() => setSel(i)} aria-pressed={sel === i} className="lf-focus w-full py-7 text-left">
                    <span className={`f-display block text-4xl font-light transition-colors sm:text-5xl ${sel === i ? "text-[#141414]" : "text-[#141414]/35 hover:text-[#141414]/70"}`}>{it.name}</span>
                    {sel === i && (
                      <span className="lf-fade mt-3 block">
                        <span className="block max-w-sm text-[15px] font-light leading-7 text-[#141414]/70">{it.desc}</span>
                        <Link href={`/contact?item=${encodeURIComponent(it.name)}`} className="lf-focus mt-5 inline-block border-b border-[#8a6a35] pb-1 text-[11px] uppercase tracking-[0.22em] text-[#8a6a35]">Enquire about this piece</Link>
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <div className="order-1 bg-[#efeeea] lg:order-2 lg:col-span-7">
              <img key={items[sel].image} src={items[sel].image} alt={items[sel].name} className="lf-fade aspect-[4/3] w-full object-cover lg:aspect-[5/4]" />
            </div>
          </div>
          <div className="mt-14"><Link href="/catalog" className="btn btn-ink lf-focus">Open the full catalog</Link></div>
        </div>
      </section>

      {/* Installation */}
      <section className="relative bg-[#0a0a0a] px-6 py-24 text-[#f6efe3] sm:px-12 lg:py-36">
        <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(50% 60% at 85% 10%, rgba(201,166,107,.18), transparent 70%)" }} />
        <div className="relative mx-auto max-w-[90rem]">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 className="f-display text-5xl font-light leading-[1.05] sm:text-7xl lg:col-span-7">Installed by people who <span className="gold-text italic">sweat the details.</span></h2>
            <p className="self-end text-base font-light leading-8 text-[#f6efe3]/65 lg:col-span-5 lg:max-w-md">Certified engineers and master craftsmen wire, pipe and position your fixtures. Installation is contracted separately and begins with a site survey.</p>
          </div>
          <div className="mt-16 grid gap-px bg-[#c9a66b]/25 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.t} className="bg-[#0a0a0a] p-10">
                <h3 className="f-display text-4xl font-light text-[#ecd9a8]">{s.t}</h3>
                <p className="mt-4 text-[15px] font-light leading-7 text-[#f6efe3]/65">{s.d}</p>
              </div>
            ))}
          </div>
          <Link href="/contact" className="btn btn-line lf-focus mt-14">Request a site survey</Link>
        </div>
      </section>

      {/* Sizer */}
      <section className="bg-[#efeeea] px-6 py-24 sm:px-12 lg:py-36">
        <div className="mx-auto max-w-[90rem]">
          <h2 className="f-display mb-4 text-5xl font-light sm:text-7xl">What size <span className="italic text-[#8a6a35]">chandelier?</span></h2>
          <p className="mb-16 max-w-lg text-base font-light leading-8 text-[#141414]/70">Tell us about the room and we’ll suggest a width and hanging height.</p>
          <Sizer />
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 sm:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-12">
          <h2 className="f-display text-5xl font-light sm:text-7xl lg:col-span-5">Good <span className="italic text-[#8a6a35]">questions</span></h2>
          <div className="lg:col-span-7">
            {faqs.map((f, i) => (
              <div key={f.q} className="border-t border-[#141414]/15 last:border-b">
                <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i} className="lf-focus flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="f-display text-3xl font-light">{f.q}</span>
                  <span aria-hidden className="text-2xl text-[#8a6a35]">{faq === i ? "–" : "+"}</span>
                </button>
                {faq === i && <p className="lf-fade -mt-2 max-w-xl pb-7 text-[15px] font-light leading-7 text-[#141414]/70">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-[#efdcaa] to-[#c9a66b] px-6 py-24 text-center text-[#0a0a0a] sm:px-12">
        <h2 className="f-display mx-auto max-w-3xl text-5xl font-light leading-[1.05] sm:text-7xl">Ready to see it <span className="italic">lit?</span></h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/catalog" className="btn lf-focus bg-[#0a0a0a] text-[#ecd9a8] hover:bg-black">Browse the catalog</Link>
          <Link href="/contact" className="btn btn-ink lf-focus">Talk to us</Link>
        </div>
      </section>
    </div>
  );
}
