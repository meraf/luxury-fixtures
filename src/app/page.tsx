"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  { id: "lighting", name: "Light fixtures" },
  { id: "bathroom", name: "Bathroom appliances" },
  { id: "kitchen", name: "Kitchen appliances" },
] as const;
type Tab = (typeof categories)[number]["id"];
const U = "https://images.unsplash.com/";

const products: Record<Tab, { name: string; desc: string; image: string }[]> = {
  lighting: [
    { name: "Kemi Halo Cascade", desc: "Interlocking rings of warm LED, hung in a slow cascade.", image: U + "photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=1400&q=80" },
    { name: "Halo Crystal Linear", desc: "A linear crystal channel that runs the length of the ceiling.", image: U + "photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=80" },
    { name: "Cradle Brass Sconce", desc: "Hand-finished, patinated brass for washing a wall in light.", image: U + "photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1400&q=80" },
  ],
  bathroom: [
    { name: "Thermostatic Cascade Unit", desc: "Multi-zone digital flow control that holds your temperature.", image: U + "photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80" },
    { name: "Aero Matte Basins", desc: "Custom cast-stone basins with a soft matte finish.", image: U + "photo-1595515106878-92b81ac417d8?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=sanibell-bv-7nLG1HDJW2k-unsplash.jpg" },
    { name: "Hydro-Massage Column", desc: "A recessed shower column with high-pressure mist.", image: U + "photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=80" },
  ],
  kitchen: [
    { name: "Pro-induction Core Matrix", desc: "A flush-mount induction deck with multiple cooking zones.", image: U + "photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=80" },
    { name: "Linear Extraction Plane", desc: "A concealed ceiling hood that clears the whole perimeter.", image: U + "photo-1593853761096-d0423b545cf9?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=julia-i3NR1cnwqUo-unsplash.jpg" },
    { name: "Crystalline Cold Vault", desc: "Integrated, climate-controlled cold storage.", image: U + "photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80" },
  ],
};

const services = [
  { title: "Plumbing", text: "Manifold building, pressure loops and structural drainage for every bathroom appliance." },
  { title: "Electrical", text: "Low-voltage lighting controller links, home panel pairing and dedicated main power distribution." },
  { title: "Light positioning", text: "Laser-aligned tracks, heavy chandeliers and wet-zone luminaires, placed with precision." },
];

const tiers = [
  { y: 175, rx: 62, ry: 9, n: 6, l: 34 },
  { y: 290, rx: 135, ry: 18, n: 9, l: 50 },
  { y: 415, rx: 215, ry: 27, n: 13, l: 62 },
];

function Chandelier({ d }: { d: number }) {
  return (
    <svg viewBox="0 0 600 540" role="img" aria-label="A crystal chandelier that brightens as you dim the room up" className="mx-auto h-full w-full" preserveAspectRatio="xMidYMin meet">
      <defs>
        <radialGradient id="lfg"><stop offset="0" stopColor="#ffd98a" stopOpacity=".95" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
      </defs>
      <g className="lf-sway">
        <line x1="300" y1="0" x2="300" y2="120" stroke="#e8c98f" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M284 120h32l-6 22h-20z" fill="#c9a46a" fillOpacity=".7" />
        <line x1="300" y1="142" x2="300" y2="440" stroke="#e8c98f" strokeOpacity=".6" strokeWidth="2" />
        {tiers.map((t, ti) => (
          <g key={ti}>
            <ellipse cx="300" cy={t.y} rx={t.rx} ry={t.ry} fill="none" stroke="#e8c98f" strokeOpacity=".75" strokeWidth="1.6" />
            <path d={`M300 ${t.y - 32} Q${300 - t.rx * 0.5} ${t.y - 30} ${300 - t.rx} ${t.y} M300 ${t.y - 32} Q${300 + t.rx * 0.5} ${t.y - 30} ${300 + t.rx} ${t.y}`} fill="none" stroke="#e8c98f" strokeOpacity=".5" />
            {Array.from({ length: t.n }, (_, i) => {
              const a = (i / t.n) * Math.PI * 2;
              const x = 300 + t.rx * Math.cos(a), y = t.y + t.ry * Math.sin(a);
              return (
                <g key={i}>
                  <circle cx={x} cy={y - 8} r={14 + 26 * d} fill="url(#lfg)" opacity={d} />
                  <path d={`M${x} ${y - 22}q5 8 0 14q-5-6 0-14z`} fill="#ffe7b0" opacity={0.2 + 0.8 * d} />
                  <rect x={x - 2} y={y - 8} width="4" height="9" fill="#c9a46a" />
                  <line x1={x} y1={y + 1} x2={x} y2={y + t.l} stroke="#f6e7c4" strokeOpacity={0.25 + 0.5 * d} />
                  <path d={`M${x} ${y + t.l}l-4 9l4 8l4-8z`} fill="#fff3d6" fillOpacity={0.25 + 0.65 * d} />
                </g>
              );
            })}
          </g>
        ))}
        <path d="M300 440l-7 18l7 30l7-30z" fill="#ffe7b0" fillOpacity={0.3 + 0.6 * d} />
      </g>
    </svg>
  );
}

export default function Home() {
  const [dim, setDim] = useState(70);
  const [tab, setTab] = useState<Tab>("lighting");
  const [sel, setSel] = useState(0);
  const d = dim / 100;
  const items = products[tab];

  return (
    <div className="w-full">
      {/* Hero: dim the room, watch the chandelier light up */}
      <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#0b1013]">
        <div aria-hidden className="absolute inset-0 -z-10 transition-[background] duration-300"
          style={{ background: `radial-gradient(70% 62% at 50% 34%, rgba(255,217,138,${0.04 + d * 0.3}), transparent 72%)` }} />
        <div className="absolute inset-x-0 top-0 h-[58svh] sm:h-[68svh]"><Chandelier d={d} /></div>
        <div className="relative mx-auto flex min-h-[100svh] max-w-[90rem] items-end px-6 pb-12 pt-[62svh] sm:px-12 sm:pt-[72svh]">
          <div className="grid w-full items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="f-display lf-rise text-5xl leading-[1.02] sm:text-7xl xl:text-8xl">
                The room, lit the way<br />you <span className="italic text-[#ffd98a]">imagined</span> it.
              </h1>
              <p className="lf-rise mt-5 max-w-lg text-base font-light leading-7 text-white/65" style={{ animationDelay: ".15s" }}>
                Lighting, bathroom and kitchen fixtures for homes in Bishoftu and beyond, supplied and installed by one team.
              </p>
            </div>
            <div className="lf-rise flex flex-col gap-6 lg:col-span-4 lg:items-end" style={{ animationDelay: ".3s" }}>
              <label className="flex items-center gap-4 text-sm text-white/65">
                <span>Dim the room</span>
                <input type="range" min={0} max={100} value={dim} onChange={(e) => setDim(Number(e.target.value))} className="lf-dimmer" />
                <output className="w-10 tabular-nums">{dim}%</output>
              </label>
              <a href="#collection" className="lf-focus rounded-full bg-[#ffd98a] px-8 py-3.5 text-sm font-medium text-[#0b1013] transition-colors hover:bg-white">Explore the collection</a>
            </div>
          </div>
        </div>
      </section>

      {/* Collection showcase */}
      <section id="collection" className="scroll-mt-16 bg-[#f5f3ef] px-6 py-24 text-[#13191b] sm:px-12 lg:py-32">
        <div className="mx-auto max-w-[90rem]">
          <h2 className="f-display max-w-3xl text-5xl leading-[1.05] sm:text-7xl">Choosing luxury fixtures shouldn’t feel <span className="italic">risky.</span></h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#13191b]/65">Every piece comes with clear sizing, a transparent material breakdown and engineered installation. Pick a room to start.</p>

          <div role="tablist" aria-label="Collections" className="mt-14 flex flex-wrap gap-3">
            {categories.map((c) => (
              <button key={c.id} role="tab" aria-selected={tab === c.id} onClick={() => { setTab(c.id); setSel(0); }}
                className={`lf-focus rounded-full border px-6 py-2.5 text-sm transition-colors ${tab === c.id ? "border-[#13191b] bg-[#13191b] text-white" : "border-[#13191b]/20 text-[#13191b]/65 hover:border-[#13191b]"}`}>
                {c.name}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <ul className="order-2 lg:order-1 lg:col-span-5">
              {items.map((it, i) => (
                <li key={it.name} className="border-t border-[#13191b]/15 last:border-b">
                  <button onClick={() => setSel(i)} aria-pressed={sel === i} className="lf-focus w-full py-6 text-left">
                    <span className={`f-display block text-3xl transition-colors sm:text-4xl ${sel === i ? "text-[#13191b]" : "text-[#13191b]/35 hover:text-[#13191b]/70"}`}>{it.name}</span>
                    {sel === i && (
                      <span className="lf-fade mt-3 block">
                        <span className="block max-w-sm text-[15px] leading-7 text-[#13191b]/65">{it.desc}</span>
                        <Link href="/catalog" className="lf-focus mt-4 inline-block border-b border-[#13191b] pb-0.5 text-sm">View blueprint</Link>
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <div className="order-1 overflow-hidden rounded-[2rem] bg-[#e4e0d8] lg:order-2 lg:col-span-7">
              <img key={items[sel].image} src={items[sel].image} alt={items[sel].name} className="lf-fade aspect-[4/3] w-full object-cover lg:aspect-[5/4]" />
            </div>
          </div>
        </div>
      </section>

      {/* Installation */}
      <section className="bg-[#0f1f1b] px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto max-w-[90rem]">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 className="f-display text-5xl leading-[1.05] sm:text-7xl lg:col-span-7">Installed by people who<br /><span className="italic text-[#ffd98a]">sweat the details.</span></h2>
            <p className="self-end text-base font-light leading-7 text-white/65 lg:col-span-5 lg:max-w-md">
              A network of certified engineers and master craftsmen wires, pipes and positions your fixtures. Installation is contracted separately from supply and starts with a site survey.
            </p>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-8">
                <h3 className="f-display text-3xl text-[#ffd98a]">{s.title}</h3>
                <p className="mt-4 text-[15px] font-light leading-7 text-white/65">{s.text}</p>
              </div>
            ))}
          </div>
          <Link href="/contact" className="lf-focus mt-14 inline-block rounded-full border border-white/30 px-8 py-3.5 text-sm transition-colors hover:border-[#ffd98a] hover:bg-[#ffd98a] hover:text-[#0b1013]">Request a site survey</Link>
        </div>
      </section>
    </div>
  );
}
