import * as core from '../../core';
import {
  ConfigurationPublisher,
  configurationPublisher,
  configurationPublisherRequest,
  configurationPublisherResponse,
} from './ConfigurationPublisher';
import {
  StrategyConfiguration,
  strategyConfiguration,
  strategyConfigurationRequest,
  strategyConfigurationResponse,
} from './StrategyConfiguration';

/**
 * Read an immutable snapshot without rerunning current authoring validation.
 */
export interface StrategyConfigurationVersion {
  /** Version number of the selected configuration, component, or recipe. */
  version: number;
  /** Time this numbered configuration version became published. */
  published_at: string;
  /** Organization member credited with publishing this version, when that identity is available. */
  published_by?: ConfigurationPublisher | null;
  /** Workflow settings saved independently of the live identity. */
  configuration: StrategyConfiguration;
}

/**
 * Cast schema for the StrategyConfigurationVersion model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyConfigurationVersion = core.cast.identity<StrategyConfigurationVersion>();

/**
 * Cast schema for mapping API responses to the StrategyConfigurationVersion application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyConfigurationVersionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'version',
      'published_at',
      'published_by',
      'configuration',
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
      published_at: raw['published_at'],
      published_by:
        raw['published_by'] == null
          ? raw['published_by']
          : configurationPublisherResponse.parse(raw['published_by']),
      configuration:
        raw['configuration'] == null
          ? raw['configuration']
          : strategyConfigurationResponse.parse(raw['configuration']),
    };
  },
  ['version', 'published_at', 'configuration'],
);

/**
 * Cast schema for mapping the StrategyConfigurationVersion application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyConfigurationVersionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      version: raw['version'],
      published_at: raw['published_at'],
      published_by:
        raw['published_by'] == null
          ? raw['published_by']
          : configurationPublisherRequest.parse(raw['published_by']),
      configuration:
        raw['configuration'] == null
          ? raw['configuration']
          : strategyConfigurationRequest.parse(raw['configuration']),
    };
  },
  ['version', 'published_at', 'configuration'],
);
