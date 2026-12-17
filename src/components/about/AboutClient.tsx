"use client";

import { useState } from "react";
import Link from "next/link";
import { isOn, type SiteData } from "@/lib/site-config";
import { ti, tx } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";

export default function AboutClient({ d }: { d: SiteData }) {
  const { s, items } = d;
  const { lang, T } = useLang();
  const S = (k: string) => tx(s, k, lang);
  const values = items.value ?? [], materials = items.material ?? [], steps = items.step ?? [];
  const [st, setSt] = useState(0);
  const [m, setM] = useState(0);
  const sec = "px-5 py-16 sm:px-12 sm:py-24 lg:py-36";
  const h2 = "f-display text-[2.6rem] font-light leading-[1.05] sm:text-7xl";
  const mat = materials[Math.min(m, materials.length - 1)];
  const step = steps[Math.min(st, steps.length - 1)];

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-[#0a0a0a] px-5 pb-20 pt-32 text-[#f6efe3] sm:px-12 sm:pb-28 sm:pt-44 lg:pb-40">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "radial-gradient(55% 80% at 75% 0%, rgba(255,214,150,.3), transparent 70%)" }} />
        <div className="mx-auto max-w-[90rem]">
          <h1 className="f-display lf-rise max-w-5xl text-[3.1rem] font-light leading-[1.02] sm:text-8xl">{S("about.title")} <span className="gold-text italic">{S("about.accent")}</span></h1>
          {S("about.intro") && <p className="lf-rise mt-6 max-w-xl text-base font-light leading-8 text-[#f6efe3]/70 sm:mt-8 sm:text-lg" style={{ animationDelay: ".15s" }}>{S("about.intro")}</p>}
        </div>
      </section>

      {isOn(s, "show.values") && values.length > 0 && (
        <section className={sec}>
          <div className="mx-auto grid max-w-[90rem] gap-10 sm:gap-14 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.id} className="border-t border-[#c9a66b] pt-6 sm:pt-7">
                <h2 className="f-display text-4xl font-light">{ti(v, "title", lang)}</h2>
                <p className="mt-4 max-w-xs text-[15px] font-light leading-7 text-[#141414]/70">{ti(v, "body", lang)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {isOn(s, "show.materials") && mat && (
        <section className={`bg-[#efeeea] ${sec}`}>
          <div className="mx-auto max-w-[90rem]">
            <h2 className={h2}>{S("materials.title")} <span className="italic text-[#8a6a35]">{S("materials.accent")}</span></h2>
            <div className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 lg:grid-cols-12">
              <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:col-span-4 lg:flex-col" role="tablist" aria-label="Materials">
                {materials.map((x, i) => (<button key={x.id} role="tab" aria-selected={m === i} onClick={() => setM(i)} className="chip lf-focus shrink-0 text-left lg:flex-1">{ti(x, "title", lang)}</button>))}
              </div>
              <div key={mat.id} className="lf-fade grid overflow-hidden bg-[#fafaf8] md:grid-cols-2 lg:col-span-8">
                <div className="min-h-[11rem] transition-all sm:min-h-[16rem]" style={{ background: mat.extra || "#c9a66b" }} />
                <div className="p-7 sm:p-12">
                  <h3 className="f-display text-4xl font-light sm:text-5xl">{ti(mat, "title", lang)}</h3>
                  <p className="mt-4 text-base font-light leading-8 text-[#141414]/70 sm:mt-5">{ti(mat, "body", lang)}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {isOn(s, "show.timeline") && step && (
        <section className={`bg-[#0a0a0a] text-[#f6efe3] ${sec}`}>
          <div className="mx-auto max-w-[90rem]">
            <h2 className={h2}>{S("timeline.title")} <span className="gold-text italic">{S("timeline.accent")}</span></h2>
            <div className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 lg:grid-cols-12">
              <ol className="lg:col-span-5" role="tablist" aria-label="Project steps">
                {steps.map((x, i) => (
                  <li key={x.id} className="border-t border-[#c9a66b]/25 last:border-b">
                    <button role="tab" aria-selected={st === i} onClick={() => setSt(i)} className="lf-focus flex min-h-[44px] w-full items-baseline gap-4 py-4 text-left sm:gap-5 sm:py-5">
                      <span className={`w-6 text-sm tabular-nums ${st === i ? "text-[#ecd9a8]" : "text-white/30"}`}>{i + 1}</span>
                      <span className={`f-display text-3xl font-light transition-colors sm:text-4xl ${st === i ? "text-white" : "text-white/40 hover:text-white/70"}`}>{ti(x, "title", lang)}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <div key={step.id} className="lf-fade border border-[#c9a66b]/30 bg-white/[0.03] p-7 sm:p-10 lg:col-span-7 lg:p-14">
                <p className="text-xs uppercase tracking-[0.22em] text-[#ecd9a8]">{T("about.stepOf", { a: Math.min(st, steps.length - 1) + 1, b: steps.length })}</p>
                <h3 className="f-display mt-4 text-5xl font-light sm:text-6xl">{ti(step, "title", lang)}</h3>
                <p className="mt-5 max-w-lg text-base font-light leading-8 text-[#f6efe3]/70 sm:mt-6 sm:text-lg">{ti(step, "body", lang)}</p>
                <div className="mt-8 flex gap-3 sm:mt-10">
                  <button disabled={st === 0} onClick={() => setSt(st - 1)} className="btn btn-line lf-focus !px-6 !py-3 disabled:opacity-30">{T("about.prev")}</button>
                  <button disabled={st >= steps.length - 1} onClick={() => setSt(st + 1)} className="btn btn-line lf-focus !px-6 !py-3 disabled:opacity-30">{T("about.next")}</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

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
