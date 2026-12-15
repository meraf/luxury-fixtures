"use client";

import { useState } from "react";
import Link from "next/link";
import "./luxe.css";

const categories = [
  { id: "lighting", name: "Light Fixtures" },
  { id: "bathroom", name: "Bathroom Appliances" },
  { id: "kitchen", name: "Kitchen Appliances" },
] as const;

type Tab = (typeof categories)[number]["id"];

const products: Record<Tab, { name: string; desc: string; image: string }[]> = {
  lighting: [
    { name: "Kemi Halo Cascade", desc: "Interlocking rings of warm LED, hung in a slow cascade.", image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=1200&q=80" },
    { name: "Halo Crystal Linear", desc: "A linear crystal channel that runs the length of the ceiling.", image: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80" },
    { name: "Cradle Brass Sconce", desc: "Hand-finished, patinated brass for washing a wall in light.", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80" },
  ],
  bathroom: [
    { name: "Thermostatic Cascade Unit", desc: "Multi-zone digital flow control that holds your temperature.", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80" },
    { name: "Aero Matte Basins", desc: "Custom cast-stone basins with a soft matte finish.", image: "https://images.unsplash.com/photo-1595515106878-92b81ac417d8?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=sanibell-bv-7nLG1HDJW2k-unsplash.jpg" },
    { name: "Hydro-Massage Column", desc: "A recessed shower column with high-pressure mist.", image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80" },
  ],
  kitchen: [
    { name: "Pro-induction Core Matrix", desc: "A flush-mount induction deck with multiple cooking zones.", image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80" },
    { name: "Linear Extraction Plane", desc: "A concealed ceiling hood that clears the whole perimeter.", image: "https://images.unsplash.com/photo-1593853761096-d0423b545cf9?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=julia-i3NR1cnwqUo-unsplash.jpg" },
    { name: "Crystalline Cold Vault", desc: "Integrated, climate-controlled cold storage.", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80" },
  ],
};

const promises = [
  { title: "Clear sizing", text: "Exact dimensions for every piece, before you order." },
  { title: "Open materials", text: "A full breakdown of what each fixture is made from." },
  { title: "Engineered installation", text: "Certified engineers who wire, pipe and position every piece." },
];

const services = [
  { title: "Full-house plumbing", text: "Manifold building, pressure loops and structural drainage for your bathroom appliances." },
  { title: "Electrical networks", text: "Low-voltage lighting controller links, home panel pairing and dedicated main power distribution." },
  { title: "Architectural light positioning", text: "Laser-aligned track systems, heavy chandeliers and wet-zone luminaires, placed with precision." },
];

export default function SuperUIPage() {
  const [activeTab, setActiveTab] = useState<Tab>("lighting");
  const [dim, setDim] = useState(72);
  const mask = "radial-gradient(ellipse at center, #000 52%, transparent 72%)";

  return (
    <div className="f-body w-full bg-[#ebe9e4] text-[#1b1917]">
      {/* Hero: the dimmer lights the room */}
      <section className="relative isolate overflow-hidden bg-[#0c0b0a] text-[#f1ede4]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300"
          style={{ opacity: dim / 100, background: "radial-gradient(55% 60% at 68% 40%, rgba(201,164,106,.36), rgba(201,164,106,.07) 50%, transparent 72%)" }}
        />
        <div className="mx-auto grid min-h-[100svh] max-w-[90rem] items-center gap-4 px-6 pb-14 pt-28 sm:px-12 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <h1 className="f-display lf-rise text-[2.75rem] font-normal leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
              Where every room begins with light.
            </h1>
            <p className="lf-rise mt-6 max-w-md text-[15px] font-light leading-7 text-[#f1ede4]/70" style={{ animationDelay: ".15s" }}>
              Chandeliers, bathroom and kitchen fixtures for homes built to be lived in beautifully. Chosen, supplied and installed by one team.
            </p>
            <div className="lf-rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: ".3s" }}>
              <a href="#collection" className="lf-focus border border-[#c9a46a] px-8 py-3.5 text-sm tracking-wide transition-colors hover:bg-[#c9a46a] hover:text-[#0c0b0a]">
                Explore the collection
              </a>
              <Link href="/contact" className="lf-focus text-sm text-white/70 underline decoration-[#c9a46a]/60 underline-offset-8 transition-colors hover:text-white">
                Book a consultation
              </Link>
            </div>
          </div>

          <div className="lf-rise order-1 lg:order-2 lg:col-span-7" style={{ animationDelay: ".1s" }}>
            <div className="mx-auto aspect-[4/3] max-h-[68svh] w-full select-none p-4" style={{ maskImage: mask, WebkitMaskImage: mask }}>
              <img
                src="https://images.unsplash.com/photo-1598155038124-0ae4d7300461?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=wesley-shen-2h36PYpcUkg-unsplash.jpg&w=2400"
                alt="White and gold luxury chandelier"
                className="h-full w-full object-contain transition-[filter] duration-300"
                style={{ filter: `brightness(${0.45 + (dim / 100) * 0.7}) contrast(1.12)` }}
              />
            </div>
            <label className="mx-auto mt-2 flex w-fit items-center gap-4 text-xs text-white/60">
              <span>Dim the room</span>
              <input type="range" min={0} max={100} value={dim} onChange={(e) => setDim(Number(e.target.value))} className="lf-dimmer" />
              <output className="w-9 tabular-nums">{dim}%</output>
            </label>
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="mx-auto max-w-[90rem] px-6 py-24 sm:px-12 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="f-display text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl lg:col-span-7">
            Choosing luxury fixtures shouldn’t feel risky.
          </h2>
          <p className="max-w-md self-end text-[15px] leading-7 text-[#1b1917]/70 lg:col-span-5">
            We take the worry out of it, with clear sizing, a transparent material breakdown and installation done properly.
          </p>
        </div>
        <dl className="mt-16 grid divide-y divide-[#1b1917]/15 border-t border-[#1b1917]/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {promises.map((p, i) => (
            <div key={p.title} className={`py-8 md:py-10 ${i === 0 ? "md:pr-8" : "md:px-8"}`}>
              <dt className="f-display text-2xl">{p.title}</dt>
              <dd className="mt-3 max-w-xs text-[15px] leading-7 text-[#1b1917]/65">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Collection */}
      <section id="collection" className="mx-auto max-w-[90rem] scroll-mt-20 px-6 pb-28 sm:px-12 lg:pb-36">
        <h2 className="f-display mb-10 text-4xl font-normal tracking-tight sm:text-5xl">The collection</h2>
        <div role="tablist" aria-label="Collections" className="flex flex-wrap gap-x-10 gap-y-2 border-b border-[#1b1917]/15">
          {categories.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`lf-focus -mb-px border-b-2 pb-4 pt-2 text-[15px] transition-colors ${active ? "border-[#9a7637] text-[#1b1917]" : "border-transparent text-[#1b1917]/50 hover:text-[#1b1917]"}`}
              >
                {tab.name}
              </button>
            );
          })}
        </div>

        <div key={activeTab} className="lf-fade mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12">
          {products[activeTab].map((item, i) => (
            <article key={item.name} className={i === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}>
              <div className="overflow-hidden bg-[#d6d3cc]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className={`w-full object-cover ${i === 0 ? "aspect-[4/5]" : "aspect-[4/3] md:aspect-[16/10]"}`}
                />
              </div>
              <h3 className="f-display mt-5 text-2xl">{item.name}</h3>
              <p className="mt-2 max-w-sm text-[15px] leading-7 text-[#1b1917]/65">{item.desc}</p>
              <Link href="/catalog" className="lf-focus mt-4 inline-block text-sm underline decoration-[#9a7637] underline-offset-8 transition-colors hover:text-[#9a7637]">
                View blueprint
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Installation */}
      <section className="bg-[#0c0b0a] px-6 py-24 text-[#f1ede4] sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[90rem] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="f-display text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl">Full-house turnkey installation.</h2>
            <p className="mt-6 max-w-md text-[15px] font-light leading-7 text-[#f1ede4]/70">
              An independent network of certified engineers and master craftsmen wires, pipes and positions your fixtures safely.
            </p>
            <p className="mt-8 max-w-md border-l border-[#c9a46a] pl-5 text-sm leading-6 text-[#f1ede4]/60">
              Installation is contracted separately from product supply and begins with a standalone site survey.
            </p>
            <Link href="/contact" className="lf-focus mt-10 inline-block border border-[#c9a46a] px-8 py-3.5 text-sm tracking-wide transition-colors hover:bg-[#c9a46a] hover:text-[#0c0b0a]">
              Request a site survey
            </Link>
          </div>
          <ul className="border-t border-white/15 lg:col-span-7 lg:col-start-6">
            {services.map((s) => (
              <li key={s.title} className="grid gap-3 border-b border-white/15 py-8 md:grid-cols-5 md:gap-8">
                <h3 className="f-display text-2xl text-[#c9a46a] md:col-span-2">{s.title}</h3>
                <p className="text-[15px] font-light leading-7 text-[#f1ede4]/65 md:col-span-3">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
