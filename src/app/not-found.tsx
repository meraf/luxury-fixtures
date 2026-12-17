"use client";

import Link from "next/link";
import { useLang } from "@/components/LangProvider";

export default function NotFound() {
  const { T } = useLang();
  return (
    <section className="flex min-h-[85svh] items-center bg-[#0a0a0a] px-5 pb-20 pt-40 text-[#f6efe3] sm:px-12">
      <div className="mx-auto w-full max-w-[90rem]">
        <h1 className="f-display text-5xl font-light leading-[1.02] sm:text-8xl">{T("nf.titlePre")}<span className="gold-text italic">{T("nf.titleAccent")}</span></h1>
        <p className="mt-6 max-w-md text-base font-light leading-8 text-[#f6efe3]/70">{T("nf.body")}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="btn btn-gold lf-focus">{T("nf.home")}</Link>
          <Link href="/catalog" className="btn btn-line lf-focus">{T("cta.browse")}</Link>
        </div>
      </div>
    </section>
  );
}
