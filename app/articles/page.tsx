import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
import { EXISTING_GUIDES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Longevity Guides for Adults Over 50",
  description:
    "Long-form guides on strength, balance, zone 2 cardio, resting heart rate, blood markers, VO2 max, sleep, protein, and supplements from Your Longevity Score.",
  alternates: {
    canonical: "https://www.yourlongevityscore.com/articles",
  },
};

function GuideList({
  items,
}: {
  items: { href: string; title: string; description: string }[];
}) {
  return (
    <ul className="grid gap-4">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="block rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-emerald-300"
          >
            <h2 className="text-xl font-semibold text-gray-900">{item.title}</h2>
            <p className="mt-2 leading-relaxed text-gray-600">{item.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ArticlesIndexPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 px-6 py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold tracking-tighter text-gray-900 md:text-5xl">Guides</h1>
        <p className="mb-10 text-lg leading-relaxed text-gray-600">
          Practical, sourced reading for adults over 50. Start with a long guide, then use the{" "}
          <Link href="/" className="font-medium text-emerald-800 underline underline-offset-2">
            Longevity Score Calculator
          </Link>{" "}
          or the{" "}
          <Link href="/vo2-estimator" className="font-medium text-emerald-800 underline underline-offset-2">
            VO2 max estimator
          </Link>{" "}
          to put a number on where you are.
        </p>

        <h2 className="mb-4 text-2xl font-semibold text-gray-900">In depth</h2>
        <GuideList
          items={ARTICLES.map((article) => ({
            href: `/${article.slug}`,
            title: article.title,
            description: article.description,
          }))}
        />

        <h2 className="mt-12 mb-4 text-2xl font-semibold text-gray-900">More on fitness, food, and recovery</h2>
        <GuideList items={EXISTING_GUIDES} />
      </div>
    </div>
  );
}
