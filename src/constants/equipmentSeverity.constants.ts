/**
 * Severities of the equipment library's bands and factors. Apart from the notification
 * severities (closeTheLoop.constants), which have no EMERGENCY.
 */
export const SEVERITIES = ["EMERGENCY", "MAJOR", "MINOR", "CAUTION"] as const;
export type Severity = (typeof SEVERITIES)[number];
export const SEVERITY_RANK = {
  CAUTION: 0,
  MINOR: 1,
  MAJOR: 2,
  EMERGENCY: 3,
} as const satisfies Record<Severity, number>;
