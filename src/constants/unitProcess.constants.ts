/*
 * The unit process library's groups, from the hand-off's unit process table, in its order. The same keys as
 * node-backend's src/components/equipment/constants/unitProcesses.constants.ts, which also holds their names; a
 * node-backend test fails when the two drift apart.
 */
export const UNIT_PROCESS_GROUP_KEYS = [
  'preliminary',
  'primary',
  'secondary',
  'tertiary',
  'zld',
  'utility',
  'flow_path_tank',
  'sludge_thickening',
  'sludge_dewatering',
  'sludge_digestion',
  'sludge_drying',
  'catch_all',
] as const;
export type UnitProcessGroupKey = (typeof UNIT_PROCESS_GROUP_KEYS)[number];

/** The stored value a node keeps: lower snake case, as the hand-off spells them (treated_water). */
export const UNIT_PROCESS_KEY_PATTERN = /^[a-z][a-z0-9_]{0,63}$/;

/** A node code as the platform and the hand-off spell them, hyphens included (OS_TANK_TWT, GRAV-THICK). */
export const DETECTOR_CODE_PATTERN = /^[A-Z][A-Z0-9_-]{0,63}$/;
