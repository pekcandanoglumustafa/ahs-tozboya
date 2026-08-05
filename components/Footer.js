import Link from "next/link";
import Image from "next/image";
import { site, nav, services, waLink } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--edge)] bg-panel">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Image
              src="/img/logo-mark.png"
              alt={`${site.name} logo`}
              width={600}
              height={246}
              className="h-11 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Mobilya üretimi, metal imalat, elektrostatik toz boyama ve ahşap desen transferi —
              tasarımdan teslimata tek çatı altında.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="eyebrow-steel">Menü</h4>
            <div className="gold-rule mt-3" />
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted transition-colors hover:text-spark">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="eyebrow-steel">Hizmetler</h4>
            <div className="gold-rule mt-3" />
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/hizmetler#${s.slug}`} className="text-sm text-muted transition-colors hover:text-spark">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="eyebrow-steel">İletişim</h4>
            <div className="gold-rule mt-3" />
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li><a href={site.phoneHref} className="transition-colors hover:text-spark">{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="transition-colors hover:text-spark">{site.email}</a></li>
              <li className="leading-relaxed">{site.address}</li>
              <li className="pt-1">
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-spark transition-colors hover:text-sparkdim">
                  WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--edge)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-steel">
            © {year} {site.legalName}. Tüm hakları saklıdır.
          </p>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-steel">{site.city}</p>
        </div>
      </div>
    </footer>
  );
}
