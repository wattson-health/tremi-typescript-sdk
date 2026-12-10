import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsBulkRunsValidateCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
