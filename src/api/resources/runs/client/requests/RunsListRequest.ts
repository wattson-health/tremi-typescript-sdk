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
  /** URL-encoded JSON object for typed or nested matches. Every supplied value must be contained in saved metadata. Objects may have extra keys. Arrays may have extra elements, and element order and duplicates do not affect the match. A JSON string is distinct from a number, boolean or null. Send one metadata filter per request. */
  metadata?: string;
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
  /** Exact run UUID, or a case-insensitive substring of the automation's current name or description, a recipient's email address, or a saved recipient contact's first or last name. Recipient phone numbers match digits with or without punctuation. Recipients come from scheduled or dispatched communication. A Read key can find a recipient even if the source input is masked in responses. */
  search?: string;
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
