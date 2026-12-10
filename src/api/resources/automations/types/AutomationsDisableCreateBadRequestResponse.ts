import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsDisableCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
