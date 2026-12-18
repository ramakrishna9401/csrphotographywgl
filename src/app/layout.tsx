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

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "CSR Photography",
  "description": "Professional photography services in Warangal for weddings, birthdays, saree ceremonies, and all types of events.",
  "telephone": "+91-7386699224",
  "email": "csrphotographywgl@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Warangal",
    "addressRegion": "Telangana",
    "addressCountry": "IN"
  },
  "url": "https://csr-photography.vercel.app",
  "priceRange": "₹₹",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "20:00"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Photography Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Wedding Photography"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Birthday Photography"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Saree Ceremony Photography"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Event Photography"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Pre/Post Wedding Shoots"
        }
      }
    ]
  },
  "areaServed": {
    "@type": "City",
    "name": "Warangal"
  }
};

export const metadata: Metadata = {
  title: "CSR Photography Warangal | Professional Event Photography",
  description: "Professional photography services in Warangal for weddings, birthdays, saree ceremonies, and all types of events. Contact: 7386699224",
  keywords: "photography, Warangal, wedding photography, birthday photography, saree ceremony, event photography, CSR Photography",
  openGraph: {
    title: "CSR Photography Warangal | Professional Event Photography",
    description: "Professional photography services in Warangal for weddings, birthdays, saree ceremonies, and all types of events.",
    type: "website",
    locale: "en_IN",
    siteName: "CSR Photography",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSR Photography Warangal",
    description: "Professional photography services in Warangal for weddings, birthdays, saree ceremonies, and all types of events.",
  },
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
  other: {
    "application/ld+json": JSON.stringify(structuredData),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="i2eFMRaxCTKGnJ9XWqAESaYH-qzWqMwIqwkiRHpcaZA"
        />
        <meta
          name="google-site-verification"
          content="1QoZo-xHmD1FBXxar2Bkv5p25PAwemNRzZ2FGs-_86I"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}