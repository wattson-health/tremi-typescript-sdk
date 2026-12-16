import * as core from '../../core';
import {
  StrategyActivationDependency,
  strategyActivationDependency,
  strategyActivationDependencyRequest,
  strategyActivationDependencyResponse,
} from './StrategyActivationDependency';
import {
  StrategyValidationWarning,
  strategyValidationWarning,
  strategyValidationWarningRequest,
  strategyValidationWarningResponse,
} from './StrategyValidationWarning';

/**
 * Local setup issues and dependencies to review before activation.
 */
export interface StrategyActivationPreflight {
  /** Version number of the selected configuration, component, or recipe. */
  version: number;
  /** Current revision of the shared draft. Use this value when submitting a save or publish request. */
  draft_revision?: number;
  /** Setup or configuration findings with the changes needed to continue. */
  issues: Record<string, string>[];
  /** Saved resources this operation must check before it can succeed. */
  dependencies: StrategyActivationDependency[];
  /** Local findings for this exact configuration. Blocking warnings also appear in issues. */
  warnings: StrategyValidationWarning[];
}

/**
 * Cast schema for the StrategyActivationPreflight model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActivationPreflight = core.cast.identity<StrategyActivationPreflight>();

/**
 * Cast schema for mapping API responses to the StrategyActivationPreflight application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActivationPreflightResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'version',
      'draft_revision',
      'issues',
      'dependencies',
      'warnings',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      version: raw['version'],
      draft_revision: raw['draft_revision'],
      issues: raw['issues'],
      dependencies: Array.isArray(raw['dependencies'])
        ? (raw['dependencies'] as any[]).map((v: any) =>
            v == null ? v : strategyActivationDependencyResponse.parse(v),
          )
        : (raw['dependencies'] as any),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningResponse.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['version', 'issues', 'dependencies', 'warnings'],
);

/**
 * Cast schema for mapping the StrategyActivationPreflight application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActivationPreflightRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      version: raw['version'],
      draft_revision: raw['draft_revision'],
      issues: raw['issues'],
      dependencies: Array.isArray(raw['dependencies'])
        ? (raw['dependencies'] as any[]).map((v: any) =>
            v == null ? v : strategyActivationDependencyRequest.parse(v),
          )
        : (raw['dependencies'] as any),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningRequest.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['version', 'issues', 'dependencies', 'warnings'],
);
