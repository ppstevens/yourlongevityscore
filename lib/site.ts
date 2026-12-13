export const SITE_URL = "https://www.yourlongevityscore.com";
export const ADSENSE_PUBLISHER_ID = "ca-pub-3402607606226196";

/**
 * Monitored public inbox for corrections, privacy requests, and partnerships.
 * Leave this empty until an address is ready. Do not publish a guessed address.
 */
export const CONTACT_EMAIL = "";

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com/yourlongevityscore" },
  { label: "Instagram", href: "https://instagram.com/yourlongevityscore" },
  { label: "X", href: "https://x.com/longevityscore" },
  { label: "YouTube", href: "https://www.youtube.com/@YourLongevityScore" },
] as const;

export type GuideLink = {
  href: string;
  title: string;
  description: string;
};

export const EXISTING_GUIDES: GuideLink[] = [
  {
    href: "/vo2-max-longevity",
    title: "VO2 Max and Longevity",
    description: "Why cardiovascular fitness predicts healthy aging, and how it fits the longevity score.",
  },
  {
    href: "/improve-vo2-max-after-50",
    title: "How to Improve VO2 Max After 50",
    description: "A practical mix of zone 2, intervals, strength, and recovery.",
  },
  {
    href: "/improve-biological-age",
    title: "How to Improve Your Biological Age",
    description: "Sleep, training, nutrition, and the other levers that move the score.",
  },
  {
    href: "/best-sleep-habits-biological-age",
    title: "Best Sleep Habits to Lower Biological Age",
    description: "Duration, timing, and evening habits that support recovery.",
  },
  {
    href: "/protein-muscle-longevity-after-50",
    title: "Protein, Muscle, and Longevity After 50",
    description: "How much protein to eat and why muscle is a longevity tissue.",
  },
  {
    href: "/supplement-guide",
    title: "The Science Behind Longevity Supplements",
    description: "What the better-studied compounds can and cannot do.",
  },
];
