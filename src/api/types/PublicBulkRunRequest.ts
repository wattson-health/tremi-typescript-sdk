import * as core from '../../core';
import {
  BulkRunSpacing,
  bulkRunSpacing,
  bulkRunSpacingRequest,
  bulkRunSpacingResponse,
} from './BulkRunSpacing';
import { BulkRunRow, bulkRunRow, bulkRunRowRequest, bulkRunRowResponse } from './BulkRunRow';

/**
 * Accept the last reviewed automation version and an ordered batch of inputs.
 */
export interface PublicBulkRunRequest {
  /** Optional workflow group name; blank uses the workflow name and import time. */
  group_name?: string;
  /** Caller-owned JSON values stored on the batch as a whole. Each row can supply its own metadata. */
  metadata?: Record<string, unknown>;
  /** IANA timezone used to interpret local dates and times. */
  timezone: string;
  /** One-time scheduling controls, interpreted before workflow input defaults. */
  spacing: BulkRunSpacing;
  /** Each row_id and each position must be unique across the batch, including unselected rows. Only selected rows can produce runs. */
  rows: BulkRunRow[];
  /** Numbered, published automation configuration to execute or inspect. */
  automation_version: number;
}

/**
 * Cast schema for the PublicBulkRunRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicBulkRunRequest = core.cast.identity<PublicBulkRunRequest>();

/**
 * Cast schema for mapping API responses to the PublicBulkRunRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicBulkRunRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'group_name',
      'metadata',
      'timezone',
      'spacing',
      'rows',
      'automation_version',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      group_name: raw['group_name'],
      metadata: raw['metadata'],
      timezone: raw['timezone'],
      spacing:
        raw['spacing'] == null ? raw['spacing'] : bulkRunSpacingResponse.parse(raw['spacing']),
      rows: Array.isArray(raw['rows'])
        ? (raw['rows'] as any[]).map((v: any) => (v == null ? v : bulkRunRowResponse.parse(v)))
        : (raw['rows'] as any),
      automation_version: raw['automation_version'],
    };
  },
  ['timezone', 'spacing', 'rows', 'automation_version'],
);

/**
 * Cast schema for mapping the PublicBulkRunRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicBulkRunRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      group_name: raw['group_name'],
      metadata: raw['metadata'],
      timezone: raw['timezone'],
      spacing:
        raw['spacing'] == null ? raw['spacing'] : bulkRunSpacingRequest.parse(raw['spacing']),
      rows: Array.isArray(raw['rows'])
        ? (raw['rows'] as any[]).map((v: any) => (v == null ? v : bulkRunRowRequest.parse(v)))
        : (raw['rows'] as any),
      automation_version: raw['automation_version'],
    };
  },
  ['timezone', 'spacing', 'rows', 'automation_version'],
);
