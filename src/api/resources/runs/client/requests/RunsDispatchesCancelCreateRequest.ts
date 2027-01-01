export interface RunsDispatchesCancelCreateRequest {
  /** UUID of the automation run. Use the id returned when you start or list runs, or the run_id from a batch row. */
  run_id: string;
  /** Persisted communication UUID from the selected run’s dispatch list. Planned rows with null IDs cannot be cancelled individually. */
  dispatch_id: string;
}
