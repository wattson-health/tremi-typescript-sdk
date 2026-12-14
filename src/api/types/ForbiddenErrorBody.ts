import * as core from '../../core';
import {
  PublicApiSuspensionError,
  publicApiSuspensionError,
  publicApiSuspensionErrorRequest,
  publicApiSuspensionErrorResponse,
} from './PublicApiSuspensionError';
import {
  ApiErrorDetail,
  apiErrorDetail,
  apiErrorDetailRequest,
  apiErrorDetailResponse,
} from './ApiErrorDetail';

/**
 * Cast schema for the ForbiddenErrorBody model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const forbiddenErrorBody = core.cast.identity<ForbiddenErrorBody>();

export type ForbiddenErrorBody = PublicApiSuspensionError | ApiErrorDetail;

export const forbiddenErrorBodyResponse = core.cast.identity<ForbiddenErrorBody>();

export const forbiddenErrorBodyRequest = core.cast.identity<ForbiddenErrorBody>();
