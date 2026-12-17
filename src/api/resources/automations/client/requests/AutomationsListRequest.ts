import {
  AutomationsListRequestOrderingItem,
  automationsListRequestOrderingItem,
} from '../../types/AutomationsListRequestOrderingItem';

export interface AutomationsListRequest {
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
  ordering?: AutomationsListRequestOrderingItem | AutomationsListRequestOrderingItem[];
  /** Optional lowercase public registrable domain for the application in use, such as salesforce.com. Omit when the application is unknown. Unsupported values are ignored. The header supplies context without changing access or retry behavior. */
  'X-Tremi-Application'?: string;
}
