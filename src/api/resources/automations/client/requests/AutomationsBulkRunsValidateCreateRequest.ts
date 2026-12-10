import { PublicBulkRunRequest, publicBulkRunRequest } from '../../../../types/PublicBulkRunRequest';

export interface AutomationsBulkRunsValidateCreateRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  body: PublicBulkRunRequest;
}
