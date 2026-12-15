"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/catalog", label: "Catalog" },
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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b1013]/70 backdrop-blur-md">
        <nav className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-6 sm:px-12" aria-label="Main">
          <Link href="/" className="f-display lf-focus text-[1.65rem] leading-none text-[#f3efe6]">
            Luxury <span className="italic text-[#ffd98a]">Fixtures</span>
          </Link>
          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                  className={`lf-focus border-b pb-1 text-sm transition-colors ${isActive(l.href) ? "border-[#ffd98a] text-white" : "border-transparent text-white/60 hover:text-white"}`}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/login" className="lf-focus rounded-full border border-white/25 px-6 py-2 text-sm transition-colors hover:border-[#ffd98a] hover:bg-[#ffd98a] hover:text-[#0b1013]">Login</Link>
            </li>
          </ul>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="lf-focus text-sm text-white/80 md:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </nav>
        {open && (
          <ul className="lf-fade space-y-1 border-t border-white/10 bg-[#0b1013] px-6 pb-6 pt-3 md:hidden">
            {[...links, { href: "/login", label: "Login" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="f-display block py-2 text-3xl text-white/90">{l.label}</Link>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#070b0d] px-6 pb-8 pt-20 text-[#f3efe6] sm:px-12">
        <div className="mx-auto max-w-[90rem]">
          <p className="f-display text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">
            Light the room.<br /><span className="italic text-[#ffd98a]">We’ll handle the rest.</span>
          </p>
          <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-12">
            <div className="space-y-2 text-[15px] leading-7 text-white/65 lg:col-span-3">
              <h3 className="f-display mb-3 text-2xl text-white">Visit us</h3>
              <p>Dukem Condominium<br />Bishoftu, Ethiopia</p>
              <p><a href="tel:+251900000000" className="lf-focus hover:text-white">+251 900 000 000</a></p>
              <p><a href="mailto:concierge@luxury-fixtures.com" className="lf-focus hover:text-white">concierge@luxury-fixtures.com</a></p>
            </div>
            <div className="lg:col-span-3">
              <h3 className="f-display mb-3 text-2xl text-white">Explore</h3>
              <ul className="space-y-2 text-[15px] text-white/65">
                {links.slice(1).map((l) => (<li key={l.href}><Link href={l.href} className="lf-focus hover:text-white">{l.label}</Link></li>))}
                <li><Link href="/login" className="lf-focus hover:text-white">Login</Link></li>
              </ul>
              <h3 className="f-display mb-3 mt-8 text-2xl text-white">We specialise in</h3>
              <p className="text-[15px] leading-7 text-white/65">Architectural lighting, bathroom appliances and custom hardware.</p>
            </div>
            <div className="lg:col-span-6">
              <iframe title="Luxury Fixtures location" src={MAP} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 opacity-80 [filter:grayscale(1)_invert(.92)_contrast(.9)]" />
            </div>
          </div>
          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row">
            <p>© 2026 Luxury Fixtures</p>
            <p>Powered by <a href="https://meraf.github.io" target="_blank" rel="noopener noreferrer" className="lf-focus text-white/70 underline underline-offset-4 hover:text-[#ffd98a]">Mafi Technologies</a></p>
          </div>
        </div>
      </footer>
    </>
  );
}
