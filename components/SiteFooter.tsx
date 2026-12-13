import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/site";

const SITE_LINKS = [
  { href: "/about", label: "About" },
  { href: "/articles", label: "Guides" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-md">
            <p className="font-semibold text-gray-900">Your Longevity Score</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Educational tools and guides for adults who want practical ways to measure fitness, strength, sleep, and the habits linked to a longer healthspan. This is not medical advice or a clinical test.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SITE_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-gray-600 underline-offset-2 hover:text-emerald-800 hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
          {SOCIAL_LINKS.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 hover:underline">
              {link.label}
            </a>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-gray-500">
          © 2026 Your Longevity Score. The calculator, VO2 estimator, and articles are for education. Talk with a qualified clinician before changing exercise, diet, or medication.
        </p>
      </div>
    </footer>
  );
}
