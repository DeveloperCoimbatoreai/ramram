import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F1EA",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ramram.demo5.site"),
  alternates: {
    canonical: "https://ramram.demo5.site/",
  },
  title: {
    default:
      "RAM & RAM INTERIOR AND DESIGNER | Modular Kitchen, Wardrobes & Pooja Units in Guduvanchery, Chennai",
    template: "%s | RAM & RAM INTERIOR AND DESIGNER",
  },
  description:
    "RAM & RAM INTERIOR AND DESIGNER brings 20 years of experience in modular kitchens, custom wardrobes, pooja rooms, loft coverings, and turnkey interiors in Guduvanchery, Chennai.",
  keywords: [
    "Ram and Ram Interior and Designer",
    "Interior Designer in Guduvanchery",
    "Modular Kitchen Guduvanchery Chennai",
    "Wardrobes and Study Units Chennai",
    "Pooja Room Interior Design Chennai",
    "WPC Kitchen Chennai",
    "WPC Door Chennai",
    "Loft Covering Guduvanchery",
    "False Ceiling Design Chennai",
    "Anti-Termite Wood Interiors Chennai",
  ],
  icons: {
    icon: [{ url: "/images/ram-icon.png", type: "image/png" }],
    shortcut: "/images/ram-icon.png",
    apple: "/images/ram-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ramram.demo5.site",
    siteName: "RAM & RAM INTERIOR AND DESIGNER",
    title: "RAM & RAM INTERIOR AND DESIGNER | Spaces That Inspire. Designs That Belong.",
    description:
      "20 years of experience crafting bespoke modular kitchens, wardrobes, pooja units, and residential interiors in Guduvanchery, Chennai.",
    images: [
      {
        url: "/images/projects/wardrobe-8.jpg",
        width: 1200,
        height: 900,
        alt: "RAM & RAM INTERIOR AND DESIGNER — Custom Interiors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAM & RAM INTERIOR AND DESIGNER | 20 Years of Interior Excellence",
    description:
      "Transforming everyday spaces into timeless expressions of architecture, comfort, and individuality.",
    images: ["/images/projects/wardrobe-8.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InteriorDesignBusiness",
    name: SITE_CONFIG.name,
    telephone: SITE_CONFIG.phoneHref.replace("tel:", ""),
    email: SITE_CONFIG.email,
    image: "/images/projects/wardrobe-8.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No.111, Green Park Avenue, Kayarambed, Guduvanchery",
      addressLocality: "Chennai",
      addressRegion: "TN",
      postalCode: "603202",
      addressCountry: "IN",
    },
    areaServed: "Chennai",
    description:
      "Modular Kitchen, Wardrobes, Pooja Units, and Interior Design studio with 20 years of experience.",
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-ivory text-charcoal antialiased selection:bg-bronze selection:text-ivory">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
