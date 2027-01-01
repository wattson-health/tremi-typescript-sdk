import * as core from '../../core';
import { AiFailure, aiFailure, aiFailureRequest, aiFailureResponse } from './AiFailure';
import {
  ApiErrorDetail,
  apiErrorDetail,
  apiErrorDetailRequest,
  apiErrorDetailResponse,
} from './ApiErrorDetail';

/**
 * Cast schema for the NotFoundErrorBody model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const notFoundErrorBody = core.cast.identity<NotFoundErrorBody>();

export type NotFoundErrorBody = AiFailure | ApiErrorDetail;

export const notFoundErrorBodyResponse = core.cast.identity<NotFoundErrorBody>();

export const notFoundErrorBodyRequest = core.cast.identity<NotFoundErrorBody>();
