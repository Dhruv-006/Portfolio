import type { Metadata } from "next";
import { Noto_Serif_Devanagari, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/layout/LenisProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { InteractiveBackground } from "@/components/ui/InteractiveBackground";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dhruvtapaniya.com"), // [DOMAIN TO CONFIRM]
  title: "Dhruv Tapaniya — Mobile & AI Developer",
  description:
    "Portfolio of Dhruv Tapaniya, a Computer Engineering student building mobile applications and AI-powered products.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dhruv Tapaniya — Mobile & AI Developer",
    description:
      "Portfolio of Dhruv Tapaniya, a Computer Engineering student building mobile applications and AI-powered products.",
    url: "https://dhruvtapaniya.com", // [DOMAIN TO CONFIRM]
    siteName: "Dhruv Tapaniya",
    images: [
      {
        url: "/og-image.jpg", // [OG IMAGE REQUIRED]
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhruv Tapaniya — Mobile & AI Developer",
    description:
      "Portfolio of Dhruv Tapaniya, a Computer Engineering student building mobile applications and AI-powered products.",
    images: ["/og-image.jpg"], // [OG IMAGE REQUIRED]
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dhruv Tapaniya",
    url: "https://dhruvtapaniya.com", // [DOMAIN TO CONFIRM]
    jobTitle: "Computer Engineering Student",
    knowsAbout: ["Flutter", "Firebase", "Python", "AI", "Mobile Development"],
  };

  return (
    <html
      lang="en"
      className={`${notoSerifDevanagari.variable} ${manrope.variable} ${playfairDisplay.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen">
        <InteractiveBackground />
        <LenisProvider>
          {children}
        </LenisProvider>
        <CustomCursor />
        <ScrollProgress />
      </body>
    </html>
  );
}
