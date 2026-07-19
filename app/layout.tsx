import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sreelakshmichits.com"),

  // Primary SEO
  title: "Sreelakshmi Chits | Trusted Savings & Investments in Kerala",
  description: "വിശ്വസ്തം, സുരക്ഷിതം, സുനിശ്ചിതം. Join Sreelakshmi Chits for reliable savings and community-based financial growth since 1993.",
  keywords: ["Sreelakshmi Chits", "Chit Fund Kerala", "Best Savings Plan Alappuzha", "Trusted Chits Mannar", "Financial Security"],
  authors: [{ name: "Sreelakshmi Chits" }],
  alternates: {
    canonical: "https://www.sreelakshmichits.com",
  },

  // Social Media Sharing
  openGraph: {
    title: "Sreelakshmi Chits | വിശ്വസ്തം, സുരക്ഷിതം, സുനിശ്ചിതം",
    description: "Secure your future with Kerala's most trusted chit fund partner.",
    url: "https://www.sreelakshmichits.com",
    siteName: "Sreelakshmi Chits",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Sreelakshmi Chits - Financial Security",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sreelakshmi Chits | Trusted Savings & Investments in Kerala",
    description: "Secure your future with Kerala's most trusted chit fund partner.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google-Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FinancialService",
              "name": "Sreelakshmi Chits And Finance",
              "image": "https://www.sreelakshmichits.com/logo.png",
              "@id": "https://www.sreelakshmichits.com",
              "url": "https://www.sreelakshmichits.com",
              "telephone": "+917994384335",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Building No 429, Ward No 16, Kayamkulam - Thiruvalla Hwy, Mannar",
                "addressLocality": "Alappuzha",
                "addressRegion": "KL",
                "postalCode": "689622",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 9.302729,
                "longitude": 76.5339576
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
                ],
                "opens": "09:30",
                "closes": "15:30"
              }
            })
          }}
        />
      </head>
      <body className={`${hankenGrotesk.className} antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}