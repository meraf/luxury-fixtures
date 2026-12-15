"use client";

import { useState } from "react";
import Link from "next/link";

const steps = [
  { t: "Visit and brief", d: "Tell us about the home, the rooms and how you live in them. We listen first and sketch second." },
  { t: "Site survey", d: "Our engineers measure, check the wiring and plumbing, and flag anything that affects what can be fitted." },
  { t: "Selection", d: "You choose pieces with exact sizing and a full material breakdown in front of you, so nothing is a surprise." },
  { t: "Installation", d: "Certified engineers and master craftsmen wire, pipe and position everything under a separate installation contract." },
  { t: "Handover", d: "We walk you through each fixture, switch on every light and leave the rooms clean." },
];
const materials = [
  { n: "Brass", d: "A warm, living metal that deepens with age. We favour hand-finished and patinated surfaces for a soft, antique glow.", c: "linear-gradient(135deg,#7d5f2c,#e6cd96 55%,#a8843f)" },
  { n: "Crystal", d: "Cut to catch the light and scatter it across walls and ceiling, giving a room its sparkle.", c: "linear-gradient(135deg,#ffffff,#cfdde6 55%,#f3f7fa)" },
  { n: "Cast stone", d: "Dense, matte and cool to the touch. Ideal for basins and surfaces that should feel carved rather than made.", c: "linear-gradient(135deg,#9a9186,#ddd5c8 60%,#b8afa2)" },
  { n: "Smoked glass", d: "A soft amber-grey veil that tones down glare and gives light a candle-like warmth.", c: "linear-gradient(135deg,#2f2520,#8d7a6a 60%,#4a3d35)" },
];
const values = [
  { t: "Specified precisely", d: "Clear sizing and honest material lists, before you commit." },
  { t: "Chosen for the long run", d: "Hand-finished metals, cast stone and crystal that age well." },
  { t: "Installed properly", d: "Wiring, plumbing and positioning done by people who care how it looks behind the wall." },
];

export default function About() {
  const [s, setS] = useState(0);
  const [m, setM] = useState(0);
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-[#1d1613] px-6 pb-28 pt-44 text-[#f6efe3] sm:px-12 lg:pb-40">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "radial-gradient(55% 80% at 75% 0%, rgba(255,214,150,.3), transparent 70%)" }} />
        <div className="mx-auto max-w-[90rem]">
          <h1 className="f-display lf-rise max-w-5xl text-6xl font-light leading-[1.02] sm:text-8xl">A home is finished <span className="gold-text italic">in the details.</span></h1>
          <p className="lf-rise mt-8 max-w-xl text-lg font-light leading-8 text-[#f6efe3]/70" style={{ animationDelay: ".15s" }}>Luxury Fixtures is a lighting, bathroom and kitchen studio in Bishoftu. We choose the pieces, supply them and install them, so one team is answerable for the whole result.</p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[90rem] gap-14 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="border-t border-[#c9a66b] pt-7">
              <h2 className="f-display text-4xl font-light">{v.t}</h2>
              <p className="mt-4 max-w-xs text-[15px] font-light leading-7 text-[#2a211c]/70">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#ece4d8] px-6 py-24 sm:px-12 lg:py-36">
        <div className="mx-auto max-w-[90rem]">
          <h2 className="f-display text-5xl font-light sm:text-7xl">Materials we <span className="italic text-[#8a6a35]">love</span></h2>
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="flex gap-3 lg:col-span-4 lg:flex-col" role="tablist" aria-label="Materials">
              {materials.map((x, i) => (<button key={x.n} role="tab" aria-selected={m === i} onClick={() => setM(i)} className="chip lf-focus flex-1 text-left">{x.n}</button>))}
            </div>
            <div key={m} className="lf-fade grid overflow-hidden bg-[#faf7f2] md:grid-cols-2 lg:col-span-8">
              <div className="min-h-[16rem] transition-all" style={{ background: materials[m].c }} />
              <div className="p-10 sm:p-12">
                <h3 className="f-display text-5xl font-light">{materials[m].n}</h3>
                <p className="mt-5 text-base font-light leading-8 text-[#2a211c]/70">{materials[m].d}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1d1613] px-6 py-24 text-[#f6efe3] sm:px-12 lg:py-36">
        <div className="mx-auto max-w-[90rem]">
          <h2 className="f-display text-5xl font-light sm:text-7xl">How a project <span className="gold-text italic">unfolds</span></h2>
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <ol className="lg:col-span-5" role="tablist" aria-label="Project steps">
              {steps.map((x, i) => (
                <li key={x.t} className="border-t border-[#c9a66b]/25 last:border-b">
                  <button role="tab" aria-selected={s === i} onClick={() => setS(i)} className="lf-focus flex w-full items-baseline gap-5 py-5 text-left">
                    <span className={`w-6 text-sm tabular-nums ${s === i ? "text-[#ecd9a8]" : "text-white/30"}`}>{i + 1}</span>
                    <span className={`f-display text-4xl font-light transition-colors ${s === i ? "text-white" : "text-white/40 hover:text-white/70"}`}>{x.t}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div key={s} className="lf-fade border border-[#c9a66b]/30 bg-white/[0.03] p-10 lg:col-span-7 lg:p-14">
              <p className="text-xs uppercase tracking-[0.22em] text-[#ecd9a8]">Step {s + 1} of {steps.length}</p>
              <h3 className="f-display mt-4 text-6xl font-light">{steps[s].t}</h3>
              <p className="mt-6 max-w-lg text-lg font-light leading-8 text-[#f6efe3]/70">{steps[s].d}</p>
              <div className="mt-10 flex gap-3">
                <button disabled={s === 0} onClick={() => setS(s - 1)} className="btn btn-line lf-focus !px-6 !py-3 disabled:opacity-30">Previous</button>
                <button disabled={s === steps.length - 1} onClick={() => setS(s + 1)} className="btn btn-line lf-focus !px-6 !py-3 disabled:opacity-30">Next</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#efdcaa] to-[#c9a66b] px-6 py-24 text-center text-[#1d1613] sm:px-12">
        <h2 className="f-display mx-auto max-w-3xl text-5xl font-light leading-[1.05] sm:text-7xl">Ready to see it <span className="italic">lit?</span></h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/catalog" className="btn lf-focus bg-[#1d1613] text-[#ecd9a8] hover:bg-black">Browse the catalog</Link>
          <Link href="/contact" className="btn btn-ink lf-focus">Talk to us</Link>
        </div>
      </section>
    </div>
  );
}
