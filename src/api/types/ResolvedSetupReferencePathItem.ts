import * as core from '../../core';

/**
 * Cast schema for the ResolvedSetupReferencePathItem model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const resolvedSetupReferencePathItem = core.cast.identity<ResolvedSetupReferencePathItem>();

export type ResolvedSetupReferencePathItem = string | number;

export const resolvedSetupReferencePathItemResponse =
  core.cast.identity<ResolvedSetupReferencePathItem>();

export const resolvedSetupReferencePathItemRequest =
  core.cast.identity<ResolvedSetupReferencePathItem>();
