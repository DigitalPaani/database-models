"use strict";
/*
 * Plant at a glance: which roles have a list, and how long one may be. node-backend's routes and service check requests
 * against these same values, so what they accept and what the model stores cannot drift apart.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GLANCE_MAX_ITEMS = exports.GLANCE_ROLES = void 0;
/** As closeTheLoop groups the role keys: L1 and L2 share OPERATOR's list. */
exports.GLANCE_ROLES = ["OPERATOR", "LEAD", "SENIOR_LEAD"];
/** The most one role's list holds: it is read at a glance. */
exports.GLANCE_MAX_ITEMS = 6;
