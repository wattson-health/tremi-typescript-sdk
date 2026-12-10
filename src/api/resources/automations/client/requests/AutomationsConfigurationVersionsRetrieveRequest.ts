export interface AutomationsConfigurationVersionsRetrieveRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Positive integer version from this automation’s published configuration history. */
  version: number;
}
