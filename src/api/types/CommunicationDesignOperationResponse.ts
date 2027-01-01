import * as core from '../../core';
import {
  CommunicationDesignOperationSuccess as _CommunicationDesignOperationSuccess,
  communicationDesignOperationSuccess,
  communicationDesignOperationSuccessRequest,
  communicationDesignOperationSuccessResponse,
} from './CommunicationDesignOperationSuccess';
import {
  CommunicationDesignOperationClarification as _CommunicationDesignOperationClarification,
  communicationDesignOperationClarification,
  communicationDesignOperationClarificationRequest,
  communicationDesignOperationClarificationResponse,
} from './CommunicationDesignOperationClarification';

/**
 * Cast schema for the CommunicationDesignOperationResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const communicationDesignOperationResponse =
  core.cast.identity<CommunicationDesignOperationResponse>();

export type CommunicationDesignOperationResponse =
  | CommunicationDesignOperationResponse.Success
  | CommunicationDesignOperationResponse.Clarification;

export namespace CommunicationDesignOperationResponse {
  export interface Success extends _CommunicationDesignOperationSuccess {
    status: 'success';
  }
  export interface Clarification extends _CommunicationDesignOperationClarification {
    status: 'clarification';
  }
}

export const communicationDesignOperationResponseResponse =
  core.cast.identity<CommunicationDesignOperationResponse>();

export const communicationDesignOperationResponseRequest =
  core.cast.identity<CommunicationDesignOperationResponse>();
