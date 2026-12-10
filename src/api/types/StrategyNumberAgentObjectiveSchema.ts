import * as core from '../../core';

/**
 * Select an app-created organization agent; live versions resolve at admission.
 */
export interface StrategyNumberAgentObjectiveSchema {
  /** ID of the provider agent currently assigned to the selected phone number. */
  number_agent_id: string;
}

/**
 * Cast schema for the StrategyNumberAgentObjectiveSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyNumberAgentObjectiveSchema =
  core.cast.identity<StrategyNumberAgentObjectiveSchema>();

/**
 * Cast schema for mapping API responses to the StrategyNumberAgentObjectiveSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyNumberAgentObjectiveSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['number_agent_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, number_agent_id: raw['number_agent_id'] };
  },
  ['number_agent_id'],
);

/**
 * Cast schema for mapping the StrategyNumberAgentObjectiveSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyNumberAgentObjectiveSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { number_agent_id: raw['number_agent_id'] };
  },
  ['number_agent_id'],
);
