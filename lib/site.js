// =============================================================
//  SITE AYARLARI — TÜM FİRMA BİLGİLERİ BURADA
//  Bilgiler değişince yalnızca bu dosyayı düzenle,
//  değişiklik otomatik olarak tüm sayfalara yansır.
// =============================================================

export const site = {
  // --- Firma kimliği ---
  name: "AHS Metal",
  shortName: "AHS",
  tagline: "Mobilya Üretim & Elektrostatik Toz Boyama",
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
    slug: "mobilya-uretim",
    title: "Mobilya Üretim",
    short: "Metal ve karma malzemeli, projeye özel mobilya üretimi.",
    body:
      "Ölçüye özel metal ve karma malzemeli mobilya üretimi yapıyoruz. Tasarım aşamasından kaynaklı imalata, yüzey kaplamasından montaja kadar tüm süreci kendi atölyemizde yürütür; mekânınıza ve kullanım ihtiyacınıza birebir uyan, dayanıklı ürünler teslim ederiz.",
    image: "/img/dekoratif-pano.webp",
    points: ["Projeye özel tasarım ve ölçü", "Metal & karma malzeme", "Üretimden montaja tek elden"],
  },
  {
    slug: "metal-imalat",
    title: "Metal İmalat & Lazer Kesim",
    short: "Kaynaklı çelik imalat ve lazer kesim dekoratif panolar.",
    body:
      "Kaynaklı çelik imalat, çelik konstrüksiyon ve lazer kesim tekniğiyle geometrik motifli dekoratif panolar üretiyoruz. İç mekân bölücülerinden cephe kaplamalarına, paravan ve süsleme elemanlarına kadar istediğiniz desende ve ölçüde özgün çözümler sunuyoruz.",
    image: "/img/ham-celik.webp",
    points: ["Kaynaklı çelik imalat", "Lazer kesim hassasiyeti", "Özgün geometrik desenler"],
  },
  {
    slug: "elektrostatik-toz-boyama",
    title: "Elektrostatik Toz Boyama",
    short: "Kendi tesisimizde, metal yüzeylere dayanıklı ve kusursuz kaplama.",
    body:
      "Ürettiğimiz veya bize gelen metal parçaları kendi elektrostatik toz boyama tesisimizde kaplıyoruz. Topraklanmış yüzeye elektrostatik yüklü toz boya püskürtülür ve fırında kürlenerek kalıcı olarak yapışır; korozyona, darbeye ve hava koşullarına dayanıklı bir yüzey elde edilir.",
    image: "/img/boya-kabini.webp",
    points: ["Korozyona yüksek direnç", "Homojen, pürüzsüz yüzey", "Çevre dostu, sıfır çözücü"],
  },
  {
    slug: "ahsap-desen-transfer",
    title: "Ahşap Desen Transfer",
    short: "Metal yüzeye gerçekçi ahşap görünümü kazandıran süblimasyon.",
    body:
      "Süblimasyon (ahşap desen transfer) yöntemiyle alüminyum ve metal yüzeylere gerçekçi ahşap ve mermer desenleri uyguluyoruz. Ahşabın sıcak görünümünü metalin dayanıklılığıyla birleştiren, dış mekâna uygun ve bakım gerektirmeyen bir çözüm sunar.",
    image: "/img/boyali-beyaz.webp",
    points: ["Gerçekçi ahşap & mermer doku", "Dış mekâna dayanıklı", "Bakım gerektirmez"],
  },
  {
    slug: "firin-statik-boya",
    title: "Fırın & Statik Toz Boya",
    short: "Yüksek sıcaklıkta kürleme ile maksimum yüzey mukavemeti.",
    body:
      "Kürleme fırınlarımızda boyanan parçalar, reçineler eriyip metalle birleşene kadar uygun sıcaklık ve sürede işlenir. Mat, saten, parlak ve dokulu bitiş seçenekleriyle tüm RAL renklerinde; çizilmeye ve soyulmaya karşı üstün dayanımlı, uzun ömürlü kaplama sağlıyoruz.",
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
