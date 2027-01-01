import * as core from '../../core';
import {
  EditTargetShape,
  editTargetShape,
  editTargetShapeRequest,
  editTargetShapeResponse,
} from './EditTargetShape';
import {
  ActionContent,
  actionContent,
  actionContentRequest,
  actionContentResponse,
} from './ActionContent';
import {
  StrategyValidationWarning,
  strategyValidationWarning,
  strategyValidationWarningRequest,
  strategyValidationWarningResponse,
} from './StrategyValidationWarning';

/**
 * One scoped action proposal and its native warnings.
 */
export interface ActionDelta {
  /** Auditable scoped action proposal. */
  target: EditTargetShape;
  /** Only the approved delta to one completion action. */
  action: ActionContent;
  /** Structured native review warnings. */
  warnings: StrategyValidationWarning[];
}

/**
 * Cast schema for the ActionDelta model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionDelta = core.cast.identity<ActionDelta>();

/**
 * Cast schema for mapping API responses to the ActionDelta application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionDeltaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['target', 'action', 'warnings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      target: raw['target'],
      action: raw['action'] == null ? raw['action'] : actionContentResponse.parse(raw['action']),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningResponse.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['target', 'action', 'warnings'],
);

/**
 * Cast schema for mapping the ActionDelta application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionDeltaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      target: raw['target'],
      action: raw['action'] == null ? raw['action'] : actionContentRequest.parse(raw['action']),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningRequest.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['target', 'action', 'warnings'],
);
