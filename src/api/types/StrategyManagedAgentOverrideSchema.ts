import * as core from '../../core';

/**
 * Select a managed agent independently of the channel's objective prompt.

A blank ID retains the global agent. Version and tag select that effective
agent's revision; neither set delegates version selection to Retell.
 */
export interface StrategyManagedAgentOverrideSchema {
  /** Retell agent ID to use for this outreach step in place of the normal agent. */
  agent_id_override?: string | null;
  /** Numbered Retell agent version, when an explicit version is selected or recorded. */
  agent_version?: number | null;
  /** Retell agent release tag to use when resolving a deployed version. */
  agent_tag?: string | null;
}

/**
 * Cast schema for the StrategyManagedAgentOverrideSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyManagedAgentOverrideSchema =
  core.cast.identity<StrategyManagedAgentOverrideSchema>();

/**
 * Cast schema for mapping API responses to the StrategyManagedAgentOverrideSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyManagedAgentOverrideSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['agent_id_override', 'agent_version', 'agent_tag']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    agent_id_override: raw['agent_id_override'],
    agent_version: raw['agent_version'],
    agent_tag: raw['agent_tag'],
  };
}, []);

/**
 * Cast schema for mapping the StrategyManagedAgentOverrideSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyManagedAgentOverrideSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    agent_id_override: raw['agent_id_override'],
    agent_version: raw['agent_version'],
    agent_tag: raw['agent_tag'],
  };
}, []);
