import type { Metadata } from "next";
import "./globals.css";
import "./arqo-sections.css";

export const metadata: Metadata = {
  title: "ARQO — Studios & Granny Flats",
  description: "More home. Less mortgage. ARQO designs and builds self-contained granny flats and studios across NSW and WA.",
  icons: { icon: "/brand/arqo-icon-tile.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
