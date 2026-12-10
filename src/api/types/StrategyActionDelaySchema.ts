import * as core from '../../core';
import {
  StrategyActionDelaySchemaName,
  strategyActionDelaySchemaName,
} from './StrategyActionDelaySchemaName';
import { TimeUnitEnum, timeUnitEnum } from './TimeUnitEnum';

/**
 * Minimum wait from action eligibility, independent of retry backoff.

A fixed representability guard applies to snapshots. The deployment's tighter
business limit is checked separately at authoring and activation boundaries,
so changing it does not invalidate already accepted runs.
 */
export interface StrategyActionDelaySchema {
  /** Display name used to identify the selected resource to a person. */
  name?: StrategyActionDelaySchemaName;
  /** Duration to wait before the action is eligible. Interpret the amount in the supplied unit. */
  value: number;
  unit?: TimeUnitEnum;
}

export namespace StrategyActionDelaySchema {
  export type Name = StrategyActionDelaySchemaName;
  export const Name = StrategyActionDelaySchemaName;
}

/**
 * Cast schema for the StrategyActionDelaySchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActionDelaySchema = core.cast.identity<StrategyActionDelaySchema>();

/**
 * Cast schema for mapping API responses to the StrategyActionDelaySchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActionDelaySchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['name', 'value', 'unit']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, name: raw['name'], value: raw['value'], unit: raw['unit'] };
  },
  ['value'],
);

/**
 * Cast schema for mapping the StrategyActionDelaySchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActionDelaySchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { name: raw['name'], value: raw['value'], unit: raw['unit'] };
  },
  ['value'],
);
