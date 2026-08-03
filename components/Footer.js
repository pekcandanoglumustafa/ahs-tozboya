import Link from "next/link";
import { site, nav, services, waLink } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--edge)] bg-panel">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-spark font-display font-extrabold text-white">
                {site.shortName.slice(0, 1)}
              </span>
              <span className="font-display text-lg font-extrabold uppercase tracking-tight">
                {site.shortName}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Kaynaklı metal imalat, dekoratif panolar ve elektrostatik toz boya — tasarımdan
              teslimata, tek çatı altında.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="eyebrow-steel">Menü</h4>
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
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href="/hizmetler" className="text-sm text-muted transition-colors hover:text-spark">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="eyebrow-steel">İletişim</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-spark">{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-spark">{site.email}</a>
              </li>
              <li className="leading-relaxed">{site.address}</li>
              <li className="pt-1">
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="text-spark transition-colors hover:text-[#ff6f3d]">
                  WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--edge)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-steel">
            © {year} {site.legalName}. Tüm hakları saklıdır.
          </p>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-steel">
            {site.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
