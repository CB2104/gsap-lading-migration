import type { Metadata } from "next";
import { DM_Serif_Text, Mona_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mona",
});

const dmSerif = DM_Serif_Text({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-serif",
});

const modernNegra = localFont({
  src: "../../public/fonts/Modern Negra Demo.ttf",
  display: "swap",
  variable: "--font-modern-negra",
});

export const metadata: Metadata = {
  title: "Velvet Pour | GSAP Cocktail Landing Page",
  description:
    "A cinematic cocktail landing page built with Next.js, React, Tailwind CSS and GSAP, focused on scroll-based animation and visual storytelling.",
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} ${dmSerif.variable} ${modernNegra.variable}`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
