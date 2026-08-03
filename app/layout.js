import { Archivo, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsappButton from "@/components/WhatsappButton";
import { site } from "@/lib/site";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.tagline} | ${site.city}`,
    template: `%s · ${site.name}`,
  },
  description:
    "AHS Metal — kaynaklı metal imalat, lazer kesim dekoratif panolar ve elektrostatik toz boya. Tasarımdan teslimata, korozyona dayanıklı ve uzun ömürlü metal çözümleri.",
  keywords: [
    "metal imalat",
    "dekoratif pano",
    "lazer kesim",
    "elektrostatik toz boya",
    "statik toz boya",
    "fırın boya",
    "çelik konstrüksiyon",
    site.city,
  ],
  openGraph: {
    title: `${site.name} · ${site.tagline}`,
    description:
      "Kaynaklı metal imalat, dekoratif panolar ve elektrostatik toz boya — tek çatı altında.",
    type: "website",
    locale: "tr_TR",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${archivo.variable} ${manrope.variable} ${mono.variable}`}>
      <body className="min-h-screen antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsappButton />
      </body>
    </html>
  );
}
