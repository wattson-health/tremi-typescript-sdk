export interface StrategyRunAcknowledge {
  /** UUID of the automation run. Use the id returned when you start or list runs, or the run_id from a batch row. */
  run_id: string;
  /** Revision of the run's review acknowledgment. Send the value from the current analysis to protect against stale edits and actions. */
  acknowledgment_revision: number;
  /** Revision of the visible analysis. Send the current revision with a correction to avoid overwriting later changes. */
  analysis_revision?: number;
  /** Explicitly confirm that repeating the action may duplicate an external effect. */
  confirm_possible_duplicate?: boolean;
}
