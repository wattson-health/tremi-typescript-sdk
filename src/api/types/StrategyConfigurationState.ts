import * as core from '../../core';
import {
  ConfigurationPublicationStatus,
  configurationPublicationStatus,
  configurationPublicationStatusRequest,
  configurationPublicationStatusResponse,
} from './ConfigurationPublicationStatus';
import {
  StrategyConfiguration,
  strategyConfiguration,
  strategyConfigurationRequest,
  strategyConfigurationResponse,
} from './StrategyConfiguration';
import {
  ConfigurationPublisher,
  configurationPublisher,
  configurationPublisherRequest,
  configurationPublisherResponse,
} from './ConfigurationPublisher';

/**
 * Published and optional draft workflow settings.
 */
export interface StrategyConfigurationState {
  /** Number of the currently published configuration version. */
  published_version: number | null;
  /** Current edit revision of the shared configuration. Use it as expected_draft_revision to protect the version you reviewed. */
  draft_revision: number;
  /** True when this automation has saved draft settings available to inspect or publish. */
  has_draft: boolean;
  /** True when the saved draft differs from the live configuration. */
  is_dirty: boolean;
  /** Recorded progress and outcome for the publication attempt, when one exists. */
  publication: ConfigurationPublicationStatus | null;
  /** Workflow settings saved independently of the live identity. */
  published: StrategyConfiguration;
  /** Shared, editable configuration awaiting publication. Null when there is no saved draft. */
  draft: StrategyConfiguration | null;
  /** Draft revision that produced the currently published settings, when the revision history records it. */
  published_draft_revision?: number | null;
  /** Whether this automation is enabled to accept live runs. */
  is_enabled?: boolean;
  /** Organization member who last saved the shared draft, when their identity is available. */
  draft_saved_by?: ConfigurationPublisher | null;
  /** Last modification time of the current shared draft; null when no draft exists. */
  draft_saved_at?: string | null;
}

/**
 * Cast schema for the StrategyConfigurationState model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyConfigurationState = core.cast.identity<StrategyConfigurationState>();

/**
 * Cast schema for mapping API responses to the StrategyConfigurationState application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyConfigurationStateResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'published_version',
      'draft_revision',
      'has_draft',
      'is_dirty',
      'publication',
      'published',
      'draft',
      'published_draft_revision',
      'is_enabled',
      'draft_saved_by',
      'draft_saved_at',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      published_version: raw['published_version'],
      draft_revision: raw['draft_revision'],
      has_draft: raw['has_draft'],
      is_dirty: raw['is_dirty'],
      publication:
        raw['publication'] == null
          ? raw['publication']
          : configurationPublicationStatusResponse.parse(raw['publication']),
      published:
        raw['published'] == null
          ? raw['published']
          : strategyConfigurationResponse.parse(raw['published']),
      draft:
        raw['draft'] == null ? raw['draft'] : strategyConfigurationResponse.parse(raw['draft']),
      published_draft_revision: raw['published_draft_revision'],
      is_enabled: raw['is_enabled'],
      draft_saved_by:
        raw['draft_saved_by'] == null
          ? raw['draft_saved_by']
          : configurationPublisherResponse.parse(raw['draft_saved_by']),
      draft_saved_at: raw['draft_saved_at'],
    };
  },
  [
    'published_version',
    'draft_revision',
    'has_draft',
    'is_dirty',
    'publication',
    'published',
    'draft',
  ],
);

/**
 * Cast schema for mapping the StrategyConfigurationState application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyConfigurationStateRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      published_version: raw['published_version'],
      draft_revision: raw['draft_revision'],
      has_draft: raw['has_draft'],
      is_dirty: raw['is_dirty'],
      publication:
        raw['publication'] == null
          ? raw['publication']
          : configurationPublicationStatusRequest.parse(raw['publication']),
      published:
        raw['published'] == null
          ? raw['published']
          : strategyConfigurationRequest.parse(raw['published']),
      draft: raw['draft'] == null ? raw['draft'] : strategyConfigurationRequest.parse(raw['draft']),
      published_draft_revision: raw['published_draft_revision'],
      is_enabled: raw['is_enabled'],
      draft_saved_by:
        raw['draft_saved_by'] == null
          ? raw['draft_saved_by']
          : configurationPublisherRequest.parse(raw['draft_saved_by']),
      draft_saved_at: raw['draft_saved_at'],
    };
  },
  [
    'published_version',
    'draft_revision',
    'has_draft',
    'is_dirty',
    'publication',
    'published',
    'draft',
  ],
);
