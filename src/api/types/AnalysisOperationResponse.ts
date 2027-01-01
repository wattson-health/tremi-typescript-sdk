import * as core from '../../core';
import {
  AnalysisOperationSuccess as _AnalysisOperationSuccess,
  analysisOperationSuccess,
  analysisOperationSuccessRequest,
  analysisOperationSuccessResponse,
} from './AnalysisOperationSuccess';
import {
  AnalysisOperationClarification as _AnalysisOperationClarification,
  analysisOperationClarification,
  analysisOperationClarificationRequest,
  analysisOperationClarificationResponse,
} from './AnalysisOperationClarification';

/**
 * Cast schema for the AnalysisOperationResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const analysisOperationResponse = core.cast.identity<AnalysisOperationResponse>();

export type AnalysisOperationResponse =
  | AnalysisOperationResponse.Success
  | AnalysisOperationResponse.Clarification;

export namespace AnalysisOperationResponse {
  export interface Success extends _AnalysisOperationSuccess {
    status: 'success';
  }
  export interface Clarification extends _AnalysisOperationClarification {
    status: 'clarification';
  }
}

export const analysisOperationResponseResponse = core.cast.identity<AnalysisOperationResponse>();

export const analysisOperationResponseRequest = core.cast.identity<AnalysisOperationResponse>();
