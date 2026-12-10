import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsEnableCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
