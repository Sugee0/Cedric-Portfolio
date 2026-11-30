import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { profile } from "../content/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL("https://cedric-portfolio-v2.vercel.app"),
  alternates: { canonical: "/" },
  title: `${profile.name} | Software & Web Development`,
  description: "Computer Science student focused on software and web development. Explore Python projects, collaborative coursework and my résumé.",
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    title: `${profile.name} | Portfolio`,
    description: "Explore my software projects, technical skills and academic work.",
    type: "website",
    url: "/",
    siteName: `${profile.name} | Portfolio`,
  },
  twitter: {
    card: "summary",
    title: `${profile.name} | Portfolio`,
    description: "Explore my software projects, technical skills and academic work.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
