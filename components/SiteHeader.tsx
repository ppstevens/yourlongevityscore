import Link from "next/link";

const LINKS = [
  { href: "/", label: "Calculator" },
  { href: "/vo2-estimator", label: "VO2 Estimator" },
  { href: "/articles", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="font-semibold tracking-tight text-gray-900">
          Your Longevity Score
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-emerald-800 hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
