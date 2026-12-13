import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { ADSENSE_PUBLISHER_ID, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Longevity Score Calculator | Free Biological Age Test",
    template: "%s | Your Longevity Score",
  },
  description: "Calculate your biological age and longevity score for free. Get personalized recommendations based on sleep, exercise, nutrition, VO2 Max, and resting heart rate.",
  applicationName: "Your Longevity Score",
  authors: [{ name: "Your Longevity Score", url: `${SITE_URL}/about` }],
  creator: "Your Longevity Score",
  openGraph: {
    type: "website",
    siteName: "Your Longevity Score",
    locale: "en_US",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Your Longevity Score",
  url: SITE_URL,
  description:
    "Free longevity score calculator, Cooper VO2 max estimator, and practical guides for adults over 50.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense Script */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`}
          crossOrigin="anonymous"
        ></script>
        <script async src="https://tally.so/widgets/embed.js"></script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}