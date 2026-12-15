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
const values = [
  { t: "Specified precisely", d: "Clear sizing and honest material lists, before you commit." },
  { t: "Chosen for the long run", d: "Hand-finished metals, cast stone and crystal that age well." },
  { t: "Installed properly", d: "Wiring, plumbing and positioning done by people who care how it looks behind the wall." },
];

export default function About() {
  const [s, setS] = useState(0);
  return (
    <div>
      <section className="relative isolate overflow-hidden px-6 pb-24 pt-40 sm:px-12 lg:pb-32">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "radial-gradient(60% 70% at 80% 0%, rgba(255,217,138,.18), transparent 70%)" }} />
        <div className="mx-auto max-w-[90rem]">
          <h1 className="f-display lf-rise max-w-5xl text-6xl leading-[1.02] sm:text-8xl">A home is finished <span className="italic text-[#ffd98a]">in the details.</span></h1>
          <p className="lf-rise mt-8 max-w-xl text-lg font-light leading-8 text-white/65" style={{ animationDelay: ".15s" }}>
            Luxury Fixtures is a lighting, bathroom and kitchen studio in Bishoftu. We choose the pieces, supply them and install them, so one team is answerable for the whole result.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f3ef] px-6 py-24 text-[#13191b] sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[90rem] gap-12 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="border-t border-[#13191b]/20 pt-6">
              <h2 className="f-display text-3xl">{v.t}</h2>
              <p className="mt-3 max-w-xs text-[15px] leading-7 text-[#13191b]/65">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0f1f1b] px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto max-w-[90rem]">
          <h2 className="f-display text-5xl leading-[1.05] sm:text-7xl">How a project <span className="italic text-[#ffd98a]">unfolds</span></h2>
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <ol className="lg:col-span-5" role="tablist" aria-label="Project steps">
              {steps.map((x, i) => (
                <li key={x.t} className="border-t border-white/15 last:border-b">
                  <button role="tab" aria-selected={s === i} onClick={() => setS(i)} className="lf-focus flex w-full items-baseline gap-5 py-5 text-left">
                    <span className={`w-6 text-sm tabular-nums ${s === i ? "text-[#ffd98a]" : "text-white/35"}`}>{i + 1}</span>
                    <span className={`f-display text-3xl transition-colors ${s === i ? "text-white" : "text-white/40 hover:text-white/70"}`}>{x.t}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div key={s} className="lf-fade rounded-[2rem] border border-white/10 bg-white/[0.03] p-10 lg:col-span-7 lg:p-14">
              <p className="text-sm text-[#ffd98a]">Step {s + 1} of {steps.length}</p>
              <h3 className="f-display mt-3 text-5xl">{steps[s].t}</h3>
              <p className="mt-6 max-w-lg text-lg font-light leading-8 text-white/70">{steps[s].d}</p>
              <div className="mt-10 flex gap-3">
                <button disabled={s === 0} onClick={() => setS(s - 1)} className="lf-focus rounded-full border border-white/25 px-6 py-2.5 text-sm disabled:opacity-30">Previous</button>
                <button disabled={s === steps.length - 1} onClick={() => setS(s + 1)} className="lf-focus rounded-full border border-white/25 px-6 py-2.5 text-sm disabled:opacity-30">Next</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center sm:px-12 lg:py-32">
        <h2 className="f-display mx-auto max-w-3xl text-5xl leading-[1.05] sm:text-7xl">Ready to see it <span className="italic text-[#ffd98a]">lit?</span></h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/catalog" className="lf-focus rounded-full bg-[#ffd98a] px-8 py-3.5 text-sm font-medium text-[#0b1013] hover:bg-white">Browse the catalog</Link>
          <Link href="/contact" className="lf-focus rounded-full border border-white/30 px-8 py-3.5 text-sm hover:border-[#ffd98a]">Talk to us</Link>
        </div>
      </section>
    </div>
  );
}
