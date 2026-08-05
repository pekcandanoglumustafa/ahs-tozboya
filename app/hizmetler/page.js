import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import RalStrip from "@/components/RalStrip";
import { services, waLink } from "@/lib/site";

export const metadata = {
  title: "Hizmetler",
  description:
    "Mobilya üretimi, metal imalat, lazer kesim dekoratif pano, elektrostatik toz boyama ve ahşap desen transferi. AHS Metal ile uçtan uca üretim ve kaplama.",
};

export default function Hizmetler() {
  return (
    <>
      <PageHero
        eyebrow="Hizmetler"
        title="Üretim & kaplama çözümleri"
        subtitle="Mobilya üretiminden metal imalata, elektrostatik toz boyamadan ahşap desen transferine kadar ihtiyacınız olan tüm süreci tek çatı altında sunuyoruz."
      />

      <section className="container-x py-20 sm:py-28">
        <div className="space-y-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <article
                id={s.slug}
                className="grid scroll-mt-24 overflow-hidden border border-[var(--edge)] bg-panel lg:grid-cols-2"
              >
                {/* Image — alternate side on desktop */}
                <div className={`relative aspect-[16/10] bg-panel lg:aspect-auto lg:min-h-[380px] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {/* Text */}
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <span className="font-mono text-sm text-gold-grad">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-chalk sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{s.body}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-chalk">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-none" style={{ background: "var(--gold-grad)" }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Color capability */}
      <section className="border-y border-[var(--edge)] bg-panel">
        <div className="container-x py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal><p className="eyebrow">Renk Kartelası</p></Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-4 text-[clamp(1.8rem,4.5vw,2.8rem)]">Tüm RAL renklerinde</h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                Mat, saten, parlak ve dokulu bitiş seçenekleriyle istediğiniz renkte kaplama.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="mt-10 overflow-hidden border border-[var(--edge)]">
              <RalStrip withLabels />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-20 text-center">
        <Reveal>
          <h2 className="display mx-auto max-w-2xl text-[clamp(1.8rem,5vw,3rem)]">
            Parçanız için <span className="text-gold-grad">fiyat alın</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">WhatsApp'tan Yaz</a>
            <Link href="/iletisim" className="btn-ghost">İletişim</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
