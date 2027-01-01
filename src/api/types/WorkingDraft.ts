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

/**
 * Complete native authoring state, including input defaults and pending setup.
 */
export interface WorkingDraft {
  /** Current automation name. */
  name: string;
  /** Current automation description. */
  description: string;
  /** A complete authoring definition with explicit pending resource references. */
  config: StrategyDraftConfigSchema;
  /** Pending resource choices. Null means no pending setup. */
  draft_setup?: StrategyDraftSetupSchema | null;
}

/**
 * Cast schema for the WorkingDraft model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const workingDraft = core.cast.identity<WorkingDraft>();

/**
 * Cast schema for mapping API responses to the WorkingDraft application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const workingDraftResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['name', 'description', 'config', 'draft_setup']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      name: raw['name'],
      description: raw['description'],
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
  ['name', 'description', 'config'],
);

/**
 * Cast schema for mapping the WorkingDraft application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const workingDraftRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      description: raw['description'],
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
  ['name', 'description', 'config'],
);
