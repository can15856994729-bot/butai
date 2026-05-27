import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Bebas_Neue } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import "./globals.css";

/* ── Fonts ── */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

/* ── Site Metadata ── */
export const metadata: Metadata = {
  title: {
    default: "Butai — Wear the Story",
    template: "%s | Butai",
  },
  description:
    "Butai is a bold fashion brand for those who wear their story. Shop tops, bottoms, dresses, and accessories.",
  keywords: ["Butai", "fashion", "clothing", "streetwear", "women", "accessories"],
  authors: [{ name: "Butai" }],
  creator: "Butai",
  metadataBase: new URL("https://butai.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://butai.com",
    siteName: "Butai",
    title: "Butai — Wear the Story",
    description:
      "Bold fashion for those who wear their story. Shop new arrivals, tops, bottoms, dresses & accessories.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Butai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Butai — Wear the Story",
    description: "Bold fashion for those who wear their story.",
    images: ["/og-image.jpg"],
  },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebasNeue.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        {/* ── Global nav ── */}
        <AnnouncementBar />
        <Header />

        {/* ── Cart drawer (renders portal-like, always mounted) ── */}
        <CartDrawer />

        {/* ── Page content ── */}
        <main className="flex-1">{children}</main>

        {/* ── Footer ── */}
        <Footer />
      </body>
    </html>
  );
}
