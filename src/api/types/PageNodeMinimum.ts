import * as core from '../../core';

/**
 * Cast schema for the PageNodeMinimum model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const pageNodeMinimum = core.cast.identity<PageNodeMinimum>();

/**
 * Observed lower bound.
 */
export type PageNodeMinimum = string | number | boolean;

export const pageNodeMinimumResponse = core.cast.identity<PageNodeMinimum>();

export const pageNodeMinimumRequest = core.cast.identity<PageNodeMinimum>();
