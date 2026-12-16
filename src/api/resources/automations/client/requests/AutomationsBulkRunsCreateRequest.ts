import { PublicBulkRunRequest, publicBulkRunRequest } from '../../../../types/PublicBulkRunRequest';

export interface AutomationsBulkRunsCreateRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Stable 1–255 character key. An exact retry returns the original receipt. */
  'Idempotency-Key': string;
  /** Optional lowercase public registrable domain for the application in use, such as salesforce.com. Omit when the application is unknown. Unsupported values are ignored. The header supplies context without changing access or retry behavior. */
  'X-Tremi-Application'?: string;
  body: PublicBulkRunRequest;
}
