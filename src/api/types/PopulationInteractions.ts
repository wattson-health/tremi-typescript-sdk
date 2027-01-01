import * as core from '../../core';
import { PopulateRow, populateRow, populateRowRequest, populateRowResponse } from './PopulateRow';
import { PageNodeRef, pageNodeRef, pageNodeRefRequest, pageNodeRefResponse } from './PageNodeRef';
import {
  ColumnChoice,
  columnChoice,
  columnChoiceRequest,
  columnChoiceResponse,
} from './ColumnChoice';
import {
  ColumnCompatibility,
  columnCompatibility,
  columnCompatibilityRequest,
  columnCompatibilityResponse,
} from './ColumnCompatibility';
import {
  PopulationFact,
  populationFact,
  populationFactRequest,
  populationFactResponse,
} from './PopulationFact';

/**
 * One form scope or one collection scope with unique ordered references.
 */
export interface PopulationInteractions {
  /** Form rows in order. Explicitly empty selects no rows. */
  rows?: PopulateRow[];
  /** One observed node, qualified by its page even in a single-page collection. */
  collection?: PageNodeRef;
  /** Fingerprint of the full selected collection used to verify saved column associations. */
  collection_layout?: string;
  /** Explicit column choices including clears. */
  columns?: ColumnChoice[];
  /** Distinct phone or email input keys with an additional compatible or channel-labelled column excluded from the offer. Values and labels stay in the browser. Can only prevent inference. */
  unoffered_recipients?: string[];
  /** Type compatibility descriptors, once per input and offered column. */
  column_evidence?: ColumnCompatibility[];
  /** Distinct records within this collection. Empty clears the target rows. */
  records?: PageNodeRef[];
  /** Explicit facts offered as form source descriptors. */
  facts?: PopulationFact[];
}

/**
 * Cast schema for the PopulationInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationInteractions = core.cast.identity<PopulationInteractions>();

/**
 * Cast schema for mapping API responses to the PopulationInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'rows',
    'collection',
    'collection_layout',
    'columns',
    'unoffered_recipients',
    'column_evidence',
    'records',
    'facts',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    rows: Array.isArray(raw['rows'])
      ? (raw['rows'] as any[]).map((v: any) => (v == null ? v : populateRowResponse.parse(v)))
      : (raw['rows'] as any),
    collection:
      raw['collection'] == null ? raw['collection'] : pageNodeRefResponse.parse(raw['collection']),
    collection_layout: raw['collection_layout'],
    columns: Array.isArray(raw['columns'])
      ? (raw['columns'] as any[]).map((v: any) => (v == null ? v : columnChoiceResponse.parse(v)))
      : (raw['columns'] as any),
    unoffered_recipients: raw['unoffered_recipients'],
    column_evidence: Array.isArray(raw['column_evidence'])
      ? (raw['column_evidence'] as any[]).map((v: any) =>
          v == null ? v : columnCompatibilityResponse.parse(v),
        )
      : (raw['column_evidence'] as any),
    records: Array.isArray(raw['records'])
      ? (raw['records'] as any[]).map((v: any) => (v == null ? v : pageNodeRefResponse.parse(v)))
      : (raw['records'] as any),
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : populationFactResponse.parse(v)))
      : (raw['facts'] as any),
  };
}, []);

/**
 * Cast schema for mapping the PopulationInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationInteractionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    rows: Array.isArray(raw['rows'])
      ? (raw['rows'] as any[]).map((v: any) => (v == null ? v : populateRowRequest.parse(v)))
      : (raw['rows'] as any),
    collection:
      raw['collection'] == null ? raw['collection'] : pageNodeRefRequest.parse(raw['collection']),
    collection_layout: raw['collection_layout'],
    columns: Array.isArray(raw['columns'])
      ? (raw['columns'] as any[]).map((v: any) => (v == null ? v : columnChoiceRequest.parse(v)))
      : (raw['columns'] as any),
    unoffered_recipients: raw['unoffered_recipients'],
    column_evidence: Array.isArray(raw['column_evidence'])
      ? (raw['column_evidence'] as any[]).map((v: any) =>
          v == null ? v : columnCompatibilityRequest.parse(v),
        )
      : (raw['column_evidence'] as any),
    records: Array.isArray(raw['records'])
      ? (raw['records'] as any[]).map((v: any) => (v == null ? v : pageNodeRefRequest.parse(v)))
      : (raw['records'] as any),
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : populationFactRequest.parse(v)))
      : (raw['facts'] as any),
  };
}, []);
