import * as core from '../../core';

/**
 * Client-safe availability for one product operation.
 */
export interface AiAvailability {
  /** Stable managed operation ID. */
  operation: string;
  /** Product capability owning the operation. */
  capability: string;
  /** Whether the operation is enabled and the provider is configured. */
  available: boolean;
}

/**
 * Cast schema for the AiAvailability model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const aiAvailability = core.cast.identity<AiAvailability>();

/**
 * Cast schema for mapping API responses to the AiAvailability application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const aiAvailabilityResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['operation', 'capability', 'available']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      operation: raw['operation'],
      capability: raw['capability'],
      available: raw['available'],
    };
  },
  ['operation', 'capability', 'available'],
);

/**
 * Cast schema for mapping the AiAvailability application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const aiAvailabilityRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      operation: raw['operation'],
      capability: raw['capability'],
      available: raw['available'],
    };
  },
  ['operation', 'capability', 'available'],
);
