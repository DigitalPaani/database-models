/**
 * Severities of the equipment library's bands and factors. Apart from the notification
 * severities (closeTheLoop.constants), which have no EMERGENCY.
 */
export declare const SEVERITIES: readonly ["EMERGENCY", "MAJOR", "MINOR", "CAUTION"];
export type Severity = (typeof SEVERITIES)[number];
export declare const SEVERITY_RANK: {
    readonly CAUTION: 0;
    readonly MINOR: 1;
    readonly MAJOR: 2;
    readonly EMERGENCY: 3;
};
//# sourceMappingURL=equipmentSeverity.constants.d.ts.map