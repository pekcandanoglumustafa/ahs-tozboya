import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import RalStrip from "@/components/RalStrip";
import { site, services, gallery, waLink } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesPreview />
      <Transformation />
      <Process />
      <ColorSection />
      <GalleryPreview />
      <CtaBand />
    </>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-x grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        {/* Text */}
        <div>
          <Reveal>
            <p className="eyebrow">{site.tagline}</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="display mt-5 text-[clamp(2.3rem,6.4vw,4.4rem)] text-chalk">
              Üretimden
              <br />
              <span className="text-gold-grad">kusursuz yüzeye.</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <div className="gold-rule mt-7" />
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Mobilya üretimi, metal imalat, elektrostatik toz boyama ve ahşap desen transferi.
              Tasarımdan teslimata kadar her aşama tek çatı altında.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Teklif Al
              </a>
              <Link href="/hizmetler" className="btn-ghost">
                Hizmetlerimiz
              </Link>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
              {["Tüm RAL Renkleri", "Ölçüye Özel Üretim", "Kendi Boya Tesisimiz"].map((t) => (
                <span key={t} className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-steel">
                  <span className="h-1.5 w-1.5" style={{ background: "var(--gold-grad)" }} />
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Image collage */}
        <Reveal delay={160}>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-panel">
              <Image
                src="/img/boyali-antrasit.webp"
                alt="Elektrostatik toz boya uygulanmış metal profiller"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden aspect-square w-40 overflow-hidden border-4 border-white bg-panel shadow-xl sm:block lg:w-48">
              <Image
                src="/img/dekoratif-pano.webp"
                alt="Lazer kesim dekoratif metal pano"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- STATS ---------------- */
function StatsBar() {
  return (
    <section className="border-y border-[var(--edge)] bg-panel">
      <div className="container-x grid grid-cols-2 divide-x divide-[var(--edge)] md:grid-cols-4">
        {site.stats.map((s, i) => (
          <div key={i} className={`px-4 py-8 sm:px-6 ${i >= 2 ? "border-t border-[var(--edge)] md:border-t-0" : ""}`}>
            <div className="font-display text-3xl font-extrabold text-gold-grad sm:text-4xl">{s.value}</div>
            <div className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
function ServicesPreview() {
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <Reveal>
            <p className="eyebrow">Hizmetler</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-4 text-[clamp(2rem,5vw,3.2rem)]">
              Üretimden kaplamaya
            </h2>
          </Reveal>
        </div>
        <Reveal delay={140}>
          <Link href="/hizmetler" className="btn-ghost self-start md:self-auto">
            Tümünü Gör
          </Link>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden border border-[var(--edge)] bg-[var(--edge)] sm:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 70}>
            <article className="group relative flex h-full flex-col justify-between bg-white p-7 transition-colors hover:bg-panel sm:p-9">
              <div>
                <span className="font-mono text-[0.7rem] text-steel">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-chalk">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{s.short}</p>
              </div>
              <div className="mt-8 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-spark opacity-0 transition-opacity group-hover:opacity-100">
                Detay →
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- TRANSFORMATION (signature) ---------------- */
function Transformation() {
  return (
    <section className="border-y border-[var(--edge)] bg-panel">
      <div className="container-x py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow">Süreç</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-4 text-[clamp(2rem,5vw,3.2rem)]">
              Ham metalden <span className="text-gold-grad">kusursuz yüzeye</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              Ürünü kendi atölyemizde imal eder, kendi tesisimizde kaplarız. Metal önce üretilir,
              yüzeyi hazırlanır, elektrostatik toz boya ile kaplanır ve fırında kürlenir. Sonuç:
              metalle bütünleşmiş, çizilmeye ve korozyona dayanıklı bir yüzey.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-14 grid gap-px overflow-hidden border border-[var(--edge)] bg-[var(--edge)] md:grid-cols-2">
            {/* Before */}
            <div className="relative aspect-[4/3] overflow-hidden bg-panel">
              <Image
                src="/img/ham-celik.webp"
                alt="Boya öncesi ham çelik imalat"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-white/10" />
              <span className="absolute left-5 top-5 bg-white/92 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                01 · Ham Çelik
              </span>
            </div>
            {/* After */}
            <div className="relative aspect-[4/3] overflow-hidden bg-panel">
              <Image
                src="/img/boyali-antrasit.webp"
                alt="Toz boya sonrası kaplanmış yüzey"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute left-5 top-5 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white" style={{ background: "var(--gold-grad)" }}>
                02 · Toz Boya
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- PROCESS / WHY ---------------- */
function Process() {
  const items = [
    { t: "Tasarım & İmalat", d: "Projeye özel ölçüde kaynaklı imalat ve lazer kesim ile üretim." },
    { t: "Yüzey Hazırlama", d: "Yağ, pas ve kirden arındırma; boyanın mükemmel yapışması için kimyasal ön işlem." },
    { t: "Elektrostatik Kaplama", d: "Topraklanmış parçaya elektrostatik yüklü toz boyanın homojen uygulanması." },
    { t: "Fırın & Kalite Kontrol", d: "Kontrollü kürlemenin ardından renk, kalınlık ve yüzey kontrolü; sevkiyata hazır teslim." },
  ];
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Neden Biz</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-4 text-[clamp(2rem,5vw,3.2rem)]">
              Her parçada aynı standart
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Teknik altyapımız, deneyimli kadromuz ve titiz kalite kontrol süreçlerimizle
              her projede yüksek standartları garanti ediyoruz. Kaliteli kaplama, güvence altındadır.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">Teklif Al</a>
              <Link href="/hakkimizda" className="btn-ghost">Hakkımızda</Link>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden border border-[var(--edge)] bg-[var(--edge)] sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="h-full bg-white p-7">
                <span className="font-mono text-2xl font-medium text-gold-grad">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-tight text-chalk">{it.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- COLOR / RAL ---------------- */
function ColorSection() {
  return (
    <section className="border-t border-[var(--edge)]">
      <div className="container-x py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow">Renk Seçenekleri</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-4 text-[clamp(2rem,5vw,3.2rem)]">
              İstediğiniz her renk
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              Tüm RAL renk kodlarında; mat, saten, parlak ve dokulu bitişlerle projenize uygun kaplama.
            </p>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <div className="mt-12 overflow-hidden border border-[var(--edge)]">
            <RalStrip withLabels />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- GALLERY PREVIEW ---------------- */
function GalleryPreview() {
  const items = gallery.slice(0, 6);
  return (
    <section className="border-t border-[var(--edge)] bg-panel">
      <div className="container-x py-24 sm:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow">Galeri</p></Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-4 text-[clamp(2rem,5vw,3.2rem)]">Üretimden kareler</h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <Link href="/galeri" className="btn-ghost self-start md:self-auto">Tüm Galeri</Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {items.map((g, i) => (
            <Reveal key={g.src} delay={i * 60}>
              <div className={`relative overflow-hidden bg-panel ${i === 0 ? "col-span-2 aspect-[16/10] md:col-span-1 md:aspect-square" : "aspect-square"}`}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 bg-white/92 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-chalk">
                  {g.cat}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-[var(--edge)] bg-panel">
      <Image src="/img/boya-kabini.webp" alt="" fill sizes="100vw" className="object-cover opacity-10" />
      <div className="absolute inset-0 bg-white/85" />
      <div className="container-x relative z-10 py-24 text-center sm:py-28">
        <Reveal>
          <h2 className="display mx-auto max-w-3xl text-[clamp(2rem,5.5vw,3.6rem)]">
            Projeniz için <span className="text-gold-grad">teklif alın</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            Parça ölçüleriniz ve renk tercihinizle bize ulaşın; en kısa sürede fiyat ve teslim süresi verelim.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">WhatsApp'tan Yaz</a>
            <a href={site.phoneHref} className="btn-ghost">{site.phone}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
