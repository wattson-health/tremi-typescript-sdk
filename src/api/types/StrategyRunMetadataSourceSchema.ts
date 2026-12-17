import * as core from '../../core';
import {
  StrategyRunMetadataSourceSchemaType,
  strategyRunMetadataSourceSchemaType,
} from './StrategyRunMetadataSourceSchemaType';

/**
 * Display the current string value of one caller-owned metadata key.

The key can be chosen before any run exists. Each run supplies its own value.
 */
export interface StrategyRunMetadataSourceSchema {
  /** Select caller-supplied run metadata for a contact fallback or automation badge. */
  type: 'run_metadata';
  /** Exact, case-sensitive top-level key in this run's metadata. Choose a nonblank key without NUL. Missing, blank and non-string values are skipped. */
  metadata_key: string;
}

export namespace StrategyRunMetadataSourceSchema {
  export type Type = StrategyRunMetadataSourceSchemaType;
  export const Type = StrategyRunMetadataSourceSchemaType;
}

/**
 * Cast schema for the StrategyRunMetadataSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRunMetadataSourceSchema =
  core.cast.identity<StrategyRunMetadataSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyRunMetadataSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRunMetadataSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'metadata_key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, type: raw['type'], metadata_key: raw['metadata_key'] };
  },
  ['type', 'metadata_key'],
);

/**
 * Cast schema for mapping the StrategyRunMetadataSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRunMetadataSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { type: raw['type'], metadata_key: raw['metadata_key'] };
  },
  ['type', 'metadata_key'],
);
