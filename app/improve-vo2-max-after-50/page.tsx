import Link from 'next/link';
import type { Metadata } from 'next';
import RelatedGuides from '@/components/RelatedGuides';

export const metadata: Metadata = {
  title: "How to Improve VO2 Max After 50 | Practical Training Guide",
  description: "Learn how to improve VO2 Max after 50 with Zone 2 training, intervals, strength work, recovery, and simple progress tracking for better longevity and fitness.",
  alternates: {
    canonical: "https://www.yourlongevityscore.com/improve-vo2-max-after-50",
  },
};

export default function ImproveVO2MaxAfter50Page() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-gray-900 mb-6">
          How to Improve VO2 Max After 50
        </h1>

        <p className="text-xl text-gray-600 mb-12 leading-relaxed">
          VO2 Max is one of the strongest predictors of long-term health and longevity. The good news
          is that it remains trainable well after age 50. You do not need extreme workouts — you need
          a consistent mix of aerobic base training, some higher-intensity work, strength, and recovery.
        </p>

        {/* What is VO2 Max */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">What VO2 Max Measures</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            VO2 Max is the maximum amount of oxygen your body can use during hard exercise. It reflects
            how effectively your heart, lungs, blood vessels, and muscles work together.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Higher VO2 Max is associated with lower risk of cardiovascular disease, better metabolic
            health, greater resilience, and longer healthspan. After 50, VO2 Max tends to decline if
            left untrained — but regular training can slow, stop, or partially reverse that decline.
          </p>
        </section>

        {/* Why it matters after 50 */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">Why VO2 Max Matters More After 50</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            As we age, cardiovascular fitness, muscle mass, and recovery capacity can decrease without
            deliberate training. Improving VO2 Max helps support:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>Better endurance for daily life and recreation</li>
            <li>Improved heart and metabolic health</li>
            <li>Greater ability to recover from stress and illness</li>
            <li>Higher confidence and independence over time</li>
          </ul>
          <p className="text-gray-600 leading-relaxed">
            Even modest improvements are meaningful. You do not need an elite athlete number — you need
            a level that supports a strong, active life.
          </p>
        </section>

        {/* Training plan */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">The Most Effective Training Approach After 50</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            A practical weekly structure works better than random hard workouts.
          </p>

          <h3 className="text-xl font-semibold mb-3">1. Build a Zone 2 Base</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Zone 2 is steady aerobic work at a conversational pace. You should be able to speak in full
            sentences, but not sing comfortably. This type of training improves mitochondrial function,
            fat metabolism, and aerobic capacity with relatively low injury risk.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>2–4 sessions per week</li>
            <li>30–45 minutes per session (build up gradually)</li>
            <li>Brisk walking, cycling, swimming, rowing, or easy jogging</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">2. Add Limited Higher-Intensity Work</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Once you have a base, add one session of intervals or controlled harder efforts. This helps
            drive VO2 Max adaptations more efficiently.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>1 session per week is enough for most people</li>
            <li>Example: 4–6 intervals of 1–3 minutes hard, with equal or slightly longer recovery</li>
            <li>Keep form solid and stop if something feels wrong</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">3. Strength Train 2–3 Times Per Week</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Strength training supports muscle mass, movement quality, and metabolic health. It also helps
            you tolerate aerobic training better and stay resilient as you age.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Focus on major patterns: squat/hip hinge, push, pull, carry, core</li>
            <li>Use weights you can control with good form</li>
            <li>Progress gradually over weeks, not days</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">4. Protect Recovery</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            After 50, recovery is part of the training program. Poor sleep, excess alcohol, and chronic
            stress can blunt fitness gains and lower HRV.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Prioritize 7–9 hours of consistent sleep</li>
            <li>Take easy days seriously</li>
            <li>Reduce or eliminate alcohol, especially near hard training days</li>
            <li>Watch resting heart rate and how recovered you feel</li>
          </ul>
        </section>

        {/* Sample week */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">Sample Weekly Template</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li><strong>Monday:</strong> Zone 2 — 30–40 minutes</li>
            <li><strong>Tuesday:</strong> Strength training</li>
            <li><strong>Wednesday:</strong> Zone 2 — 30–45 minutes</li>
            <li><strong>Thursday:</strong> Strength training</li>
            <li><strong>Friday:</strong> Easy walk or rest</li>
            <li><strong>Saturday:</strong> Intervals or hills (short and controlled)</li>
            <li><strong>Sunday:</strong> Optional easy Zone 2 or full rest</li>
          </ul>
          <p className="text-gray-600 leading-relaxed">
            Adjust volume based on your current fitness, joints, and schedule. Consistency over 8–12 weeks
            matters more than any single hard session.
          </p>
        </section>

        {/* Tracking */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">How to Track Progress</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            You do not need a lab test every month. Useful progress markers include:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>Easier breathing at the same walking or cycling pace</li>
            <li>Lower resting heart rate over time</li>
            <li>Improved estimated VO2 Max from a reliable test or wearable trend</li>
            <li>Better recovery between sessions</li>
            <li>Higher Longevity Score when you retest</li>
          </ul>
          <p className="text-gray-600 leading-relaxed">
            Recheck every 4–8 weeks. Look for direction of travel, not perfection.
          </p>
        </section>

        {/* Safety */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">Safety Notes</h2>
          <p className="text-gray-600 leading-relaxed">
            If you have heart disease, uncontrolled blood pressure, joint issues, or have been inactive
            for a long time, check with your physician before starting a new exercise program. Start
            conservatively, progress gradually, and choose low-impact options when needed.
          </p>
        </section>

        {/* CTAs */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <a
            href="/vo2-estimator"
            className="block bg-white border border-green-100 rounded-3xl p-8 hover:border-green-300 transition text-center"
          >
            <div className="text-3xl mb-3">📈</div>
            <h3 className="text-xl font-semibold mb-2">Estimate Your VO2 Max</h3>
            <p className="text-gray-600 text-sm">Use the free Cooper 12-minute test.</p>
          </a>
          <Link
            href="/"
            className="block bg-white border border-green-100 rounded-3xl p-8 hover:border-green-300 transition text-center"
          >
            <div className="text-3xl mb-3">🧬</div>
            <h3 className="text-xl font-semibold mb-2">Calculate Longevity Score</h3>
            <p className="text-gray-600 text-sm">See how VO2 Max fits into your overall biological age.</p>
          </Link>
        </div>

        <RelatedGuides
          links={[
            { href: "/vo2-estimator", title: "VO2 Max Estimator", description: "Retest with the same 12-minute route every 8–12 weeks." },
            { href: "/strength-training-after-50-minimum-dose", title: "Strength Training After 50", description: "Two short sessions that cover the whole body." },
            { href: "/resting-heart-rate-hrv-after-50", title: "Resting Heart Rate and HRV", description: "Use morning numbers to judge recovery." },
            { href: "/vo2-max-longevity", title: "VO2 Max and Longevity", description: "Why the number matters more than a single workout." },
          ]}
        />

        <div className="text-center space-y-4">
          <a
            href="/vo2-max-longevity"
            className="inline-block bg-teal-600 text-white px-10 py-4 rounded-2xl font-semibold hover:bg-teal-700 transition"
          >
            Learn More About VO2 Max & Longevity
          </a>
          <div>
            <Link
              href="/"
              className="inline-block border border-gray-300 text-gray-700 px-8 py-3 rounded-2xl hover:bg-gray-50 transition"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}