import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'About Your Longevity Score' },
  description: 'Learn how the free Longevity Score and biological age calculator works, who publishes it, and how the educational guides are edited.',
  alternates: {
    canonical: 'https://www.yourlongevityscore.com/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
          About Your Longevity Score
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Your Longevity Score is a free educational tool that estimates a simple longevity score and biological age based on lifestyle and fitness inputs that research commonly links to healthier aging.
        </p>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <h2>What This Site Is For</h2>
          <p>
            The goal is to help people understand how sleep, exercise, nutrition quality, cardiovascular fitness (VO2 max), and resting heart rate can influence how well the body is aging relative to chronological age. The calculator is designed as a starting point for learning, not as a medical test.
          </p>

          <h2>How the Calculator Works</h2>
          <p>
            Users enter a few basic details: age, typical sleep hours, weekly exercise days, nutrition style, estimated VO2 max, and resting heart rate. The tool applies a transparent scoring approach based on generally accepted ranges for these factors. The result shows a Longevity Score, an estimated biological age, and practical suggestions for exercise, meals, and evidence-based supplements.
          </p>
          <p>
            These outputs are estimates only. They are not a diagnosis, not a clinical biological age test (such as an epigenetic clock), and not a replacement for bloodwork, a physical exam, or advice from a doctor.
          </p>

          <h2>Educational Content</h2>
          <p>
            In addition to the calculator, the site includes guides on improving VO2 max, sleep habits that support a lower biological age, protein and muscle maintenance, and the science behind common longevity supplements. These articles exist to give context beyond the score itself.
          </p>

          <h2>Affiliate Products</h2>
          <p>
            Some pages may contain affiliate links to products related to recovery, nutrition, or longevity. If you purchase through those links, the site may earn a commission at no extra cost to you. Product mentions are chosen for relevance to the topics covered; they are not medical recommendations.
          </p>

          <h2>How the Guides Are Edited</h2>
          <p>
            Longer articles name the studies and guidelines they rely on and are written in plain language for adults over 50. They are edited by Your Longevity Score. They are not a medical review and they do not replace advice from your own clinician. The VO2 estimator uses the Cooper 12-minute equation, which is written out on that page. The longevity score is a lifestyle estimate, not an epigenetic clock.
          </p>

          <h2>Important Medical Disclaimer</h2>
          <p>
            Everything on this site is for educational and informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider before making changes to exercise, diet, or supplements, especially if you have a medical condition.
          </p>

          <h2>Policies and Contact</h2>
          <p>
            Read the <Link href="/privacy" className="text-emerald-800 underline">privacy policy</Link>, the <Link href="/terms" className="text-emerald-800 underline">terms of use</Link>, and the <Link href="/contact" className="text-emerald-800 underline">contact page</Link>. The full library is on the <Link href="/articles" className="text-emerald-800 underline">guides index</Link>.
          </p>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-block bg-green-600 text-white px-10 py-4 rounded-2xl font-semibold hover:bg-green-700 transition"
          >
            ← Back to Longevity Score Calculator
          </Link>
        </div>
      </div>
    </div>
  );
}