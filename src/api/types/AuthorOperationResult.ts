import * as core from '../../core';
import {
  WorkingDraft,
  workingDraft,
  workingDraftRequest,
  workingDraftResponse,
} from './WorkingDraft';
import {
  ReviewAssociation,
  reviewAssociation,
  reviewAssociationRequest,
  reviewAssociationResponse,
} from './ReviewAssociation';
import {
  StrategyValidationWarning,
  strategyValidationWarning,
  strategyValidationWarningRequest,
  strategyValidationWarningResponse,
} from './StrategyValidationWarning';

/**
 * Normalized native draft ready for explicit review.
 */
export interface AuthorOperationResult {
  /** Complete native authoring state, including input defaults and pending setup. */
  draft: WorkingDraft;
  /** Page-qualified source and destination bindings in selection order. */
  bindings: ReviewAssociation[];
  /** Structured validation warnings in review order. */
  warnings: StrategyValidationWarning[];
  /** Additional reviewing guidance. */
  advisories: string[];
}

/**
 * Cast schema for the AuthorOperationResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const authorOperationResult = core.cast.identity<AuthorOperationResult>();

/**
 * Cast schema for mapping API responses to the AuthorOperationResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const authorOperationResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['draft', 'bindings', 'warnings', 'advisories']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      draft: raw['draft'] == null ? raw['draft'] : workingDraftResponse.parse(raw['draft']),
      bindings: Array.isArray(raw['bindings'])
        ? (raw['bindings'] as any[]).map((v: any) =>
            v == null ? v : reviewAssociationResponse.parse(v),
          )
        : (raw['bindings'] as any),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningResponse.parse(v),
          )
        : (raw['warnings'] as any),
      advisories: raw['advisories'],
    };
  },
  ['draft', 'bindings', 'warnings', 'advisories'],
);

/**
 * Cast schema for mapping the AuthorOperationResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const authorOperationResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      draft: raw['draft'] == null ? raw['draft'] : workingDraftRequest.parse(raw['draft']),
      bindings: Array.isArray(raw['bindings'])
        ? (raw['bindings'] as any[]).map((v: any) =>
            v == null ? v : reviewAssociationRequest.parse(v),
          )
        : (raw['bindings'] as any),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningRequest.parse(v),
          )
        : (raw['warnings'] as any),
      advisories: raw['advisories'],
    };
  },
  ['draft', 'bindings', 'warnings', 'advisories'],
);
