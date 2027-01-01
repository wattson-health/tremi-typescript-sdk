import * as core from '../../core';

/**
 * Cast schema for the PageNodeValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const pageNodeValue = core.cast.identity<PageNodeValue>();

/**
 * Observed current value. Omission means unknown, empty text means blank.
 */
export type PageNodeValue = string | number | boolean;

export const pageNodeValueResponse = core.cast.identity<PageNodeValue>();

export const pageNodeValueRequest = core.cast.identity<PageNodeValue>();
