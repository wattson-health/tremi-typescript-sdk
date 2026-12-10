import * as core from '../../core';
import { BulkRunSpacingModeEnum, bulkRunSpacingModeEnum } from './BulkRunSpacingModeEnum';

/**
 * One-time scheduling controls, interpreted before workflow input defaults.
 */
export interface BulkRunSpacing {
  /** * `normal` - normal
   * `range` - range
   * `interval` - interval */
  mode?: BulkRunSpacingModeEnum;
  /** Start time used by the chosen batch spacing mode. */
  start_at?: string;
  /** End time of the requested scheduling range, interpreted in the supplied timezone. */
  end_at?: string;
  /** Minutes between scheduled rows when interval spacing is selected. */
  interval_minutes?: number;
}

/**
 * Cast schema for the BulkRunSpacing model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const bulkRunSpacing = core.cast.identity<BulkRunSpacing>();

/**
 * Cast schema for mapping API responses to the BulkRunSpacing application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const bulkRunSpacingResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['mode', 'start_at', 'end_at', 'interval_minutes']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    mode: raw['mode'],
    start_at: raw['start_at'],
    end_at: raw['end_at'],
    interval_minutes: raw['interval_minutes'],
  };
}, []);

/**
 * Cast schema for mapping the BulkRunSpacing application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const bulkRunSpacingRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    mode: raw['mode'],
    start_at: raw['start_at'],
    end_at: raw['end_at'],
    interval_minutes: raw['interval_minutes'],
  };
}, []);
