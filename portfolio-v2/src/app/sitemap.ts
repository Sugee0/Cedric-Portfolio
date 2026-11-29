import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://cedric-portfolio-v2.vercel.app/" }];
}
