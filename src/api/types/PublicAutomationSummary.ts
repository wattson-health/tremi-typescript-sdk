import * as core from '../../core';
import { Status082Enum, status082Enum } from './Status082Enum';
import {
  PublicAutomationInput,
  publicAutomationInput,
  publicAutomationInputRequest,
  publicAutomationInputResponse,
} from './PublicAutomationInput';

/**
 * Expose current metadata and published inputs across all lifecycle statuses.
 */
export interface PublicAutomationSummary {
  /** Stable UUID for this Strategy resource. */
  id?: string;
  /** Organization-visible name for this Strategy blueprint. */
  name?: string;
  /** Optional explanation of the objective and intended use. */
  description?: string;
  /** Current caller-owned values shared with workspace readers, independent of publication. */
  metadata?: Record<string, unknown>;
  /** Report the runnable version when a publication exists. */
  version?: number;
  /** * `draft` - Draft
   * `activating` - Activating
   * `enabled` - Enabled
   * `activation_failed` - Activation failed
   * `archived` - Archived */
  status: Status082Enum;
  /** Selected publication number, including when disabled. Null means no publication. */
  published_version?: number | null;
  /** Published run inputs in declaration order. Empty for zero inputs or no publication. */
  inputs?: PublicAutomationInput[];
}

/**
 * Cast schema for the PublicAutomationSummary model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationSummary = core.cast.identity<PublicAutomationSummary>();

/**
 * Cast schema for mapping API responses to the PublicAutomationSummary application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationSummaryResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'name',
      'description',
      'metadata',
      'version',
      'status',
      'published_version',
      'inputs',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      name: raw['name'],
      description: raw['description'],
      metadata: raw['metadata'],
      version: raw['version'],
      status: raw['status'],
      published_version: raw['published_version'],
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) =>
            v == null ? v : publicAutomationInputResponse.parse(v),
          )
        : (raw['inputs'] as any),
    };
  },
  ['status'],
);

/**
 * Cast schema for mapping the PublicAutomationSummary application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationSummaryRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      description: raw['description'],
      metadata: raw['metadata'],
      version: raw['version'],
      status: raw['status'],
      published_version: raw['published_version'],
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) =>
            v == null ? v : publicAutomationInputRequest.parse(v),
          )
        : (raw['inputs'] as any),
    };
  },
  ['status'],
);
