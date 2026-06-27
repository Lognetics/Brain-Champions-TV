import type { MetadataRoute } from "next";

const routes = [
  "", "about", "the-show", "segments", "watch", "schools",
  "leaderboard", "newsroom", "sponsors", "register", "contact", "vote",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://brainchampionstv.org";
  return routes.map((r) => ({
    url: `${base}/${r}`,
    lastModified: new Date(),
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
