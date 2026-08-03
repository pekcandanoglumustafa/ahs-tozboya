"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, nav, waLink } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-ink/95 backdrop-blur-md border-b border-[var(--edge)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-[68px] items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5" aria-label={site.name}>
          <span className="flex h-8 w-8 items-center justify-center bg-spark font-display text-sm font-black text-white">
            {site.shortName.slice(0, 1)}
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[0.95rem] font-extrabold uppercase tracking-tight text-chalk">
              {site.shortName}
            </span>
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-steel">
              {site.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-[0.72rem] uppercase tracking-[0.16em] transition-colors ${
                  active ? "text-spark" : "text-muted hover:text-chalk"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Teklif Al
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center lg:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
        >
          <div className="relative h-4 w-6">
            <span className={`absolute left-0 h-[2px] w-6 bg-chalk transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1/2 h-[2px] w-6 -translate-y-1/2 bg-chalk transition-all duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 h-[2px] w-6 bg-chalk transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden lg:hidden transition-[max-height] duration-[400ms] ease-out ${
          open ? "max-h-[420px]" : "max-h-0"
        }`}
      >
        <nav className="container-x flex flex-col gap-1 pb-6 pt-2">
          {nav.map((item, i) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 border-b border-[var(--edge)] py-3.5 font-display text-lg font-bold uppercase tracking-tight ${
                  active ? "text-spark" : "text-chalk"
                }`}
              >
                <span className="font-mono text-[0.6rem] text-steel">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </Link>
            );
          })}
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
            WhatsApp'tan Teklif Al
          </a>
        </nav>
      </div>
    </header>
  );
}
