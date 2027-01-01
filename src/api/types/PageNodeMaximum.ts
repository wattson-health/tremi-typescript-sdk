import * as core from '../../core';

/**
 * Cast schema for the PageNodeMaximum model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const pageNodeMaximum = core.cast.identity<PageNodeMaximum>();

/**
 * Observed upper bound.
 */
export type PageNodeMaximum = string | number | boolean;

export const pageNodeMaximumResponse = core.cast.identity<PageNodeMaximum>();

export const pageNodeMaximumRequest = core.cast.identity<PageNodeMaximum>();
