import * as core from '../../core';
import {
  StrategyDraftConfigSchema,
  strategyDraftConfigSchema,
  strategyDraftConfigSchemaRequest,
  strategyDraftConfigSchemaResponse,
} from './StrategyDraftConfigSchema';
import {
  StrategyDraftSetupSchema,
  strategyDraftSetupSchema,
  strategyDraftSetupSchemaRequest,
  strategyDraftSetupSchemaResponse,
} from './StrategyDraftSetupSchema';
import {
  StrategyValidationWarning,
  strategyValidationWarning,
  strategyValidationWarningRequest,
  strategyValidationWarningResponse,
} from './StrategyValidationWarning';

/**
 * Successful normalized Strategy-config validation response.
 */
export interface StrategyValidationResponse {
  /** True when the normalized configuration can be saved as a draft. Review warnings to determine publication readiness. */
  valid?: boolean;
  /** A complete authoring definition with explicit pending resource references. */
  config: StrategyDraftConfigSchema;
  /** Setup resources and bindings that still need to be reviewed for this draft. */
  draft_setup?: StrategyDraftSetupSchema | null;
  /** Findings that may need attention before publication. Existing blockers have blocks_publication set to true. Warnings do not prevent saving. */
  warnings?: StrategyValidationWarning[];
}

/**
 * Cast schema for the StrategyValidationResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyValidationResponse = core.cast.identity<StrategyValidationResponse>();

/**
 * Cast schema for mapping API responses to the StrategyValidationResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyValidationResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['valid', 'config', 'draft_setup', 'warnings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      valid: raw['valid'],
      config:
        raw['config'] == null
          ? raw['config']
          : strategyDraftConfigSchemaResponse.parse(raw['config']),
      draft_setup:
        raw['draft_setup'] == null
          ? raw['draft_setup']
          : strategyDraftSetupSchemaResponse.parse(raw['draft_setup']),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningResponse.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['config'],
);

/**
 * Cast schema for mapping the StrategyValidationResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyValidationResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      valid: raw['valid'],
      config:
        raw['config'] == null
          ? raw['config']
          : strategyDraftConfigSchemaRequest.parse(raw['config']),
      draft_setup:
        raw['draft_setup'] == null
          ? raw['draft_setup']
          : strategyDraftSetupSchemaRequest.parse(raw['draft_setup']),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningRequest.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['config'],
);
