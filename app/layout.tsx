import type { Metadata } from "next";
import { Inter, Barlow_Semi_Condensed } from "next/font/google";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "AAA Building and Civil Engineers | Civil Engineering Contractors in Rochester, Kent",
    template: "%s | AAA Building and Civil Engineers",
  },
  description:
    "Family-run civil engineering and groundworks contractors in Rochester, Kent. Groundworks, drainage, roadworks and reinforced concrete delivered safely for main contractors, developers and local authorities. 25+ years' experience.",
  keywords: [
    "civil engineering contractors Rochester",
    "groundworks Kent",
    "drainage contractors Rochester",
    "subcontract civil engineering Kent",
    "groundworks contractor Medway",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title:
      "AAA Building and Civil Engineers | Civil Engineering Contractors in Rochester, Kent",
    description:
      "Family-run civil engineering and groundworks contractors in Rochester, Kent. Groundworks, drainage, roadworks and reinforced concrete delivered safely. 25+ years' experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AAA Building and Civil Engineers | Rochester, Kent",
    description:
      "Civil engineering and groundworks contractors in Rochester, Kent. Family-run, 25+ years, safe delivery.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${barlow.variable}`}>
      <body className="min-h-screen bg-white font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
