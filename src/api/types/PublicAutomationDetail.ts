import * as core from '../../core';
import { Status082Enum, status082Enum } from './Status082Enum';
import {
  PublicAutomationInput,
  publicAutomationInput,
  publicAutomationInputRequest,
  publicAutomationInputResponse,
} from './PublicAutomationInput';
import {
  PublishedStep,
  publishedStep,
  publishedStepRequest,
  publishedStepResponse,
} from './PublishedStep';

/**
 * Expose published input metadata without disclosing draft configuration or values.
 */
export interface PublicAutomationDetail {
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
  /** Ordered communication IDs for the current publication. Empty without Read / Run access or a publication. */
  published_steps?: PublishedStep[];
  /** Published datetime input that sets the requested first outreach time, or null when there is no designated input. If non-null, use that input instead of the run request's scheduled_at field, even when the input is optional. */
  scheduled_at_input?: string | null;
}

/**
 * Cast schema for the PublicAutomationDetail model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationDetail = core.cast.identity<PublicAutomationDetail>();

/**
 * Cast schema for mapping API responses to the PublicAutomationDetail application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationDetailResponse = core.cast.object(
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
      'published_steps',
      'scheduled_at_input',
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
      published_steps: Array.isArray(raw['published_steps'])
        ? (raw['published_steps'] as any[]).map((v: any) =>
            v == null ? v : publishedStepResponse.parse(v),
          )
        : (raw['published_steps'] as any),
      scheduled_at_input: raw['scheduled_at_input'],
    };
  },
  ['status'],
);

/**
 * Cast schema for mapping the PublicAutomationDetail application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationDetailRequest = core.cast.object(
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
      published_steps: Array.isArray(raw['published_steps'])
        ? (raw['published_steps'] as any[]).map((v: any) =>
            v == null ? v : publishedStepRequest.parse(v),
          )
        : (raw['published_steps'] as any),
      scheduled_at_input: raw['scheduled_at_input'],
    };
  },
  ['status'],
);
