import Link from "next/link";

const linkClass = "font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950";

export const ZONE2_FAQS = [
  {
    question: "What is a zone 2 heart rate?",
    answer:
      "Zone 2 is steady aerobic work you can hold for a long time. Heart rate is up, breathing is deeper than at rest, and you can still speak in full sentences. This calculator estimates a starting range in beats per minute. It does not measure lactate or diagnose fitness.",
  },
  {
    question: "Why do the methods give different numbers?",
    answer:
      "Percent of max heart rate ignores resting heart rate. Karvonen starts from resting heart rate and uses heart-rate reserve, so the range is often higher. The MAF-style 180 minus age figure is a single reference number. The gap is expected. Use the talk test when the formulas disagree.",
  },
  {
    question: "Should I use 220 minus age for max heart rate?",
    answer:
      "This calculator uses Tanaka, 208 minus 0.7 times age, unless you enter a measured max. Tanaka and colleagues found that 220 minus age tends to underestimate max heart rate in older adults. Both formulas are averages. A measured max is better when you have one.",
  },
  {
    question: "What if I take a beta blocker or another heart-rate medicine?",
    answer:
      "Heart-rate formulas and watch zones will not mean the same thing. Skip the math and use breathing, perceived effort, and your clinician's advice.",
  },
  {
    question: "Do I need a chest strap?",
    answer:
      "A watch is useful for trends. Optical wrist sensors can lag on hills or read poorly in the cold. A chest strap is usually steadier. Recheck any device against the talk test before you treat a zone alert as exact.",
  },
] as const;

export function Zone2Intro() {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-2xl font-semibold text-gray-900">Estimate a conversational aerobic range</h2>
      <p className="mb-4 leading-relaxed text-gray-700">
        This free zone 2 heart rate calculator turns your age into a starting heart-rate range for steady aerobic work. Zone 2 is cardio you can repeat week after week: real effort, still under control, and usually conversational. Many adults over 50 use it to protect VO2 max and collect weekly moderate minutes.
      </p>
      <p className="leading-relaxed text-gray-700">
        Enter age, and add resting heart rate or a known max heart rate if you have them. The tool compares three views so you can see how the common formulas differ, then use the talk test as the tiebreaker.
      </p>
    </section>
  );
}

export function Zone2Details() {
  return (
    <div className="mt-12 text-gray-700">
      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">How the zone 2 heart rate calculator works</h2>
        <p className="mb-4 leading-relaxed">
          Maximum heart rate is your measured value when you enter one. Otherwise the calculator uses Tanaka: 208 minus 0.7 times age. That 2001 paper found that 220 minus age tends to underestimate max heart rate in older adults. Both formulas are averages, and people of the same age can differ by 10 beats per minute or more.
        </p>
        <p className="mb-4 rounded-2xl bg-white px-5 py-4 text-center font-semibold text-gray-900">
          Zone 2 ≈ 60–70% of max heart rate
        </p>
        <p className="mb-4 leading-relaxed">
          The percent-of-max method multiplies max heart rate by 0.60 and 0.70. If you enter a resting heart rate, the calculator also uses Karvonen: resting heart rate plus 60–70% of heart-rate reserve, where reserve is max minus resting heart rate. When resting heart rate is present, Karvonen is the primary range because it accounts for your pulse at rest. Without resting heart rate, 60–70% of max is primary.
        </p>
        <p className="mb-4 rounded-2xl bg-white px-5 py-4 text-center font-semibold text-gray-900">
          Karvonen target = resting HR + intensity × (max HR − resting HR)
        </p>
        <p className="leading-relaxed">
          The MAF-style figure, 180 minus age, is shown for reference. Many coaches treat that number as a rough aerobic ceiling. It is not the same as 60–70% of max, and it can sit above or below the other ranges. Treat every output as a map for the next session, not a lab result.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Use the talk test with the numbers</h2>
        <p className="mb-4 leading-relaxed">
          Warm up for a few minutes, settle into a steady pace, and speak a full sentence out loud. If you can talk but would rather not sing, you are near zone 2. If you can only gasp a few words, slow down. If you could sing, pick up the pace a little. The talk test adjusts for heat, hills, poor sleep, and fitness. A formula cannot.
        </p>
        <p className="leading-relaxed">
          For a fuller walkthrough of zone 2 after 50, including weekly minutes and common mistakes, read{" "}
          <Link href="/zone-2-cardio-explained" className={linkClass}>
            Zone 2 Cardio Explained
          </Link>
          . If you want a fitness snapshot that does not depend on watch zones, use the{" "}
          <Link href="/vo2-estimator" className={linkClass}>
            VO2 max estimator
          </Link>
          .
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Limits of a formula</h2>
        <p className="mb-4 leading-relaxed">
          A calculated zone 2 heart rate can miss because max-heart-rate equations are averages, wrist sensors drift, and medicines such as beta blockers lower heart rate. Heat, illness, and a hard previous day also move the number. Use the range to start a session, then let speech and effort decide the pace.
        </p>
        <p className="leading-relaxed">
          Recheck after a few talk-test sessions before you lock a watch zone. Compare the same device over weeks.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Frequently Asked Questions</h2>
        {ZONE2_FAQS.map((item) => (
          <div key={item.question}>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.question}</h3>
            <p className="mb-4 leading-relaxed">{item.answer}</p>
          </div>
        ))}
      </section>

      <aside className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-950">
        This tool is for educational purposes only and is not a medical test or diagnosis. The zone 2 heart rate is an estimate, not medical advice. Talk to your healthcare provider before starting or changing exercise.
      </aside>
    </div>
  );
}
