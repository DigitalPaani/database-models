export declare const UNIT_PROCESS_GROUP_KEYS: readonly ["preliminary", "primary", "secondary", "tertiary", "zld", "utility", "flow_path_tank", "sludge_thickening", "sludge_dewatering", "sludge_digestion", "sludge_drying", "catch_all"];
export type UnitProcessGroupKey = (typeof UNIT_PROCESS_GROUP_KEYS)[number];
/** The stored value a node keeps: lower snake case, as the hand-off spells them (treated_water). */
export declare const UNIT_PROCESS_KEY_PATTERN: RegExp;
/** A node code as the platform and the hand-off spell them, hyphens included (OS_TANK_TWT, GRAV-THICK). */
export declare const DETECTOR_CODE_PATTERN: RegExp;
//# sourceMappingURL=unitProcess.constants.d.ts.map