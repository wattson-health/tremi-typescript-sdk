export interface RunsDispatchesListRequest {
  /** UUID of the automation run. Use the id returned when you start or list runs, or the run_id from a batch row. */
  run_id: string;
  /** Number of results to return per page. */
  limit?: number;
  /** The initial index from which to return the results. */
  offset?: number;
}
