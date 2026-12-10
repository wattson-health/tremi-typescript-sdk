import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
