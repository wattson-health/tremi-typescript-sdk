import * as core from '../../core';
import {
  StrategyPursuitDelaySchema,
  strategyPursuitDelaySchema,
  strategyPursuitDelaySchemaRequest,
  strategyPursuitDelaySchemaResponse,
} from './StrategyPursuitDelaySchema';

/**
 * Configure a one-way SMS pursuit attempt.

Fields:
  channel: Communication channel discriminator; always ``message``.
  body: Interpolatable SMS body.
 */
export interface StrategyMessagePursuitStepSchema {
  /** Stable identifier referenced by conditions and execution records. */
  key: string;
  /** Reuse Communication's delay contract under a Strategy schema identity.

A distinct class name prevents OpenAPI component-name collisions between
Communication's DRF-generated serializer and Strategy's full Pydantic schema
while preserving the exact validated field shape. */
  delay_from_previous_attempt?: StrategyPursuitDelaySchema;
  /** Text body delivered or prepared for this message. */
  body: string;
}

/**
 * Cast schema for the StrategyMessagePursuitStepSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyMessagePursuitStepSchema =
  core.cast.identity<StrategyMessagePursuitStepSchema>();

/**
 * Cast schema for mapping API responses to the StrategyMessagePursuitStepSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyMessagePursuitStepSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'delay_from_previous_attempt', 'body']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      delay_from_previous_attempt:
        raw['delay_from_previous_attempt'] == null
          ? raw['delay_from_previous_attempt']
          : strategyPursuitDelaySchemaResponse.parse(raw['delay_from_previous_attempt']),
      body: raw['body'],
    };
  },
  ['key', 'body'],
);

/**
 * Cast schema for mapping the StrategyMessagePursuitStepSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyMessagePursuitStepSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      delay_from_previous_attempt:
        raw['delay_from_previous_attempt'] == null
          ? raw['delay_from_previous_attempt']
          : strategyPursuitDelaySchemaRequest.parse(raw['delay_from_previous_attempt']),
      body: raw['body'],
    };
  },
  ['key', 'body'],
);
