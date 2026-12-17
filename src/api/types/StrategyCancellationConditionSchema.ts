import * as core from '../../core';
import {
  StrategyCancellationConditionSchemaTypeEnum,
  strategyCancellationConditionSchemaTypeEnum,
} from './StrategyCancellationConditionSchemaTypeEnum';
import {
  StrategyCancellationConditionSchemaModeEnum,
  strategyCancellationConditionSchemaModeEnum,
} from './StrategyCancellationConditionSchemaModeEnum';

/**
 * Interrupt an earlier workflow when a correlated incoming conversation arrives.

Match the organization and customer phone number pair on an eligible Call,
Chat or SMS sender or this run's incoming number. Receipt mode needs no prior
outreach or default incoming automation. Pause mode waits for admission of
an assigned incoming workflow before canceling.
 */
export interface StrategyCancellationConditionSchema {
  type?: StrategyCancellationConditionSchemaTypeEnum;
  mode?: StrategyCancellationConditionSchemaModeEnum;
}

/**
 * Cast schema for the StrategyCancellationConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCancellationConditionSchema =
  core.cast.identity<StrategyCancellationConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyCancellationConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCancellationConditionSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['type', 'mode']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, type: raw['type'], mode: raw['mode'] };
}, []);

/**
 * Cast schema for mapping the StrategyCancellationConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCancellationConditionSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { type: raw['type'], mode: raw['mode'] };
}, []);
