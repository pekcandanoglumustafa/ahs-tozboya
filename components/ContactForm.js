"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", service: "", message: "" });

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const lines = [
      "Yeni teklif talebi",
      `Ad Soyad: ${f.name || "-"}`,
      `Telefon: ${f.phone || "-"}`,
      `Hizmet: ${f.service || "-"}`,
      `Mesaj: ${f.message || "-"}`,
    ];
    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full border border-[var(--edge-strong)] bg-white px-4 py-3 text-sm text-chalk placeholder:text-steel focus:border-spark focus:outline-none transition-colors";

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">Ad Soyad</label>
          <input type="text" required value={f.name} onChange={set("name")} placeholder="Adınız" className={field} />
        </div>
        <div>
          <label className="mb-2 block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">Telefon</label>
          <input type="tel" required value={f.phone} onChange={set("phone")} placeholder="05__ ___ __ __" className={field} />
        </div>
      </div>
      <div>
        <label className="mb-2 block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">Hizmet</label>
        <select value={f.service} onChange={set("service")} className={field}>
          <option value="">Seçiniz</option>
          <option>Elektrostatik Toz Boya</option>
          <option>Statik Toz Boya</option>
          <option>Fırın Boya</option>
          <option>Ahşap Desen Transfer</option>
          <option>Diğer</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">Mesaj</label>
        <textarea rows={4} value={f.message} onChange={set("message")} placeholder="Parça ölçüleri, adet, renk tercihi..." className={field} />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        WhatsApp'tan Gönder
      </button>
      <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-steel">
        Form, bilgilerinizi WhatsApp üzerinden bize iletir.
      </p>
    </form>
  );
}
