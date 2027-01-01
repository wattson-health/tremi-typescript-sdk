import * as core from '../../core';
import {
  SourceReference,
  sourceReference,
  sourceReferenceRequest,
  sourceReferenceResponse,
} from './SourceReference';
import { State75AEnum, state75AEnum } from './State75AEnum';
import { ConversionsEnum, conversionsEnum } from './ConversionsEnum';

/**
 * Report type validity, absence and equality without transporting record values.
 */
export interface SourceCompatibility {
  /** Requested input key. */
  key: string;
  /** A field or supplied fact as the source of a form input. */
  source: SourceReference;
  /** * `compatible` - compatible
   * `missing` - missing
   * `invalid` - invalid
   * `unavailable` - unavailable */
  state: State75AEnum;
  /** Opaque equivalence class within one row and input, never a value or durable hash. */
  equality?: string;
  /** Closed name-part conversions available on this source. */
  conversions?: ConversionsEnum[];
}

/**
 * Cast schema for the SourceCompatibility model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sourceCompatibility = core.cast.identity<SourceCompatibility>();

/**
 * Cast schema for mapping API responses to the SourceCompatibility application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sourceCompatibilityResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'source', 'state', 'equality', 'conversions']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : sourceReferenceResponse.parse(raw['source']),
      state: raw['state'],
      equality: raw['equality'],
      conversions: raw['conversions'],
    };
  },
  ['key', 'source', 'state'],
);

/**
 * Cast schema for mapping the SourceCompatibility application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sourceCompatibilityRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : sourceReferenceRequest.parse(raw['source']),
      state: raw['state'],
      equality: raw['equality'],
      conversions: raw['conversions'],
    };
  },
  ['key', 'source', 'state'],
);
