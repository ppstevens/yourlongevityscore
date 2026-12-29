import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { SITE_URL, type GuideLink } from "@/lib/site";

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  published: string;
  file: string;
  related: GuideLink[];
};

export const ARTICLES: ArticleMeta[] = [
  {
    slug: "strength-training-after-50-minimum-dose",
    title: "Strength Training After 50: The Minimum Effective Dose",
    description:
      "How little strength training do you need after 50 to protect muscle, bone, and independence? A simple two-day plan, the key exercises, and how to progress safely.",
    published: "2026-12-13",
    file: "strength-training.md",
    related: [
      {
        href: "/protein-muscle-longevity-after-50",
        title: "Protein, Muscle, and Longevity After 50",
        description: "The nutrition half of keeping the muscle you train.",
      },
      {
        href: "/balance-fall-prevention-after-50",
        title: "Balance and Fall Prevention After 50",
        description: "Strength only helps if you can stay on your feet.",
      },
      {
        href: "/improve-vo2-max-after-50",
        title: "How to Improve VO2 Max After 50",
        description: "How to pair the two strength days with aerobic work.",
      },
      {
        href: "/vo2-estimator",
        title: "VO2 Max Estimator",
        description: "Turn a 12-minute walk or run into a fitness estimate.",
      },
    ],
  },
  {
    slug: "balance-fall-prevention-after-50",
    title: "Balance Exercises After 50: Test Your Balance and Prevent Falls",
    description:
      "Balance fades quietly after 50, but it's trainable. Try three simple at-home balance tests, learn why the one-leg stand predicts longevity, and follow a 10-minute daily routine.",
    published: "2026-12-13",
    file: "balance.md",
    related: [
      {
        href: "/strength-training-after-50-minimum-dose",
        title: "Strength Training After 50",
        description: "Leg strength and power are the other half of fall prevention.",
      },
      {
        href: "/protein-muscle-longevity-after-50",
        title: "Protein, Muscle, and Longevity After 50",
        description: "Protein gives strength training something to build with.",
      },
      {
        href: "/best-sleep-habits-biological-age",
        title: "Best Sleep Habits",
        description: "A tired brain reacts more slowly when you trip.",
      },
      {
        href: "/improve-vo2-max-after-50",
        title: "How to Improve VO2 Max After 50",
        description: "Staying aerobically fit keeps you active and steadier.",
      },
    ],
  },
  {
    slug: "resting-heart-rate-hrv-after-50",
    title: "Resting Heart Rate and HRV After 50: What's Normal and How to Improve",
    description:
      "What your resting heart rate and heart rate variability (HRV) say about your fitness and aging after 50, how to measure them accurately, and practical ways to improve both.",
    published: "2026-12-13",
    file: "rhr.md",
    related: [
      {
        href: "/",
        title: "Longevity Score Calculator",
        description: "Resting heart rate is one of the calculator's inputs.",
      },
      {
        href: "/vo2-max-longevity",
        title: "VO2 Max and Longevity",
        description: "Why a stronger heart usually beats less often at rest.",
      },
      {
        href: "/vo2-estimator",
        title: "VO2 Max Estimator",
        description: "A 12-minute field test you can compare with your watch.",
      },
      {
        href: "/improve-vo2-max-after-50",
        title: "How to Improve VO2 Max After 50",
        description: "The zone 2 and interval plan that lowers resting heart rate.",
      },
      {
        href: "/best-sleep-habits-biological-age",
        title: "Best Sleep Habits",
        description: "Short or irregular sleep shows up in the next morning's numbers.",
      },
      {
        href: "/blood-markers-longevity-after-50",
        title: "Blood Markers Worth Tracking",
        description: "The lab numbers a heart-rate trend cannot show you.",
      },
    ],
  },
  {
    slug: "blood-markers-longevity-after-50",
    title: "Blood Tests for Longevity After 50: ApoB, HbA1c, Lp(a) and More",
    description:
      "Which blood tests matter most for healthy aging after 50? A plain-English guide to ApoB, Lp(a), HbA1c, hs-CRP, kidney markers, and more, and how to talk to your doctor about them.",
    published: "2026-12-13",
    file: "blood-markers.md",
    related: [
      {
        href: "/improve-biological-age",
        title: "How to Improve Your Biological Age",
        description: "The daily habits that sit next to a lab panel.",
      },
      {
        href: "/supplement-guide",
        title: "Longevity Supplement Guide",
        description: "How supplements fit, including creatine and kidney labs.",
      },
      {
        href: "/improve-vo2-max-after-50",
        title: "How to Improve VO2 Max After 50",
        description: "Aerobic and strength work both improve blood-sugar control.",
      },
      {
        href: "/resting-heart-rate-hrv-after-50",
        title: "Resting Heart Rate and HRV",
        description: "A morning check-in between blood draws.",
      },
    ],
  },
  {
    slug: "zone-2-cardio-explained",
    title: "Zone 2 Cardio Explained: How to Find Your Zone Without a Lab",
    description:
      "A beginner guide to zone 2 training after 50: how to find your zone with the talk test, heart-rate formulas, and a watch, and how to fit 150 minutes into a real week.",
    published: "2026-12-29",
    file: "zone-2-cardio.md",
    related: [
      {
        href: "/zone-2-heart-rate-calculator",
        title: "Zone 2 Heart Rate Calculator",
        description: "Estimate a starting aerobic range from age, resting heart rate, and max heart rate.",
      },
      {
        href: "/",
        title: "Longevity Score Calculator",
        description: "See how aerobic fitness and daily habits add up.",
      },
      {
        href: "/vo2-estimator",
        title: "VO2 Max Estimator",
        description: "Turn a 12-minute walk or run into a fitness estimate.",
      },
      {
        href: "/improve-vo2-max-after-50",
        title: "How to Improve VO2 Max After 50",
        description: "How zone 2 fits with intervals, strength, and recovery.",
      },
      {
        href: "/vo2-max-longevity",
        title: "VO2 Max and Longevity",
        description: "Why cardiovascular fitness is worth protecting after 50.",
      },
      {
        href: "/strength-training-after-50-minimum-dose",
        title: "Strength Training After 50",
        description: "Two short sessions to pair with your zone 2 days.",
      },
    ],
  },
];

export function getArticle(slug: string): ArticleMeta {
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    throw new Error(`Unknown article: ${slug}`);
  }
  return article;
}

export function readArticleMarkdown(file: string): string {
  return fs.readFileSync(path.join(process.cwd(), "content", "articles", file), "utf8");
}

export function readingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export function articleMetadata(slug: string): Metadata {
  const article = getArticle(slug);
  const url = `${SITE_URL}/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    authors: [{ name: "Your Longevity Score", url: `${SITE_URL}/about` }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.published,
    },
  };
}
