import * as core from '../../core';

/**
 * Cast schema for the PageChoiceValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const pageChoiceValue = core.cast.identity<PageChoiceValue>();

/**
 * Exact option value.
 */
export type PageChoiceValue = string | number | boolean;

export const pageChoiceValueResponse = core.cast.identity<PageChoiceValue>();

export const pageChoiceValueRequest = core.cast.identity<PageChoiceValue>();
