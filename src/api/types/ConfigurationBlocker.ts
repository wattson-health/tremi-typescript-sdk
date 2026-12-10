import * as core from '../../core';

/**
 * Name an affected workflow and explain what must be corrected.
 */
export interface ConfigurationBlocker {
  /** UUID of the automation affected by this issue when the check identifies one. */
  strategy_id: string | null;
  /** Name of the affected automation for display alongside the issue. */
  strategy_name: string;
  /** Reason publication is blocked and, when available, how to resolve it. */
  message: string;
}

/**
 * Cast schema for the ConfigurationBlocker model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configurationBlocker = core.cast.identity<ConfigurationBlocker>();

/**
 * Cast schema for mapping API responses to the ConfigurationBlocker application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configurationBlockerResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['strategy_id', 'strategy_name', 'message']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      strategy_id: raw['strategy_id'],
      strategy_name: raw['strategy_name'],
      message: raw['message'],
    };
  },
  ['strategy_id', 'strategy_name', 'message'],
);

/**
 * Cast schema for mapping the ConfigurationBlocker application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configurationBlockerRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      strategy_id: raw['strategy_id'],
      strategy_name: raw['strategy_name'],
      message: raw['message'],
    };
  },
  ['strategy_id', 'strategy_name', 'message'],
);
