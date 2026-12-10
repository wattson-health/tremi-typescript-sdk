import * as core from '../../core';
import { Status082Enum, status082Enum } from './Status082Enum';

/**
 * Edit display metadata without changing the published executable configuration.
 */
export interface PublicAutomationMetadata {
  /** Stable UUID for this Strategy resource. */
  id?: string;
  /** Organization-visible name for this Strategy blueprint. */
  name: string;
  /** Optional explanation of the objective and intended use. */
  description?: string;
  /** * `draft` - Draft
   * `activating` - Activating
   * `enabled` - Enabled
   * `activation_failed` - Activation failed
   * `archived` - Archived */
  status: Status082Enum;
  /** Monotonic executable-config version managed by StrategyManager. */
  version?: number;
}

/**
 * Cast schema for the PublicAutomationMetadata model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationMetadata = core.cast.identity<PublicAutomationMetadata>();

/**
 * Cast schema for mapping API responses to the PublicAutomationMetadata application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationMetadataResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'name', 'description', 'status', 'version']);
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
      status: raw['status'],
      version: raw['version'],
    };
  },
  ['name', 'status'],
);

/**
 * Cast schema for mapping the PublicAutomationMetadata application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationMetadataRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      description: raw['description'],
      status: raw['status'],
      version: raw['version'],
    };
  },
  ['name', 'status'],
);
