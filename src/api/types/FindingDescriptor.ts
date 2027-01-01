import * as core from '../../core';
import { Type2C7Enum, type2C7Enum } from './Type2C7Enum';
import {
  FindingOrigin,
  findingOrigin,
  findingOriginRequest,
  findingOriginResponse,
} from './FindingOrigin';

/**
 * Descriptor identity independent of keys repeated across attempts.
 */
export interface FindingDescriptor {
  /** Unique finding key used to identify the suggested pair. */
  key: string;
  /** Display label of the approved finding. */
  label: string;
  type: Type2C7Enum;
  /** Meaning of this finding. */
  description?: string;
  /** Allowed enum labels in display order. Omit for other types. */
  choices?: string[];
  /** Unique request-local finding identity. */
  ref: string;
  /** Tie a descriptor to the exact run and owning result class. */
  origin?: FindingOrigin;
}

/**
 * Cast schema for the FindingDescriptor model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const findingDescriptor = core.cast.identity<FindingDescriptor>();

/**
 * Cast schema for mapping API responses to the FindingDescriptor application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const findingDescriptorResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'label',
      'type',
      'description',
      'choices',
      'ref',
      'origin',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      label: raw['label'],
      type: raw['type'],
      description: raw['description'],
      choices: raw['choices'],
      ref: raw['ref'],
      origin: raw['origin'] == null ? raw['origin'] : findingOriginResponse.parse(raw['origin']),
    };
  },
  ['key', 'label', 'type', 'ref'],
);

/**
 * Cast schema for mapping the FindingDescriptor application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const findingDescriptorRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      label: raw['label'],
      type: raw['type'],
      description: raw['description'],
      choices: raw['choices'],
      ref: raw['ref'],
      origin: raw['origin'] == null ? raw['origin'] : findingOriginRequest.parse(raw['origin']),
    };
  },
  ['key', 'label', 'type', 'ref'],
);
