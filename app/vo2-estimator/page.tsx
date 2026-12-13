import type { Metadata } from "next";
import Link from "next/link";
import VO2Client from "./VO2Client";
import { Vo2Details, Vo2Intro } from "@/components/Vo2Guide";

export const metadata: Metadata = {
  title: "Free VO2 Max Calculator: Cooper 12-Minute Test",
  description:
    "Estimate your VO2 max with the free Cooper 12-minute test. Learn what your number means for your age and sex, how accurate it is, and how to raise it after 50.",
  alternates: {
    canonical: "https://www.yourlongevityscore.com/vo2-estimator",
  },
};

export default function VO2EstimatorPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 px-6 py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-center text-sm font-medium text-emerald-800">
          <Link href="/articles" className="underline underline-offset-2">
            Guides
          </Link>
        </p>
        <h1 className="mb-8 text-center text-4xl font-bold tracking-tighter text-gray-900 md:text-5xl">
          Cooper 12-Minute Run Test
        </h1>
        <Vo2Intro />
        <VO2Client />
        <Vo2Details />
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
