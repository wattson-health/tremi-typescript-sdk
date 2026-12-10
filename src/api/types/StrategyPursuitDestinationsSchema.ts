import * as core from '../../core';

/**
 * Reference the shared recipients frozen onto a Communication sequence.

Communication owns one phone recipient for Call, Chat, and Message dispatches
and one email recipient for Email dispatches. Strategy mirrors that contract
instead of allowing individual pursuit steps to select different recipients.

Fields:
  phone_number_input: Required phone-number input used by every phone-based
    pursuit step, or ``None`` when the sequence has no such step.
  email_input: Required email input used by every email pursuit step, or
    ``None`` when the sequence has no email step.
 */
export interface StrategyPursuitDestinationsSchema {
  /** Key of the run input supplying the recipient's phone number. */
  phone_number_input?: string | null;
  /** Key of the automation input that supplies an email address at run time. */
  email_input?: string | null;
}

/**
 * Cast schema for the StrategyPursuitDestinationsSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyPursuitDestinationsSchema =
  core.cast.identity<StrategyPursuitDestinationsSchema>();

/**
 * Cast schema for mapping API responses to the StrategyPursuitDestinationsSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyPursuitDestinationsSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['phone_number_input', 'email_input']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    phone_number_input: raw['phone_number_input'],
    email_input: raw['email_input'],
  };
}, []);

/**
 * Cast schema for mapping the StrategyPursuitDestinationsSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyPursuitDestinationsSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { phone_number_input: raw['phone_number_input'], email_input: raw['email_input'] };
}, []);
