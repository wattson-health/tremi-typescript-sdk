import {
  ConnectionsListRequestEnvironmentItem,
  connectionsListRequestEnvironmentItem,
} from '../../types/ConnectionsListRequestEnvironmentItem';
import {
  ConnectionsListRequestOrderingItem,
  connectionsListRequestOrderingItem,
} from '../../types/ConnectionsListRequestOrderingItem';
import {
  ConnectionsListRequestProviderItem,
  connectionsListRequestProviderItem,
} from '../../types/ConnectionsListRequestProviderItem';
import {
  ConnectionsListRequestStatusItem,
  connectionsListRequestStatusItem,
} from '../../types/ConnectionsListRequestStatusItem';

export interface ConnectionsListRequest {
  /**
   * Environment in which this provider connection may execute.
   *
   * * `production` - Production
   * * `test` - Test
   */
  environment?: ConnectionsListRequestEnvironmentItem | ConnectionsListRequestEnvironmentItem[];
  /** Filter results to the record with this UUID. */
  id?: string;
  /** Set to true to include archived resources in the results. */
  include_archived?: boolean;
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
   * * `provider` - Provider
   * * `-provider` - Provider (descending)
   * * `status` - Status
   * * `-status` - Status (descending)
   */
  ordering?: ConnectionsListRequestOrderingItem | ConnectionsListRequestOrderingItem[];
  /**
   * Provider whose account or credentials this connection represents.
   *
   * * `autotask` - Autotask
   * * `http` - HTTP request
   * * `pipedream` - Pipedream
   * * `retell` - Retell
   * * `sendgrid` - SendGrid
   * * `twilio` - Twilio
   */
  provider?: ConnectionsListRequestProviderItem | ConnectionsListRequestProviderItem[];
  /** Search text used to match the relevant automation, group, or app names. */
  search?: string;
  /**
   * Current authorization and provider-validation state.
   *
   * * `pending` - Pending
   * * `active` - Active
   * * `error` - Error
   * * `disabled` - Disabled
   * * `archived` - Archived
   */
  status?: ConnectionsListRequestStatusItem | ConnectionsListRequestStatusItem[];
}
