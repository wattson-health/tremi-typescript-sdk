import * as core from '../../core';
import {
  PopulationRowRecord,
  populationRowRecord,
  populationRowRecordRequest,
  populationRowRecordResponse,
} from './PopulationRowRecord';
import {
  PopulationRowSlotsItem,
  populationRowSlotsItem,
  populationRowSlotsItemRequest,
  populationRowSlotsItemResponse,
} from './PopulationRowSlotsItem';
import { PopulationRowSlots } from './PopulationRowSlots';

/**
 * One form row with the exact requested slots in order.
 */
export interface PopulationRow {
  /** Request-local row identity. */
  row_ref: string;
  /** Underlying record, or null for a page form. */
  record: PopulationRowRecord | null;
  /** Exactly one result per requested input key. */
  slots: PopulationRowSlotsItem[];
}

export namespace PopulationRow {
  export interface Record_ {
    page_ref: PopulationRowRecord['page_ref'];
    ref: PopulationRowRecord['ref'];
  }
  export type Slots = PopulationRowSlots;
  export namespace Slots {
    export type Item = PopulationRowSlotsItem;
  }
}

/**
 * Cast schema for the PopulationRow model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationRow = core.cast.identity<PopulationRow>();

/**
 * Cast schema for mapping API responses to the PopulationRow application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationRowResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['row_ref', 'record', 'slots']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      row_ref: raw['row_ref'],
      record:
        raw['record'] == null ? raw['record'] : populationRowRecordResponse.parse(raw['record']),
      slots: raw['slots'],
    };
  },
  ['row_ref', 'record', 'slots'],
);

/**
 * Cast schema for mapping the PopulationRow application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationRowRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      row_ref: raw['row_ref'],
      record:
        raw['record'] == null ? raw['record'] : populationRowRecordRequest.parse(raw['record']),
      slots: raw['slots'],
    };
  },
  ['row_ref', 'record', 'slots'],
);
