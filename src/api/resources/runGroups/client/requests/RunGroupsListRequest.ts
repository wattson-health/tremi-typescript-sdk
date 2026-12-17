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
  /** URL-encoded JSON object for typed or nested matches. Every supplied value must be contained in saved metadata. Objects may have extra keys. Arrays may have extra elements, and element order and duplicates do not affect the match. A JSON string is distinct from a number, boolean or null. Send one metadata filter per request. */
  metadata?: string;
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
  /** Exact batch UUID, or a case-insensitive substring of the batch name, its automation's current name or description, a recipient's email address, or a saved recipient contact's first or last name. Recipient phone numbers match digits with or without punctuation. Recipients come from scheduled or dispatched communication. A Read key can find a recipient even if the source input is masked in responses. */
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
