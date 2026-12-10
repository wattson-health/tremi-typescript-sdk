import * as core from '../../core';
import { Kind0FbEnum, kind0FbEnum } from './Kind0FbEnum';

/**
 * A versioned action or event and its shared workflow usage.
 */
export interface StrategyActivationDependency {
  /** UUID of the configured capability checked during activation preflight. */
  id: string;
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** * `action` - action
   * `event` - event */
  kind: Kind0FbEnum;
  /** Version number of the selected configuration, component, or recipe. */
  version: number;
  /** Current lifecycle of this configured capability. Resolve inactive dependencies before enabling the automation. */
  status: string;
  /** Number of automations that depend on the configured capability. */
  linked_strategy_count: number;
}

/**
 * Cast schema for the StrategyActivationDependency model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActivationDependency = core.cast.identity<StrategyActivationDependency>();

/**
 * Cast schema for mapping API responses to the StrategyActivationDependency application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActivationDependencyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'name',
      'kind',
      'version',
      'status',
      'linked_strategy_count',
    ]);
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
      kind: raw['kind'],
      version: raw['version'],
      status: raw['status'],
      linked_strategy_count: raw['linked_strategy_count'],
    };
  },
  ['id', 'name', 'kind', 'version', 'status', 'linked_strategy_count'],
);

/**
 * Cast schema for mapping the StrategyActivationDependency application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActivationDependencyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      kind: raw['kind'],
      version: raw['version'],
      status: raw['status'],
      linked_strategy_count: raw['linked_strategy_count'],
    };
  },
  ['id', 'name', 'kind', 'version', 'status', 'linked_strategy_count'],
);
