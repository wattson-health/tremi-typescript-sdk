import * as core from '../../core';
import {
  ActionDesignOperationSuccess as _ActionDesignOperationSuccess,
  actionDesignOperationSuccess,
  actionDesignOperationSuccessRequest,
  actionDesignOperationSuccessResponse,
} from './ActionDesignOperationSuccess';
import {
  ActionDesignOperationClarification as _ActionDesignOperationClarification,
  actionDesignOperationClarification,
  actionDesignOperationClarificationRequest,
  actionDesignOperationClarificationResponse,
} from './ActionDesignOperationClarification';

/**
 * Cast schema for the ActionDesignOperationResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const actionDesignOperationResponse = core.cast.identity<ActionDesignOperationResponse>();

export type ActionDesignOperationResponse =
  | ActionDesignOperationResponse.Success
  | ActionDesignOperationResponse.Clarification;

export namespace ActionDesignOperationResponse {
  export interface Success extends _ActionDesignOperationSuccess {
    status: 'success';
  }
  export interface Clarification extends _ActionDesignOperationClarification {
    status: 'clarification';
  }
}

export const actionDesignOperationResponseResponse =
  core.cast.identity<ActionDesignOperationResponse>();

export const actionDesignOperationResponseRequest =
  core.cast.identity<ActionDesignOperationResponse>();
