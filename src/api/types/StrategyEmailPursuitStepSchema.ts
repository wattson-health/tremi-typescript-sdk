import * as core from '../../core';
import {
  StrategyPursuitDelaySchema,
  strategyPursuitDelaySchema,
  strategyPursuitDelaySchemaRequest,
  strategyPursuitDelaySchemaResponse,
} from './StrategyPursuitDelaySchema';

/**
 * Configure an email pursuit attempt.

Fields:
  channel: Communication channel discriminator; always ``email``.
  subject: Interpolatable email subject.
  body: Interpolatable plain-text email body.
  cc: Optional additional-recipient templates, one email address per entry.
    Blank rendered entries are omitted when the run's delivery is frozen.
 */
export interface StrategyEmailPursuitStepSchema {
  /** Stable identifier referenced by conditions and execution records. */
  key: string;
  /** Reuse Communication's delay contract under a Strategy schema identity.

A distinct class name prevents OpenAPI component-name collisions between
Communication's DRF-generated serializer and Strategy's full Pydantic schema
while preserving the exact validated field shape. */
  delay_from_previous_attempt?: StrategyPursuitDelaySchema;
  /** Subject line of the rendered email. */
  subject: string;
  /** Text body delivered or prepared for this message. */
  body: string;
  /** Additional recipient addresses for the email, when configured. */
  cc?: string[];
}

/**
 * Cast schema for the StrategyEmailPursuitStepSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyEmailPursuitStepSchema = core.cast.identity<StrategyEmailPursuitStepSchema>();

/**
 * Cast schema for mapping API responses to the StrategyEmailPursuitStepSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyEmailPursuitStepSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'delay_from_previous_attempt',
      'subject',
      'body',
      'cc',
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
      subject: raw['subject'],
      body: raw['body'],
      cc: raw['cc'],
    };
  },
  ['key', 'subject', 'body'],
);

/**
 * Cast schema for mapping the StrategyEmailPursuitStepSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyEmailPursuitStepSchemaRequest = core.cast.object(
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
      subject: raw['subject'],
      body: raw['body'],
      cc: raw['cc'],
    };
  },
  ['key', 'subject', 'body'],
);
