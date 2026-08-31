import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NirvanaComics — Baca Komik Online",
  description:
    "Baca manga, manhwa, dan manhua terpopuler secara gratis di NirvanaComics. Koleksi lengkap dan update terbaru setiap hari.",
  keywords: [
    "komik",
    "manga",
    "manhwa",
    "manhua",
    "baca komik",
    "NirvanaComics",
  ],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📖</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ backgroundColor: '#09090b', color: '#e4e4e7' }}
      >
        {children}
      </body>
    </html>
  );
}
