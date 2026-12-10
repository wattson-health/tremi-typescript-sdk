import * as core from '../../core';
import { FieldEnum, fieldEnum } from './FieldEnum';

/**
 * Read trusted chain/settings values or observed conversation outcomes.

User responded is nullable when no completed chat reports a response flag.
Outcome booleans aggregate this run's attempts, never unrelated workflows.
 */
export interface StrategyWorkflowContextValueSourceSchema {
  field: FieldEnum;
}

/**
 * Cast schema for the StrategyWorkflowContextValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyWorkflowContextValueSourceSchema =
  core.cast.identity<StrategyWorkflowContextValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyWorkflowContextValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyWorkflowContextValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['field']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, field: raw['field'] };
  },
  ['field'],
);

/**
 * Cast schema for mapping the StrategyWorkflowContextValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyWorkflowContextValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { field: raw['field'] };
  },
  ['field'],
);
