import Reveal from "@/components/Reveal";

export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="border-b border-[var(--edge)] bg-panel">
      <div className="container-x pb-14 pt-32 sm:pb-20 sm:pt-40">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="display mt-4 text-[clamp(2.4rem,6.5vw,4.4rem)] text-chalk">{title}</h1>
        </Reveal>
        <Reveal delay={120}>
          <div className="gold-rule mt-6" />
        </Reveal>
        {subtitle && (
          <Reveal delay={150}>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{subtitle}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
