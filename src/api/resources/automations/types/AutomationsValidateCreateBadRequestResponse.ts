import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsValidateCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
