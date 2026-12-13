import Link from "next/link";

const linkClass = "font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950";

export function Vo2Intro() {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-2xl font-semibold text-gray-900">Find Your VO2 Max in 12 Minutes</h2>
      <p className="mb-4 leading-relaxed text-gray-700">
        VO2 max is the most oxygen your body can take in and use during all-out effort. It&apos;s measured in milliliters of oxygen per kilogram of body weight per minute (mL/kg/min) and shows how well your heart, lungs, and muscles work together.
      </p>
      <p className="mb-4 leading-relaxed text-gray-700">
        It matters for longevity because it predicts lifespan better than almost anything else a doctor can measure. In one of the largest studies on the subject, Mandsager and colleagues (JAMA Network Open, 2018) followed more than 120,000 adults who did treadmill testing at the Cleveland Clinic. Higher fitness was linked to lower death rates at every level, and they found no upper limit where the benefit stopped. Low fitness was linked to as much risk as smoking or diabetes.
      </p>
      <p className="leading-relaxed text-gray-700">You don&apos;t need a lab to get a useful number. Enter the distance you covered in 12 minutes below.</p>
    </section>
  );
}

export function Vo2Details() {
  return (
    <div className="mt-12 text-gray-700">
      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">How the Estimate Works</h2>
        <p className="mb-4 leading-relaxed">
          This calculator uses the Cooper 12-minute test, created by Dr. Kenneth Cooper in 1968. You cover as much distance as you can in 12 minutes by running, walking, or both. Cooper&apos;s equation turns that distance into an estimate:
        </p>
        <p className="mb-4 rounded-2xl bg-white px-5 py-4 text-center font-semibold text-gray-900">
          VO2 max ≈ (distance in meters − 504.9) ÷ 44.73
        </p>
        <p className="mb-4 leading-relaxed">
          For example, 2,000 meters (about 1.24 miles) works out to roughly 33 mL/kg/min. If you enter miles, the tool converts them to meters for you.
        </p>
        <p className="mb-2 font-semibold text-gray-900">To get a fair result:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Use a flat, measured route. A 400-meter track is ideal, and a treadmill set to 1% incline is a reasonable substitute.</li>
          <li>Warm up first with 5–10 minutes of easy walking.</li>
          <li>Pace yourself evenly. Starting too fast is the most common reason scores come out low.</li>
          <li>Walking breaks are fine. Just keep moving until the 12 minutes are up.</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">How to Read Your Result by Age and Sex</h2>
        <p className="mb-4 leading-relaxed">Compare your number with people of your own age and sex, not with a 25-year-old marathoner.</p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong className="text-gray-900">Age:</strong> VO2 max naturally falls with age, and the drop is steeper in people who don&apos;t train. The same score that looks average at 35 can be well above average at 65.
          </li>
          <li>
            <strong className="text-gray-900">Sex:</strong> Women&apos;s typical values run lower than men&apos;s at every age. That&apos;s mostly because of differences in body composition and hemoglobin, not effort. A woman and a man with the same score are not at the same fitness rank.
          </li>
          <li>
            <strong className="text-gray-900">Direction over time:</strong> Your trend tells you more than any single number. If your score holds steady or rises as you get older, you&apos;re beating the typical aging curve.
          </li>
        </ul>
        <p className="leading-relaxed">
          Reference tables from the Cooper Institute and the American College of Sports Medicine rank results by age and sex. Research shows the biggest health payoff comes from moving out of the lowest fitness group.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Limits of a Field Test</h2>
        <p className="mb-4 leading-relaxed">
          A lab test with a metabolic cart measures the oxygen you breathe in and out directly. A 12-minute test only estimates it. Your result can be off because of:
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong className="text-gray-900">Pacing and motivation.</strong> It only works if you give a true maximal effort.
          </li>
          <li>
            <strong className="text-gray-900">Running economy.</strong> Experienced runners tend to score higher than equally fit people who mostly cycle or swim.
          </li>
          <li>
            <strong className="text-gray-900">Joint pain or health limits</strong> that stop you from pushing hard.
          </li>
        </ul>
        <p className="leading-relaxed">Use the test to track your own progress, not to make medical decisions. Retest every 8–12 weeks on the same route in similar weather.</p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Next Steps</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Learn why fitness predicts healthy aging in{" "}
            <Link href="/vo2-max-longevity" className={linkClass}>
              VO2 Max and Longevity
            </Link>
            .
          </li>
          <li>
            Get a weekly training plan in{" "}
            <Link href="/improve-vo2-max-after-50" className={linkClass}>
              How to Improve VO2 Max After 50
            </Link>
            .
          </li>
          <li>
            Enter your estimate into the{" "}
            <Link href="/" className={linkClass}>
              Longevity Score Calculator
            </Link>{" "}
            to see how it affects your biological age.
          </li>
          <li>
            Pair cardio with muscle-building habits from{" "}
            <Link href="/protein-muscle-longevity-after-50" className={linkClass}>
              Protein, Muscle, and Longevity After 50
            </Link>
            .
          </li>
          <li>
            Read how morning heart-rate numbers fit the same picture in{" "}
            <Link href="/resting-heart-rate-hrv-after-50" className={linkClass}>
              Resting Heart Rate and HRV After 50
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Frequently Asked Questions</h2>
        <h3 className="mb-2 text-xl font-semibold text-gray-900">Is the 12-minute test safe if I&apos;m over 50?</h3>
        <p className="mb-4 leading-relaxed">
          It&apos;s a maximal effort, so if you have heart disease, high blood pressure, chest pain with exertion, or you&apos;ve been inactive, check with your doctor first. Stop right away if you feel dizzy, short of breath beyond normal effort, or have chest discomfort.
        </p>
        <h3 className="mb-2 text-xl font-semibold text-gray-900">Can I walk the whole test?</h3>
        <p className="mb-4 leading-relaxed">
          Yes. The equation works on distance, however you cover it. Brisk walkers often see their scores climb quickly as their fitness improves.
        </p>
        <h3 className="mb-2 text-xl font-semibold text-gray-900">How does this compare with my smartwatch estimate?</h3>
        <p className="mb-4 leading-relaxed">
          Watches estimate VO2 max from heart rate and pace and can be off by several points. A careful field test is a useful cross-check.
        </p>
        <h3 className="mb-2 text-xl font-semibold text-gray-900">How fast can I improve my score?</h3>
        <p className="leading-relaxed">
          Many people who start training see measurable gains within 8–12 weeks, with the biggest jumps in those starting from a low base.
        </p>
      </section>

      <aside className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-950">
        This tool is for educational purposes only and is not a medical test or diagnosis. Talk to your healthcare provider before starting vigorous exercise.
      </aside>
    </div>
  );
}
