import Link from "next/link";

export const metadata = { title: "Sayfa bulunamadı" };

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-spark">404</p>
      <h1 className="display mt-4 text-[clamp(2.2rem,7vw,4rem)]">Sayfa bulunamadı</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        Aradığınız sayfa taşınmış veya kaldırılmış olabilir.
      </p>
      <Link href="/" className="btn-primary mt-8">Ana Sayfaya Dön</Link>
    </section>
  );
}
