# AHS Elektrostatik Toz Boya — Web Sitesi

Next.js 14 (App Router) + Tailwind CSS ile geliştirilmiş, çok sayfalı kurumsal site.

## Sayfalar
- `/` — Ana Sayfa
- `/hakkimizda` — Hakkımızda
- `/hizmetler` — Hizmetler
- `/galeri` — Galeri (filtre + büyütme)
- `/iletisim` — İletişim (WhatsApp'a mesaj oluşturan form)

## Firma bilgilerini düzenleme
Tüm marka, telefon, e-posta, adres ve içerik bilgileri **tek dosyada**:

```
lib/site.js
```

İçindeki `TODO` yazan alanları doldurman yeterli — değişiklik otomatik olarak tüm sayfalara yansır. Doldurulacak alanlar: firma adı, telefon, WhatsApp, e-posta, adres, şehir, alan adı ve Google Maps embed adresi.

## Fotoğraflar
Görseller `public/img/` klasöründedir. Değiştirmek için aynı isimle yeni `.webp` yükleyebilir ya da `lib/site.js` içindeki yolları güncelleyebilirsin.

## Yerel geliştirme
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # üretim derlemesi
```

## Vercel'e yayınlama
1. [vercel.com](https://vercel.com) → **Add New Project** → bu GitHub deposunu seç.
2. Framework otomatik **Next.js** algılanır, ayar gerekmez → **Deploy**.
3. Sonraki her `git push` otomatik yeni sürüm yayınlar.
4. Alan adını Vercel → **Settings → Domains** üzerinden bağla.
