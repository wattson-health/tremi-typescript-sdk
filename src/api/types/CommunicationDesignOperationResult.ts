import * as core from '../../core';
import {
  EditTargetShape,
  editTargetShape,
  editTargetShapeRequest,
  editTargetShapeResponse,
} from './EditTargetShape';
import { StepShape, stepShape, stepShapeRequest, stepShapeResponse } from './StepShape';
import {
  StrategyValidationWarning,
  strategyValidationWarning,
  strategyValidationWarningRequest,
  strategyValidationWarningResponse,
} from './StrategyValidationWarning';

/**
 * One scoped communication proposal and its native warnings.
 */
export interface CommunicationDesignOperationResult {
  /** Auditable scoped action proposal. */
  target: EditTargetShape;
  /** Only the editable content of the selected communication. */
  step: StepShape;
  /** Structured native review warnings. */
  warnings: StrategyValidationWarning[];
}

/**
 * Cast schema for the CommunicationDesignOperationResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const communicationDesignOperationResult =
  core.cast.identity<CommunicationDesignOperationResult>();

/**
 * Cast schema for mapping API responses to the CommunicationDesignOperationResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const communicationDesignOperationResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['target', 'step', 'warnings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      target: raw['target'],
      step: raw['step'],
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningResponse.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['target', 'step', 'warnings'],
);

/**
 * Cast schema for mapping the CommunicationDesignOperationResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const communicationDesignOperationResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      target: raw['target'],
      step: raw['step'],
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningRequest.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['target', 'step', 'warnings'],
);
