export interface StrategyActionExecutionResumeRequest {
  /** UUID of a specific action execution. Obtain it from the action list for the run. */
  action_id: string;
  /** The exact pause timestamp returned by Get an action execution. */
  suspension_paused_at: string;
}
