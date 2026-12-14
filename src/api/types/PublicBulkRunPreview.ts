import * as core from '../../core';
import {
  PublicBulkRunPreviewRow,
  publicBulkRunPreviewRow,
  publicBulkRunPreviewRowRequest,
  publicBulkRunPreviewRowResponse,
} from './PublicBulkRunPreviewRow';

export const publicBulkRunPreview = core.cast.identity<PublicBulkRunPreview>();

export interface PublicBulkRunPreview {
  valid: boolean;
  metadata?: Record<string, unknown>;
  errors: string[];
  rows: PublicBulkRunPreviewRow[];
}

export const publicBulkRunPreviewResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['valid', 'metadata', 'errors', 'rows']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      valid: raw['valid'],
      metadata: raw['metadata'],
      errors: raw['errors'],
      rows: Array.isArray(raw['rows'])
        ? (raw['rows'] as any[]).map((v: any) =>
            v == null ? v : publicBulkRunPreviewRowResponse.parse(v),
          )
        : (raw['rows'] as any),
    };
  },
  ['valid', 'errors', 'rows'],
);

export const publicBulkRunPreviewRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      valid: raw['valid'],
      metadata: raw['metadata'],
      errors: raw['errors'],
      rows: Array.isArray(raw['rows'])
        ? (raw['rows'] as any[]).map((v: any) =>
            v == null ? v : publicBulkRunPreviewRowRequest.parse(v),
          )
        : (raw['rows'] as any),
    };
  },
  ['valid', 'errors', 'rows'],
);
