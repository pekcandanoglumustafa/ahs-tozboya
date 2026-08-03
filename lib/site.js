// =============================================================
//  SITE AYARLARI — TÜM FİRMA BİLGİLERİ BURADA
//  Bilgiler kesinleşince yalnızca bu dosyayı düzenle,
//  değişiklik otomatik olarak tüm sayfalara yansır.
// =============================================================

export const site = {
  // --- Firma kimliği ---
  name: "AHS Elektrostatik",          // TODO: firma tam adı
  shortName: "AHS",                    // logo / kısa ad
  tagline: "Elektrostatik Toz Boya",
  legalName: "AHS Elektrostatik Toz Boya", // TODO: ünvan (Ltd. Şti. vb.)

  // --- İletişim ---
  phone: "+90 (500) 000 00 00",        // TODO: telefon
  phoneHref: "tel:+905000000000",      // TODO: telefon (rakam)
  whatsapp: "905000000000",            // TODO: whatsapp (başında 90, boşluksuz)
  whatsappText: "Merhaba, toz boya hizmetiniz hakkında bilgi almak istiyorum.",
  email: "info@ahstozboya.com",        // TODO: e-posta
  address: "Adres bilgisi girilecek",  // TODO: açık adres
  city: "Konya",                        // TODO: şehir
  mapEmbed: "",                         // TODO: Google Maps embed src (iframe src)
  mapLink: "https://maps.google.com",  // TODO: haritada aç linki

  // --- Çalışma saatleri ---
  hours: "Pazartesi – Cumartesi · 08:00 – 18:00",

  // --- Alan adı (canlıya alınca) ---
  domain: "ahstozboya.com",            // TODO: gerçek alan adı
  url: "https://ahstozboya.com",       // TODO: gerçek alan adı (https ile)

  // --- Sosyal medya (boş bırakılan gösterilmez) ---
  social: {
    instagram: "",                     // örn: https://instagram.com/...
    facebook: "",
  },

  // --- Öne çıkan sayılar (istatistik şeridi) ---
  stats: [
    { value: "15+", label: "Yıllık Deneyim" },
    { value: "%99", label: "Müşteri Memnuniyeti" },
    { value: "RAL", label: "Tüm Renk Kodları" },
    { value: "8 m", label: "Maks. Parça Boyu" }, // TODO: gerçek kapasite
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
    slug: "elektrostatik-toz-boya",
    title: "Elektrostatik Toz Boya",
    short: "Metal yüzeylere elektrostatik yöntemle, dayanıklı ve kusursuz kaplama.",
    body:
      "Toz boya, elektrostatik güçle yüklenen tabancalarla topraklanmış metal yüzeye püskürtülür ve fırında kürlenerek yüzeye kalıcı olarak yapışır. Korozyona, darbeye ve hava koşullarına dayanıklı, çevre dostu ve ekonomik bir kaplama elde edilir.",
    image: "/img/boya-kabini.webp",
    points: ["Korozyona karşı yüksek direnç", "Homojen ve pürüzsüz yüzey", "Çevre dostu, sıfır çözücü"],
  },
  {
    slug: "statik-toz-boya",
    title: "Statik Toz Boya",
    short: "Endüstriyel parçalar için mat, saten veya parlak son kat uygulaması.",
    body:
      "Mimari profillerden endüstriyel parçalara kadar geniş bir yelpazede, istenen renk ve dokuda statik toz boya uygulaması yapıyoruz. Mat, saten, parlak ve dokulu seçeneklerle projenize uygun bitiş sunuyoruz.",
    image: "/img/boyali-antrasit.webp",
    points: ["Mat / saten / parlak seçenekler", "RAL renk kartelası", "Seri ve tekil üretim"],
  },
  {
    slug: "firin-boya",
    title: "Fırın Boya Uygulaması",
    short: "Yüksek sıcaklıkta kürleme ile maksimum yüzey mukavemeti.",
    body:
      "Kürleme fırınlarımızda boyanan parçalar, reçineler eriyip metalle birleşene kadar uygun sıcaklık ve sürede işlenir. Bu sayede yüzey ile boya adeta tek parça haline gelir; çizilmeye ve soyulmaya karşı üstün dayanım sağlanır.",
    image: "/img/boyali-beyaz.webp",
    points: ["Yüksek mekanik dayanım", "Uzun ömürlü kaplama", "Kontrollü kürleme"],
  },
  {
    slug: "ahsap-desen-transfer",
    title: "Ahşap Desen Transfer",
    short: "Metal yüzeye gerçekçi ahşap görünümü kazandıran süblimasyon.",
    body:
      "Süblimasyon (ahşap desen transfer) yöntemiyle alüminyum ve metal yüzeylere gerçekçi ahşap ve mermer desenleri uyguluyoruz. Ahşabın sıcak görünümünü, metalin dayanıklılığıyla birleştiren bakım gerektirmeyen bir çözüm.",
    image: "/img/dekoratif-pano.webp",
    points: ["Gerçekçi ahşap & mermer dokular", "Dış mekana dayanıklı", "Bakım gerektirmez"],
  },
];

// --- Galeri ---
export const gallery = [
  { src: "/img/boyali-antrasit.webp", alt: "Antrasit toz boya uygulanmış metal profiller", cat: "Toz Boya" },
  { src: "/img/boya-kabini.webp", alt: "Elektrostatik toz boya kabini, askıda boyanan parçalar", cat: "Uygulama" },
  { src: "/img/boyali-gri.webp", alt: "Gri toz boyalı profil rafı", cat: "Toz Boya" },
  { src: "/img/dekoratif-pano.webp", alt: "Lazer kesim geometrik dekoratif metal panolar", cat: "İmalat" },
  { src: "/img/boyali-beyaz.webp", alt: "Beyaz toz boyalı profiller kürleme sonrası", cat: "Toz Boya" },
  { src: "/img/ham-celik.webp", alt: "Ham çelik kaynaklı imalat, boya öncesi", cat: "İmalat" },
  { src: "/img/boyali-siyah.webp", alt: "Siyah toz boyalı metal profiller", cat: "Toz Boya" },
  { src: "/img/boyali-gri-2.webp", alt: "Toz boya sonrası gri profil rafı", cat: "Toz Boya" },
];
