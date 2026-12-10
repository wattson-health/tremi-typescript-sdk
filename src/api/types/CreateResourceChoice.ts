import * as core from '../../core';
import { CreateResourceChoiceMode, createResourceChoiceMode } from './CreateResourceChoiceMode';

/**
 * Retain partially entered configuration until the user finishes setup.

ready requests provider validation and draft creation on the next workflow
save. configuration_state_id is local and never enters recipe exports.
 */
export interface CreateResourceChoice {
  /** Scheduling, authentication, or execution option selected for this setting. */
  mode?: 'create';
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Values supplied for the selected component's configurable properties. */
  configured_properties?: Record<string, unknown>;
  /** Display labels saved for the selected option values. */
  configured_property_labels?: Record<string, string>;
  /** Provider state token that links dependent option lookups to the configuration being edited. */
  configuration_state_id?: string;
  /** Whether this configuration is ready for the requested operation. */
  ready?: boolean;
}

export namespace CreateResourceChoice {
  export type Mode = CreateResourceChoiceMode;
  export const Mode = CreateResourceChoiceMode;
}

/**
 * Cast schema for the CreateResourceChoice model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createResourceChoice = core.cast.identity<CreateResourceChoice>();

/**
 * Cast schema for mapping API responses to the CreateResourceChoice application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createResourceChoiceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'mode',
      'name',
      'configured_properties',
      'configured_property_labels',
      'configuration_state_id',
      'ready',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      mode: raw['mode'],
      name: raw['name'],
      configured_properties: raw['configured_properties'],
      configured_property_labels: raw['configured_property_labels'],
      configuration_state_id: raw['configuration_state_id'],
      ready: raw['ready'],
    };
  },
  ['name'],
);

/**
 * Cast schema for mapping the CreateResourceChoice application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createResourceChoiceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      mode: raw['mode'],
      name: raw['name'],
      configured_properties: raw['configured_properties'],
      configured_property_labels: raw['configured_property_labels'],
      configuration_state_id: raw['configuration_state_id'],
      ready: raw['ready'],
    };
  },
  ['name'],
);
