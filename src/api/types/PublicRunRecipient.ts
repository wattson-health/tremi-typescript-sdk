import * as core from '../../core';

/**
 * Bounded run identification from permitted communication destinations and selected values.
 */
export interface PublicRunRecipient {
  /** Names of saved contacts matched by visible destinations in this run's organization. An empty list means no eligible saved name. Several names can match the same run. */
  contact_names: string[];
  /** Configured run display name from a safe scalar input or string metadata value when no eligible saved contact name exists. Null for unselected, unavailable, protected or derived sources. */
  contact_name_fallback: string | null;
  /** Run-wide phone destination, or null when no eligible visible number is available. */
  phone_number: string | null;
  /** Run-wide email destination, or null when no eligible visible email is available. */
  email: string | null;
}

/**
 * Cast schema for the PublicRunRecipient model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicRunRecipient = core.cast.identity<PublicRunRecipient>();

/**
 * Cast schema for mapping API responses to the PublicRunRecipient application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicRunRecipientResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'contact_names',
      'contact_name_fallback',
      'phone_number',
      'email',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      contact_names: raw['contact_names'],
      contact_name_fallback: raw['contact_name_fallback'],
      phone_number: raw['phone_number'],
      email: raw['email'],
    };
  },
  ['contact_names', 'contact_name_fallback', 'phone_number', 'email'],
);

/**
 * Cast schema for mapping the PublicRunRecipient application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicRunRecipientRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      contact_names: raw['contact_names'],
      contact_name_fallback: raw['contact_name_fallback'],
      phone_number: raw['phone_number'],
      email: raw['email'],
    };
  },
  ['contact_names', 'contact_name_fallback', 'phone_number', 'email'],
);
