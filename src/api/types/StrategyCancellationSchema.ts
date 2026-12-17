import * as core from '../../core';
import {
  StrategyCancellationConditionSchema,
  strategyCancellationConditionSchema,
  strategyCancellationConditionSchemaRequest,
  strategyCancellationConditionSchemaResponse,
} from './StrategyCancellationConditionSchema';

/**
 * Opt-in alternatives for stopping the entire workflow, including its actions.
 */
export interface StrategyCancellationSchema {
  /** Rules for canceling the whole workflow and future actions on an eligible incoming Call or Chat. An SMS sender can identify the organization number, but an incoming SMS does not trigger cancellation. */
  conditions?: StrategyCancellationConditionSchema[];
}

/**
 * Cast schema for the StrategyCancellationSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCancellationSchema = core.cast.identity<StrategyCancellationSchema>();

/**
 * Cast schema for mapping API responses to the StrategyCancellationSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCancellationSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['conditions']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    conditions: Array.isArray(raw['conditions'])
      ? (raw['conditions'] as any[]).map((v: any) =>
          v == null ? v : strategyCancellationConditionSchemaResponse.parse(v),
        )
      : (raw['conditions'] as any),
  };
}, []);

/**
 * Cast schema for mapping the StrategyCancellationSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCancellationSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    conditions: Array.isArray(raw['conditions'])
      ? (raw['conditions'] as any[]).map((v: any) =>
          v == null ? v : strategyCancellationConditionSchemaRequest.parse(v),
        )
      : (raw['conditions'] as any),
  };
}, []);
