import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 px-6 py-20">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">Page not found</h1>
        <p className="mt-4 text-lg text-gray-600">That address is not part of Your Longevity Score.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="rounded-2xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700">
            Longevity Score Calculator
          </Link>
          <Link href="/articles" className="rounded-2xl border border-gray-300 px-6 py-3 font-semibold text-gray-800 hover:bg-white">
            Browse guides
          </Link>
        </div>
      </div>
    </div>
  );
}
