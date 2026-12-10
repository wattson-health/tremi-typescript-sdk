import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsRunsCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
