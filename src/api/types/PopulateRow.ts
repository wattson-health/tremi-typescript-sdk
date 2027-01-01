import * as core from '../../core';
import { PageNodeRef, pageNodeRef, pageNodeRefRequest, pageNodeRefResponse } from './PageNodeRef';
import {
  PopulationInputState,
  populationInputState,
  populationInputStateRequest,
  populationInputStateResponse,
} from './PopulationInputState';
import {
  SourceReference,
  sourceReference,
  sourceReferenceRequest,
  sourceReferenceResponse,
} from './SourceReference';
import {
  ConfirmedSource,
  confirmedSource,
  confirmedSourceRequest,
  confirmedSourceResponse,
} from './ConfirmedSource';
import {
  SourceCompatibility,
  sourceCompatibility,
  sourceCompatibilityRequest,
  sourceCompatibilityResponse,
} from './SourceCompatibility';

/**
 * One form row and its ordered inputs and exact eligible source scope.
 */
export interface PopulateRow {
  /** Unique request-local form row identity. */
  row_ref: string;
  /** Exact captured record, or null for single-page form evidence. */
  record: PageNodeRef | null;
  /** Page scope for the form. A record, when supplied, must belong to this page. */
  page_ref?: string;
  /** Distinct input keys in form order. Empty selects no inputs. */
  input_keys: string[];
  /** Protected and blank input states without values. */
  states?: PopulationInputState[];
  /** Exact eligible sources. Empty excludes every source. Omit to use the chosen row or form only. */
  sources?: SourceReference[];
  /** Previously confirmed relationships resolved to current form sources. */
  confirmed?: ConfirmedSource[];
  /** Non-value eligibility evidence for each observed candidate and input. */
  compatibility?: SourceCompatibility[];
}

/**
 * Cast schema for the PopulateRow model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populateRow = core.cast.identity<PopulateRow>();

/**
 * Cast schema for mapping API responses to the PopulateRow application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populateRowResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'row_ref',
      'record',
      'page_ref',
      'input_keys',
      'states',
      'sources',
      'confirmed',
      'compatibility',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      row_ref: raw['row_ref'],
      record: raw['record'] == null ? raw['record'] : pageNodeRefResponse.parse(raw['record']),
      page_ref: raw['page_ref'],
      input_keys: raw['input_keys'],
      states: Array.isArray(raw['states'])
        ? (raw['states'] as any[]).map((v: any) =>
            v == null ? v : populationInputStateResponse.parse(v),
          )
        : (raw['states'] as any),
      sources: Array.isArray(raw['sources'])
        ? (raw['sources'] as any[]).map((v: any) =>
            v == null ? v : sourceReferenceResponse.parse(v),
          )
        : (raw['sources'] as any),
      confirmed: Array.isArray(raw['confirmed'])
        ? (raw['confirmed'] as any[]).map((v: any) =>
            v == null ? v : confirmedSourceResponse.parse(v),
          )
        : (raw['confirmed'] as any),
      compatibility: Array.isArray(raw['compatibility'])
        ? (raw['compatibility'] as any[]).map((v: any) =>
            v == null ? v : sourceCompatibilityResponse.parse(v),
          )
        : (raw['compatibility'] as any),
    };
  },
  ['row_ref', 'record', 'input_keys'],
);

/**
 * Cast schema for mapping the PopulateRow application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populateRowRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      row_ref: raw['row_ref'],
      record: raw['record'] == null ? raw['record'] : pageNodeRefRequest.parse(raw['record']),
      page_ref: raw['page_ref'],
      input_keys: raw['input_keys'],
      states: Array.isArray(raw['states'])
        ? (raw['states'] as any[]).map((v: any) =>
            v == null ? v : populationInputStateRequest.parse(v),
          )
        : (raw['states'] as any),
      sources: Array.isArray(raw['sources'])
        ? (raw['sources'] as any[]).map((v: any) =>
            v == null ? v : sourceReferenceRequest.parse(v),
          )
        : (raw['sources'] as any),
      confirmed: Array.isArray(raw['confirmed'])
        ? (raw['confirmed'] as any[]).map((v: any) =>
            v == null ? v : confirmedSourceRequest.parse(v),
          )
        : (raw['confirmed'] as any),
      compatibility: Array.isArray(raw['compatibility'])
        ? (raw['compatibility'] as any[]).map((v: any) =>
            v == null ? v : sourceCompatibilityRequest.parse(v),
          )
        : (raw['compatibility'] as any),
    };
  },
  ['row_ref', 'record', 'input_keys'],
);
