import type { Metadata } from "next";
import Link from "next/link";
import Zone2Client from "./Zone2Client";
import { Zone2Details, Zone2Intro, ZONE2_FAQS } from "@/components/Zone2CalculatorGuide";
import { SITE_URL } from "@/lib/site";

const PAGE_PATH = "/zone-2-heart-rate-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = "Zone 2 Heart Rate Calculator";
const PAGE_DESCRIPTION =
  "Free zone 2 heart rate calculator. Estimate your aerobic range from age, optional resting heart rate, and optional max heart rate using MAF, percent of max, and Karvonen.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  authors: [{ name: "Your Longevity Score", url: `${SITE_URL}/about` }],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ZONE2_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Zone2HeartRateCalculatorPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 px-6 py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <p className="mb-3 text-center text-sm font-medium text-emerald-800">
          <Link href="/zone-2-cardio-explained" className="underline underline-offset-2">
            Zone 2 Cardio Explained
          </Link>
          <span aria-hidden="true"> · </span>
          <Link href="/vo2-estimator" className="underline underline-offset-2">
            VO2 Estimator
          </Link>
        </p>
        <h1 className="mb-8 text-center text-4xl font-bold tracking-tighter text-gray-900 md:text-5xl">
          Zone 2 Heart Rate Calculator
        </h1>
        <Zone2Intro />
        <Zone2Client />
        <Zone2Details />
        <p className="mt-10 text-center">
          <Link
            href="/"
            className="inline-block rounded-2xl bg-green-600 px-10 py-4 font-semibold text-white transition hover:bg-green-700"
          >
            ← Back to Longevity Score Calculator
          </Link>
        </p>
      </div>
    </div>
  );
}
