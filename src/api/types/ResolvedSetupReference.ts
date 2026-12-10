import * as core from '../../core';
import {
  ResolvedSetupReferencePathItem,
  resolvedSetupReferencePathItem,
  resolvedSetupReferencePathItemRequest,
  resolvedSetupReferencePathItemResponse,
} from './ResolvedSetupReferencePathItem';
import {
  ResolvedSetupReferenceResourceId,
  resolvedSetupReferenceResourceId,
  resolvedSetupReferenceResourceIdRequest,
  resolvedSetupReferenceResourceIdResponse,
} from './ResolvedSetupReferenceResourceId';
import { ResolvedSetupReferencePath } from './ResolvedSetupReferencePath';

/**
 * Associate a resolved workflow field with its still-editable setup resource.

The last materialized ID guards against overwriting a manual replacement.
Paths address only schema-owned resource positions, with stable action keys.
These local bindings never appear in portable recipe documents.
 */
export interface ResolvedSetupReference {
  /** Path to the affected configuration field or value inside the relevant document. */
  path: ResolvedSetupReferencePathItem[];
  /** Stable resource slot key used in draft references and setup bindings. */
  resource_key: string;
  /** Identifier of the selected organization-owned setup resource. */
  resource_id: ResolvedSetupReferenceResourceId;
}

export namespace ResolvedSetupReference {
  export type Path = ResolvedSetupReferencePath;
  export namespace Path {
    export type Item = ResolvedSetupReferencePathItem;
  }
  export type ResourceId = ResolvedSetupReferenceResourceId;
}

/**
 * Cast schema for the ResolvedSetupReference model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const resolvedSetupReference = core.cast.identity<ResolvedSetupReference>();

/**
 * Cast schema for mapping API responses to the ResolvedSetupReference application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const resolvedSetupReferenceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['path', 'resource_key', 'resource_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      path: raw['path'],
      resource_key: raw['resource_key'],
      resource_id: raw['resource_id'],
    };
  },
  ['path', 'resource_key', 'resource_id'],
);

/**
 * Cast schema for mapping the ResolvedSetupReference application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const resolvedSetupReferenceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      path: raw['path'],
      resource_key: raw['resource_key'],
      resource_id: raw['resource_id'],
    };
  },
  ['path', 'resource_key', 'resource_id'],
);
