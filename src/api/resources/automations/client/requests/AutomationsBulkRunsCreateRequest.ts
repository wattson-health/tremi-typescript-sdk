import { PublicBulkRunRequest, publicBulkRunRequest } from '../../../../types/PublicBulkRunRequest';

export interface AutomationsBulkRunsCreateRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Stable 1–255 character key. An exact retry returns the original receipt. */
  'Idempotency-Key': string;
  body: PublicBulkRunRequest;
}
