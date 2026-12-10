import * as core from '../../core';

/**
 * Cast schema for the ResolvedSetupReferenceResourceId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const resolvedSetupReferenceResourceId =
  core.cast.identity<ResolvedSetupReferenceResourceId>();

/**
 * Identifier of the selected organization-owned setup resource.
 */
export type ResolvedSetupReferenceResourceId = string | number;

export const resolvedSetupReferenceResourceIdResponse =
  core.cast.identity<ResolvedSetupReferenceResourceId>();

export const resolvedSetupReferenceResourceIdRequest =
  core.cast.identity<ResolvedSetupReferenceResourceId>();
