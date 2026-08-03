// =============================================================
//  SITE AYARLARI — TÜM FİRMA BİLGİLERİ BURADA
//  Bilgiler değişince yalnızca bu dosyayı düzenle,
//  değişiklik otomatik olarak tüm sayfalara yansır.
// =============================================================

export const site = {
  // --- Firma kimliği ---
  name: "AHS Metal",
  shortName: "AHS",
  tagline: "Metal İmalat & Toz Boya",
  legalName: "AHS Metal", // TODO: resmi ünvan (Ltd. Şti. vb.) eklenecekse güncelle

  // --- İletişim ---
  phone: "+90 (552) 582 97 51",
  phoneHref: "tel:+905525829751",
  whatsapp: "905525829751",
  whatsappText: "Merhaba, AHS Metal hizmetleri hakkında bilgi almak istiyorum.",
  email: "info@ahsmetal.com.tr", // TODO: gerçek e-posta ile doğrula
  address: "Güzelyalı, İstanbul", // TODO: açık adres (cadde/no) eklenecek
  city: "İstanbul",
  mapEmbed: "", // TODO: Google Maps embed src (iframe src)
  mapLink: "https://maps.google.com/?q=AHS+Metal+Güzelyalı+İstanbul",

  // --- Çalışma saatleri ---
  hours: "Pazartesi – Cumartesi · 08:00 – 18:00",

  // --- Alan adı ---
  domain: "ahsmetal.com.tr",
  url: "https://ahsmetal.com.tr",

  // --- Sosyal medya (boş bırakılan gösterilmez) ---
  social: {
    instagram: "",
    facebook: "",
  },

  // --- Öne çıkan sayılar (istatistik şeridi) ---
  stats: [
    { value: "15+", label: "Yıllık Deneyim" }, // TODO: gerçek yıl
    { value: "%99", label: "Müşteri Memnuniyeti" },
    { value: "RAL", label: "Tüm Renk Kodları" },
    { value: "Özel", label: "Ölçüye Özel Üretim" },
  ],
};

// --- WhatsApp link üretici ---
export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text || site.whatsappText)}`;

// --- Navigasyon menüsü ---
export const nav = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/galeri", label: "Galeri" },
  { href: "/iletisim", label: "İletişim" },
];

// --- Hizmetler ---
export const services = [
  {
    slug: "metal-imalat",
    title: "Metal İmalat",
    short: "Kaynaklı çelik imalat ve projeye özel ölçüde metal üretim.",
    body:
      "Çelik konstrüksiyon, kaynaklı imalat ve özel ölçü metal parça üretimini kendi atölyemizde gerçekleştiriyoruz. Tasarımdan kesime, kaynaktan montaja kadar tüm süreç tek elden yürütülür; ölçü ve dayanım standartlarınıza birebir uygun üretim yaparız.",
    image: "/img/ham-celik.webp",
    points: ["Kaynaklı çelik imalat", "Projeye özel ölçü", "Tasarımdan montaja tek elden"],
  },
  {
    slug: "dekoratif-pano",
    title: "Dekoratif Pano & Lazer Kesim",
    short: "Geometrik motifli, lazer kesim metal panolar; bölücü ve cephe uygulamaları.",
    body:
      "Lazer kesim tekniğiyle geometrik ve motifli dekoratif metal panolar üretiyoruz. İç mekan bölücülerinden cephe kaplamalarına, paravan ve süsleme elemanlarına kadar; istediğiniz desende, ölçüde ve renkte özgün çözümler sunuyoruz.",
    image: "/img/dekoratif-pano.webp",
    points: ["Lazer kesim hassasiyeti", "Özgün geometrik desenler", "İç mekan & cephe"],
  },
  {
    slug: "elektrostatik-toz-boya",
    title: "Elektrostatik Toz Boya",
    short: "Kendi tesisimizde, metal yüzeylere dayanıklı ve kusursuz kaplama.",
    body:
      "Ürettiğimiz veya bize gelen metal parçaları kendi elektrostatik toz boya tesisimizde kaplıyoruz. Topraklanmış yüzeye elektrostatik yüklü toz boya püskürtülür ve fırında kürlenerek kalıcı olarak yapışır; korozyona, darbeye ve hava koşullarına dayanıklı bir yüzey elde edilir.",
    image: "/img/boya-kabini.webp",
    points: ["Korozyona yüksek direnç", "Homojen, pürüzsüz yüzey", "Çevre dostu, sıfır çözücü"],
  },
  {
    slug: "firin-statik-boya",
    title: "Fırın & Statik Toz Boya",
    short: "Yüksek sıcaklıkta kürleme ile maksimum yüzey mukavemeti.",
    body:
      "Kürleme fırınlarımızda boyanan parçalar, reçineler eriyip metalle birleşene kadar uygun sıcaklık ve sürede işlenir. Mat, saten, parlak ve dokulu bitiş seçenekleriyle; tüm RAL renklerinde çizilmeye ve soyulmaya karşı üstün dayanımlı, uzun ömürlü kaplama sağlıyoruz.",
    image: "/img/boyali-antrasit.webp",
    points: ["Mat / saten / parlak", "Tüm RAL renkleri", "Yüksek mekanik dayanım"],
  },
];

// --- Galeri ---
export const gallery = [
  { src: "/img/boyali-antrasit.webp", alt: "Antrasit toz boya uygulanmış metal profiller", cat: "Toz Boya" },
  { src: "/img/dekoratif-pano.webp", alt: "Lazer kesim geometrik dekoratif metal panolar", cat: "Dekoratif" },
  { src: "/img/boya-kabini.webp", alt: "Elektrostatik toz boya kabini, askıda boyanan parçalar", cat: "Uygulama" },
  { src: "/img/ham-celik.webp", alt: "Ham çelik kaynaklı imalat, boya öncesi", cat: "İmalat" },
  { src: "/img/boyali-gri.webp", alt: "Gri toz boyalı profil rafı", cat: "Toz Boya" },
  { src: "/img/boyali-beyaz.webp", alt: "Beyaz toz boyalı profiller kürleme sonrası", cat: "Toz Boya" },
  { src: "/img/boyali-siyah.webp", alt: "Siyah toz boyalı metal profiller", cat: "Toz Boya" },
  { src: "/img/boyali-gri-2.webp", alt: "Toz boya sonrası gri profil rafı", cat: "Toz Boya" },
];
