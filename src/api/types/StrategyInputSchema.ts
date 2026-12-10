import * as core from '../../core';
import { StrategyInputTypeEnum, strategyInputTypeEnum } from './StrategyInputTypeEnum';
import {
  StrategyInputSchemaContactField,
  strategyInputSchemaContactField,
} from './StrategyInputSchemaContactField';

/**
 * Declare one typed value that must or may be supplied to a run.

Fields:
  key: Stable identifier used in ``{{key}}`` interpolation tokens.
  label: Human-readable name for authoring and run-creation interfaces.
  description: Optional guidance explaining what the caller should provide.
  type: Validation and normalization type for submitted values.
  required: Whether every run must provide this input.
  default: Canonical fallback used only for an optional input.
  choices: Allowed values for an ``enum`` input; empty for all other types.
  sensitive: Whether presentation and logging layers should redact the value.
  contact_field: Optional contact attribute used to prefill interactive run
    forms. This is a UI hint; execution still receives explicit typed inputs.
 */
export interface StrategyInputSchema {
  /** Stable identifier used in `{{key}}` interpolation tokens. */
  key: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** Supported types for values supplied when a Strategy run is created.

The type controls payload validation and canonical serialization before an
input is exposed to prompts, outbound content, and Retell dynamic variables. */
  type: StrategyInputTypeEnum;
  /** Whether the user must supply this input or property to finish setup or execution. */
  required?: boolean;
  /** Canonical fallback used only for an optional input. */
  default?: unknown | null;
  /** Allowed values when the field or input uses a fixed set of options. */
  choices?: string[];
  /** Whether the value is marked for masking in applicable views. */
  sensitive?: boolean;
  /** Contact attribute used when matching or displaying the recipient. */
  contact_field?: StrategyInputSchemaContactField | null;
}

export namespace StrategyInputSchema {
  export type ContactField = StrategyInputSchemaContactField;
  export const ContactField = StrategyInputSchemaContactField;
}

/**
 * Cast schema for the StrategyInputSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyInputSchema = core.cast.identity<StrategyInputSchema>();

/**
 * Cast schema for mapping API responses to the StrategyInputSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyInputSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'label',
      'description',
      'type',
      'required',
      'default',
      'choices',
      'sensitive',
      'contact_field',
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
      description: raw['description'],
      type: raw['type'],
      required: raw['required'],
      default: raw['default'],
      choices: raw['choices'],
      sensitive: raw['sensitive'],
      contact_field: raw['contact_field'],
    };
  },
  ['key', 'label', 'type'],
);

/**
 * Cast schema for mapping the StrategyInputSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyInputSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      label: raw['label'],
      description: raw['description'],
      type: raw['type'],
      required: raw['required'],
      default: raw['default'],
      choices: raw['choices'],
      sensitive: raw['sensitive'],
      contact_field: raw['contact_field'],
    };
  },
  ['key', 'label', 'type'],
);
