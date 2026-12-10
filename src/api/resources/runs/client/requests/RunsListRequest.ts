import {
  RunsListRequestOrderingItem,
  runsListRequestOrderingItem,
} from '../../types/RunsListRequestOrderingItem';
import {
  RunsListRequestStatusItem,
  runsListRequestStatusItem,
} from '../../types/RunsListRequestStatusItem';

export interface RunsListRequest {
  /** Restrict results to runs of the automation with this UUID. */
  automation?: string;
  /** Restrict results to runs in the group with this UUID. */
  group?: string;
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
   * * `updated_at` - Updated at
   * * `-updated_at` - Updated at (descending)
   */
  ordering?: RunsListRequestOrderingItem | RunsListRequestOrderingItem[];
  /**
   * Overall objective lifecycle independent from pursuit delivery.
   *
   * * `pending` - Pending
   * * `active` - Active
   * * `completed` - Completed
   * * `unsatisfied` - Unsatisfied
   * * `cancelling` - Cancelling
   * * `cancelled` - Cancelled
   * * `failed` - Failed
   * * `expired` - Expired
   */
  status?: RunsListRequestStatusItem | RunsListRequestStatusItem[];
}
