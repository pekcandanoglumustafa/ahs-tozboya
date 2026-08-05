import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site, waLink } from "@/lib/site";

export const metadata = {
  title: "Hakkımızda",
  description:
    "AHS Metal — mobilya üretimi, metal imalat, elektrostatik toz boyama ve ahşap desen transferi. Deneyimli kadro, teknik altyapı ve titiz kalite kontrol.",
};

export default function Hakkimizda() {
  return (
    <>
      <PageHero
        eyebrow="Hakkımızda"
        title={site.name}
        subtitle="Mobilya üretiminden metal imalata, elektrostatik toz boyamadan ahşap desen transferine — üretimin her aşamasını tek çatı altında yürütüyoruz. Kalite, süreklilik ve müşteri memnuniyetini esas alıyoruz."
      />

      {/* Intro + image */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-panel">
              <Image
                src="/img/boya-kabini.webp"
                alt="Elektrostatik toz boya kabini"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow-steel">Firma Profili</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-4 text-[clamp(1.8rem,4.5vw,2.8rem)]">
                Üretim ve kaplama, tek elden
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  AHS Metal olarak mobilya üretimi, kaynaklı çelik imalat, lazer kesim dekoratif
                  panolar, elektrostatik toz boyama ve ahşap desen transferini kendi atölye ve
                  tesisimizde birleştiriyoruz. Bir ürünü tasarımından üretimine, boyasından
                  teslimatına kadar tek elden takip ederiz.
                </p>
                <p>
                  Sahip olduğumuz teknik altyapı, deneyimli kadro ve titiz kalite kontrol
                  süreçlerimiz sayesinde her projede yüksek standartları garanti ediyoruz. En zorlu
                  ortam koşullarına dahi direnç gösteren, korozyona dayanıklı ve uzun ömürlü çözümler
                  sunuyoruz.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-[var(--edge)] bg-panel">
        <div className="container-x py-20 sm:py-28">
          <Reveal>
            <p className="eyebrow">Değerlerimiz</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-4 max-w-2xl text-[clamp(1.8rem,4.5vw,2.8rem)]">
              İşimizi neye göre yapıyoruz
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden border border-[var(--edge)] bg-[var(--edge)] sm:grid-cols-3">
            {[
              { t: "Kaliteli & Dayanıklı", d: "Korozyona, darbeye ve hava koşullarına dirençli, uzun ömürlü kaplama." },
              { t: "Çevreci & Güvenli", d: "Çözücü içermeyen, geri kazanımlı ve çevre dostu toz boya uygulaması." },
              { t: "Hızlı & Ekonomik", d: "Verimli süreçlerle rekabetçi fiyat ve zamanında teslimat." },
            ].map((v, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="h-full bg-white p-8">
                  <span className="font-mono text-2xl font-medium text-gold-grad">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-tight text-chalk">{v.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-x py-20 sm:py-24">
        <div className="grid grid-cols-2 gap-px overflow-hidden border border-[var(--edge)] bg-[var(--edge)] md:grid-cols-4">
          {site.stats.map((s, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="bg-white px-6 py-10 text-center">
                <div className="font-display text-4xl font-extrabold text-gold-grad">{s.value}</div>
                <div className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--edge)] bg-panel">
        <div className="container-x py-20 text-center">
          <Reveal>
            <h2 className="display mx-auto max-w-2xl text-[clamp(1.8rem,5vw,3rem)]">
              Birlikte çalışalım
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">Teklif Al</a>
              <Link href="/iletisim" className="btn-ghost">İletişime Geç</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
