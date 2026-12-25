"use strict";
/** Our own library's vocabulary: the entries people at DigitalPaani add beside the ontology's. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CTL_ROOT_CAUSE_KINDS = exports.CTL_TEMPLATE_FREQUENCIES = exports.CTL_TEMPLATE_SEVERITIES = exports.CTL_LIBRARY_ENTRY_SOURCE = exports.CTL_PROCESS_TYPE_PATTERN = exports.CTL_DRAWING_CODE_PATTERN = exports.CTL_CUSTOM_ID_PATTERN = exports.CTL_CUSTOM_ID_PREFIX = void 0;
/** Our own flows and causes: an id the ontology never gives, so the two can sit side by side. At most 64 characters. */
exports.CTL_CUSTOM_ID_PREFIX = "custom_";
exports.CTL_CUSTOM_ID_PATTERN = new RegExp(`^${exports.CTL_CUSTOM_ID_PREFIX}[a-z0-9_]{1,${64 - exports.CTL_CUSTOM_ID_PREFIX.length}}$`);
/** An equipment type's code and a unit process type, as the ontology spells them: ours must match in the same form. */
exports.CTL_DRAWING_CODE_PATTERN = /^[A-Z0-9_-]{1,64}$/;
exports.CTL_PROCESS_TYPE_PATTERN = /^[a-z0-9_]{1,64}$/;
/** The only source these collections hold; the ontology's entries are read live. Kept so a move beside them needs no backfill. */
exports.CTL_LIBRARY_ENTRY_SOURCE = "CUSTOM";
/** A template alert's severity, in the plant configuration's own spelling (lower case, unlike CTL_SEVERITY_TAGS). */
exports.CTL_TEMPLATE_SEVERITIES = ["caution", "minor", "major", "emergency"];
/** The repeats a template may have: every so many hours, days or weeks. The first time is chosen at the plant. */
exports.CTL_TEMPLATE_FREQUENCIES = ["HOURLY", "DAILY", "WEEKLY"];
/** What a root cause of ours is: a fault, the plant's load or inflow, the sensor's own fault, or nothing found wrong. */
exports.CTL_ROOT_CAUSE_KINDS = ["FAULT", "PLANT_CONDITION", "SENSOR_FAULT", "NO_FAULT"];
