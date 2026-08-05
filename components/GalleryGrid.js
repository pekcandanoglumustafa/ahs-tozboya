"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { gallery } from "@/lib/site";

const cats = ["Tümü", ...Array.from(new Set(gallery.map((g) => g.cat)))];

export default function GalleryGrid() {
  const [filter, setFilter] = useState("Tümü");
  const [active, setActive] = useState(null); // index in filtered list

  const items = filter === "Tümü" ? gallery : gallery.filter((g) => g.cat === filter);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(() => setActive((a) => (a === null ? a : (a - 1 + items.length) % items.length)), [items.length]);
  const next = useCallback(() => setActive((a) => (a === null ? a : (a + 1) % items.length)), [items.length]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, prev, next]);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            style={filter === c ? { background: "var(--gold-grad)" } : undefined}
            className={`border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
              filter === c
                ? "border-transparent text-white"
                : "border-[var(--edge-strong)] bg-white text-muted hover:border-spark hover:text-chalk"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {items.map((g, i) => (
          <button
            key={g.src}
            onClick={() => setActive(i)}
            className="group relative aspect-square overflow-hidden bg-panel"
            aria-label={`${g.alt} — büyüt`}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-chalk/0 transition-colors group-hover:bg-chalk/10" />
            <span className="absolute bottom-3 left-3 bg-white/92 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-chalk">
              {g.cat}
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && items[active] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-chalk/92 p-4 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={close}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-goldlight"
            aria-label="Kapat"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white transition-colors hover:text-goldlight sm:left-6"
            aria-label="Önceki"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 6l-6 6 6 6" /></svg>
          </button>

          <div className="relative max-h-[82vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative mx-auto aspect-[4/3] w-full">
              <Image src={items[active].src} alt={items[active].alt} fill sizes="90vw" className="object-contain" />
            </div>
            <p className="mt-4 text-center font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/70">
              {items[active].cat} · {active + 1} / {items.length}
            </p>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white transition-colors hover:text-goldlight sm:right-6"
            aria-label="Sonraki"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
