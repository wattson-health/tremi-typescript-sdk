import * as core from '../../core';
import {
  StrategyManagedAgentOverrideSchema,
  strategyManagedAgentOverrideSchema,
  strategyManagedAgentOverrideSchemaRequest,
  strategyManagedAgentOverrideSchemaResponse,
} from './StrategyManagedAgentOverrideSchema';

/**
 * Independent managed routing for Calls and Chats, including shared prompts.
 */
export interface StrategyManagedAgentOverridesSchema {
  /** Configuration used when the automation places or receives a phone call. */
  call?: StrategyManagedAgentOverrideSchema | null;
  /** Configuration used for an AI text conversation. */
  chat?: StrategyManagedAgentOverrideSchema | null;
}

/**
 * Cast schema for the StrategyManagedAgentOverridesSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyManagedAgentOverridesSchema =
  core.cast.identity<StrategyManagedAgentOverridesSchema>();

/**
 * Cast schema for mapping API responses to the StrategyManagedAgentOverridesSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyManagedAgentOverridesSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['call', 'chat']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    call:
      raw['call'] == null
        ? raw['call']
        : strategyManagedAgentOverrideSchemaResponse.parse(raw['call']),
    chat:
      raw['chat'] == null
        ? raw['chat']
        : strategyManagedAgentOverrideSchemaResponse.parse(raw['chat']),
  };
}, []);

/**
 * Cast schema for mapping the StrategyManagedAgentOverridesSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyManagedAgentOverridesSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    call:
      raw['call'] == null
        ? raw['call']
        : strategyManagedAgentOverrideSchemaRequest.parse(raw['call']),
    chat:
      raw['chat'] == null
        ? raw['chat']
        : strategyManagedAgentOverrideSchemaRequest.parse(raw['chat']),
  };
}, []);
