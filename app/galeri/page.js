import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata = {
  title: "Galeri",
  description:
    "Elektrostatik toz boya, fırın boya ve metal imalat üretimimizden görseller. Boyanmış profiller, uygulama ve dekoratif çalışmalar.",
};

export default function Galeri() {
  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Üretimden kareler"
        subtitle="Atölyemizden gerçek üretim görüntüleri; toz boya uygulamaları, kürleme sonrası profiller ve dekoratif imalat."
      />
      <section className="container-x py-16 sm:py-20">
        <GalleryGrid />
      </section>
    </>
  );
}
