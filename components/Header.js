"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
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

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled || open ? "border-b border-[var(--edge)] shadow-[0_6px_24px_-18px_rgba(26,23,18,0.4)]" : "border-b border-transparent"
      }`}
    >
      {/* Slim top bar */}
      <div className="hidden border-b border-[var(--edge)] bg-panel lg:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel">
            Mobilya Üretim · Elektrostatik Toz Boyama · Ahşap Desen Transfer
          </p>
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-spark">
              {site.phone}
            </a>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel">{site.city}</span>
          </div>
        </div>
      </div>

      <div className="container-x flex h-[76px] items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center" aria-label={site.name}>
          <Image
            src="/img/logo-mark.png"
            alt={`${site.name} logo`}
            width={600}
            height={246}
            priority
            className="h-9 w-auto sm:h-11"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-mono text-[0.72rem] uppercase tracking-[0.16em] transition-colors ${
                  active ? "text-spark" : "text-muted hover:text-chalk"
                }`}
              >
                {item.label}
                {active && <span className="absolute -bottom-2 left-0 h-[2px] w-full" style={{ background: "var(--gold-grad)" }} />}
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
      <div className={`overflow-hidden border-t border-[var(--edge)] lg:hidden transition-[max-height] duration-[400ms] ease-out ${open ? "max-h-[460px]" : "max-h-0 border-t-transparent"}`}>
        <nav className="container-x flex flex-col pb-6 pt-2">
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
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
            WhatsApp'tan Teklif Al
          </a>
          <a href={site.phoneHref} className="mt-3 text-center font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
            {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
