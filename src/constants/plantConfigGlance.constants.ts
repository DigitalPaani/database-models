/*
 * Plant at a glance: which roles have a list, and how long one may be. node-backend's routes and service check requests
 * against these same values, so what they accept and what the model stores cannot drift apart.
 */

/** As closeTheLoop groups the role keys: L1 and L2 share OPERATOR's list. */
export const GLANCE_ROLES = ["OPERATOR", "LEAD", "SENIOR_LEAD"] as const;
export type GlanceRole = (typeof GLANCE_ROLES)[number];

/** The most one role's list holds: it is read at a glance. */
export const GLANCE_MAX_ITEMS = 6;
