import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV === "preview";
  return {
    rules: { userAgent: "*", ...(preview ? { disallow: "/" } : { allow: "/" }) },
    ...(preview ? {} : { sitemap: "https://cedric-portfolio-v2.vercel.app/sitemap.xml" }),
  };
}
