import * as core from '../../../../core';
import {
  StrategyDraftConfigSchema,
  strategyDraftConfigSchema,
  strategyDraftConfigSchemaRequest,
  strategyDraftConfigSchemaResponse,
} from '../../../types/StrategyDraftConfigSchema';
import {
  StrategyDraftSetupSchema,
  strategyDraftSetupSchema,
  strategyDraftSetupSchemaRequest,
  strategyDraftSetupSchemaResponse,
} from '../../../types/StrategyDraftSetupSchema';

/**
 * Validate and normalize a Strategy config without persistence.
 */
export interface StrategyValidationRequest {
  /** A complete authoring definition with explicit pending resource references. */
  config: StrategyDraftConfigSchema;
  /** Setup resources and bindings that still need to be reviewed for this draft. */
  draft_setup?: StrategyDraftSetupSchema | null;
}

/**
 * Cast schema for the StrategyValidationRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyValidationRequest = core.cast.identity<StrategyValidationRequest>();

/**
 * Cast schema for mapping API responses to the StrategyValidationRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyValidationRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['config', 'draft_setup']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      config:
        raw['config'] == null
          ? raw['config']
          : strategyDraftConfigSchemaResponse.parse(raw['config']),
      draft_setup:
        raw['draft_setup'] == null
          ? raw['draft_setup']
          : strategyDraftSetupSchemaResponse.parse(raw['draft_setup']),
    };
  },
  ['config'],
);

/**
 * Cast schema for mapping the StrategyValidationRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyValidationRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      config:
        raw['config'] == null
          ? raw['config']
          : strategyDraftConfigSchemaRequest.parse(raw['config']),
      draft_setup:
        raw['draft_setup'] == null
          ? raw['draft_setup']
          : strategyDraftSetupSchemaRequest.parse(raw['draft_setup']),
    };
  },
  ['config'],
);
