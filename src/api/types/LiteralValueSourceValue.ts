import * as core from '../../core';

/**
 * Cast schema for the LiteralValueSourceValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const literalValueSourceValue = core.cast.identity<LiteralValueSourceValue>();

/**
 * Exact scalar constant, including null.
 */
export type LiteralValueSourceValue = string | boolean | number | number;

export const literalValueSourceValueResponse = core.cast.identity<LiteralValueSourceValue>();

export const literalValueSourceValueRequest = core.cast.identity<LiteralValueSourceValue>();
