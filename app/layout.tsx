import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import SeoSchema from "./components/SeoSchema";
import FaqSchema from "./components/FaqSchema";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fztberat.com"),

  title: {
    default: "Fizyoterapist Berat Karaca | Rize Sporcu ve Ortopedik Rehabilitasyon",
    template: "%s | Fizyoterapist Berat Karaca",
  },

  description:
    "Rize'de güncel bilimsel yaklaşımlar ve kişiye özel tedavi protokolleriyle uzman fizyoterapist. Spor yaralanmaları, ortopedik rehabilitasyon ve manuel terapi.",

  keywords: [
    "Fizyoterapist Rize",
    "Rize Fizyoterapi",
    "Berat Karaca",
    "Fizyoterapist Berat Karaca",
    "Rize Sporcu Rehabilitasyonu",
    "Ortopedik Rehabilitasyon Rize",
    "Manuel Terapi Rize",
    "Rize Menisküs Tedavisi",
    "Ön Çapraz Bağ Rize",
    "Bel Fıtığı Rize",
    "Boyun Ağrısı Rize",
    "Spor Fizyoterapisti",
    "Fzt Berat",
  ],

  authors: [
    {
      name: "Fizyoterapist Berat Karaca",
      url: "https://www.fztberat.com",
    },
  ],

  creator: "Berat Karaca",
  publisher: "Fizyoterapist Berat Karaca",
  applicationName: "Fizyoterapist Berat Karaca",
  category: "Health",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Fizyoterapist Berat Karaca | Rize Fizyoterapist",
    description:
      "Rize'de sporcu rehabilitasyonu, manuel terapi ve ortopedik rehabilitasyon hizmetleri.",
    url: "https://www.fztberat.com",
    siteName: "Fizyoterapist Berat Karaca",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fizyoterapist Berat Karaca",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Fizyoterapist Berat Karaca",
    description: "Rize'de profesyonel fizyoterapi hizmetleri.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${inter.className} bg-brand-navy antialiased`}>
        <SeoSchema />
        <FaqSchema />
        {children}
      </body>
    </html>
  );
}