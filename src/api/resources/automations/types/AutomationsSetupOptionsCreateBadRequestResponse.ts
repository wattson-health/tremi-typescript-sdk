import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsSetupOptionsCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
