import * as core from '../../core';

/**
 * Select an optional datetime input and the first-outreach hours policy.

The override bypasses business and contact hours for the first scheduled
outreach only. Subsequent steps always use the normal cadence and hours.

Fields:
  scheduled_at_input: Declared datetime input whose normalized value supplies
    the first-outreach target. None leaves scheduling to the direct request.
  override_business_hours: Honor the requested first time even outside both
    business and contact hours; defaults to respecting those restrictions.
 */
export interface StrategySchedulingSchema {
  /** Declare which datetime input supplies the first outreach time. Omit to allow direct scheduling through the run request. */
  scheduled_at_input?: string | null;
  /** Allow the first explicitly scheduled outreach to start outside business and contact hours. Later outreach follows its normal hours. Defaults to false. */
  override_business_hours?: boolean;
}

/**
 * Cast schema for the StrategySchedulingSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategySchedulingSchema = core.cast.identity<StrategySchedulingSchema>();

/**
 * Cast schema for mapping API responses to the StrategySchedulingSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategySchedulingSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['scheduled_at_input', 'override_business_hours']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    scheduled_at_input: raw['scheduled_at_input'],
    override_business_hours: raw['override_business_hours'],
  };
}, []);

/**
 * Cast schema for mapping the StrategySchedulingSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategySchedulingSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    scheduled_at_input: raw['scheduled_at_input'],
    override_business_hours: raw['override_business_hours'],
  };
}, []);
