import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { ADSENSE_PUBLISHER_ID, CONTACT_EMAIL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Your Longevity Score handles calculator inputs, ads, cookies, and the email form for the free PDF.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy">
      <p>This policy describes what Your Longevity Score ({SITE_URL}) collects when you use the site. It was last updated on December 13, 2026.</p>
      <h2>Who we are</h2>
      <p>
        Your Longevity Score is an independent educational website. It is not a medical practice, a laboratory, or an account-based health service. Questions about this policy can be sent through the{" "}
        <Link href="/contact" className="font-medium text-emerald-800 underline underline-offset-2">
          contact page
        </Link>
        {CONTACT_EMAIL ? (
          <>
            {" "}
            or by email at <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-emerald-800 underline underline-offset-2">{CONTACT_EMAIL}</a>.
          </>
        ) : (
          "."
        )}
      </p>
      <h2>Information you enter</h2>
      <p>
        The longevity calculator sends the numbers you type (age, sleep, exercise days, nutrition style, VO2 max, and resting heart rate) to our server so it can return a score. We do not require an account, and we do not store those entries in a user profile or add them to a mailing list. Hosting logs may keep the request, including the query string, for a limited time as part of normal server operations.
      </p>
      <p>
        The VO2 estimator runs the Cooper calculation in your browser. The distance you type is not sent to our server unless you later enter the result in the longevity calculator.
      </p>
      <p>
        The optional nutrition lookup sends a food name to our server, which requests matching public data from the USDA FoodData Central API. We use that response to show calories and macronutrients. We do not attach it to an identity.
      </p>
      <h2>Email and the free PDF</h2>
      <p>
        The free daily-routine PDF is delivered through a form hosted by Tally (tally.so). If you request the PDF, you submit your email to Tally, not into a database we operate on this site. Tally&apos;s own privacy policy applies to that form. We use the address only to send the PDF and related notes you asked for.
      </p>
      <h2>Advertising and cookies</h2>
      <p>
        We use Google AdSense (publisher {ADSENSE_PUBLISHER_ID}) to show ads. Google and its partners may use cookies and similar identifiers to serve and measure ads, including ads based on your visits to this and other sites. You can control personalized ads at{" "}
        <a href="https://adssettings.google.com" className="font-medium text-emerald-800 underline underline-offset-2" target="_blank" rel="noopener noreferrer">
          Google&apos;s ad settings
        </a>{" "}
        and read how Google uses data from sites that use its services in{" "}
        <a href="https://policies.google.com/technologies/partner-sites" className="font-medium text-emerald-800 underline underline-offset-2" target="_blank" rel="noopener noreferrer">
          Google&apos;s partner-sites policy
        </a>
        .
      </p>
      <p>We do not run a separate analytics product on this site, and we do not sell personal information.</p>
      <h2>Affiliate links</h2>
      <p>
        Some pages, including the supplement market, link to products. If you buy through an affiliate link, the site may earn a commission. Those merchants have their own privacy practices. The market page is not a medical recommendation.
      </p>
      <h2>Children</h2>
      <p>The site is written for adults. We do not knowingly collect personal information from children.</p>
      <h2>Changes</h2>
      <p>If this policy changes, the updated version will be posted on this page with a new date.</p>
    </InfoPage>
  );
}
