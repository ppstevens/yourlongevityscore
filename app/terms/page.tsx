import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the Your Longevity Score calculator, VO2 estimator, articles, and affiliate links.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <InfoPage title="Terms of Use">
      <p>These terms cover your use of Your Longevity Score ({SITE_URL}). By using the site, you agree to them. They were last updated on December 13, 2026.</p>
      <h2>Educational use only</h2>
      <p>
        The calculator, VO2 estimator, meal ideas, exercise plans, supplement notes, and articles are general education. They are not medical advice, a diagnosis, a prescription, or a clinical biological-age test. They are not a substitute for a clinician who knows your history. Do not start, stop, or change exercise, diet, or medication based only on this site. If you have chest pain, dizziness, a recent fall, or another urgent symptom, seek medical care.
      </p>
      <h2>Estimates, not measurements</h2>
      <p>
        The longevity score is a lifestyle estimate from the inputs you provide. The VO2 tool applies the Cooper 12-minute equation to the distance you enter. Blood-marker guides describe common tests so you can talk with your own doctor. None of these outputs are laboratory results.
      </p>
      <h2>Your responsibility</h2>
      <p>
        You are responsible for how you use the information, including exercise tests. Maximal efforts such as the 12-minute run are demanding. Stop if you feel unwell, and get medical clearance when you are unsure whether a hard effort is appropriate.
      </p>
      <h2>Ads and affiliate links</h2>
      <p>
        Pages may show Google ads and may link to products. An affiliate purchase can earn the site a commission at no extra cost to you. Product mentions are not endorsements of a medical treatment. See the{" "}
        <Link href="/privacy" className="font-medium text-emerald-800 underline underline-offset-2">
          privacy policy
        </Link>{" "}
        for how advertising cookies work.
      </p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the site, attempt to break it, scrape it in a way that degrades service, or present its estimates as your own clinical test.</p>
      <h2>Content</h2>
      <p>
        The site&apos;s original text, layout, and tools are owned by Your Longevity Score. Study names and public-health facts are cited for education. You may share links to pages. You may not copy the guides wholesale or republish the tools as your own.
      </p>
      <h2>No warranty</h2>
      <p>
        The site is provided as-is. Scores, estimates, and article summaries can be incomplete or out of date. To the extent the law allows, Your Longevity Score is not liable for decisions or injuries that result from using the site. Some places do not allow certain limitations, so parts of this sentence may not apply to you.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms go through the{" "}
        <Link href="/contact" className="font-medium text-emerald-800 underline underline-offset-2">
          contact page
        </Link>
        .
      </p>
    </InfoPage>
  );
}
