import Link from 'next/link';
import type { Metadata } from 'next';
import RelatedGuides from '@/components/RelatedGuides';

export const metadata: Metadata = {
  title: "Best Sleep Habits to Lower Biological Age | Practical Guide",
  description: "Learn the best sleep habits to support a lower biological age. Practical tips for sleep duration, consistency, evening routines, and recovery after 50.",
  alternates: {
    canonical: "https://www.yourlongevityscore.com/best-sleep-habits-biological-age",
  },
};

export default function BestSleepHabitsPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-gray-900 mb-6">
          Best Sleep Habits to Lower Biological Age
        </h1>

        <p className="text-xl text-gray-600 mb-12 leading-relaxed">
          Sleep is one of the highest-leverage habits for healthier aging. Poor or irregular sleep can
          raise inflammation, impair recovery, disrupt hormones, and make it harder to improve fitness
          and body composition. Strong sleep habits help support a lower biological age over time.
        </p>

        {/* Why sleep matters */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">Why Sleep Affects Biological Age</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            During sleep, your body handles critical recovery processes: tissue repair, memory
            consolidation, hormone regulation, and metabolic cleanup. When sleep is short or fragmented,
            those processes are compromised.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Over time, consistently poor sleep is linked with higher risk of cardiovascular issues,
            weaker metabolic health, reduced cognitive performance, and faster functional decline.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The goal is not perfection every night. The goal is a reliable pattern that supports recovery
            most days of the week.
          </p>
        </section>

        {/* Core habits */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">Core Sleep Habits That Matter Most</h2>

          <h3 className="text-xl font-semibold mb-3">1. Protect Sleep Duration</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Most adults do best with about 7–9 hours of sleep. After 50, many people need to be more
            intentional about protecting this window because recovery demands can rise while sleep
            becomes more fragile.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Set a realistic bedtime based on your wake time</li>
            <li>Treat the sleep window like an important appointment</li>
            <li>Watch for chronic under-sleeping on weeknights</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">2. Keep a Consistent Schedule</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Your circadian rhythm responds strongly to regular timing. Going to bed and waking up at
            roughly the same time, including weekends, can improve sleep quality and daytime energy.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Choose a wake time you can maintain most days</li>
            <li>Avoid large swings between weekday and weekend schedules</li>
            <li>Get morning light to reinforce your body clock</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">3. Build an Evening Wind-Down</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            The hour before bed sets up the night. A simple wind-down routine helps your nervous system
            shift out of high alert.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Dim lights in the evening</li>
            <li>Reduce screens 60–90 minutes before bed when possible</li>
            <li>Use calm activities such as reading, light stretching, or breathing</li>
            <li>Keep the bedroom cool, dark, and quiet</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">4. Be Careful with Alcohol and Late Meals</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Alcohol may make you feel sleepy, but it often worsens sleep quality and recovery. Large late
            meals can also interfere with rest.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Reduce or eliminate alcohol, especially near bedtime</li>
            <li>Finish larger meals earlier in the evening when possible</li>
            <li>Notice how sleep and morning energy change on alcohol-free days</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">5. Support Daytime Habits That Improve Nighttime Sleep</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Better nights often start with better days.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Get natural light in the morning</li>
            <li>Move your body regularly, including Zone 2 and strength training</li>
            <li>Manage caffeine timing (earlier in the day is usually better)</li>
            <li>Keep stress-reduction practices simple and consistent</li>
          </ul>
        </section>

        {/* Tracking */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">How to Track Sleep Progress</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Useful signals include:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>More consistent sleep and wake times</li>
            <li>Feeling more restored in the morning</li>
            <li>Lower daytime fatigue</li>
            <li>Better training recovery</li>
            <li>Improved resting heart rate or HRV trends</li>
          </ul>
          <p className="text-gray-600 leading-relaxed">
            Wearables can help, but how you feel and function still matters. Recheck your Longevity Score
            every 4–8 weeks as sleep habits improve.
          </p>
        </section>

        {/* Practical routine */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">A Simple Nightly Routine</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>Set a consistent target bedtime</li>
            <li>Dim lights and reduce stimulation</li>
            <li>Avoid alcohol and heavy late meals</li>
            <li>Do a short wind-down activity</li>
            <li>Keep the room cool and dark</li>
            <li>Wake up at a stable time and get morning light</li>
          </ul>
          <p className="text-gray-600 leading-relaxed">
            Start with one or two changes if needed. Sustainable routines beat complicated sleep systems.
          </p>
        </section>

        {/* Safety */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-4">When to Get Extra Help</h2>
          <p className="text-gray-600 leading-relaxed">
            If you have loud snoring, gasping during sleep, persistent insomnia, or excessive daytime
            sleepiness, talk with a healthcare professional. Sleep apnea and other clinical issues are
            common and treatable, and they can significantly affect recovery and long-term health.
          </p>
        </section>

        {/* CTAs */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <Link
            href="/"
            className="block bg-white border border-green-100 rounded-3xl p-8 hover:border-green-300 transition text-center"
          >
            <div className="text-3xl mb-3">🧬</div>
            <h3 className="text-xl font-semibold mb-2">Calculate Longevity Score</h3>
            <p className="text-gray-600 text-sm">See how sleep fits into your overall biological age.</p>
          </Link>
          <a
            href="/improve-biological-age"
            className="block bg-white border border-green-100 rounded-3xl p-8 hover:border-green-300 transition text-center"
          >
            <div className="text-3xl mb-3">📘</div>
            <h3 className="text-xl font-semibold mb-2">Improve Biological Age</h3>
            <p className="text-gray-600 text-sm">Build a broader daily framework around sleep, training, and recovery.</p>
          </a>
        </div>

        <RelatedGuides
          links={[
            { href: "/resting-heart-rate-hrv-after-50", title: "Resting Heart Rate and HRV", description: "Poor sleep often shows up as a higher morning heart rate." },
            { href: "/improve-biological-age", title: "How to Improve Biological Age", description: "Sleep plus the other daily levers." },
            { href: "/balance-fall-prevention-after-50", title: "Balance and Fall Prevention", description: "Why a tired brain is slower to catch a trip." },
          ]}
        />

        <div className="text-center">
          <Link
            href="/"
            className="inline-block border border-gray-300 text-gray-700 px-8 py-3 rounded-2xl hover:bg-gray-50 transition"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}