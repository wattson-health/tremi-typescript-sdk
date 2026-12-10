export interface RunGroupsRowsListRequest {
  /** UUID of the run group. Use the group_id returned by batch submission or the id from the run group list. */
  group_id: string;
  /** Number of results to return per page. */
  limit?: number;
  /** The initial index from which to return the results. */
  offset?: number;
}
