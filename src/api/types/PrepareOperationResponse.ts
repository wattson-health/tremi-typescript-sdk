import * as core from '../../core';
import {
  PrepareOperationSuccess as _PrepareOperationSuccess,
  prepareOperationSuccess,
  prepareOperationSuccessRequest,
  prepareOperationSuccessResponse,
} from './PrepareOperationSuccess';
import {
  PrepareOperationInsufficient as _PrepareOperationInsufficient,
  prepareOperationInsufficient,
  prepareOperationInsufficientRequest,
  prepareOperationInsufficientResponse,
} from './PrepareOperationInsufficient';

/**
 * Cast schema for the PrepareOperationResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const prepareOperationResponse = core.cast.identity<PrepareOperationResponse>();

export type PrepareOperationResponse =
  | PrepareOperationResponse.Success
  | PrepareOperationResponse.Insufficient;

export namespace PrepareOperationResponse {
  export interface Success extends _PrepareOperationSuccess {
    status: 'success';
  }
  export interface Insufficient extends _PrepareOperationInsufficient {
    status: 'insufficient';
  }
}

export const prepareOperationResponseResponse = core.cast.identity<PrepareOperationResponse>();

export const prepareOperationResponseRequest = core.cast.identity<PrepareOperationResponse>();
