import * as core from '../../core';

/**
 * Supply the authenticated URL of this run's linked Communication workflow.

No author-supplied identifier is accepted; ownership comes from the executing
Strategy run. The value is available before any conversation is created.
 */
export type StrategyWorkflowDetailUrlActionValueSourceSchema = {};

/**
 * Cast schema for the StrategyWorkflowDetailUrlActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyWorkflowDetailUrlActionValueSourceSchema =
  core.cast.identity<StrategyWorkflowDetailUrlActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyWorkflowDetailUrlActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyWorkflowDetailUrlActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras };
  },
  [],
);

/**
 * Cast schema for mapping the StrategyWorkflowDetailUrlActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyWorkflowDetailUrlActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {};
  },
  [],
);
