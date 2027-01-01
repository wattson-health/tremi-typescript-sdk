import * as core from '../../core';

/**
 * Cast schema for the PageNodeStep model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const pageNodeStep = core.cast.identity<PageNodeStep>();

/**
 * Observed increment.
 */
export type PageNodeStep = string | number | boolean;

export const pageNodeStepResponse = core.cast.identity<PageNodeStep>();

export const pageNodeStepRequest = core.cast.identity<PageNodeStep>();
