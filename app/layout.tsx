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
  title: "Dhruv Tapaniya — Aspiring AI/ML Engineer",
  description:
    "Portfolio of Dhruv Tapaniya, an Aspiring AI/ML Engineer and Computer Engineering student building intelligent solutions with Artificial Intelligence, Machine Learning & Python.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dhruv Tapaniya — Aspiring AI/ML Engineer",
    description:
      "Portfolio of Dhruv Tapaniya, an Aspiring AI/ML Engineer and Computer Engineering student building intelligent solutions with Artificial Intelligence, Machine Learning & Python.",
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
    title: "Dhruv Tapaniya — Aspiring AI/ML Engineer",
    description:
      "Portfolio of Dhruv Tapaniya, an Aspiring AI/ML Engineer and Computer Engineering student building intelligent solutions with Artificial Intelligence, Machine Learning & Python.",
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
    jobTitle: "Aspiring AI/ML Engineer",
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Python",
      "Natural Language Processing",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Data Analysis",
      "SQL",
      "Software Development",
      "Flutter",
    ],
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
