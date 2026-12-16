export interface AutomationsListRequest {
  /** Number of results to return per page. */
  limit?: number;
  /** The initial index from which to return the results. */
  offset?: number;
  /** Optional lowercase public registrable domain for the application in use, such as salesforce.com. Omit when the application is unknown. Unsupported values are ignored. The header supplies context without changing access or retry behavior. */
  'X-Tremi-Application'?: string;
}
