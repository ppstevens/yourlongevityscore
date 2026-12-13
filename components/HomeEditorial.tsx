import Link from "next/link";

const NEW_GUIDES = [
  {
    href: "/strength-training-after-50-minimum-dose",
    title: "Strength Training After 50",
    text: "The least you can lift and still protect muscle, bone, and independence.",
  },
  {
    href: "/balance-fall-prevention-after-50",
    title: "Balance and Fall Prevention",
    text: "Three at-home tests and a 10-minute routine you can do beside the counter.",
  },
  {
    href: "/resting-heart-rate-hrv-after-50",
    title: "Resting Heart Rate and HRV",
    text: "How to read the two numbers your watch shows every morning.",
  },
  {
    href: "/blood-markers-longevity-after-50",
    title: "Blood Markers After 50",
    text: "ApoB, Lp(a), HbA1c, and what to ask for at a routine visit.",
  },
];

export function HomeWelcome() {
  return (
    <div className="mx-auto mb-16 max-w-4xl">
      <div className="rounded-3xl border bg-white p-8 shadow-sm md:p-10">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Welcome to Your Longevity Score</h2>
        <p className="mb-4 leading-relaxed text-gray-600">
          Your birthday tells you how long you&apos;ve been alive. It doesn&apos;t tell you how well you&apos;re aging. Two 60-year-olds can have very different hearts, muscles, and energy, and those differences shape how many good years each of them has ahead.
        </p>
        <p className="mb-6 leading-relaxed text-gray-600">
          Your Longevity Score is a free, practical resource for adults over 50 who want to measure what matters and make a real difference to their healthspan. Healthspan means the years you spend strong, independent, and doing what you enjoy. The site is built around the habits research most often ties to healthy aging: cardiovascular fitness, strength and muscle, sleep, nutrition, and recovery.
        </p>
        <h3 className="mb-3 text-xl font-semibold text-gray-900">Who This Site Is For</h3>
        <p className="mb-6 leading-relaxed text-gray-600">
          This site is for you if you&apos;re in your 50s, 60s, 70s, or beyond and want straight answers without hype. You might be starting from scratch after years away from exercise, or you might already train and want to know if it&apos;s working. Either way, the goal is the same: clear numbers, plain-English explanations, and steps you can take this week.
        </p>
        <h3 className="mb-3 text-xl font-semibold text-gray-900">How to Use It</h3>
        <ol className="mb-4 list-decimal space-y-3 pl-6 leading-relaxed text-gray-600">
          <li>
            <strong className="text-gray-900">Take the Longevity Score Calculator below.</strong> It takes about two minutes and gives you a score, an estimated biological age, and personal suggestions.
          </li>
          <li>
            <strong className="text-gray-900">Find your VO2 max.</strong> If you don&apos;t know it, use the free{" "}
            <Link href="/vo2-estimator" className="font-medium text-emerald-800 underline underline-offset-2">
              VO2 Max Estimator
            </Link>
            , a 12-minute field test you can do on a track or treadmill.
          </li>
          <li>
            <strong className="text-gray-900">Read the guide for your weakest area.</strong> Start with{" "}
            <Link href="/improve-vo2-max-after-50" className="font-medium text-emerald-800 underline underline-offset-2">
              improving VO2 max after 50
            </Link>
            ,{" "}
            <Link href="/best-sleep-habits-biological-age" className="font-medium text-emerald-800 underline underline-offset-2">
              better sleep habits
            </Link>
            , or{" "}
            <Link href="/protein-muscle-longevity-after-50" className="font-medium text-emerald-800 underline underline-offset-2">
              protein and muscle
            </Link>
            .
          </li>
          <li>
            <strong className="text-gray-900">Retest every 4–8 weeks.</strong> The trend matters more than any single score.
          </li>
        </ol>
        <p className="leading-relaxed text-gray-600">
          Everything here is educational. It doesn&apos;t replace your doctor, but it can help you have a better conversation with them.
        </p>
      </div>
    </div>
  );
}

export function HomeGuideGrid() {
  return (
    <div className="mx-auto mb-16 max-w-4xl">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-semibold text-gray-900">Guides for Adults Over 50</h2>
        <Link href="/articles" className="text-sm font-medium text-emerald-800 underline underline-offset-2">
          Browse all guides
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {NEW_GUIDES.map((guide) => (
          <Link
            key={guide.href}
            href={guide.href}
            className="rounded-3xl border bg-white p-6 shadow-sm transition hover:border-emerald-300"
          >
            <h3 className="text-lg font-semibold text-gray-900">{guide.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{guide.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
