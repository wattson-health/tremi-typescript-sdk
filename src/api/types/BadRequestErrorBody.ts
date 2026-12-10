import * as core from '../../core';
import {
  ApiErrorDetail,
  apiErrorDetail,
  apiErrorDetailRequest,
  apiErrorDetailResponse,
} from './ApiErrorDetail';

/**
 * Cast schema for the BadRequestErrorBody model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const badRequestErrorBody = core.cast.identity<BadRequestErrorBody>();

export type BadRequestErrorBody = ApiErrorDetail | Record<string, string> | string[];

export const badRequestErrorBodyResponse = core.cast.identity<BadRequestErrorBody>();

export const badRequestErrorBodyRequest = core.cast.identity<BadRequestErrorBody>();
