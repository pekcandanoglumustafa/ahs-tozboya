import { site } from "@/lib/site";

export default function sitemap() {
  const base = site.url.replace(/\/$/, "");
  const routes = ["", "/hakkimizda", "/hizmetler", "/galeri", "/iletisim"];
  const now = new Date();
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
