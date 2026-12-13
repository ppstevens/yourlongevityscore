import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { CONTACT_EMAIL, SITE_URL, SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Your Longevity Score about corrections, privacy requests, partnerships, and the free guides.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <InfoPage title="Contact">
      <p>
        Your Longevity Score publishes the calculator, the Cooper VO2 estimator, and the guides on this site. Use this page for corrections, privacy requests, and partnership notes.
      </p>
      {CONTACT_EMAIL ? (
        <p>
          Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-emerald-800 underline underline-offset-2">
            {CONTACT_EMAIL}
          </a>
          . Include the page address so we can find what you mean.
        </p>
      ) : (
        <p>
          Message Your Longevity Score on the official profiles below and include the page address, especially for a correction to a guide or a tool.
        </p>
      )}
      <ul>
        {SOCIAL_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="font-medium text-emerald-800 underline underline-offset-2" target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <h2>What to send</h2>
      <p>Corrections to a study summary, a broken calculator result, a privacy request, or a question about an affiliate link are all useful. The site cannot interpret personal lab results or give medical advice. For that, talk with your own clinician.</p>
      <p>
        Policies live on the{" "}
        <Link href="/privacy" className="font-medium text-emerald-800 underline underline-offset-2">
          privacy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="font-medium text-emerald-800 underline underline-offset-2">
          terms
        </Link>{" "}
        pages. Background on the project is on{" "}
        <Link href="/about" className="font-medium text-emerald-800 underline underline-offset-2">
          About
        </Link>
        .
      </p>
    </InfoPage>
  );
}
