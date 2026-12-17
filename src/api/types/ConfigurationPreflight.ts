import * as core from '../../core';
import {
  ConfigurationBlocker,
  configurationBlocker,
  configurationBlockerRequest,
  configurationBlockerResponse,
} from './ConfigurationBlocker';
import {
  StrategyValidationWarning,
  strategyValidationWarning,
  strategyValidationWarningRequest,
  strategyValidationWarningResponse,
} from './StrategyValidationWarning';
import {
  ConfigurationDependency,
  configurationDependency,
  configurationDependencyRequest,
  configurationDependencyResponse,
} from './ConfigurationDependency';

/**
 * Read-only compatibility result; publication rechecks after preparation.
 */
export interface ConfigurationPreflight {
  /** True when the reviewed draft passes the current publication checks. Publication rechecks the dependencies before it makes the version available. */
  can_publish: boolean;
  /** Current revision of the shared draft. Use this value when submitting a save or publish request. */
  draft_revision: number;
  /** Issues to resolve before publishing. Each entry identifies the affected automation when available and explains the change it needs. */
  blockers: ConfigurationBlocker[];
  /** Local workflow findings. Blocking warnings also appear in blockers. */
  warnings: StrategyValidationWarning[];
  /** Configured capabilities considered during publication. Use each ID and version to build the dependency_versions map for the publish request. */
  dependencies: ConfigurationDependency[];
}

/**
 * Cast schema for the ConfigurationPreflight model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configurationPreflight = core.cast.identity<ConfigurationPreflight>();

/**
 * Cast schema for mapping API responses to the ConfigurationPreflight application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configurationPreflightResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'can_publish',
      'draft_revision',
      'blockers',
      'warnings',
      'dependencies',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      can_publish: raw['can_publish'],
      draft_revision: raw['draft_revision'],
      blockers: Array.isArray(raw['blockers'])
        ? (raw['blockers'] as any[]).map((v: any) =>
            v == null ? v : configurationBlockerResponse.parse(v),
          )
        : (raw['blockers'] as any),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningResponse.parse(v),
          )
        : (raw['warnings'] as any),
      dependencies: Array.isArray(raw['dependencies'])
        ? (raw['dependencies'] as any[]).map((v: any) =>
            v == null ? v : configurationDependencyResponse.parse(v),
          )
        : (raw['dependencies'] as any),
    };
  },
  ['can_publish', 'draft_revision', 'blockers', 'warnings', 'dependencies'],
);

/**
 * Cast schema for mapping the ConfigurationPreflight application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configurationPreflightRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      can_publish: raw['can_publish'],
      draft_revision: raw['draft_revision'],
      blockers: Array.isArray(raw['blockers'])
        ? (raw['blockers'] as any[]).map((v: any) =>
            v == null ? v : configurationBlockerRequest.parse(v),
          )
        : (raw['blockers'] as any),
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : strategyValidationWarningRequest.parse(v),
          )
        : (raw['warnings'] as any),
      dependencies: Array.isArray(raw['dependencies'])
        ? (raw['dependencies'] as any[]).map((v: any) =>
            v == null ? v : configurationDependencyRequest.parse(v),
          )
        : (raw['dependencies'] as any),
    };
  },
  ['can_publish', 'draft_revision', 'blockers', 'warnings', 'dependencies'],
);
