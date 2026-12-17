"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LocationMap from "./LocationMap";
import { isOn, phoneHref } from "@/lib/site-config";
import { tx } from "@/lib/i18n";
import { LangSwitcher, useLang } from "./LangProvider";

const links = [
  { href: "/", key: "nav.home" },
  { href: "/catalog", key: "nav.catalog" },
  { href: "/about", key: "nav.about" },
  { href: "/contact", key: "nav.contact" },
];

export default function ConditionalLayout({ children, s }: { children: React.ReactNode; s: Record<string, string> }) {
  const { lang, T } = useLang();
  const S = (k: string) => tx(s, k, lang);
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  // Staff screens keep their own full-screen layout, with no site nav or footer.
  if (path.startsWith("/pos")) return <>{children}</>;
  const isActive = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  const showMap = isOn(s, "show.footerMap") && !!s["contact.lat"] && !!s["contact.lng"];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#c9a66b]/25 bg-[#0a0a0a]/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:h-[4.5rem] sm:px-12" aria-label="Main">
          <Link href="/" onClick={() => setOpen(false)} className="f-display lf-focus text-[1.3rem] font-medium leading-none tracking-wide text-[#f6efe3] min-[400px]:text-[1.6rem] sm:text-[1.9rem]">
            Luxury <span className="gold-text italic">Fixtures</span>
          </Link>
          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                  className={`lf-focus border-b pb-1.5 text-[11px] uppercase tracking-[0.22em] transition-colors ${isActive(l.href) ? "border-[#c9a66b] text-[#ecd9a8]" : "border-transparent text-[#f6efe3]/65 hover:text-[#ecd9a8]"}`}>
                  {T(l.key)}
                </Link>
              </li>
            ))}
            <li><LangSwitcher /></li>
            <li><Link href="/login" className="lf-focus text-[11px] uppercase tracking-[0.22em] text-[#c9a66b] transition-colors hover:text-[#ecd9a8]">{T("nav.login")}</Link></li>
          </ul>
          <div className="flex items-center md:hidden">
            <LangSwitcher />
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={T("nav.menu")} className="lf-focus -mr-2 min-h-[44px] px-2.5 text-[11px] uppercase tracking-[0.18em] text-[#ecd9a8]">
              {open ? T("nav.close") : T("nav.menu")}
            </button>
          </div>
        </nav>
        {open && (
          <ul id="mobile-menu" className="lf-fade max-h-[calc(100svh-4rem)] space-y-1 overflow-y-auto border-t border-[#c9a66b]/20 bg-[#0a0a0a] px-5 pb-8 pt-4 md:hidden">
            {[...links, { href: "/login", key: "nav.login" }].map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="f-display block py-2.5 text-4xl text-[#f6efe3]">{T(l.key)}</Link></li>
            ))}
            {s["contact.phone"] && (
              <li className="pt-4"><a href={`tel:${phoneHref(s["contact.phone"])}`} className="btn btn-gold lf-focus block w-full text-center">{T("nav.call")} {s["contact.phone"]}</a></li>
            )}
          </ul>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#050505] text-[#f6efe3]">
        <div className="mx-auto max-w-[90rem] px-5 pt-16 sm:px-12 sm:pt-24">
          <p className="f-display text-[2.6rem] font-light leading-[1.05] sm:text-7xl lg:text-8xl">
            {S("footer.headline")}<br /><span className="gold-text italic">{S("footer.accent")}</span>
          </p>
          <div className="lf-line mt-12 sm:mt-16" />
        </div>

        <div className={`mt-10 grid sm:mt-14 ${showMap ? "lg:grid-cols-[5fr_7fr]" : ""}`}>
          <div className="px-5 pb-12 sm:px-12 lg:py-4 lg:pl-[max(3rem,calc((100vw-90rem)/2+3rem))]">
            <div className="grid gap-10 sm:grid-cols-2">
              <div className="space-y-2 text-[15px] font-light leading-7 text-[#f6efe3]/70">
                <h3 className="f-display mb-3 text-3xl text-[#ecd9a8]">{T("footer.visit")}</h3>
                <p>{S("contact.address1")}<br />{S("contact.address2")}</p>
                <p><a href={`tel:${phoneHref(s["contact.phone"] ?? "")}`} className="lf-focus inline-block py-1 text-[#f6efe3] hover:text-[#ecd9a8]">{s["contact.phone"]}</a></p>
                <p><a href={`mailto:${s["contact.email"]}`} className="lf-focus inline-block break-all py-1 hover:text-[#ecd9a8]">{s["contact.email"]}</a></p>
              </div>
              <div>
                <h3 className="f-display mb-3 text-3xl text-[#ecd9a8]">{T("footer.explore")}</h3>
                <ul className="text-[15px] font-light text-[#f6efe3]/70">
                  {links.map((l) => (<li key={l.href}><Link href={l.href} className="lf-focus inline-block py-1.5 hover:text-[#ecd9a8]">{T(l.key)}</Link></li>))}
                  <li><Link href="/login" className="lf-focus inline-block py-1.5 hover:text-[#ecd9a8]">{T("nav.login")}</Link></li>
                </ul>
              </div>
            </div>
          </div>
          {showMap && <div className="min-h-[24rem]"><LocationMap lat={s["contact.lat"]} lng={s["contact.lng"]} /></div>}
        </div>

        <div className="mx-auto max-w-[90rem] px-5 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-12">
          <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs tracking-wider text-[#f6efe3]/50 sm:flex-row">
            <p>© {new Date().getFullYear()} Luxury Fixtures</p>
            <p>{T("footer.poweredPre")}<a href="https://meraf.github.io" target="_blank" rel="noopener noreferrer" className="lf-focus text-[#ecd9a8] underline underline-offset-4 hover:text-white">Mafi Technologies</a>{T("footer.poweredPost")}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
