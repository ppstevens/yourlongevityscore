import type { ReactNode } from "react";
import Link from "next/link";

export default function InfoPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 px-6 py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-gray-700">
        <h1 className="mb-8 text-4xl font-bold tracking-tighter text-gray-900 md:text-5xl">{title}</h1>
        <div className="space-y-4 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-gray-900 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          {children}
        </div>
        <p className="mt-12">
          <Link href="/" className="inline-block rounded-2xl border border-gray-300 px-8 py-3 text-gray-700 transition hover:bg-white">
            ← Longevity Score Calculator
          </Link>
        </p>
      </div>
    </div>
  );
}
