import * as core from '../../core';
import {
  StrategyPursuitDelaySchemaName,
  strategyPursuitDelaySchemaName,
} from './StrategyPursuitDelaySchemaName';
import { TimeUnitEnum, timeUnitEnum } from './TimeUnitEnum';

/**
 * Reuse Communication's delay contract under a Strategy schema identity.

A distinct class name prevents OpenAPI component-name collisions between
Communication's DRF-generated serializer and Strategy's full Pydantic schema
while preserving the exact validated field shape.
 */
export interface StrategyPursuitDelaySchema {
  /** Display name used to identify the selected resource to a person. */
  name?: StrategyPursuitDelaySchemaName;
  /** Amount of time before the outreach step starts. Interpret the amount in the supplied unit. */
  value?: number;
  unit?: TimeUnitEnum;
}

export namespace StrategyPursuitDelaySchema {
  export type Name = StrategyPursuitDelaySchemaName;
  export const Name = StrategyPursuitDelaySchemaName;
}

/**
 * Cast schema for the StrategyPursuitDelaySchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyPursuitDelaySchema = core.cast.identity<StrategyPursuitDelaySchema>();

/**
 * Cast schema for mapping API responses to the StrategyPursuitDelaySchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyPursuitDelaySchemaResponse = core.cast.object((raw: any): any => {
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
}, []);

/**
 * Cast schema for mapping the StrategyPursuitDelaySchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyPursuitDelaySchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { name: raw['name'], value: raw['value'], unit: raw['unit'] };
}, []);
