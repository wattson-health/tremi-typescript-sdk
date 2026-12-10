export interface RunsAnalysisRetrieveRequest {
  /** UUID of the automation run. Use the id returned when you start or list runs, or the run_id from a batch row. */
  run_id: string;
}
