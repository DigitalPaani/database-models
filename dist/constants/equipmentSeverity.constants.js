"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SEVERITY_RANK = exports.SEVERITIES = void 0;
/**
 * Severities of the equipment library's bands and factors. Apart from the notification
 * severities (closeTheLoop.constants), which have no EMERGENCY.
 */
exports.SEVERITIES = ["EMERGENCY", "MAJOR", "MINOR", "CAUTION"];
exports.SEVERITY_RANK = {
    CAUTION: 0,
    MINOR: 1,
    MAJOR: 2,
    EMERGENCY: 3,
};
