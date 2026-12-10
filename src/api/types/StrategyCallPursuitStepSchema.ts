import * as core from '../../core';
import {
  StrategyPursuitDelaySchema,
  strategyPursuitDelaySchema,
  strategyPursuitDelaySchemaRequest,
  strategyPursuitDelaySchemaResponse,
} from './StrategyPursuitDelaySchema';
import {
  StrategyPromptFieldsSchema,
  strategyPromptFieldsSchema,
  strategyPromptFieldsSchemaRequest,
  strategyPromptFieldsSchemaResponse,
} from './StrategyPromptFieldsSchema';

/**
 * Configure a Retell phone-call pursuit attempt.

Call steps require an objective and a sequence-level phone destination.

Fields:
  channel: Communication channel discriminator; always ``call``.
  variables: Per-step Retell variables whose values interpolate run inputs.
  transfer_number: Optional managed-agent transfer destination template.
 */
export interface StrategyCallPursuitStepSchema {
  /** Stable identifier referenced by conditions and execution records. */
  key: string;
  /** Reuse Communication's delay contract under a Strategy schema identity.

A distinct class name prevents OpenAPI component-name collisions between
Communication's DRF-generated serializer and Strategy's full Pydantic schema
while preserving the exact validated field shape. */
  delay_from_previous_attempt?: StrategyPursuitDelaySchema;
  /** Named values supplied to the provider at the start of the outreach. */
  variables?: Record<string, string>;
  /** Named inputs used to assemble the agent's instructions. */
  prompt_fields?: StrategyPromptFieldsSchema | null;
  /** Phone number to which the agent may transfer the call. */
  transfer_number?: string | null;
}

/**
 * Cast schema for the StrategyCallPursuitStepSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCallPursuitStepSchema = core.cast.identity<StrategyCallPursuitStepSchema>();

/**
 * Cast schema for mapping API responses to the StrategyCallPursuitStepSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCallPursuitStepSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'delay_from_previous_attempt',
      'variables',
      'prompt_fields',
      'transfer_number',
    ]);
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
      variables: raw['variables'],
      prompt_fields:
        raw['prompt_fields'] == null
          ? raw['prompt_fields']
          : strategyPromptFieldsSchemaResponse.parse(raw['prompt_fields']),
      transfer_number: raw['transfer_number'],
    };
  },
  ['key'],
);

/**
 * Cast schema for mapping the StrategyCallPursuitStepSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCallPursuitStepSchemaRequest = core.cast.object(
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
      variables: raw['variables'],
      prompt_fields:
        raw['prompt_fields'] == null
          ? raw['prompt_fields']
          : strategyPromptFieldsSchemaRequest.parse(raw['prompt_fields']),
      transfer_number: raw['transfer_number'],
    };
  },
  ['key'],
);
