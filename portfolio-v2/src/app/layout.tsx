import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { profile } from "../content/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} | Software Development & Data Analytics`,
  description: "Computer Science student portfolio featuring Python software, SQL and Power BI projects, and academic work.",
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    title: `${profile.name} | Portfolio`,
    description: "Explore software development and data analytics projects.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${profile.name} | Portfolio`,
    description: "Explore software development and data analytics projects.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
