import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site, waLink } from "@/lib/site";

export const metadata = {
  title: "İletişim",
  description:
    "Elektrostatik toz boya hizmetlerimiz için bize ulaşın. Telefon, WhatsApp, e-posta ve adres bilgilerimiz.",
};

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L20 13l1 4v3a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1" /></svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" /><path d="m3 6 9 7 9-7" /></svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);

export default function Iletisim() {
  const cards = [
    { icon: <PhoneIcon />, label: "Telefon", value: site.phone, href: site.phoneHref },
    { icon: <MailIcon />, label: "E-posta", value: site.email, href: `mailto:${site.email}` },
    { icon: <PinIcon />, label: "Adres", value: site.address, href: site.mapLink },
    { icon: <ClockIcon />, label: "Çalışma Saatleri", value: site.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="Bize ulaşın"
        subtitle="Parça ölçüleriniz ve renk tercihinizle bize yazın; en kısa sürede fiyat ve teslim süresi verelim."
      />

      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left: info cards */}
          <div>
            <Reveal><p className="eyebrow-steel">İletişim Bilgileri</p></Reveal>
            <div className="mt-6 grid gap-px overflow-hidden border border-[var(--edge)] bg-[var(--edge)] sm:grid-cols-2">
              {cards.map((c, i) => {
                const inner = (
                  <div className="h-full bg-white p-6">
                    <span className="flex h-10 w-10 items-center justify-center bg-panel text-spark">{c.icon}</span>
                    <div className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">{c.label}</div>
                    <div className="mt-1 text-sm text-chalk">{c.value}</div>
                  </div>
                );
                return (
                  <Reveal key={i} delay={i * 60}>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block transition-colors hover:bg-panel">
                        {inner}
                      </a>
                    ) : inner}
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={120}>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full sm:w-auto">
                WhatsApp'tan Yaz
              </a>
            </Reveal>

            {/* Map */}
            {site.mapEmbed ? (
              <Reveal delay={160}>
                <div className="mt-8 aspect-[16/10] overflow-hidden border border-[var(--edge)] grayscale">
                  <iframe
                    src={site.mapEmbed}
                    title="Harita"
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Reveal>
            ) : (
              <Reveal delay={160}>
                <div className="mt-8 flex aspect-[16/10] items-center justify-center border border-dashed border-[var(--edge-strong)] bg-panel">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-steel">
                    Harita · konum eklenecek
                  </span>
                </div>
              </Reveal>
            )}
          </div>

          {/* Right: form */}
          <div>
            <Reveal><p className="eyebrow-steel">Teklif Formu</p></Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-4 text-[clamp(1.6rem,4vw,2.4rem)]">Hızlı teklif alın</h2>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
