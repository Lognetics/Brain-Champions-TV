import type { Metadata, Viewport } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileTabBar from "@/components/MobileTabBar";
import { site } from "@/lib/site";

const sora = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://brainchampionstv.org"),
  title: {
    default: "Brain Champions TV — Africa's Premier Academic Quiz Show",
    template: "%s · Brain Champions TV",
  },
  description: site.description,
  keywords: [
    "Brain Champions", "academic quiz show", "Nigeria education", "secondary school competition",
    "spelling bee", "trivia", "STEM", "Africa education TV", "student competition",
  ],
  authors: [{ name: site.producer }],
  openGraph: {
    title: "Brain Champions TV — Africa's Premier Academic Quiz Show",
    description: site.description,
    url: "https://brainchampionstv.org",
    siteName: site.name,
    images: [{ url: site.logo, width: 512, height: 512, alt: site.name }],
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brain Champions TV",
    description: site.description,
    images: [site.logo],
  },
  manifest: "/manifest.webmanifest",
  icons: { icon: site.logo, apple: site.logo },
};

export const viewport: Viewport = {
  themeColor: "#14246b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TVSeries",
    name: site.name,
    description: site.description,
    genre: ["Education", "Game Show"],
    countryOfOrigin: "Nigeria",
    productionCompany: { "@type": "Organization", name: site.producer },
    url: "https://brainchampionstv.org",
  };
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="min-h-screen pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileTabBar />
      </body>
    </html>
  );
}
