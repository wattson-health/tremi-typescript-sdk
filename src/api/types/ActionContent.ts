import * as core from '../../core';
import { Kind3F9Enum, kind3F9Enum } from './Kind3F9Enum';
import {
  ActionMapping,
  actionMapping,
  actionMappingRequest,
  actionMappingResponse,
} from './ActionMapping';
import { ActionContentOutcome, actionContentOutcome } from './ActionContentOutcome';
import { ActionContentBodyFormat, actionContentBodyFormat } from './ActionContentBodyFormat';

/**
 * Only the approved delta to one completion action.
 */
export interface ActionContent {
  kind: Kind3F9Enum;
  /** New target resource, or null to preserve the current choice. */
  target: string | null;
  /** Explicit mapping changes. A null source clears a mapping. A literal source can carry a null value. */
  mappings: ActionMapping[];
  /** Updated outcome trigger, or null to preserve the current choice. */
  outcome: ActionContentOutcome | null;
  /** Updated HTTP body format, or null to preserve the current choice. */
  body_format: ActionContentBodyFormat | null;
}

export namespace ActionContent {
  export type Outcome = ActionContentOutcome;
  export const Outcome = ActionContentOutcome;
  export type BodyFormat = ActionContentBodyFormat;
  export const BodyFormat = ActionContentBodyFormat;
}

/**
 * Cast schema for the ActionContent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionContent = core.cast.identity<ActionContent>();

/**
 * Cast schema for mapping API responses to the ActionContent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionContentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'kind',
      'target',
      'mappings',
      'outcome',
      'body_format',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      kind: raw['kind'],
      target: raw['target'],
      mappings: Array.isArray(raw['mappings'])
        ? (raw['mappings'] as any[]).map((v: any) =>
            v == null ? v : actionMappingResponse.parse(v),
          )
        : (raw['mappings'] as any),
      outcome: raw['outcome'],
      body_format: raw['body_format'],
    };
  },
  ['kind', 'target', 'mappings', 'outcome', 'body_format'],
);

/**
 * Cast schema for mapping the ActionContent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionContentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      kind: raw['kind'],
      target: raw['target'],
      mappings: Array.isArray(raw['mappings'])
        ? (raw['mappings'] as any[]).map((v: any) =>
            v == null ? v : actionMappingRequest.parse(v),
          )
        : (raw['mappings'] as any),
      outcome: raw['outcome'],
      body_format: raw['body_format'],
    };
  },
  ['kind', 'target', 'mappings', 'outcome', 'body_format'],
);
