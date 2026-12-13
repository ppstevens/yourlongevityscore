/** International mile, matching the estimator's miles-to-meters conversion. */
export const METERS_PER_MILE = 1609.34;

/**
 * Cooper 12-minute run test.
 * VO2 max (mL/kg/min) ≈ (distance in meters − 504.9) / 44.73
 * Kenneth Cooper, JAMA, 1968. The test distance is whatever you cover in 12 minutes.
 */
export function cooperVo2FromMeters(distanceMeters: number): number {
  return (distanceMeters - 504.9) / 44.73;
}
