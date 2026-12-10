export interface ActionSkipRequest {
  /** UUID of a specific action execution. Obtain it from the action list for the run. */
  action_id: string;
  /** Revision of the visible analysis. Send the current revision with a correction to avoid overwriting later changes. */
  analysis_revision: number;
  /** Revision of the run's review acknowledgment. Send the value from the current analysis to protect against stale edits and actions. */
  acknowledgment_revision: number;
  /** Current action evidence token from the action detail. Send it to reject commands based on old evidence. */
  observed_action_version: string;
  /** Result to record when the action is skipped or handled by the caller. */
  replacement_result?: Record<string, unknown> | null;
}
