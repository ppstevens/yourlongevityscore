import Link from "next/link";
import type { GuideLink } from "@/lib/site";

export default function RelatedGuides({ links }: { links: GuideLink[] }) {
  if (links.length === 0) return null;

  return (
    <nav aria-label="Related guides" className="mt-12 border-t border-gray-200 pt-8">
      <h2 className="mb-4 text-2xl font-semibold text-gray-900">Keep reading</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block h-full rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-emerald-300"
            >
              <span className="font-semibold text-gray-900">{link.title}</span>
              {link.description ? <span className="mt-1 block text-sm leading-relaxed text-gray-600">{link.description}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
