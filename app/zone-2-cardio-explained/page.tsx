import Link from "next/link";
import ArticleScreen from "@/components/ArticleScreen";
import { articleMetadata } from "@/lib/articles";

const slug = "zone-2-cardio-explained";

export const metadata = articleMetadata(slug);

export default function Zone2CardioArticlePage() {
  return (
    <ArticleScreen
      slug={slug}
      cta={
        <aside className="mb-10 rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm md:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">Free calculator</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">Find your zone 2 heart rate</h2>
          <p className="mt-3 leading-relaxed text-gray-600">
            Enter your age, plus resting heart rate or a known max if you have them. The calculator shows a MAF-style 180-minus-age reference, 60–70% of max heart rate, and Karvonen when resting heart rate is available.
          </p>
          <p className="mt-6">
            <Link
              href="/zone-2-heart-rate-calculator"
              className="inline-block rounded-2xl bg-green-600 px-8 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Open the Zone 2 Heart Rate Calculator
            </Link>
          </p>
        </aside>
      }
    />
  );
}
