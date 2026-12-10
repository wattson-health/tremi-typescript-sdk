import {
  RunGroupsListRequestOrderingItem,
  runGroupsListRequestOrderingItem,
} from '../../types/RunGroupsListRequestOrderingItem';
import {
  RunGroupsListRequestStatus,
  runGroupsListRequestStatus,
} from '../../types/RunGroupsListRequestStatus';

export interface RunGroupsListRequest {
  /** Include only groups created at or after this offset-bearing timestamp. */
  created_at_after?: string;
  /** Include only groups created at or before this offset-bearing timestamp. */
  created_at_before?: string;
  /** Number of results to return per page. */
  limit?: number;
  /** Filter by exact, case-sensitive metadata pairs, for example metadata[external_id]=0012. All supplied pairs must match. Encode keys and values as query parameters. Send each nonempty key once, without nested brackets. */
  metadata?: Record<string, string>;
  /** The initial index from which to return the results. */
  offset?: number;
  /**
   * Ordering
   *
   * * `created_at` - Created at
   * * `-created_at` - Created at (descending)
   * * `name` - Name
   * * `-name` - Name (descending)
   * * `status` - Status
   * * `-status` - Status (descending)
   */
  ordering?: RunGroupsListRequestOrderingItem | RunGroupsListRequestOrderingItem[];
  /** Search text used to match the relevant automation, group, or app names. */
  search?: string;
  /**
   * Rolled-up lifecycle status of the group's communication runs.
   *
   * * `pending` - Pending
   * * `in_progress` - In progress
   * * `paused` - Paused
   * * `cancelling` - Cancelling
   * * `cancelled` - Cancelled
   * * `completed` - Completed
   */
  status?: RunGroupsListRequestStatus;
}
