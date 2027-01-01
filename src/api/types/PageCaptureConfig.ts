import * as core from '../../core';

/**
 * Deployment-owned capture and transport overrides. Omission uses built-in defaults.
 */
export interface PageCaptureConfig {
  /** Standalone labeled facts, independent of repeated records. Default 100. */
  max_facts?: number;
  /** Additional visible label and value pairs. Default 60 in the current Chrome extension. */
  max_visible_pairs?: number;
  /** Short visible text blocks. Default 12. */
  max_text_blocks?: number;
  /** Page headings. Default 6. */
  max_headings?: number;
  /** Editable controls offered for review, independent of observed fields. Default 20. */
  max_controls?: number;
  /** Repeated groups per page. Default 8. */
  max_collections?: number;
  /** Records observed per group, independent of run admission. Default 2000. */
  max_records_per_collection?: number;
  /** Fields observed per repeated record. Default 32. */
  max_fields_per_record?: number;
  /** Candidates inspected per ordinary scan. Collection traversal has separate bounds. Default 224 in the current Chrome extension. */
  max_candidates_per_scan?: number;
  /** UTF-16 units per field label. Default 96. */
  max_label_length?: number;
  /** UTF-16 units per observed value. Longer values cannot be used as complete evidence. Default 512. */
  max_value_length?: number;
  /** UTF-16 units of browser selection. Default 512. */
  max_selection_length?: number;
  /** Options observed per native control. Default 40. */
  max_options_per_control?: number;
  /** UTF-16 units per heading or page title. Default 160. */
  max_heading_length?: number;
  /** UTF-16 units per short text block or loose visible pair. Default 180. */
  max_text_length?: number;
  /** Combined page evidence in compact UTF-8 JSON. The server enforces this limit across all pages. Default 1,048,576 bytes. */
  max_page_evidence_bytes?: number;
  /** Nodes per page and across all pages together. The server enforces this limit. Default 16,384 nodes. */
  max_page_nodes?: number;
  /** Managed operation body size. The server enforces this limit independently on transmitted and decoded bodies. Default 2,097,152 bytes. */
  max_operation_request_bytes?: number;
  /** The Chrome extension compresses serialized operation JSON above this UTF-8 byte count. The server accepts either encoding within its size limits. Default 65,536 bytes. */
  gzip_threshold_bytes?: number;
}

/**
 * Cast schema for the PageCaptureConfig model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pageCaptureConfig = core.cast.identity<PageCaptureConfig>();

/**
 * Cast schema for mapping API responses to the PageCaptureConfig application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pageCaptureConfigResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'max_facts',
    'max_visible_pairs',
    'max_text_blocks',
    'max_headings',
    'max_controls',
    'max_collections',
    'max_records_per_collection',
    'max_fields_per_record',
    'max_candidates_per_scan',
    'max_label_length',
    'max_value_length',
    'max_selection_length',
    'max_options_per_control',
    'max_heading_length',
    'max_text_length',
    'max_page_evidence_bytes',
    'max_page_nodes',
    'max_operation_request_bytes',
    'gzip_threshold_bytes',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    max_facts: raw['max_facts'],
    max_visible_pairs: raw['max_visible_pairs'],
    max_text_blocks: raw['max_text_blocks'],
    max_headings: raw['max_headings'],
    max_controls: raw['max_controls'],
    max_collections: raw['max_collections'],
    max_records_per_collection: raw['max_records_per_collection'],
    max_fields_per_record: raw['max_fields_per_record'],
    max_candidates_per_scan: raw['max_candidates_per_scan'],
    max_label_length: raw['max_label_length'],
    max_value_length: raw['max_value_length'],
    max_selection_length: raw['max_selection_length'],
    max_options_per_control: raw['max_options_per_control'],
    max_heading_length: raw['max_heading_length'],
    max_text_length: raw['max_text_length'],
    max_page_evidence_bytes: raw['max_page_evidence_bytes'],
    max_page_nodes: raw['max_page_nodes'],
    max_operation_request_bytes: raw['max_operation_request_bytes'],
    gzip_threshold_bytes: raw['gzip_threshold_bytes'],
  };
}, []);

/**
 * Cast schema for mapping the PageCaptureConfig application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pageCaptureConfigRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    max_facts: raw['max_facts'],
    max_visible_pairs: raw['max_visible_pairs'],
    max_text_blocks: raw['max_text_blocks'],
    max_headings: raw['max_headings'],
    max_controls: raw['max_controls'],
    max_collections: raw['max_collections'],
    max_records_per_collection: raw['max_records_per_collection'],
    max_fields_per_record: raw['max_fields_per_record'],
    max_candidates_per_scan: raw['max_candidates_per_scan'],
    max_label_length: raw['max_label_length'],
    max_value_length: raw['max_value_length'],
    max_selection_length: raw['max_selection_length'],
    max_options_per_control: raw['max_options_per_control'],
    max_heading_length: raw['max_heading_length'],
    max_text_length: raw['max_text_length'],
    max_page_evidence_bytes: raw['max_page_evidence_bytes'],
    max_page_nodes: raw['max_page_nodes'],
    max_operation_request_bytes: raw['max_operation_request_bytes'],
    gzip_threshold_bytes: raw['gzip_threshold_bytes'],
  };
}, []);
