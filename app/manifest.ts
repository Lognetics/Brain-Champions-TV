import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brain Champions TV",
    short_name: "Brain Champions",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0c163f",
    theme_color: "#14246b",
    icons: [
      { src: site.logo, sizes: "512x512", type: "image/jpeg", purpose: "any" },
      { src: site.logo, sizes: "192x192", type: "image/jpeg", purpose: "any" },
    ],
  };
}
