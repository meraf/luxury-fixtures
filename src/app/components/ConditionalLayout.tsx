"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact us" },
];
const MAP = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d985.7528698652003!2d38.912950!3d8.785137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNDcnMDYuNSJOIDM4wrA1NCc0Ni42IkU!5e0!3m2!1sen!2set!4v1780319749313!5m2!1sen!2set";

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  // Staff screens keep their own full-screen layout, with no site nav or footer.
  if (path.startsWith("/pos") || path.startsWith("/authenticator")) return <>{children}</>;
  const isActive = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#c9a66b]/25 bg-[#1d1613]/85 backdrop-blur-md">
        <nav className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-6 sm:px-12" aria-label="Main">
          <Link href="/" className="f-display lf-focus text-[1.9rem] font-medium leading-none tracking-wide text-[#f6efe3]">
            Luxury <span className="gold-text italic">Fixtures</span>
          </Link>
          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                  className={`lf-focus border-b pb-1.5 text-[11px] uppercase tracking-[0.22em] transition-colors ${isActive(l.href) ? "border-[#c9a66b] text-[#ecd9a8]" : "border-transparent text-[#f6efe3]/65 hover:text-[#ecd9a8]"}`}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li><Link href="/login" className="btn btn-line lf-focus !px-6 !py-2.5">Login</Link></li>
          </ul>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="lf-focus text-[11px] uppercase tracking-[0.22em] text-[#ecd9a8] md:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </nav>
        {open && (
          <ul className="lf-fade space-y-1 border-t border-[#c9a66b]/20 bg-[#1d1613] px-6 pb-8 pt-4 md:hidden">
            {[...links, { href: "/login", label: "Login" }].map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="f-display block py-2 text-4xl text-[#f6efe3]">{l.label}</Link></li>
            ))}
          </ul>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#140f0c] px-6 pb-8 pt-24 text-[#f6efe3] sm:px-12">
        <div className="mx-auto max-w-[90rem]">
          <p className="f-display text-5xl font-light leading-[1.05] sm:text-7xl lg:text-8xl">
            Light the room.<br /><span className="gold-text italic">We’ll handle the rest.</span>
          </p>
          <div className="lf-line mt-16" />
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-2 text-[15px] font-light leading-7 text-[#f6efe3]/65 lg:col-span-3">
              <h3 className="f-display mb-3 text-3xl text-[#ecd9a8]">Visit us</h3>
              <p>Dukem Condominium<br />Bishoftu, Ethiopia</p>
              <p><a href="tel:+251900000000" className="lf-focus hover:text-[#ecd9a8]">+251 900 000 000</a></p>
              <p><a href="mailto:concierge@luxury-fixtures.com" className="lf-focus break-all hover:text-[#ecd9a8]">concierge@luxury-fixtures.com</a></p>
            </div>
            <div className="lg:col-span-3">
              <h3 className="f-display mb-3 text-3xl text-[#ecd9a8]">Explore</h3>
              <ul className="space-y-2 text-[15px] font-light text-[#f6efe3]/65">
                {links.map((l) => (<li key={l.href}><Link href={l.href} className="lf-focus hover:text-[#ecd9a8]">{l.label}</Link></li>))}
                <li><Link href="/login" className="lf-focus hover:text-[#ecd9a8]">Login</Link></li>
              </ul>
            </div>
            <div className="lg:col-span-6">
              <iframe title="Luxury Fixtures location" src={MAP} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border border-[#c9a66b]/25 opacity-85 [filter:grayscale(1)_sepia(.35)_invert(.9)_contrast(.9)]" />
            </div>
          </div>
          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs tracking-wider text-[#f6efe3]/45 sm:flex-row">
            <p>© 2026 Luxury Fixtures</p>
            <p>Powered by <a href="https://meraf.github.io" target="_blank" rel="noopener noreferrer" className="lf-focus text-[#ecd9a8] underline underline-offset-4 hover:text-white">Mafi Technologies</a></p>
          </div>
        </div>
      </footer>
    </>
  );
}
