/** Tanaka, Monahan, and Seals (JACC, 2001): estimated max HR = 208 − 0.7 × age. */
export function tanakaMaxHr(age: number): number {
  return 208 - 0.7 * age;
}

export function mafReferenceHr(age: number): number {
  return 180 - age;
}

export type HeartRateRange = {
  low: number;
  high: number;
};

export function percentOfMaxRange(maxHr: number, low = 0.6, high = 0.7): HeartRateRange {
  return {
    low: Math.round(maxHr * low),
    high: Math.round(maxHr * high),
  };
}

/** Karvonen: target = resting HR + intensity × (max HR − resting HR). */
export function karvonenRange(maxHr: number, restingHr: number, low = 0.6, high = 0.7): HeartRateRange {
  const reserve = maxHr - restingHr;
  return {
    low: Math.round(restingHr + low * reserve),
    high: Math.round(restingHr + high * reserve),
  };
}

export type Zone2Inputs = {
  age: number;
  restingHr: number | null;
  knownMaxHr: number | null;
};

export type Zone2Result = {
  age: number;
  maxHr: number;
  maxHrSource: "measured" | "tanaka";
  mafHr: number;
  percentMax: HeartRateRange;
  karvonen: HeartRateRange | null;
  primaryMethod: "karvonen" | "percentMax";
  primaryRange: HeartRateRange;
};

export function calculateZone2(inputs: Zone2Inputs): Zone2Result {
  const maxHr = inputs.knownMaxHr ?? tanakaMaxHr(inputs.age);
  const percentMax = percentOfMaxRange(maxHr);
  const karvonen = inputs.restingHr === null ? null : karvonenRange(maxHr, inputs.restingHr);
  const primaryMethod = karvonen ? "karvonen" : "percentMax";

  return {
    age: inputs.age,
    maxHr,
    maxHrSource: inputs.knownMaxHr === null ? "tanaka" : "measured",
    mafHr: mafReferenceHr(inputs.age),
    percentMax,
    karvonen,
    primaryMethod,
    primaryRange: karvonen ?? percentMax,
  };
}

export function formatRange(range: HeartRateRange): string {
  return `${range.low}–${range.high}`;
}

export function formatMaxHr(maxHr: number): string {
  return Number.isInteger(maxHr) ? String(maxHr) : maxHr.toFixed(1);
}
