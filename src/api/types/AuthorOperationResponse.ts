import * as core from '../../core';
import {
  AuthorOperationSuccess as _AuthorOperationSuccess,
  authorOperationSuccess,
  authorOperationSuccessRequest,
  authorOperationSuccessResponse,
} from './AuthorOperationSuccess';
import {
  AuthorOperationClarification as _AuthorOperationClarification,
  authorOperationClarification,
  authorOperationClarificationRequest,
  authorOperationClarificationResponse,
} from './AuthorOperationClarification';

/**
 * Cast schema for the AuthorOperationResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const authorOperationResponse = core.cast.identity<AuthorOperationResponse>();

export type AuthorOperationResponse =
  | AuthorOperationResponse.Success
  | AuthorOperationResponse.Clarification;

export namespace AuthorOperationResponse {
  export interface Success extends _AuthorOperationSuccess {
    status: 'success';
  }
  export interface Clarification extends _AuthorOperationClarification {
    status: 'clarification';
  }
}

export const authorOperationResponseResponse = core.cast.identity<AuthorOperationResponse>();

export const authorOperationResponseRequest = core.cast.identity<AuthorOperationResponse>();
