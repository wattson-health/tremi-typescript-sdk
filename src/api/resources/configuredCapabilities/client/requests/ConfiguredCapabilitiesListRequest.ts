import {
  ConfiguredCapabilitiesListRequestKindItem,
  configuredCapabilitiesListRequestKindItem,
} from '../../types/ConfiguredCapabilitiesListRequestKindItem';
import {
  ConfiguredCapabilitiesListRequestOrderingItem,
  configuredCapabilitiesListRequestOrderingItem,
} from '../../types/ConfiguredCapabilitiesListRequestOrderingItem';
import {
  ConfiguredCapabilitiesListRequestStatusItem,
  configuredCapabilitiesListRequestStatusItem,
} from '../../types/ConfiguredCapabilitiesListRequestStatusItem';

export interface ConfiguredCapabilitiesListRequest {
  /** Filter component discovery to the app with this provider catalog key. */
  app_key?: string;
  /** Filter configured capabilities by their originating provider component key. */
  component_key?: string;
  /** Stable UUID for this Strategy resource. */
  connection?: string;
  /** Filter results to the record with this UUID. */
  id?: string;
  /** Set to true to include archived resources in the results. */
  include_archived?: boolean;
  /**
   * Whether the configured component receives events or executes actions.
   *
   * * `event` - Event
   * * `action` - Action
   */
  kind?: ConfiguredCapabilitiesListRequestKindItem | ConfiguredCapabilitiesListRequestKindItem[];
  /** Number of results to return per page. */
  limit?: number;
  /** The initial index from which to return the results. */
  offset?: number;
  /**
   * Ordering
   *
   * * `created_at` - Created at
   * * `-created_at` - Created at (descending)
   * * `updated_at` - Updated at
   * * `-updated_at` - Updated at (descending)
   * * `name` - Name
   * * `-name` - Name (descending)
   * * `kind` - Kind
   * * `-kind` - Kind (descending)
   * * `status` - Status
   * * `-status` - Status (descending)
   */
  ordering?:
    | ConfiguredCapabilitiesListRequestOrderingItem
    | ConfiguredCapabilitiesListRequestOrderingItem[];
  /** Filter the list to the selected provider identifier. */
  provider?: string;
  /** Search text used to match the relevant automation, group, or app names. */
  search?: string;
  /**
   * Whether the capability is a draft, active, disabled, or archived.
   *
   * * `draft` - Draft
   * * `active` - Active
   * * `disabled` - Disabled
   * * `archived` - Archived
   */
  status?:
    | ConfiguredCapabilitiesListRequestStatusItem
    | ConfiguredCapabilitiesListRequestStatusItem[];
  /** Filter action executions by the owning automation UUID. */
  strategy?: string;
  /** Filter action executions to one run UUID. */
  strategy_run?: string;
}
