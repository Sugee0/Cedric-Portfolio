import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { profile } from "../content/portfolio";

const description =
  "I’m Cedric Dela Cruz, a Computer Science student at City College of Angeles. I built a Python library catalog and cleaned sales data for a team project in Power BI.";

export const metadata: Metadata = {
  metadataBase: new URL("https://cedric-portfolio-v2.vercel.app"),
  alternates: { canonical: "/" },
  title: `${profile.name} | Software Development & Data Analytics`,
  description,
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    title: `${profile.name} | Portfolio`,
    description,
    type: "website",
    url: "/",
    siteName: `${profile.name} | Portfolio`,
  },
  twitter: {
    card: "summary",
    title: `${profile.name} | Portfolio`,
    description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light" } catch {}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
