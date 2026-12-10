import * as core from '../../core';
import {
  DraftInboundEntryPhoneNumberId,
  draftInboundEntryPhoneNumberId,
  draftInboundEntryPhoneNumberIdRequest,
  draftInboundEntryPhoneNumberIdResponse,
} from './DraftInboundEntryPhoneNumberId';
import {
  DraftInboundEntryChannelEnum,
  draftInboundEntryChannelEnum,
} from './DraftInboundEntryChannelEnum';
import {
  StrategyInboundInputSchema,
  strategyInboundInputSchema,
  strategyInboundInputSchemaRequest,
  strategyInboundInputSchemaResponse,
} from './StrategyInboundInputSchema';

/**
 * Keep incoming mappings and continuations while its number needs setup.
 */
export interface DraftInboundEntry {
  /** ID of an organization phone number eligible for this channel. */
  phone_number_id: DraftInboundEntryPhoneNumberId;
  channel: DraftInboundEntryChannelEnum;
  /** Key of the following configured step when this rule matches. */
  next_step_key?: string | null;
  /** Map from automation inputs to the values read from the source event or run. */
  input_mapping?: Record<string, StrategyInboundInputSchema>;
}

export namespace DraftInboundEntry {
  export type PhoneNumberId = DraftInboundEntryPhoneNumberId;
}

/**
 * Cast schema for the DraftInboundEntry model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftInboundEntry = core.cast.identity<DraftInboundEntry>();

/**
 * Cast schema for mapping API responses to the DraftInboundEntry application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftInboundEntryResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'phone_number_id',
      'channel',
      'next_step_key',
      'input_mapping',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      phone_number_id: raw['phone_number_id'],
      channel: raw['channel'],
      next_step_key: raw['next_step_key'],
      input_mapping:
        raw['input_mapping'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['input_mapping'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : strategyInboundInputSchemaResponse.parse(v),
                ],
              ),
            )
          : (raw['input_mapping'] as any),
    };
  },
  ['phone_number_id', 'channel'],
);

/**
 * Cast schema for mapping the DraftInboundEntry application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftInboundEntryRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      phone_number_id: raw['phone_number_id'],
      channel: raw['channel'],
      next_step_key: raw['next_step_key'],
      input_mapping:
        raw['input_mapping'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['input_mapping'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : strategyInboundInputSchemaRequest.parse(v),
                ],
              ),
            )
          : (raw['input_mapping'] as any),
    };
  },
  ['phone_number_id', 'channel'],
);
